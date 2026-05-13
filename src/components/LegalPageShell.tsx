import Link from "next/link";
import type { ReactNode } from "react";

import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

type LegalPageShellProps = {
  eyebrow?: string;
  title: string;
  lead?: string;
  lastUpdatedISO: string;
  lastUpdatedLabel: string;
  children: ReactNode;
};

export function LegalPageShell({
  eyebrow = "Legal",
  title,
  lead,
  lastUpdatedISO,
  lastUpdatedLabel,
  children,
}: LegalPageShellProps) {
  return (
    <>
      <Navbar />
      <main className="relative">
        {/* Hero */}
        <section className="relative isolate overflow-hidden pt-32 pb-12 md:pt-44 md:pb-16">
          <div aria-hidden className="absolute inset-0 -z-10 bg-aurora" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-grid-faint" />

          <div className="mx-auto max-w-3xl px-6 lg:px-10">
            <div className="flex flex-col gap-7">
              <Link
                href="/"
                className="inline-flex w-fit items-center gap-2 text-sm text-cream-muted transition-colors hover:text-cream"
              >
                <span aria-hidden>←</span>
                Back home
              </Link>

              <span className="text-xs uppercase tracking-[0.22em] text-cream-muted">
                {eyebrow}
              </span>

              <h1 className="text-balance text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-cream sm:text-5xl md:text-6xl">
                {title}
              </h1>

              {lead && (
                <p className="max-w-2xl text-pretty text-lg leading-relaxed text-cream-muted md:text-xl">
                  {lead}
                </p>
              )}

              <p className="text-xs uppercase tracking-[0.18em] text-cream-dim">
                Last updated{" "}
                <time dateTime={lastUpdatedISO} className="text-cream-muted">
                  {lastUpdatedLabel}
                </time>
              </p>
            </div>
          </div>
        </section>

        {/* Body */}
        <article className="relative py-16 md:py-24">
          <div className="legal-prose mx-auto max-w-3xl px-6 lg:px-10">
            {children}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
