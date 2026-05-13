import Link from "next/link";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-24 md:pt-44 md:pb-36">
      <div aria-hidden className="absolute inset-0 -z-10 bg-aurora" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid-faint" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[520px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(245,241,232,0.08),transparent_70%)] blur-2xl"
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-start gap-10">
          <div className="animate-fade-up inline-flex items-center gap-3 rounded-full border border-ink-line bg-ink-elevated/60 px-3 py-1.5 backdrop-blur-sm">
            <span className="relative inline-flex h-1.5 w-1.5">
              <span className="absolute inset-0 rounded-full bg-accent animate-pulse-soft" />
              <span className="absolute inset-0 rounded-full bg-accent blur-[4px] opacity-70" />
            </span>
            <span className="text-xs uppercase tracking-[0.18em] text-cream-muted">
              Issue Nº 01 · A new publication
            </span>
          </div>

          <h1
            className="animate-fade-up text-balance text-5xl font-medium leading-[0.95] tracking-[-0.04em] text-cream sm:text-6xl md:text-7xl lg:text-[88px]"
            style={{ animationDelay: "60ms" }}
          >
            Performance & health
            <br className="hidden sm:block" />{" "}
            <span className="font-display italic text-cream-soft">
              optimisation
            </span>{" "}
            for real life.
          </h1>

          <p
            className="animate-fade-up max-w-2xl text-pretty text-lg leading-relaxed text-cream-muted md:text-xl"
            style={{ animationDelay: "140ms" }}
          >
            Practical guides on training, recovery, nutrition, lifestyle and
            performance, written for real people, not influencers. No
            biohacking theatre, no supplement hype.
          </p>

          <div
            className="animate-fade-up flex flex-wrap items-center gap-3"
            style={{ animationDelay: "220ms" }}
          >
            <Link
              href="#featured"
              className="group inline-flex items-center gap-2 rounded-full bg-cream px-5 py-3 text-sm font-medium text-ink transition-all duration-300 hover:bg-cream-soft"
            >
              Read articles
              <span
                aria-hidden
                className="inline-block transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
            <Link
              href="#categories"
              className="inline-flex items-center gap-2 rounded-full border border-ink-line-strong bg-transparent px-5 py-3 text-sm text-cream transition-colors duration-300 hover:bg-ink-soft"
            >
              Browse topics
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
