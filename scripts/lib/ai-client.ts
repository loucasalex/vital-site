import type { ArticleDraft, ContentBlock } from "./article-draft";
import { validateDraft } from "./article-draft";

type GenerateDraftInput = {
  systemPrompt: string;
  idea: string;
  categoryHint?: string;
  existingArticlePaths: string[];
  seoContext?: string;
};

function extractJson(text: string): unknown {
  const trimmed = text.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const body = fenced ? fenced[1].trim() : trimmed;
  return JSON.parse(body);
}

export async function generateDraftWithAi(input: GenerateDraftInput): Promise<ArticleDraft> {
  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error(
      "Missing OPENAI_API_KEY in .env.local. Add your key to generate drafts with AI.",
    );
  }

  const model = process.env.OPENAI_MODEL?.trim() || "gpt-4o-mini";

  const userPrompt = `Create a Vital article draft as JSON only (no markdown fences in your reply).

Article idea:
${input.idea}

${input.categoryHint ? `Suggested category: ${input.categoryHint}\n` : ""}
${input.seoContext ? `Search Console context:\n${input.seoContext}\n` : ""}

Existing articles you may link to internally (use these paths in paragraph segments):
${input.existingArticlePaths.join("\n")}

Return JSON matching this schema:
{
  "title": "string, ends with a period, Vital editorial style",
  "slug": "kebab-case-url-slug",
  "category": "training|recovery|nutrition|lifestyle|performance",
  "excerpt": "1-2 sentences for cards",
  "metaTitle": "SEO title, under 60 chars if possible",
  "metaDescription": "SEO meta description, 140-160 chars",
  "readTime": "e.g. 8 min read",
  "imageAlt": "accessible hero image description",
  "imageFilename": "e.g. recovery-sleep-debt without extension",
  "cover": "optional CSS gradient string matching category mood",
  "suggestedHeroImagePrompt": "detailed prompt for editorial hero image",
  "suggestedInternalLinks": [{ "title": "...", "href": "/category/slug", "reason": "..." }],
  "content": [
    { "type": "paragraph", "text": "..." },
    { "type": "paragraph", "segments": [{ "text": "..." }, { "text": "link text", "href": "/path" }, { "text": "..." }] },
    { "type": "heading", "level": 2, "text": "..." },
    { "type": "heading", "level": 3, "text": "..." },
    { "type": "list", "items": ["..."] },
    { "type": "ordered-list", "items": ["..."] },
    { "type": "callout", "text": "..." }
  ],
  "notes": ["optional reviewer notes"]
}

Requirements:
- At least 8 content blocks including multiple H2 sections
- Include 2-4 internal links via paragraph segments where natural
- Include a medical disclaimer paragraph when health advice warrants it
- Anti-hype, calm, evidence-aware tone
- British English spelling
- Never use em dashes or en dashes; use commas or periods instead`;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      temperature: 0.7,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: input.systemPrompt },
        { role: "user", content: userPrompt },
      ],
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`OpenAI API error (${response.status}): ${errText}`);
  }

  const json = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const content = json.choices?.[0]?.message?.content;
  if (!content) throw new Error("OpenAI returned an empty response.");

  const parsed = extractJson(content) as Record<string, unknown>;
  const draft = validateDraft({
    ...parsed,
    status: "draft",
    generatedAt: new Date().toISOString(),
    source: input.seoContext ? "search-console" : "backlog",
    backlogItem: input.idea,
  });

  if (!draft.suggestedHeroImagePrompt && parsed.suggestedHeroImagePrompt) {
    draft.suggestedHeroImagePrompt = String(parsed.suggestedHeroImagePrompt);
  }

  return draft;
}

export function listExistingArticlePaths(articlesTs: string): string[] {
  const paths: string[] = [];
  const re = /slug:\s*"([^"]+)"[\s\S]*?category:\s*"([^"]+)"/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(articlesTs)) !== null) {
    paths.push(`/${match[2]}/${match[1]}`);
  }
  return paths;
}

export function countWords(content: ContentBlock[]): number {
  const texts: string[] = [];
  for (const block of content) {
    if (block.type === "paragraph" && "text" in block) texts.push(block.text);
    if (block.type === "paragraph" && "segments" in block) {
      texts.push(...block.segments.map((s) => s.text));
    }
    if (block.type === "heading") texts.push(block.text);
    if (block.type === "list" || block.type === "ordered-list") texts.push(...block.items);
    if (block.type === "callout") texts.push(block.text);
    if (block.type === "quote") texts.push(block.text);
  }
  return texts.join(" ").split(/\s+/).filter(Boolean).length;
}
