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

  const popular: MetadataRoute.Sitemap[number] = {
    url: `${SITE_URL}/popular`,
    lastModified: articles.length
      ? new Date(
          articles
            .map((a) => new Date(a.publishedAt).getTime())
            .reduce((a, b) => (b > a ? b : a), 0),
        )
      : now,
    changeFrequency: "weekly",
    priority: 0.9,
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

  const staticPages: MetadataRoute.Sitemap = (
    [
      { path: "about", priority: 0.5 },
      { path: "editorial-standards", priority: 0.5 },
      { path: "press", priority: 0.4 },
      { path: "privacy", priority: 0.3 },
      { path: "terms", priority: 0.3 },
    ] as const
  ).map(({ path, priority }) => ({
    url: `${SITE_URL}/${path}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority,
  }));

  return [home, popular, ...categoryEntries, ...articleEntries, ...staticPages];
}
