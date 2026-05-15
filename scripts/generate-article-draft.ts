/**
 * Generate a Vital article draft with AI for human review.
 * Does not modify src/data/articles.ts or publish anything.
 *
 * Usage:
 *   npm run article:draft
 *   npm run article:draft -- --list
 *   npm run article:draft -- --idea "Sleep debt explained"
 *   npm run article:draft -- --from-seo 1
 */

import { promises as fs } from "node:fs";
import path from "node:path";
import { config as loadEnv } from "dotenv";

import type { ArticleDraft } from "./lib/article-draft";
import { slugify } from "./lib/article-draft";
import { generateDraftWithAi, listExistingArticlePaths } from "./lib/ai-client";
import { loadBacklogItems } from "./lib/backlog";
import { parseArgs, promptChoice } from "./lib/cli";
import { loadSeoArticleIdeas } from "./lib/seo-opportunities";

loadEnv({ path: ".env.local" });

const SYSTEM_PROMPT_PATH = path.join("data", "article-system-prompt.md");
const DRAFTS_DIR = path.join("data", "drafts");
const ARTICLES_TS_PATH = path.join("src", "data", "articles.ts");

function printHelp(): void {
  console.log(`
Vital article draft generator (AI-assisted, human review required)

Commands:
  npm run article:draft              Interactive picker
  npm run article:draft -- --list    List backlog and SEO ideas
  npm run article:draft -- --idea "Title here"
  npm run article:draft -- --from-seo 1   Pick SEO idea by index

Requires OPENAI_API_KEY in .env.local
`);
}

async function loadSystemPrompt(): Promise<string> {
  try {
    return await fs.readFile(SYSTEM_PROMPT_PATH, "utf8");
  } catch {
    const fallback = path.join("credentials", "data", "article-system-prompt.md");
    return fs.readFile(fallback, "utf8");
  }
}

async function saveDraft(draft: ArticleDraft): Promise<string> {
  await fs.mkdir(DRAFTS_DIR, { recursive: true });
  const outPath = path.join(DRAFTS_DIR, `${draft.slug}.json`);
  await fs.writeFile(outPath, JSON.stringify(draft, null, 2), "utf8");
  return outPath;
}

async function resolveIdea(args: ReturnType<typeof parseArgs>): Promise<{
  idea: string;
  categoryHint?: string;
  seoContext?: string;
  backlogItem?: string;
}> {
  const backlog = await loadBacklogItems();
  const seoIdeas = await loadSeoArticleIdeas();

  if (args.list) {
    console.log("\nBacklog ideas:\n");
    if (backlog.length === 0) console.log("  (none)");
    backlog.forEach((item, i) => {
      console.log(`  ${i + 1}. [${item.category}] ${item.title}`);
    });
    console.log("\nSearch Console article ideas:\n");
    if (seoIdeas.length === 0) console.log("  (none, run npm run seo:analyse first)");
    seoIdeas.forEach((item, i) => {
      console.log(`  ${i + 1}. ${item.query} (${item.impressions} impressions)`);
    });
    process.exit(0);
  }

  if (args.idea) {
    return { idea: args.idea, backlogItem: args.idea };
  }

  if (args.fromSeo !== undefined && !Number.isNaN(args.fromSeo)) {
    const pick = seoIdeas[args.fromSeo - 1];
    if (!pick) throw new Error(`SEO idea #${args.fromSeo} not found.`);
    return {
      idea: pick.query,
      seoContext: `${pick.query}: ${pick.recommendation} (${pick.impressions} impressions)`,
      categoryHint: "performance",
    };
  }

  if (args.slug) {
    const match = backlog.find((b) => slugify(b.title) === args.slug || b.title.toLowerCase().includes(args.slug!.toLowerCase()));
    if (match) {
      return {
        idea: match.title,
        categoryHint: match.categorySlug,
        backlogItem: match.title,
      };
    }
    return { idea: args.slug.replace(/-/g, " "), backlogItem: args.slug };
  }

  const options: Array<{ value: string; label: string; meta: { categoryHint?: string; seoContext?: string; backlogItem?: string } }> = [];

  for (const item of backlog) {
    options.push({
      value: `backlog:${item.title}`,
      label: `[${item.category}] ${item.title}`,
      meta: { categoryHint: item.categorySlug, backlogItem: item.title },
    });
  }
  for (const item of seoIdeas.slice(0, 10)) {
    options.push({
      value: `seo:${item.query}`,
      label: `[SEO] ${item.query}`,
      meta: {
        categoryHint: "performance",
        seoContext: `${item.query}: ${item.recommendation}`,
        backlogItem: item.query,
      },
    });
  }
  options.push({
    value: "manual:custom",
    label: "Custom idea (you will type it)",
    meta: {},
  });

  const picked = await promptChoice(
    "Choose an article idea",
    options.map((o) => ({ value: o.value, label: o.label })),
  );

  if (picked === "manual:custom") {
    const rl = await import("node:readline/promises").then((m) =>
      m.createInterface({ input: process.stdin, output: process.stdout }),
    );
    const custom = await rl.question("Enter your article idea: ");
    rl.close();
    return { idea: custom.trim(), backlogItem: custom.trim() };
  }

  const option = options.find((o) => o.value === picked)!;
  const idea = picked.replace(/^(backlog|seo):/, "");
  return { idea, ...option.meta, backlogItem: option.meta.backlogItem ?? idea };
}

async function main(): Promise<void> {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    printHelp();
    return;
  }

  const { idea, categoryHint, seoContext, backlogItem } = await resolveIdea(args);
  if (!idea?.trim()) throw new Error("No article idea provided.");

  console.log(`\nGenerating draft for: ${idea}`);
  if (seoContext) console.log("Including Search Console context.");

  const [systemPrompt, articlesTs] = await Promise.all([
    loadSystemPrompt(),
    fs.readFile(ARTICLES_TS_PATH, "utf8"),
  ]);

  const draft = await generateDraftWithAi({
    systemPrompt,
    idea,
    categoryHint,
    seoContext,
    existingArticlePaths: listExistingArticlePaths(articlesTs),
  });

  draft.backlogItem = backlogItem;
  draft.source = seoContext ? "search-console" : backlogItem ? "backlog" : "manual";
  draft.status = "draft";
  draft.notes = [
    ...(draft.notes ?? []),
    "Review before approve. Add hero image to public/articles/ before publishing.",
    `Suggested image file: public/articles/${draft.imageFilename.replace(/\.jpg$/i, "")}.jpg`,
  ];

  const outPath = await saveDraft(draft);

  console.log(`\nDraft saved: ${outPath}`);
  console.log(`Slug: ${draft.slug}`);
  console.log(`Category: ${draft.category}`);
  console.log(`Meta title: ${draft.metaTitle}`);
  console.log(`\nNext steps:`);
  console.log(`  1. Review and edit ${outPath}`);
  console.log(`  2. Create hero image: public/articles/${draft.imageFilename.replace(/\.jpg$/i, "")}.jpg`);
  console.log(`  3. npm run article:approve -- ${draft.slug}`);
  console.log(`  4. npm run build`);
  console.log(`  5. Commit and push when ready (not automatic)`);
}

main().catch((err) => {
  console.error("generate-article-draft failed:", err instanceof Error ? err.message : err);
  process.exitCode = 1;
});
