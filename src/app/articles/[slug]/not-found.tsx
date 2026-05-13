import Link from "next/link";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="relative flex min-h-[60vh] items-center justify-center pt-32 pb-24 md:pt-44">
        <div className="mx-auto flex max-w-2xl flex-col items-start gap-6 px-6 lg:px-10">
          <span className="text-xs uppercase tracking-[0.22em] text-cream-muted">
            404
          </span>
          <h1 className="text-balance text-4xl font-medium tracking-[-0.025em] text-cream md:text-5xl">
            We could not find that guide.
          </h1>
          <p className="text-pretty text-lg text-cream-muted md:text-xl">
            The article you are looking for may have moved or never existed.
            Browse our current guides instead.
          </p>
          <Link
            href="/#featured"
            className="group mt-2 inline-flex items-center gap-2 rounded-full bg-cream px-5 py-3 text-sm font-medium text-ink transition-all duration-300 hover:bg-cream-soft"
          >
            View all guides
            <span
              aria-hidden
              className="inline-block transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
