import Link from "next/link";

import { ArticleCard } from "@/components/ArticleCard";
import { FeaturedArticleCard } from "@/components/FeaturedArticleCard";
import { SectionHeader } from "@/components/SectionHeader";
import {
  getAllArticles,
  getFeaturedArticle,
  type Article,
} from "@/data/articles";
import type { CategorySlug } from "@/data/categories";

/**
 * Picks up to `count` side cards, preferring articles in categories
 * different from the featured article so the homepage feature strip
 * always reflects more than one section of the magazine.
 */
function pickDiverseSideCards(
  featured: Article,
  count: number,
): Article[] {
  const candidates = getAllArticles().filter(
    (a) => a.slug !== featured.slug,
  );
  const seen = new Set<CategorySlug>([featured.category]);
  const diverse: Article[] = [];

  for (const article of candidates) {
    if (diverse.length >= count) break;
    if (!seen.has(article.category)) {
      diverse.push(article);
      seen.add(article.category);
    }
  }

  for (const article of candidates) {
    if (diverse.length >= count) break;
    if (!diverse.includes(article)) {
      diverse.push(article);
    }
  }

  return diverse;
}

export function FeaturedArticles() {
  const featured = getFeaturedArticle() ?? getAllArticles()[0];
  if (!featured) {
    return null;
  }
  const sideCards = pickDiverseSideCards(featured, 2);

  return (
    <section id="featured" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="Popular reads"
          title="Practical reading, worth your time."
          description="Our first guides. Short, useful and well-researched."
          action={{ href: "#categories", label: "Browse topics" }}
        />

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 lg:grid-cols-12">
          <FeaturedArticleCard
            article={featured}
            className="lg:col-span-7"
            priority
          />
          <div className="flex flex-col gap-10 lg:col-span-5">
            {sideCards.map((a) => (
              <ArticleCard key={a.slug} article={a} variant="compact" />
            ))}
          </div>
        </div>

        <BrowseTopicsTile />
      </div>
    </section>
  );
}

function BrowseTopicsTile() {
  return (
    <div className="mt-16">
      <Link
        href="#categories"
        className="group flex flex-col items-start justify-between gap-6 rounded-2xl border border-dashed border-ink-line-strong p-7 transition-colors hover:border-cream/40 hover:bg-ink-soft/40 md:flex-row md:items-center md:p-9"
      >
        <div className="flex flex-col gap-3">
          <span className="text-[11px] uppercase tracking-[0.22em] text-cream-muted">
            More guides
          </span>
          <h3 className="text-balance text-xl font-medium tracking-[-0.015em] text-cream md:text-2xl">
            Every guide, organised by what you came here to fix.
          </h3>
        </div>
        <span className="inline-flex items-center gap-2 text-sm text-cream">
          Browse all topics
          <span
            aria-hidden
            className="inline-block transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </span>
      </Link>
    </div>
  );
}

// `Article` is re-exported for any consumers wiring data through this barrel.
export type { Article };
