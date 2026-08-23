import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// AI crawlers and assistant browsing agents are explicitly allowed: the goal
// is for Tachyon's docs to be readable and citable by agents, not just
// indexed by traditional search. See SEO-PLAN.md Phase 1.4 — this is a
// deliberate choice, since some of these (Google-Extended, CCBot,
// Applebot-Extended) mean the content becomes AI training data.
const aiAgents = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Amazonbot",
  "meta-externalagent",
  "Bytespider",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/search-api",
      },
      ...aiAgents.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: "/search-api",
      })),
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
