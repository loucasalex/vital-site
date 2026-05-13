"use client";

import { openCookieBanner } from "@/components/CookieBanner";

export function CookieSettingsLink({
  className,
  label = "Cookies",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={openCookieBanner}
      className={className ?? "transition hover:text-cream"}
    >
      {label}
    </button>
  );
}
