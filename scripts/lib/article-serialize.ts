import type { ArticleDraft, ContentBlock, TextSegment } from "./article-draft";
import { DEFAULT_COVERS } from "./article-draft";

function indentBlock(value: string, spaces: number): string {
  const pad = " ".repeat(spaces);
  return value
    .split("\n")
    .map((line) => (line ? pad + line : line))
    .join("\n");
}

function serializeSegments(segments: TextSegment[], baseIndent: number): string {
  const lines = segments.map((segment) => {
    const parts = [`text: ${JSON.stringify(segment.text)}`];
    if (segment.href) parts.push(`href: ${JSON.stringify(segment.href)}`);
    return `{ ${parts.join(", ")} }`;
  });
  return `segments: [\n${indentBlock(lines.join(",\n"), baseIndent + 2)}\n${" ".repeat(baseIndent)}]`;
}

function serializeContentBlock(block: ContentBlock, baseIndent: number): string {
  const pad = " ".repeat(baseIndent);
  switch (block.type) {
    case "paragraph":
      if ("segments" in block) {
        return `${pad}{\n${pad}  type: "paragraph",\n${pad}  ${serializeSegments(block.segments, baseIndent + 2)},\n${pad}},`;
      }
      return `${pad}{ type: "paragraph", text: ${JSON.stringify(block.text)} },`;
    case "heading":
      return `${pad}{ type: "heading", level: ${block.level}, text: ${JSON.stringify(block.text)} },`;
    case "list":
      return `${pad}{ type: "list", items: ${JSON.stringify(block.items)} },`;
    case "ordered-list":
      return `${pad}{ type: "ordered-list", items: ${JSON.stringify(block.items)} },`;
    case "callout":
      return `${pad}{ type: "callout", text: ${JSON.stringify(block.text)} },`;
    case "quote": {
      const cite = block.cite ? `, cite: ${JSON.stringify(block.cite)}` : "";
      return `${pad}{ type: "quote", text: ${JSON.stringify(block.text)}${cite} },`;
    }
    default:
      return `${pad}{ type: "paragraph", text: "" },`;
  }
}

export type PublishOptions = {
  publishedAt: string;
  featured?: boolean;
};

export function serializeArticleForSource(
  draft: ArticleDraft,
  options: PublishOptions,
): string {
  const cover = draft.cover ?? DEFAULT_COVERS[draft.category];
  const imagePath = `/articles/${draft.imageFilename.replace(/\.jpg$/i, "")}.jpg`;
  const contentBody = draft.content
    .map((block) => serializeContentBlock(block, 6))
    .join("\n");

  return `  {
    slug: ${JSON.stringify(draft.slug)},
    title: ${JSON.stringify(draft.title)},
    category: ${JSON.stringify(draft.category)},
    excerpt: ${JSON.stringify(draft.excerpt)},
    description: ${JSON.stringify(draft.metaDescription)},
    author: "The Vital team",
    publishedAt: ${JSON.stringify(options.publishedAt)},
    readTime: ${JSON.stringify(draft.readTime)},
    featured: ${options.featured ? "true" : "false"},
    cover: ${JSON.stringify(cover)},
    image: ${JSON.stringify(imagePath)},
    imageAlt: ${JSON.stringify(draft.imageAlt)},
    content: [
${contentBody}
    ],
  },`;
}

export function insertArticleIntoSource(
  articlesSource: string,
  articleBlock: string,
): string {
  const marker = "\n];\n\n/**\n * Canonical path";
  const index = articlesSource.indexOf(marker);
  if (index === -1) {
    throw new Error("Could not find ARTICLES array closing marker in src/data/articles.ts");
  }
  return `${articlesSource.slice(0, index)},\n${articleBlock}\n${articlesSource.slice(index)}`;
}

export function addSlugToPopularList(
  articlesSource: string,
  slug: string,
): { updated: string; changed: boolean } {
  if (articlesSource.includes(`"${slug}"`)) {
    const popularMatch = articlesSource.match(
      /const POPULAR_SLUGS: readonly string\[\] = \[([\s\S]*?)\] as const;/,
    );
    if (popularMatch && popularMatch[1].includes(`"${slug}"`)) {
      return { updated: articlesSource, changed: false };
    }
  }

  const re = /(const POPULAR_SLUGS: readonly string\[\] = \[\n)/;
  if (!re.test(articlesSource)) {
    return { updated: articlesSource, changed: false };
  }

  const updated = articlesSource.replace(re, `$1  "${slug}",\n`);
  return { updated, changed: true };
}
