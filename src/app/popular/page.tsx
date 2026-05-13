import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import {
  formatPublishedAt,
  getArticlePath,
  getPopularArticles,
  type Article,
} from "@/data/articles";
import { getCategoryAccent, getCategoryLabel } from "@/data/categories";

const POPULAR_INTRO =
  "The best starting points on Vital. Practical guides across training, recovery, nutrition, lifestyle and performance.";

export const metadata: Metadata = {
  title: "Popular reads",
  description: POPULAR_INTRO,
  alternates: { canonical: "/popular" },
  openGraph: {
    title: "Popular reads",
    description: POPULAR_INTRO,
    type: "website",
    url: "/popular",
  },
  twitter: {
    card: "summary_large_image",
    title: "Popular reads",
    description: POPULAR_INTRO,
  },
};

export default function PopularPage() {
  const articles = getPopularArticles();

  return (
    <>
      <Navbar />
      <main className="relative">
        {/* Hero */}
        <section className="relative isolate overflow-hidden pt-32 pb-12 md:pt-44 md:pb-16">
          <div aria-hidden className="absolute inset-0 -z-10 bg-aurora" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-grid-faint" />

          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex flex-col gap-7">
              <span className="text-xs uppercase tracking-[0.22em] text-cream-muted">
                The Index
              </span>

              <h1 className="text-balance text-5xl font-medium leading-[0.98] tracking-[-0.035em] text-cream sm:text-6xl md:text-7xl lg:text-[88px]">
                Popular{" "}
                <span className="font-display italic text-cream-soft">
                  reads
                </span>
                .
              </h1>

              <p className="max-w-2xl text-pretty text-lg leading-relaxed text-cream-muted md:text-xl">
                {POPULAR_INTRO}
              </p>

              <p className="text-xs uppercase tracking-[0.18em] text-cream-dim">
                {articles.length} guide{articles.length === 1 ? "" : "s"} ·
                Curated by the editors
              </p>
            </div>
          </div>
        </section>

        {/* Ranked list */}
        <section className="relative py-16 md:py-24">
          <div className="mx-auto max-w-5xl px-6 lg:px-10">
            <ol className="flex flex-col">
              {articles.map((article, index) => (
                <li key={article.slug}>
                  <RankedArticleRow article={article} rank={index + 1} />
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Browse all topics tail CTA */}
        <section className="relative border-t border-ink-line bg-ink-elevated/30 py-20 md:py-24">
          <div className="mx-auto flex max-w-5xl flex-col items-start gap-6 px-6 md:flex-row md:items-center md:justify-between lg:px-10">
            <div className="flex max-w-xl flex-col gap-3">
              <span className="text-xs uppercase tracking-[0.22em] text-cream-muted">
                Keep exploring
              </span>
              <h2 className="text-balance text-2xl font-medium tracking-[-0.02em] text-cream md:text-3xl">
                Five quiet topics, organised the way you would actually look.
              </h2>
            </div>
            <Link
              href="/#categories"
              className="group inline-flex items-center gap-2 rounded-full border border-ink-line-strong bg-ink-elevated px-5 py-3 text-sm text-cream transition-colors hover:bg-ink-soft"
            >
              Browse topics
              <span
                aria-hidden
                className="inline-block transition-transform duration-300 group-hover:translate-x-0.5"
              >
                →
              </span>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

type RankedArticleRowProps = {
  article: Article;
  rank: number;
};

function RankedArticleRow({ article, rank }: RankedArticleRowProps) {
  const rankLabel = String(rank).padStart(2, "0");
  const accent = getCategoryAccent(article.category);

  return (
    <Link
      href={getArticlePath(article)}
      className="group relative grid grid-cols-[auto_1fr] items-start gap-x-6 gap-y-5 border-t border-ink-line py-10 transition-colors first:border-t-0 first:pt-0 hover:border-ink-line-strong md:grid-cols-[auto_1fr_minmax(0,260px)] md:gap-x-10 md:py-12"
    >
      {/* Rank index */}
      <div className="flex flex-col items-start gap-3">
        <span
          aria-hidden
          className="h-[10px] w-[10px] translate-y-[2px] rounded-full"
          style={{ background: accent }}
        />
        <span
          aria-hidden
          className="font-mono text-3xl tracking-tight text-cream-muted transition-colors group-hover:text-cream md:text-4xl"
        >
          {rankLabel}
        </span>
      </div>

      {/* Content */}
      <div className="flex min-w-0 flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-cream-muted">
          <span className="text-cream">
            {getCategoryLabel(article.category)}
          </span>
          <span
            aria-hidden
            className="h-1 w-1 rounded-full bg-cream-dim"
          />
          <span>{article.readTime}</span>
        </div>

        <h2 className="text-balance text-2xl font-medium leading-[1.12] tracking-[-0.02em] text-cream transition-colors group-hover:text-cream-soft md:text-3xl lg:text-[34px]">
          {article.title}
        </h2>

        <p className="max-w-2xl text-pretty text-sm leading-relaxed text-cream-muted md:text-base">
          {article.excerpt}
        </p>

        <div className="flex flex-wrap items-center gap-2 text-xs text-cream-dim">
          <span className="text-cream">{article.author}</span>
          <span aria-hidden className="h-1 w-1 rounded-full bg-cream-dim" />
          <time dateTime={article.publishedAt}>
            {formatPublishedAt(article.publishedAt)}
          </time>
        </div>
      </div>

      {/* Thumbnail */}
      <div className="relative col-span-full mt-2 aspect-[16/10] w-full overflow-hidden rounded-xl border border-ink-line md:col-span-1 md:mt-0 md:aspect-[5/4]">
        <Image
          src={article.image}
          alt={article.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 260px"
          className="object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-[1.04]"
        />
        <div aria-hidden className="absolute inset-0 cover-veil" />
        <div aria-hidden className="grain-overlay absolute inset-0 opacity-60" />
      </div>
    </Link>
  );
}
