import Link from "next/link";

import type { Category } from "@/data/categories";

type CategoryCardProps = {
  category: Category;
  className?: string;
};

export function CategoryCard({ category, className }: CategoryCardProps) {
  return (
    <Link
      href={`/${category.slug}`}
      className={[
        "group relative isolate flex min-h-[260px] flex-col justify-between overflow-hidden rounded-2xl border border-ink-line bg-ink p-7 transition-all duration-500 hover:-translate-y-0.5 hover:border-ink-line-strong md:p-9",
        className ?? "",
      ].join(" ")}
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-90 transition-opacity duration-700 group-hover:opacity-100"
        style={{ background: category.gradient }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full opacity-30 blur-3xl transition-opacity duration-700 group-hover:opacity-60"
        style={{ background: category.accent }}
      />

      <div className="flex items-center justify-between text-cream-muted">
        <span className="font-mono text-xs tracking-widest">
          {category.index} ·
        </span>
        <span className="text-xs uppercase tracking-[0.18em]">
          {category.tag}
        </span>
      </div>

      <div className="mt-12 flex flex-col gap-4">
        <h3 className="text-balance text-3xl font-medium tracking-[-0.02em] text-cream md:text-4xl">
          {category.name}
        </h3>
        <p className="max-w-sm text-sm text-cream-muted md:text-base">
          {category.description}
        </p>
        <div className="mt-3 inline-flex items-center gap-2 text-sm text-cream">
          Explore
          <span
            aria-hidden
            className="inline-block transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </div>
      </div>
    </Link>
  );
}
