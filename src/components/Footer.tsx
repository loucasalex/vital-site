import Link from "next/link";

import { CookieSettingsLink } from "@/components/CookieSettingsLink";

const FOOTER_NAV: Array<{ heading: string; links: Array<{ label: string; href: string }> }> = [
  {
    heading: "Topics",
    links: [
      { label: "Training", href: "/training" },
      { label: "Recovery", href: "/recovery" },
      { label: "Nutrition", href: "/nutrition" },
      { label: "Lifestyle", href: "/lifestyle" },
      { label: "Performance", href: "/performance" },
    ],
  },
  {
    heading: "Vital",
    links: [
      { label: "About", href: "/#about" },
      { label: "Editorial standards", href: "/#standards" },
      { label: "Contact", href: "/#contact" },
      { label: "Press", href: "/#press" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-ink-line bg-ink">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ink-line-strong to-transparent"
      />

      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-6">
            <Link href="/" aria-label="Vital, home" className="flex items-center gap-2">
              <span className="relative inline-flex h-2 w-2">
                <span className="absolute inset-0 rounded-full bg-accent/80 animate-pulse-soft" />
                <span className="absolute inset-0 rounded-full bg-accent blur-[6px] opacity-60" />
              </span>
              <span className="font-display text-2xl tracking-tight text-cream">
                Vital
              </span>
            </Link>
            <p className="max-w-sm text-balance text-base text-cream-muted">
              A modern health and performance publication for real people.
              Practical guides without biohacking theatre, influencer noise or
              supplement hype.
            </p>
            <div className="mt-2 flex items-center gap-3">
              {[
                { label: "Instagram", short: "IG", href: "#ig" },
                { label: "Twitter / X", short: "X", href: "#x" },
                { label: "YouTube", short: "YT", href: "#yt" },
                { label: "RSS", short: "RS", href: "#rss" },
              ].map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink-line bg-ink-elevated text-[11px] font-medium text-cream-muted transition-colors hover:border-cream/30 hover:text-cream"
                >
                  {s.short}
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 lg:col-span-5 lg:col-start-8 lg:grid-cols-2">
            {FOOTER_NAV.map((group) => (
              <div key={group.heading} className="flex flex-col gap-4">
                <h4 className="text-xs uppercase tracking-[0.2em] text-cream-muted">
                  {group.heading}
                </h4>
                <ul className="flex flex-col gap-3">
                  {group.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-sm text-cream transition-colors hover:text-cream-soft"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ink-line pt-8 text-xs text-cream-dim md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>© {new Date().getFullYear()} Vital.</span>
            <span aria-hidden className="hidden h-1 w-1 rounded-full bg-cream-dim md:inline-block" />
            <Link href="/privacy" className="transition hover:text-cream">
              Privacy
            </Link>
            <Link href="/terms" className="transition hover:text-cream">
              Terms
            </Link>
            <CookieSettingsLink
              className="transition hover:text-cream"
              label="Cookie settings"
            />
          </div>
          <span className="text-cream-dim">
            Designed and written in three time zones.
          </span>
        </div>
      </div>
    </footer>
  );
}
