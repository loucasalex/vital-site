import type { MetadataRoute } from "next";

import { getAllArticles } from "@/data/articles";
import { getAllCategories } from "@/data/categories";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const articles = getAllArticles();

  const home: MetadataRoute.Sitemap[number] = {
    url: SITE_URL,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 1,
  };

  const categoryEntries: MetadataRoute.Sitemap = getAllCategories().map(
    (category) => {
      const latestInCategory = articles
        .filter((article) => article.category === category.slug)
        .map((article) => new Date(article.publishedAt).getTime())
        .reduce((max, time) => (time > max ? time : max), 0);

      return {
        url: `${SITE_URL}/${category.slug}`,
        lastModified: latestInCategory ? new Date(latestInCategory) : now,
        changeFrequency: "weekly",
        priority: 0.7,
      };
    },
  );

  const articleEntries: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${SITE_URL}/articles/${article.slug}`,
    lastModified: new Date(article.publishedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [home, ...categoryEntries, ...articleEntries];
}
