import Image from "next/image";
import Link from "next/link";

import {
  formatPublishedAt,
  getArticlePath,
  type Article,
} from "@/data/articles";
import { getCategoryLabel } from "@/data/categories";

type ArticleCardProps = {
  article: Article;
  variant?: "default" | "compact";
  priority?: boolean;
  showExcerpt?: boolean;
};

export function ArticleCard({
  article,
  variant = "default",
  priority = false,
  showExcerpt = true,
}: ArticleCardProps) {
  if (variant === "compact") {
    return <CompactCard article={article} priority={priority} />;
  }
  return (
    <DefaultCard
      article={article}
      priority={priority}
      showExcerpt={showExcerpt}
    />
  );
}

function DefaultCard({
  article,
  priority,
  showExcerpt,
}: {
  article: Article;
  priority: boolean;
  showExcerpt: boolean;
}) {
  return (
    <Link
      href={getArticlePath(article)}
      className="group flex flex-col gap-5"
    >
      <div className="relative aspect-[5/3] w-full overflow-hidden rounded-2xl border border-ink-line">
        <Image
          src={article.image}
          alt={article.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          priority={priority}
          className="object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-[1.04]"
        />
        <div aria-hidden className="absolute inset-0 cover-veil" />
        <div aria-hidden className="grain-overlay absolute inset-0 opacity-70" />
        <div className="absolute left-4 top-4 z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-ink/40 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-cream backdrop-blur-md">
            {getCategoryLabel(article.category)}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-balance text-xl font-medium tracking-[-0.015em] text-cream transition-colors group-hover:text-cream-soft md:text-2xl">
          {article.title}
        </h3>
        {showExcerpt && (
          <p className="line-clamp-2 text-sm text-cream-muted md:text-base">
            {article.excerpt}
          </p>
        )}
        <ArticleMeta article={article} />
      </div>
    </Link>
  );
}

function CompactCard({
  article,
  priority,
}: {
  article: Article;
  priority: boolean;
}) {
  return (
    <Link
      href={getArticlePath(article)}
      className="group flex items-start gap-5 border-t border-ink-line pt-10 first:border-t-0 first:pt-0"
    >
      <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl border border-ink-line sm:h-32 sm:w-32">
        <Image
          src={article.image}
          alt={article.imageAlt}
          fill
          sizes="128px"
          priority={priority}
          className="object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-[1.06]"
        />
        <div aria-hidden className="absolute inset-0 cover-veil" />
        <div
          aria-hidden
          className="grain-overlay absolute inset-0 opacity-60"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2">
        <span className="text-[11px] uppercase tracking-[0.2em] text-cream-muted">
          {getCategoryLabel(article.category)}
        </span>
        <h3 className="text-balance text-lg font-medium tracking-[-0.015em] text-cream transition-colors group-hover:text-cream-soft md:text-xl">
          {article.title}
        </h3>
        <p className="line-clamp-2 text-sm text-cream-muted">
          {article.excerpt}
        </p>
        <div className="mt-1 text-xs text-cream-dim">
          {article.author} · {article.readTime}
        </div>
      </div>
    </Link>
  );
}

export function ArticleMeta({ article }: { article: Article }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs text-cream-dim md:text-sm">
      <span className="text-cream">{article.author}</span>
      <Dot />
      <span>{article.readTime}</span>
      <Dot />
      <time dateTime={article.publishedAt}>
        {formatPublishedAt(article.publishedAt)}
      </time>
    </div>
  );
}

function Dot() {
  return <span aria-hidden className="h-1 w-1 rounded-full bg-cream-dim" />;
}
