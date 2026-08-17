import type { MetadataRoute } from "next";

const siteUrl = "https://tachyon.dev";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/search-api",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
