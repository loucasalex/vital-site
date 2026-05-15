/**
 * Fetch the last 28 days of Google Search Console data
 * for the configured site and save the raw report to:
 *   data/search-console/latest-report.json
 *
 * Auth: Google OAuth (your Google account in the browser).
 * First run opens a sign-in page; later runs reuse:
 *   data/search-console/oauth-token.json
 *
 * Required in .env.local:
 *   GSC_SITE_URL   Search Console property
 *                  e.g. "https://example.com/" or "sc-domain:example.com"
 *
 * OAuth client (one of):
 *   GOOGLE_OAUTH_CLIENT_ID + GOOGLE_OAUTH_CLIENT_SECRET
 *   or a Desktop OAuth JSON at credentials/google-oauth-client.json
 */

import { promises as fs } from "node:fs";
import path from "node:path";
import { config as loadEnv } from "dotenv";
import { google } from "googleapis";
import { getSearchConsoleOAuthClient } from "./lib/gsc-oauth";

loadEnv({ path: ".env.local" });

type SearchAnalyticsRow = {
  query: string;
  page: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
};

function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value || value.trim() === "") {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

async function fetchAllRows(
  searchconsole: ReturnType<typeof google.searchconsole>,
  siteUrl: string,
  startDate: string,
  endDate: string,
): Promise<SearchAnalyticsRow[]> {
  const pageSize = 25000;
  const rows: SearchAnalyticsRow[] = [];
  let startRow = 0;

  while (true) {
    const response = await searchconsole.searchanalytics.query({
      siteUrl,
      requestBody: {
        startDate,
        endDate,
        dimensions: ["query", "page"],
        rowLimit: pageSize,
        startRow,
        dataState: "final",
      },
    });

    const batch = response.data.rows ?? [];
    for (const row of batch) {
      rows.push({
        query: row.keys?.[0] ?? "",
        page: row.keys?.[1] ?? "",
        clicks: row.clicks ?? 0,
        impressions: row.impressions ?? 0,
        ctr: row.ctr ?? 0,
        position: row.position ?? 0,
      });
    }

    if (batch.length < pageSize) break;
    startRow += pageSize;
  }

  return rows;
}

async function main(): Promise<void> {
  const siteUrl = requireEnv("GSC_SITE_URL");

  const auth = await getSearchConsoleOAuthClient();
  const searchconsole = google.searchconsole({ version: "v1", auth });

  const end = new Date();
  const start = new Date();
  start.setUTCDate(start.getUTCDate() - 28);

  const startDate = formatDate(start);
  const endDate = formatDate(end);

  console.log(`Fetching Search Console data for ${siteUrl}`);
  console.log(`Date range: ${startDate} to ${endDate}`);

  const rows = await fetchAllRows(searchconsole, siteUrl, startDate, endDate);

  const totals = rows.reduce(
    (acc, r) => {
      acc.clicks += r.clicks;
      acc.impressions += r.impressions;
      return acc;
    },
    { clicks: 0, impressions: 0 },
  );

  const report = {
    siteUrl,
    startDate,
    endDate,
    dimensions: ["query", "page"],
    fetchedAt: new Date().toISOString(),
    rowCount: rows.length,
    totals: {
      clicks: totals.clicks,
      impressions: totals.impressions,
      ctr: totals.impressions ? totals.clicks / totals.impressions : 0,
    },
    rows,
  };

  const outPath = path.join("data", "search-console", "latest-report.json");
  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await fs.writeFile(outPath, JSON.stringify(report, null, 2), "utf8");

  console.log(
    `Saved ${rows.length} rows (${totals.clicks} clicks, ${totals.impressions} impressions) to ${outPath}`,
  );
}

main().catch((err) => {
  console.error("fetch-search-console failed:", err instanceof Error ? err.message : err);
  process.exitCode = 1;
});
