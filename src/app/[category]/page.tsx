import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArticleCard } from "@/components/ArticleCard";
import { FeaturedArticleCard } from "@/components/FeaturedArticleCard";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SectionHeader } from "@/components/SectionHeader";
import { getArticlesByCategory } from "@/data/articles";
import {
  getAllCategorySlugs,
  getCategoryBySlug,
  isCategorySlug,
} from "@/data/categories";

export function generateStaticParams() {
  return getAllCategorySlugs().map((slug) => ({ category: slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return { title: "Topic not found" };
  }

  const title = `${category.name} guides`;
  return {
    title,
    description: category.longDescription,
    alternates: { canonical: `/${category.slug}` },
    openGraph: {
      title: `${title} · Vital`,
      description: category.longDescription,
      type: "website",
      url: `/${category.slug}`,
    },
    twitter: {
      card: "summary",
      title: `${title} · Vital`,
      description: category.longDescription,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;

  if (!isCategorySlug(slug)) {
    notFound();
  }

  const category = getCategoryBySlug(slug)!;
  const articles = getArticlesByCategory(slug);
  const [featured, ...rest] = articles;

  return (
    <>
      <Navbar />
      <main className="relative">
        {/* Category hero */}
        <section className="relative isolate overflow-hidden pt-32 pb-16 md:pt-44 md:pb-20">
          <div aria-hidden className="absolute inset-0 -z-10 bg-aurora" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-grid-faint" />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-32 right-[-10%] -z-10 h-[420px] w-[420px] rounded-full opacity-25 blur-3xl"
            style={{ background: category.accent }}
          />

          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex flex-col gap-8">
              <Link
                href="/#categories"
                className="inline-flex w-fit items-center gap-2 text-sm text-cream-muted transition-colors hover:text-cream"
              >
                <span aria-hidden>←</span>
                All topics
              </Link>

              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-cream/15 bg-ink-elevated/70 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-cream backdrop-blur-md">
                <span className="font-mono text-cream-muted">
                  {category.index}
                </span>
                <span aria-hidden className="text-cream-dim">
                  ·
                </span>
                Topic
              </span>

              <h1 className="text-balance text-5xl font-medium leading-[0.95] tracking-[-0.04em] text-cream sm:text-6xl md:text-7xl lg:text-[88px]">
                {category.name}
              </h1>

              <p className="max-w-2xl text-pretty text-lg leading-relaxed text-cream-muted md:text-xl">
                {category.longDescription}
              </p>

              <div className="text-xs uppercase tracking-[0.22em] text-cream-dim">
                {articles.length > 0
                  ? `${articles.length} ${articles.length === 1 ? "guide" : "guides"}`
                  : "Coming soon"}
              </div>
            </div>
          </div>
        </section>

        {/* Article list */}
        <section className="relative border-t border-ink-line py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            {articles.length === 0 ? (
              <EmptyState categoryName={category.name} />
            ) : articles.length === 1 ? (
              <SingleArticleList article={featured} />
            ) : (
              <MultiArticleList featured={featured} rest={rest} />
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function SingleArticleList({
  article,
}: {
  article: ReturnType<typeof getArticlesByCategory>[number];
}) {
  return (
    <>
      <SectionHeader
        eyebrow="Latest"
        title="The first guide in this topic."
        description="More guides on this topic are on the way. In the meantime, here is where we started."
      />
      <div className="mt-14 grid grid-cols-1 lg:grid-cols-12">
        <FeaturedArticleCard
          article={article}
          className="lg:col-span-8 lg:col-start-3"
          priority
        />
      </div>
    </>
  );
}

function MultiArticleList({
  featured,
  rest,
}: {
  featured: ReturnType<typeof getArticlesByCategory>[number];
  rest: ReturnType<typeof getArticlesByCategory>;
}) {
  return (
    <>
      <SectionHeader
        eyebrow="Latest"
        title="Every guide on this topic."
        description="Sorted by most recent."
      />
      <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 lg:grid-cols-12">
        <FeaturedArticleCard
          article={featured}
          className="lg:col-span-7"
          priority
        />
        <div className="flex flex-col gap-10 lg:col-span-5">
          {rest.slice(0, 2).map((a) => (
            <ArticleCard key={a.slug} article={a} variant="compact" />
          ))}
        </div>
      </div>
      {rest.length > 2 && (
        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {rest.slice(2).map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      )}
    </>
  );
}

function EmptyState({ categoryName }: { categoryName: string }) {
  return (
    <div className="relative isolate overflow-hidden rounded-3xl border border-dashed border-ink-line-strong px-8 py-16 text-center md:px-16 md:py-24">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-5">
        <span className="text-xs uppercase tracking-[0.22em] text-cream-muted">
          In progress
        </span>
        <h2 className="text-balance text-3xl font-medium tracking-[-0.025em] text-cream md:text-4xl">
          We are still writing the {categoryName.toLowerCase()} guides.
        </h2>
        <p className="text-pretty text-base text-cream-muted md:text-lg">
          New guides go up here as they are ready. Browse what we have
          published so far in the meantime.
        </p>
        <Link
          href="/#featured"
          className="group mt-2 inline-flex items-center gap-2 rounded-full bg-cream px-5 py-3 text-sm font-medium text-ink transition-all duration-300 hover:bg-cream-soft"
        >
          View all guides
          <span
            aria-hidden
            className="inline-block transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </Link>
      </div>
    </div>
  );
}
