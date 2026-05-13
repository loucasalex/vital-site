import Link from "next/link";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: { href: string; label: string };
  size?: "default" | "large";
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  size = "default",
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {eyebrow && (
          <span className="text-xs uppercase tracking-[0.22em] text-cream-muted">
            {eyebrow}
          </span>
        )}
        <h2
          className={[
            "text-balance font-medium tracking-[-0.025em] text-cream",
            eyebrow ? "mt-4" : "",
            size === "large"
              ? "text-4xl md:text-6xl"
              : "text-3xl md:text-5xl",
          ].join(" ")}
        >
          {title}
        </h2>
        {description && (
          <p className="mt-4 max-w-xl text-base text-cream-muted md:text-lg">
            {description}
          </p>
        )}
      </div>
      {action && (
        <Link
          href={action.href}
          className="group inline-flex items-center gap-2 self-start rounded-full border border-ink-line bg-ink-elevated px-4 py-2 text-sm text-cream transition-colors hover:border-ink-line-strong hover:bg-ink-soft md:self-end"
        >
          {action.label}
          <span
            aria-hidden
            className="inline-block transition-transform duration-300 group-hover:translate-x-0.5"
          >
            →
          </span>
        </Link>
      )}
    </div>
  );
}
