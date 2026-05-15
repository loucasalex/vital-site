/**
 * Analyse the latest Search Console report and produce content opportunities
 * for AI-assisted human review.
 *
 * Reads:  data/search-console/latest-report.json
 * Writes: data/search-console/content-opportunities.json
 *
 * This script never edits or publishes content. It only generates
 * recommendations for a human (or downstream AI) to review.
 */

import { promises as fs } from "node:fs";
import path from "node:path";

type Row = {
  query: string;
  page: string;
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
};

type Report = {
  siteUrl: string;
  startDate: string;
  endDate: string;
  fetchedAt: string;
  rowCount: number;
  rows: Row[];
};

const INPUT_PATH = path.join("data", "search-console", "latest-report.json");
const OUTPUT_PATH = path.join("data", "search-console", "content-opportunities.json");

const MIN_QUERY_IMPRESSIONS = 50;
const MIN_PAGE_IMPRESSIONS = 20;
const LOW_CTR_THRESHOLD = 0.02;
const STRIKING_MIN_POSITION = 5;
const STRIKING_MAX_POSITION = 20;
const DEEP_RANK_MIN_POSITION = 15;
const DEEP_RANK_MAX_POSITION = 50;

function round(value: number, decimals = 2): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

function avgPosition(rows: Row[]): number {
  const totalImpressions = rows.reduce((s, r) => s + r.impressions, 0);
  if (!totalImpressions) return 0;
  const weighted = rows.reduce((s, r) => s + r.position * r.impressions, 0);
  return weighted / totalImpressions;
}

type PageSummary = {
  page: string;
  clicks: number;
  impressions: number;
  avgPosition: number;
  topQueries: string[];
};

function summarisePages(rows: Row[]): PageSummary[] {
  const byPage = new Map<string, Row[]>();
  for (const r of rows) {
    const list = byPage.get(r.page) ?? [];
    list.push(r);
    byPage.set(r.page, list);
  }

  const summaries: PageSummary[] = [];
  for (const [page, list] of byPage) {
    const clicks = list.reduce((s, r) => s + r.clicks, 0);
    const impressions = list.reduce((s, r) => s + r.impressions, 0);
    const topQueries = [...list]
      .sort((a, b) => b.impressions - a.impressions)
      .slice(0, 5)
      .map((r) => r.query);

    summaries.push({
      page,
      clicks,
      impressions,
      avgPosition: round(avgPosition(list)),
      topQueries,
    });
  }
  return summaries;
}

type QuerySummary = {
  query: string;
  clicks: number;
  impressions: number;
  avgPosition: number;
  rankingPages: string[];
};

function summariseQueries(rows: Row[]): QuerySummary[] {
  const byQuery = new Map<string, Row[]>();
  for (const r of rows) {
    const list = byQuery.get(r.query) ?? [];
    list.push(r);
    byQuery.set(r.query, list);
  }

  const summaries: QuerySummary[] = [];
  for (const [query, list] of byQuery) {
    summaries.push({
      query,
      clicks: list.reduce((s, r) => s + r.clicks, 0),
      impressions: list.reduce((s, r) => s + r.impressions, 0),
      avgPosition: round(avgPosition(list)),
      rankingPages: Array.from(new Set(list.map((r) => r.page))),
    });
  }
  return summaries;
}

function findLowCtrQueries(rows: Row[]) {
  return rows
    .filter(
      (r) =>
        r.impressions >= MIN_QUERY_IMPRESSIONS &&
        r.ctr < LOW_CTR_THRESHOLD &&
        r.position <= STRIKING_MAX_POSITION,
    )
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 50)
    .map((r) => ({
      query: r.query,
      page: r.page,
      impressions: r.impressions,
      clicks: r.clicks,
      ctrPercent: round(r.ctr * 100),
      position: round(r.position),
      recommendation:
        "High impressions, low CTR. Rewrite the title tag and meta description to better match intent.",
    }));
}

function findStrikingDistancePages(pages: PageSummary[]) {
  return pages
    .filter(
      (p) =>
        p.avgPosition >= STRIKING_MIN_POSITION &&
        p.avgPosition <= STRIKING_MAX_POSITION &&
        p.impressions >= MIN_PAGE_IMPRESSIONS,
    )
    .sort((a, b) => a.avgPosition - b.avgPosition)
    .map((p) => ({
      ...p,
      recommendation:
        "Page is in striking distance (positions 5 to 20). Expand content, add internal links, and refresh on-page signals.",
    }));
}

function findZeroClickPages(pages: PageSummary[]) {
  return pages
    .filter((p) => p.clicks === 0 && p.impressions >= MIN_PAGE_IMPRESSIONS)
    .sort((a, b) => b.impressions - a.impressions)
    .map((p) => ({
      ...p,
      recommendation:
        "Page is visible in search but receives no clicks. Rework the title, meta description, and intro to improve relevance.",
    }));
}

