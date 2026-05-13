"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Training", href: "/training" },
  { label: "Recovery", href: "/recovery" },
  { label: "Nutrition", href: "/nutrition" },
  { label: "Lifestyle", href: "/lifestyle" },
  { label: "Performance", href: "/performance" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "backdrop-blur-xl bg-ink/70 border-b border-ink-line"
          : "bg-transparent border-b border-transparent",
      ].join(" ")}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link
          href="/"
          aria-label="Vital, home"
          className="group flex items-center gap-2"
        >
          <span className="relative inline-flex h-2 w-2">
            <span className="absolute inset-0 rounded-full bg-accent/80 animate-pulse-soft" />
            <span className="absolute inset-0 rounded-full bg-accent blur-[6px] opacity-60" />
          </span>
          <span className="font-display text-xl tracking-tight text-cream">
            Vital
          </span>
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative text-sm text-cream-muted transition-colors hover:text-cream"
            >
              {link.label}
              <span className="pointer-events-none absolute -bottom-1 left-0 h-px w-0 bg-cream transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <Link
          href="/#featured"
          className="group hidden items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm font-medium text-ink transition-all duration-300 hover:bg-cream-soft md:inline-flex"
        >
          Read articles
          <span
            aria-hidden
            className="inline-block translate-x-0 transition-transform duration-300 group-hover:translate-x-0.5"
          >
            →
          </span>
        </Link>

        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink-line text-cream md:hidden"
        >
          <span className="sr-only">Menu</span>
          <div className="relative h-3 w-4">
            <span
              className={[
                "absolute left-0 top-0 h-px w-4 bg-cream transition-all duration-300",
                open ? "translate-y-[6px] rotate-45" : "",
              ].join(" ")}
            />
            <span
              className={[
                "absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 bg-cream transition-all duration-300",
                open ? "opacity-0" : "opacity-100",
              ].join(" ")}
            />
            <span
              className={[
                "absolute bottom-0 left-0 h-px w-4 bg-cream transition-all duration-300",
                open ? "-translate-y-[6px] -rotate-45" : "",
              ].join(" ")}
            />
          </div>
        </button>
      </div>

      <div
        className={[
          "overflow-hidden border-t border-ink-line bg-ink/95 backdrop-blur-xl transition-[max-height,opacity] duration-500 md:hidden",
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
        ].join(" ")}
      >
        <nav className="flex flex-col gap-1 px-6 py-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-2 text-base text-cream-muted transition-colors hover:bg-ink-soft hover:text-cream"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#featured"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-center rounded-full bg-cream px-4 py-2.5 text-sm font-medium text-ink"
          >
            Read articles
          </Link>
        </nav>
      </div>
    </header>
  );
}
