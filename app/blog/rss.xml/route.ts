import { blogSource } from "@/lib/source.blog";
import { renderRss } from "@/lib/rss";

export const revalidate = false;

export function GET() {
  const posts = blogSource
    .getPages()
    .filter((page) => page.slugs.length > 0)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  const xml = renderRss({
    title: "Tachyon Blog",
    description: "Engineering notes on how Tachyon is built.",
    feedPath: "/blog/rss.xml",
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description ?? "",
      url: post.url,
      date: post.data.date,
    })),
  });

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
