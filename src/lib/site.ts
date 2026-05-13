const DEFAULT_SITE_URL = "https://vital-site-nine.vercel.app";

function normalize(url: string): string {
  return url.replace(/\/+$/, "");
}

export const SITE_URL = normalize(
  process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL,
);
