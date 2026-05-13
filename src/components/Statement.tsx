import Link from "next/link";

export function Statement() {
  return (
    <section id="about" className="relative py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="relative isolate overflow-hidden rounded-3xl border border-cream/10 bg-cream px-8 py-20 text-ink md:px-16 md:py-28">
          <div
            aria-hidden
            className="absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(60% 80% at 100% 0%, rgba(199, 255, 122, 0.35) 0%, transparent 60%), radial-gradient(50% 60% at 0% 100%, rgba(255, 157, 107, 0.25) 0%, transparent 60%), linear-gradient(180deg, #f5f1e8 0%, #ece6d6 100%)",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #0a0a0b 1px, transparent 1px), linear-gradient(to bottom, #0a0a0b 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          <div className="flex max-w-3xl flex-col items-start gap-7">
            <span className="text-xs uppercase tracking-[0.22em] text-ink/60">
              About Vital
            </span>

            <h2 className="text-balance text-4xl font-medium leading-[1.05] tracking-[-0.025em] text-ink md:text-6xl">
              Built for people trying to{" "}
              <span className="font-display italic">feel, perform</span> and
              live better.
            </h2>

            <p className="max-w-2xl text-pretty text-lg leading-relaxed text-ink/70 md:text-xl">
              Practical health and performance content focused on training,
              recovery, nutrition and lifestyle. No hype. Just useful
              information that works in real life.
            </p>

            <Link
              href="#featured"
              className="group mt-4 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-cream transition-all duration-300 hover:bg-ink-soft"
            >
              Read articles
              <span
                aria-hidden
                className="inline-block transition-transform duration-300 group-hover:translate-x-0.5"
              >
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
