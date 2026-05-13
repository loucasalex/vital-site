import type { NextConfig } from "next";

import { ARTICLES, getArticlePath } from "./src/data/articles";

const nextConfig: NextConfig = {
  async redirects() {
    return ARTICLES.map((article) => ({
      source: `/articles/${article.slug}`,
      destination: getArticlePath(article),
      permanent: true,
    }));
  },
};

export default nextConfig;
