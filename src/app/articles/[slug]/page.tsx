import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArticleCard } from "@/components/ArticleCard";
import { ArticleContent } from "@/components/ArticleContent";
import { Footer } from "@/components/Footer";
import { MedicalDisclaimer } from "@/components/MedicalDisclaimer";
import { Navbar } from "@/components/Navbar";
import { SectionHeader } from "@/components/SectionHeader";
import {
  ARTICLES,
  formatPublishedAt,
  getArticleBySlug,
  getRelatedArticles,
} from "@/data/articles";
import {
  getCategoryAccent,
  getCategoryBySlug,
  getCategoryLabel,
} from "@/data/categories";

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article not found",
    };
  }

  const cleanTitle = article.title.replace(/\.$/, "");

  return {
    title: cleanTitle,
    description: article.description,
    alternates: { canonical: `/articles/${article.slug}` },
    openGraph: {
      title: cleanTitle,
      description: article.description,
      type: "article",
      url: `/articles/${article.slug}`,
      publishedTime: article.publishedAt,
      authors: [article.author],
      tags: [getCategoryLabel(article.category)],
      images: [
        {
          url: article.image,
          alt: article.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: cleanTitle,
      description: article.description,
      images: [article.image],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const category = getCategoryBySlug(article.category);
  const accent = getCategoryAccent(article.category);
  const related = getRelatedArticles(article.slug, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title.replace(/\.$/, ""),
    description: article.description,
    image: [article.image],
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    author: [{ "@type": "Organization", name: article.author }],
    publisher: {
      "@type": "Organization",
      name: "Vital",
    },
    articleSection: getCategoryLabel(article.category),
    mainEntityOfPage: `/articles/${article.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="relative">
        {/* Hero */}
        <section className="relative isolate overflow-hidden pt-32 pb-12 md:pt-44 md:pb-16">
          <div aria-hidden className="absolute inset-0 -z-10 bg-aurora" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-grid-faint" />

          <div className="mx-auto max-w-5xl px-6 lg:px-10">
            <div className="flex flex-col gap-8">
              <Link
                href={category ? `/${category.slug}` : "/#featured"}
                className="inline-flex w-fit items-center gap-2 text-sm text-cream-muted transition-colors hover:text-cream"
              >
                <span aria-hidden>←</span>
                Back to {category ? category.name : "all guides"}
              </Link>

              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-cream/15 bg-ink-elevated/70 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-cream backdrop-blur-md">
                  <span
                    aria-hidden
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ background: accent }}
                  />
                  {getCategoryLabel(article.category)}
                </span>
                <span className="text-xs uppercase tracking-[0.18em] text-cream-muted">
                  {article.readTime}
                </span>
                <span
                  aria-hidden
                  className="h-1 w-1 rounded-full bg-cream-dim"
                />
                <time
                  dateTime={article.publishedAt}
                  className="text-xs uppercase tracking-[0.18em] text-cream-muted"
                >
                  {formatPublishedAt(article.publishedAt)}
                </time>
              </div>

              <h1 className="text-balance text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-cream sm:text-5xl md:text-6xl lg:text-[68px]">
                {article.title}
              </h1>

              <p className="max-w-2xl text-pretty text-lg leading-relaxed text-cream-muted md:text-xl">
                {article.excerpt}
              </p>

              <div className="flex items-center gap-3 pt-2 text-sm text-cream-dim">
                <span className="text-cream">{article.author}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Cover art */}
        <section className="relative">
          <div className="mx-auto max-w-5xl px-6 lg:px-10">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-ink-line md:aspect-[16/7]">
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                priority
                className="object-cover"
              />
              <div aria-hidden className="absolute inset-0 cover-veil" />
              <div aria-hidden className="absolute inset-0 cover-vignette" />
              <div aria-hidden className="grain-overlay absolute inset-0" />
              <div
                aria-hidden
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-25 blur-3xl"
                style={{ background: accent }}
              />
            </div>
          </div>
        </section>

        {/* Body */}
        <article className="relative py-20 md:py-28">
          <div className="mx-auto flex max-w-3xl flex-col px-6 lg:px-0">
            <ArticleContent blocks={article.content} />
          </div>

          {/* Medical disclaimer */}
          <div className="mx-auto mt-12 max-w-3xl px-6 lg:px-0">
            <MedicalDisclaimer />
          </div>

          {/* Article footer: meta strip + category link */}
          <div className="mx-auto mt-12 max-w-3xl border-t border-ink-line px-6 pt-8 lg:px-0">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="text-sm text-cream-muted">
                Filed under{" "}
                <Link
                  href={category ? `/${category.slug}` : "/#categories"}
                  className="text-cream underline-offset-4 transition hover:underline"
                >
                  {getCategoryLabel(article.category)}
                </Link>
              </div>
              <div className="text-sm text-cream-dim">
                {article.author} · {formatPublishedAt(article.publishedAt)}
              </div>
            </div>
          </div>
        </article>

        {/* Related */}
        {related.length > 0 && (
          <section className="relative border-t border-ink-line bg-ink-elevated/40 py-20 md:py-28">
            <div className="mx-auto max-w-7xl px-6 lg:px-10">
              <SectionHeader
                eyebrow="Keep reading"
                title="More practical guides."
                action={{ href: "/#featured", label: "View all guides" }}
              />
              <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
                {related.map((a) => (
                  <ArticleCard key={a.slug} article={a} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
