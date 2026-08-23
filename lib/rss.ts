import { siteUrl, siteName, absoluteUrl } from "@/lib/site";

interface RssItem {
  title: string;
  description: string;
  url: string;
  date: Date;
  guid?: string;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function renderRss(opts: {
  title: string;
  description: string;
  feedPath: string;
  items: RssItem[];
}): string {
  const itemsXml = opts.items
    .map(
      (item) => `
    <item>
      <title>${escapeXml(item.title)}</title>
      <description>${escapeXml(item.description)}</description>
      <link>${escapeXml(absoluteUrl(item.url))}</link>
      <guid isPermaLink="true">${escapeXml(item.guid ?? absoluteUrl(item.url))}</guid>
      <pubDate>${item.date.toUTCString()}</pubDate>
    </item>`,
    )
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(opts.title)}</title>
    <description>${escapeXml(opts.description)}</description>
    <link>${escapeXml(siteUrl)}</link>
    <atom:link href="${escapeXml(absoluteUrl(opts.feedPath))}" rel="self" type="application/rss+xml" />
    <language>en-us</language>
    <generator>${escapeXml(siteName)}</generator>${itemsXml}
  </channel>
</rss>`;
}
