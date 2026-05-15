import { promises as fs } from "node:fs";
import path from "node:path";

import { slugify } from "./article-draft";

export type BacklogItem = {
  title: string;
  category: string;
  categorySlug: string;
  line: string;
  filePath: string;
  lineIndex: number;
  published: boolean;
};

const BACKLOG_PATHS = [
  path.join("data", "articles-backlog.md"),
  path.join("credentials", "data", "articles-backlog.md"),
];

function categorySlugFromHeading(heading: string): string {
  return heading.trim().toLowerCase();
}

export async function loadBacklogItems(): Promise<BacklogItem[]> {
  const items: BacklogItem[] = [];
  const seen = new Set<string>();

  for (const filePath of BACKLOG_PATHS) {
    let raw: string;
    try {
      raw = await fs.readFile(filePath, "utf8");
    } catch {
      continue;
    }

    let currentCategory = "General";
    let currentCategorySlug = "general";
    const lines = raw.split("\n");

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const heading = line.match(/^##\s+(.+)/);
      if (heading) {
        currentCategory = heading[1].trim();
        currentCategorySlug = categorySlugFromHeading(currentCategory);
        continue;
      }

      const bullet = line.match(/^-\s+(.+)/);
      if (!bullet) continue;

      const body = bullet[1].trim();
      const published = /^\[x\]/i.test(body);
      const title = body
        .replace(/^\[x\]\s*/i, "")
        .replace(/^\[ \]\s*/i, "")
        .replace(/\*\*/g, "")
        .replace(/\s*· published.*/i, "")
        .trim();

      if (!title || published) continue;

      const key = `${currentCategorySlug}:${slugify(title)}`;
      if (seen.has(key)) continue;
      seen.add(key);

      items.push({
        title,
        category: currentCategory,
        categorySlug: currentCategorySlug,
        line,
        filePath,
        lineIndex: i,
        published: false,
      });
    }
  }

  return items;
}

export async function markBacklogItemPublished(
  backlogItem: string,
  slug: string,
  publishedAt: string,
): Promise<string[]> {
  const updatedFiles: string[] = [];
  const normalized = backlogItem.replace(/\*\*/g, "").trim();

  for (const filePath of BACKLOG_PATHS) {
    let raw: string;
    try {
      raw = await fs.readFile(filePath, "utf8");
    } catch {
      continue;
    }

    const lines = raw.split("\n");
    let changed = false;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (!line.startsWith("- ")) continue;
      const linePlain = line.replace(/\*\*/g, "").toLowerCase();
      if (!linePlain.includes(normalized.toLowerCase().slice(0, 20))) continue;
      if (/^\[x\]/i.test(line)) continue;

      const titleMatch = line.match(/^-\s+(?:\[[ x]\]\s+)?(?:\*\*)?(.+?)(?:\*\*)?(?:\s*·|$)/i);
      const title = titleMatch?.[1]?.trim() ?? normalized;
      lines[i] = `- [x] **${title}** · published as \`${slug}\` (${publishedAt})`;
      changed = true;
      break;
    }

    if (changed) {
      await fs.writeFile(filePath, lines.join("\n"), "utf8");
      updatedFiles.push(filePath);
    }
  }

  return updatedFiles;
}
