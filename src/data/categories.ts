export type CategorySlug =
  | "training"
  | "recovery"
  | "nutrition"
  | "lifestyle"
  | "performance";

export type Category = {
  slug: CategorySlug;
  name: string;
  description: string;
  longDescription: string;
  tagline: string;
  index: string;
  tag: string;
  accent: string;
  gradient: string;
};

export const CATEGORIES: Category[] = [
  {
    slug: "training",
    name: "Training",
    description:
      "Programming, strength, conditioning. Practical guides on what actually moves the needle.",
    longDescription:
      "Practical guides on training. Programming, strength, conditioning and the small repeatable decisions that move the needle. Written for people who train around real lives, not on top of them.",
    tagline: "How to train, on purpose.",
    index: "01",
    tag: "Updated weekly",
    accent: "#c7ff7a",
    gradient:
      "radial-gradient(80% 60% at 0% 0%, rgba(199, 255, 122, 0.18) 0%, transparent 60%), linear-gradient(160deg, #0f1410 0%, #07080a 100%)",
  },
  {
    slug: "recovery",
    name: "Recovery",
    description:
      "Sleep, stress, deloads and the slow art of doing less. Recovery without supplements.",
    longDescription:
      "Sleep, stress, deloads and the slow art of doing less. Honest guides on the parts of training and life that you cannot grind your way through, and that actually decide how you feel.",
    tagline: "The slow art of doing less.",
    index: "02",
    tag: "Updated weekly",
    accent: "#9bb8ff",
    gradient:
      "radial-gradient(80% 60% at 100% 0%, rgba(155, 184, 255, 0.18) 0%, transparent 60%), linear-gradient(200deg, #0d1018 0%, #06070b 100%)",
  },
  {
    slug: "nutrition",
    name: "Nutrition",
    description:
      "Protein, carbs and honest food guides for when life is not a meal plan.",
    longDescription:
      "Protein, carbs, fat, and honest food guides for when life is not a meal plan. Practical eating for people who train, work, travel and eat with other humans.",
    tagline: "Food that works in real life.",
    index: "03",
    tag: "Updated weekly",
    accent: "#ff9d6b",
    gradient:
      "radial-gradient(80% 60% at 100% 100%, rgba(255, 157, 107, 0.18) 0%, transparent 60%), linear-gradient(140deg, #181210 0%, #08060a 100%)",
  },
  {
    slug: "lifestyle",
    name: "Lifestyle",
    description:
      "Light, walking, alcohol, social load. The daily variables that shape every other metric.",
    longDescription:
      "Light, walking, alcohol, social load and the rest of the unsexy daily variables that quietly shape every other metric you care about. Small habits, real life.",
    tagline: "The daily variables that shape everything.",
    index: "04",
    tag: "Updated weekly",
    accent: "#d8bfa8",
    gradient:
      "radial-gradient(80% 60% at 0% 100%, rgba(216, 191, 168, 0.18) 0%, transparent 60%), linear-gradient(200deg, #14110d 0%, #08070a 100%)",
  },
  {
    slug: "performance",
    name: "Performance",
    description:
      "Testing, tracking and peaking. Translating sports science to a real, working-age body.",
    longDescription:
      "Testing, tracking and peaking. Translating sports science out of the lab and onto a real, working-age body, with the trade-offs honestly named.",
    tagline: "Sports science, translated.",
    index: "05",
    tag: "Updated weekly",
    accent: "#f5f1e8",
    gradient:
      "radial-gradient(80% 60% at 50% 0%, rgba(245, 241, 232, 0.14) 0%, transparent 65%), linear-gradient(180deg, #131316 0%, #07070a 100%)",
  },
];

const CATEGORY_BY_SLUG: Record<CategorySlug, Category> = CATEGORIES.reduce(
  (acc, c) => {
    acc[c.slug] = c;
    return acc;
  },
  {} as Record<CategorySlug, Category>,
);

export function getAllCategories(): Category[] {
  return CATEGORIES;
}

export function getAllCategorySlugs(): CategorySlug[] {
  return CATEGORIES.map((c) => c.slug);
}

export function isCategorySlug(value: string): value is CategorySlug {
  return value in CATEGORY_BY_SLUG;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return isCategorySlug(slug) ? CATEGORY_BY_SLUG[slug] : undefined;
}

export function getCategoryLabel(slug: CategorySlug): string {
  return CATEGORY_BY_SLUG[slug].name;
}

export function getCategoryAccent(slug: CategorySlug): string {
  return CATEGORY_BY_SLUG[slug].accent;
}
