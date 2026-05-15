import { promises as fs } from "node:fs";
import path from "node:path";

export type SeoArticleIdea = {
  query: string;
  impressions: number;
  recommendation: string;
};

export async function loadSeoArticleIdeas(): Promise<SeoArticleIdea[]> {
  const filePath = path.join("data", "search-console", "content-opportunities.json");
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const json = JSON.parse(raw) as {
      opportunities?: {
        newArticleIdeas?: SeoArticleIdea[];
      };
    };
    return json.opportunities?.newArticleIdeas ?? [];
  } catch {
    return [];
  }
}
