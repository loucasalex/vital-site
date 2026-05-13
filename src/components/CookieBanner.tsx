"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "vital-cookie-consent";
const GA_ID = "G-058ZZ72VSB";
const OPEN_EVENT = "vital:open-cookie-banner";

type Consent = "accepted" | "rejected" | null;

function readConsent(): Consent {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    if (value === "accepted" || value === "rejected") return value;
  } catch {}
  return null;
}

function setGaDisabled(disabled: boolean) {
  if (typeof window === "undefined") return;
  (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] =
    disabled;
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const choice = readConsent();
    if (!choice) {
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    const open = () => setVisible(true);
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  const accept = useCallback(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, "accepted");
    } catch {}
    setGaDisabled(false);
    setVisible(false);
  }, []);

  const reject = useCallback(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, "rejected");
    } catch {}
    setGaDisabled(true);
    setVisible(false);
  }, []);

  if (!mounted || !visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie notice"
      className="animate-fade-up fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-3xl rounded-2xl border border-ink-line-strong bg-ink-elevated/90 px-5 py-4 shadow-elevated backdrop-blur-xl sm:inset-x-6 md:bottom-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <p className="text-sm leading-relaxed text-cream-muted">
          We use cookies for anonymous analytics, so we can see which guides
          people actually read. No advertising, no tracking across other sites.
          Details in our{" "}
          <Link
            href="/privacy"
            className="text-cream underline-offset-4 transition hover:underline"
          >
            privacy policy
          </Link>
          .
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={reject}
            className="inline-flex items-center justify-center rounded-full border border-ink-line-strong px-4 py-2 text-sm text-cream transition-colors hover:bg-ink-soft"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={accept}
            className="inline-flex items-center justify-center rounded-full bg-cream px-4 py-2 text-sm font-medium text-ink transition-all hover:bg-cream-soft"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}

export function openCookieBanner() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_EVENT));
}
