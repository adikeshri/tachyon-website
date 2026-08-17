import type { MetadataRoute } from "next";
import { docsSource } from "@/lib/source.docs";
import { apiSource } from "@/lib/source.api";

const siteUrl = "https://tachyon.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/benchmarks`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/architecture`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/roadmap`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${siteUrl}/changelog`, changeFrequency: "weekly", priority: 0.6 },
  ];

  const docRoutes: MetadataRoute.Sitemap = docsSource.getPages().map((page) => ({
    url: `${siteUrl}${page.url}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const apiRoutes: MetadataRoute.Sitemap = apiSource.getPages().map((page) => ({
    url: `${siteUrl}${page.url}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...docRoutes, ...apiRoutes];
}
