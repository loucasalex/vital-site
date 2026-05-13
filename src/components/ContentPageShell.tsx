import type { ReactNode } from "react";

import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

type ContentPageShellProps = {
  eyebrow?: string;
  title: string;
  lead?: string;
  children: ReactNode;
};

export function ContentPageShell({
  eyebrow,
  title,
  lead,
  children,
}: ContentPageShellProps) {
  return (
    <>
      <Navbar />
      <main className="relative">
        <section className="relative isolate overflow-hidden pt-32 pb-12 md:pt-44 md:pb-16">
          <div aria-hidden className="absolute inset-0 -z-10 bg-aurora" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-grid-faint" />

          <div className="mx-auto max-w-3xl px-6 lg:px-10">
            <div className="flex flex-col gap-7">
              {eyebrow && (
                <span className="text-xs uppercase tracking-[0.22em] text-cream-muted">
                  {eyebrow}
                </span>
              )}

              <h1 className="text-balance text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-cream sm:text-5xl md:text-6xl">
                {title}
              </h1>

              {lead && (
                <p className="max-w-2xl text-pretty text-lg leading-relaxed text-cream-muted md:text-xl">
                  {lead}
                </p>
              )}
            </div>
          </div>
        </section>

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
