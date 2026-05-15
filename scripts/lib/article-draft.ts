import type { CategorySlug } from "../../src/data/categories";

export type TextSegment = { text: string; href?: string };

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "paragraph"; segments: TextSegment[] }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "list"; items: string[] }
  | { type: "ordered-list"; items: string[] }
  | { type: "callout"; text: string }
  | { type: "quote"; text: string; cite?: string };

export type SuggestedLink = {
  title: string;
  href: string;
  reason?: string;
};

export type ArticleDraft = {
  status: "draft" | "approved";
  generatedAt: string;
  source: "backlog" | "search-console" | "manual";
  backlogItem?: string;
  title: string;
  slug: string;
  category: CategorySlug;
  excerpt: string;
  metaTitle: string;
  metaDescription: string;
  readTime: string;
  imageAlt: string;
  imageFilename: string;
  cover?: string;
  suggestedHeroImagePrompt: string;
  suggestedInternalLinks: SuggestedLink[];
  content: ContentBlock[];
  notes?: string[];
};

export const CATEGORY_SLUGS: CategorySlug[] = [
  "training",
  "recovery",
  "nutrition",
  "lifestyle",
  "performance",
];

export const DEFAULT_COVERS: Record<CategorySlug, string> = {
  training:
    "radial-gradient(120% 80% at 0% 0%, #1d3a2e 0%, transparent 60%), radial-gradient(120% 80% at 100% 100%, #0a1612 0%, transparent 60%), linear-gradient(135deg, #0f1f1a 0%, #050707 100%)",
  recovery:
    "radial-gradient(90% 70% at 0% 0%, #1a2840 0%, transparent 55%), radial-gradient(70% 55% at 100% 100%, #121820 0%, transparent 55%), linear-gradient(150deg, #141a24 0%, #050707 100%)",
  nutrition:
    "radial-gradient(80% 60% at 20% 100%, #3a2a18 0%, transparent 60%), linear-gradient(135deg, #1f1610 0%, #0a0604 100%)",
  lifestyle:
    "radial-gradient(80% 60% at 100% 0%, #2d2418 0%, transparent 60%), radial-gradient(70% 50% at 0% 100%, #1a1610 0%, transparent 60%), linear-gradient(135deg, #1d1812 0%, #07050a 100%)",
  performance:
    "radial-gradient(80% 60% at 50% 0%, rgba(245, 241, 232, 0.12) 0%, transparent 65%), radial-gradient(70% 50% at 0% 100%, #1a2540 0%, transparent 60%), linear-gradient(180deg, #131316 0%, #07070a 100%)",
};

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function defaultImageFilename(category: CategorySlug, slug: string): string {
  const short = slug.replace(new RegExp(`^${category}-`), "").slice(0, 40);
  return `${category}-${short || slug}`.replace(/--+/g, "-");
}

export function isCategorySlug(value: string): value is CategorySlug {
  return (CATEGORY_SLUGS as string[]).includes(value);
}

export function validateDraft(raw: unknown): ArticleDraft {
  if (!raw || typeof raw !== "object") {
    throw new Error("Draft must be a JSON object.");
  }
  const d = raw as Record<string, unknown>;
  const required = [
    "title",
    "slug",
    "category",
    "excerpt",
    "metaTitle",
    "metaDescription",
    "readTime",
    "imageAlt",
    "content",
  ] as const;

  for (const key of required) {
    if (typeof d[key] !== "string" && key !== "content") {
      throw new Error(`Draft missing or invalid field: ${key}`);
    }
  }
  if (!Array.isArray(d.content) || d.content.length === 0) {
    throw new Error("Draft content must be a non-empty array.");
  }
  if (!isCategorySlug(String(d.category))) {
    throw new Error(`Invalid category: ${d.category}`);
  }

  return {
    status: d.status === "approved" ? "approved" : "draft",
    generatedAt: typeof d.generatedAt === "string" ? d.generatedAt : new Date().toISOString(),
    source:
      d.source === "search-console" || d.source === "manual" || d.source === "backlog"
        ? d.source
        : "manual",
    backlogItem: typeof d.backlogItem === "string" ? d.backlogItem : undefined,
    title: String(d.title),
    slug: slugify(String(d.slug)),
    category: d.category as CategorySlug,
    excerpt: String(d.excerpt),
    metaTitle: String(d.metaTitle),
    metaDescription: String(d.metaDescription),
    readTime: String(d.readTime),
    imageAlt: String(d.imageAlt),
    imageFilename:
      typeof d.imageFilename === "string"
        ? d.imageFilename
        : defaultImageFilename(d.category as CategorySlug, slugify(String(d.slug))),
    cover: typeof d.cover === "string" ? d.cover : undefined,
    suggestedHeroImagePrompt: String(d.suggestedHeroImagePrompt ?? ""),
    suggestedInternalLinks: Array.isArray(d.suggestedInternalLinks)
      ? (d.suggestedInternalLinks as SuggestedLink[])
      : [],
    content: d.content as ContentBlock[],
    notes: Array.isArray(d.notes) ? (d.notes as string[]) : undefined,
  };
}
