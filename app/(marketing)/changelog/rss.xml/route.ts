import { changelogSource } from "@/lib/source.changelog";
import { renderRss } from "@/lib/rss";

export const revalidate = false;

export function GET() {
  const entries = changelogSource
    .getPages()
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  const xml = renderRss({
    title: "Tachyon Changelog",
    description: "Release history for Tachyon and its SDKs.",
    feedPath: "/changelog/rss.xml",
    items: entries.map((entry) => ({
      title: entry.data.title,
      description: entry.data.description ?? "",
      url: entry.url,
      date: entry.data.date,
      guid: entry.data.url,
    })),
  });

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