function findNewArticleIdeas(queries: QuerySummary[], existingPages: Set<string>) {
  return queries
    .filter(
      (q) =>
        q.impressions >= MIN_PAGE_IMPRESSIONS &&
        q.avgPosition >= DEEP_RANK_MIN_POSITION &&
        q.avgPosition <= DEEP_RANK_MAX_POSITION,
    )
    .filter((q) => {
      const tokens = q.query
        .toLowerCase()
        .split(/\s+/)
        .filter((t) => t.length > 3);
      if (tokens.length === 0) return true;
      const hasDedicatedPage = q.rankingPages.some((page) => {
        const slug = page.toLowerCase();
        return tokens.every((t) => slug.includes(t));
      });
      return !hasDedicatedPage;
    })
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 30)
    .map((q) => ({
      query: q.query,
      impressions: q.impressions,
      clicks: q.clicks,
      avgPosition: q.avgPosition,
      currentlyRankingPages: q.rankingPages,
      hasDedicatedPage: existingPages.has(`/${q.query.replace(/\s+/g, "-").toLowerCase()}`),
      recommendation:
        "Query gets impressions but ranks deep. Consider a dedicated article that fully covers this topic.",
    }));
}

function findMetaImprovements(
  lowCtr: ReturnType<typeof findLowCtrQueries>,
) {
  const grouped = new Map<string, typeof lowCtr>();
  for (const item of lowCtr) {
    const list = grouped.get(item.page) ?? [];
    list.push(item);
    grouped.set(item.page, list);
  }

  return Array.from(grouped.entries())
    .map(([page, items]) => ({
      page,
      totalImpressions: items.reduce((s, i) => s + i.impressions, 0),
      affectedQueries: items.length,
      sampleQueries: items.slice(0, 5).map((i) => i.query),
      recommendation:
        "Multiple queries on this page have low CTR. Rewrite the title tag and meta description with the dominant intent.",
    }))
    .sort((a, b) => b.totalImpressions - a.totalImpressions)
    .slice(0, 20);
}

function findInternalLinkingOpportunities(rows: Row[]) {
  const byQuery = new Map<string, Row[]>();
  for (const r of rows) {
    const list = byQuery.get(r.query) ?? [];
    list.push(r);
    byQuery.set(r.query, list);
  }

  const opportunities: Array<{
    query: string;
    strongPage: string;
    strongPosition: number;
    strongImpressions: number;
    weakerPages: Array<{ page: string; position: number; impressions: number }>;
    recommendation: string;
  }> = [];

  for (const [query, list] of byQuery) {
    if (list.length < 2) continue;
    const sorted = [...list].sort((a, b) => a.position - b.position);
    const strong = sorted[0];
    if (strong.position > 10) continue;

    const weaker = sorted
      .slice(1)
      .filter((r) => r.position > strong.position + 3 && r.impressions > 0)
      .map((r) => ({
        page: r.page,
        position: round(r.position),
        impressions: r.impressions,
      }));

    if (weaker.length === 0) continue;

    opportunities.push({
      query,
      strongPage: strong.page,
      strongPosition: round(strong.position),
      strongImpressions: strong.impressions,
      weakerPages: weaker,
      recommendation:
        "Add internal links from the weaker pages to the strong page, using the query as anchor text.",
    });
  }

  return opportunities
    .sort((a, b) => b.strongImpressions - a.strongImpressions)
    .slice(0, 30);
}

async function main(): Promise<void> {
  const raw = await fs.readFile(INPUT_PATH, "utf8");
  const report = JSON.parse(raw) as Report;
  const rows = report.rows;

  if (!Array.isArray(rows) || rows.length === 0) {
    console.warn("No rows found in report. Nothing to analyse.");
  }

  const pageSummaries = summarisePages(rows);
  const querySummaries = summariseQueries(rows);
  const existingPages = new Set(pageSummaries.map((p) => p.page));

  const lowCtrQueries = findLowCtrQueries(rows);
  const strikingDistancePages = findStrikingDistancePages(pageSummaries);
  const zeroClickPages = findZeroClickPages(pageSummaries);
  const newArticleIdeas = findNewArticleIdeas(querySummaries, existingPages);
  const metaImprovements = findMetaImprovements(lowCtrQueries);
  const internalLinkingOpportunities = findInternalLinkingOpportunities(rows);

  const output = {
    generatedAt: new Date().toISOString(),
    sourceReport: INPUT_PATH.replace(/\\/g, "/"),
    siteUrl: report.siteUrl,
    dateRange: { startDate: report.startDate, endDate: report.endDate },
    summary: {
      totalRows: rows.length,
      totalQueries: querySummaries.length,
      totalPages: pageSummaries.length,
      totalClicks: rows.reduce((s, r) => s + r.clicks, 0),
      totalImpressions: rows.reduce((s, r) => s + r.impressions, 0),
    },
    opportunities: {
      lowCtrQueries,
      strikingDistancePages,
      zeroClickPages,
      newArticleIdeas,
      metaImprovements,
      internalLinkingOpportunities,
    },
    notes: [
      "All recommendations are for human review. No content has been edited or published.",
      "Feed this JSON into an AI assistant to draft titles, meta descriptions, briefs, or outlines.",
    ],
  };

  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await fs.writeFile(OUTPUT_PATH, JSON.stringify(output, null, 2), "utf8");

  console.log(`Analysed ${rows.length} rows from ${INPUT_PATH}`);
  console.log(
    `Found: ${lowCtrQueries.length} low-CTR queries, ${strikingDistancePages.length} striking-distance pages, ` +
      `${zeroClickPages.length} zero-click pages, ${newArticleIdeas.length} new article ideas, ` +
      `${metaImprovements.length} meta improvements, ${internalLinkingOpportunities.length} linking opportunities.`,
  );
  console.log(`Saved recommendations to ${OUTPUT_PATH}`);
}

main().catch((err) => {
  console.error("analyse-search-console failed:", err instanceof Error ? err.message : err);
  process.exitCode = 1;
});
