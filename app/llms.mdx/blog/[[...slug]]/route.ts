import { getLLMText } from "@/lib/get-llm-text";
import { blogSource } from "@/lib/source.blog";
import { notFound } from "next/navigation";

export const revalidate = false;

export async function GET(
  _req: Request,
  { params }: RouteContext<"/llms.mdx/blog/[[...slug]]">,
) {
  const { slug } = await params;
  const page = blogSource.getPage(slug);
  if (!page) notFound();

  return new Response(await getLLMText(page), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}

export function generateStaticParams() {
  return blogSource.generateParams();
}
