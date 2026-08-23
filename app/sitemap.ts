import type { MetadataRoute } from "next";
import { docsSource } from "@/lib/source.docs";
import { apiSource } from "@/lib/source.api";
import { compareSource } from "@/lib/source.compare";
import { alternativesSource } from "@/lib/source.alternatives";
import { blogSource } from "@/lib/source.blog";
import { changelogSource } from "@/lib/source.changelog";
import { siteUrl } from "@/lib/site";
import { gitLastModified } from "@/lib/last-modified";

function pageRoutes(
  pages: { url: string; absolutePath?: string }[],
  priority: number,
): MetadataRoute.Sitemap {
  return pages.map((page) => ({
    url: `${siteUrl}${page.url}`,
    changeFrequency: "monthly",
    priority,
    lastModified: page.absolutePath ? gitLastModified(page.absolutePath) : undefined,
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/benchmarks`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/architecture`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/roadmap`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${siteUrl}/changelog`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${siteUrl}/faq`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/about`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${siteUrl}/llms.txt`, changeFrequency: "weekly", priority: 0.3 },
  ];

  const docRoutes = pageRoutes(docsSource.getPages(), 0.8);
  const apiRoutes = pageRoutes(apiSource.getPages(), 0.8);
  const compareRoutes = pageRoutes(compareSource.getPages(), 0.7);
  const alternativesRoutes = pageRoutes(alternativesSource.getPages(), 0.7);
  const blogRoutes = pageRoutes(blogSource.getPages(), 0.6);

  const changelogRoutes: MetadataRoute.Sitemap = changelogSource.getPages().map((page) => ({
    url: `${siteUrl}${page.url}`,
    changeFrequency: "monthly",
    priority: 0.5,
    lastModified: page.data.date,
  }));

  return [
    ...staticRoutes,
    ...docRoutes,
    ...apiRoutes,
    ...compareRoutes,
    ...alternativesRoutes,
    ...blogRoutes,
    ...changelogRoutes,
  ];
}
