import Image from "next/image";
import Link from "next/link";

import { ArticleMeta } from "@/components/ArticleCard";
import { getArticlePath, type Article } from "@/data/articles";
import { getCategoryAccent, getCategoryLabel } from "@/data/categories";

type FeaturedArticleCardProps = {
  article: Article;
  priority?: boolean;
  className?: string;
};

export function FeaturedArticleCard({
  article,
  priority = true,
  className,
}: FeaturedArticleCardProps) {
  return (
    <Link
      href={getArticlePath(article)}
      className={[
        "group relative flex flex-col gap-7 overflow-hidden",
        className ?? "",
      ].join(" ")}
    >
      <div className="relative aspect-[5/4] w-full overflow-hidden rounded-2xl border border-ink-line md:aspect-[16/9]">
        <Image
          src={article.image}
          alt={article.imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 60vw"
          priority={priority}
          className="object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.04]"
        />
        <div aria-hidden className="absolute inset-0 cover-veil" />
        <div aria-hidden className="absolute inset-0 cover-vignette" />
        <div aria-hidden className="grain-overlay absolute inset-0" />

        <div className="absolute left-5 top-5 z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-ink/40 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-cream backdrop-blur-md">
            <span
              className="h-1 w-1 rounded-full"
              style={{ background: getCategoryAccent(article.category) }}
            />
            {getCategoryLabel(article.category)}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <h3 className="text-balance text-2xl font-medium tracking-[-0.025em] text-cream transition-colors group-hover:text-cream-soft md:text-[40px] md:leading-[1.05]">
          {article.title}
        </h3>
        <p className="max-w-2xl text-base text-cream-muted md:text-lg">
          {article.excerpt}
        </p>
        <ArticleMeta article={article} />
      </div>
    </Link>
  );
}
