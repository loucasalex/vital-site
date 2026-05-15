/**
 * Approve a draft and add it to src/data/articles.ts.
 * Does not commit, push, deploy, or generate images automatically.
 *
 * Usage:
 *   npm run article:approve
 *   npm run article:approve -- sleep-debt-explained
 *   npm run article:approve -- sleep-debt-explained --popular
 */

import { promises as fs } from "node:fs";
import path from "node:path";
import { config as loadEnv } from "dotenv";

import { validateDraft, type ArticleDraft } from "./lib/article-draft";
import {
  addSlugToPopularList,
  insertArticleIntoSource,
  serializeArticleForSource,
} from "./lib/article-serialize";
import { markBacklogItemPublished } from "./lib/backlog";
import { promptChoice } from "./lib/cli";

loadEnv({ path: ".env.local" });

const DRAFTS_DIR = path.join("data", "drafts");
const ARTICLES_TS_PATH = path.join("src", "data", "articles.ts");

function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function parseApproveArgs(argv: string[]): {
  slug?: string;
  popular: boolean;
  date?: string;
  help: boolean;
} {
  const result = { slug: undefined as string | undefined, popular: false, date: undefined as string | undefined, help: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") result.help = true;
    if (arg === "--popular") result.popular = true;
    if (arg === "--date") result.date = argv[++i];
    if (!arg.startsWith("-") && !result.slug) result.slug = arg;
  }
  return result;
}

function printHelp(): void {
  console.log(`
Approve a Vital article draft (human gate before publish)

Commands:
  npm run article:approve                  Pick from data/drafts/
  npm run article:approve -- my-slug
  npm run article:approve -- my-slug --popular
  npm run article:approve -- my-slug --date 2026-05-18

Updates src/data/articles.ts only. Does not git commit or deploy.
Add the hero JPG to public/articles/ before running npm run build.
`);
}

async function listDraftFiles(): Promise<string[]> {
  try {
    const files = await fs.readdir(DRAFTS_DIR);
    return files.filter((f) => f.endsWith(".json")).sort();
  } catch {
    return [];
  }
}

async function loadDraft(slug: string): Promise<ArticleDraft> {
  const filePath = path.join(DRAFTS_DIR, `${slug}.json`);
  const raw = await fs.readFile(filePath, "utf8");
  return validateDraft(JSON.parse(raw));
}

async function warnIfImageMissing(draft: ArticleDraft): Promise<void> {
  const filename = `${draft.imageFilename.replace(/\.jpg$/i, "")}.jpg`;
  const imagePath = path.join("public", "articles", filename);
  try {
    await fs.access(imagePath);
  } catch {
    console.warn(
      `\nWarning: hero image not found at ${imagePath}.`,
    );
    console.warn(
      "The article will build but show a broken image until you add the JPG.",
    );
    console.warn(`Prompt: ${draft.suggestedHeroImagePrompt}\n`);
  }
}

async function main(): Promise<void> {
  const args = parseApproveArgs(process.argv.slice(2));
  if (args.help) {
    printHelp();
    return;
  }

  let slug = args.slug;
  if (!slug) {
    const files = await listDraftFiles();
    if (files.length === 0) {
      throw new Error(`No drafts in ${DRAFTS_DIR}. Run npm run article:draft first.`);
    }
    slug = await promptChoice(
      "Choose a draft to approve",
      files.map((f) => ({
        value: f.replace(/\.json$/, ""),
        label: f,
      })),
    );
  }

  const draft = await loadDraft(slug);
  if (draft.status === "approved") {
    console.warn(`Draft "${slug}" is already marked approved. Proceeding may duplicate in articles.ts.`);
  }

  const articlesSource = await fs.readFile(ARTICLES_TS_PATH, "utf8");
  if (articlesSource.includes(`slug: "${draft.slug}"`)) {
    throw new Error(`Article slug "${draft.slug}" already exists in src/data/articles.ts.`);
  }

  await warnIfImageMissing(draft);

  const publishedAt = args.date ?? formatDate(new Date());
  const articleBlock = serializeArticleForSource(draft, {
    publishedAt,
    featured: false,
  });

  let updatedSource = insertArticleIntoSource(articlesSource, articleBlock);

  if (args.popular) {
    const { updated, changed } = addSlugToPopularList(updatedSource, draft.slug);
    updatedSource = updated;
    if (changed) console.log(`Added "${draft.slug}" to POPULAR_SLUGS.`);
  }

  await fs.writeFile(ARTICLES_TS_PATH, updatedSource, "utf8");

  draft.status = "approved";
  draft.notes = [
    ...(draft.notes ?? []),
    `Approved into src/data/articles.ts on ${publishedAt}.`,
  ];
  await fs.writeFile(
    path.join(DRAFTS_DIR, `${draft.slug}.json`),
    JSON.stringify(draft, null, 2),
    "utf8",
  );

  if (draft.backlogItem) {
    const files = await markBacklogItemPublished(draft.backlogItem, draft.slug, publishedAt);
    if (files.length > 0) {
      console.log(`Marked backlog item complete in:\n  ${files.join("\n  ")}`);
    }
  }

  console.log(`\nApproved: /${draft.category}/${draft.slug}`);
  console.log(`Updated: ${ARTICLES_TS_PATH}`);
  console.log(`Sitemap and category pages update automatically on next build.`);
  console.log(`\nNext steps (manual):`);
  console.log(`  1. Confirm hero image exists in public/articles/`);
  console.log(`  2. npm run build`);
  console.log(`  3. Review locally, then git commit and push when ready`);
}

main().catch((err) => {
  console.error("approve-draft failed:", err instanceof Error ? err.message : err);
  process.exitCode = 1;
});
