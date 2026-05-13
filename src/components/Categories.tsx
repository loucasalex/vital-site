import { CategoryCard } from "@/components/CategoryCard";
import { getAllCategories } from "@/data/categories";

export function Categories() {
  const categories = getAllCategories();

  return (
    <section
      id="categories"
      className="relative border-y border-ink-line bg-ink-elevated/40 py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.22em] text-cream-muted">
              Five rooms
            </span>
            <h2 className="mt-4 text-balance text-3xl font-medium tracking-[-0.025em] text-cream md:text-5xl">
              Everything we write,
              <br className="hidden sm:block" /> organised honestly.
            </h2>
          </div>
          <p className="max-w-md text-base text-cream-muted md:text-lg">
            Five quiet categories. No clickbait, no listicles. Pick the one
            that maps to the question you arrived with.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <CategoryCard
              key={c.slug}
              category={c}
              className={i === 0 ? "lg:col-span-2 lg:row-span-1" : ""}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
