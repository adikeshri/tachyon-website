import { getLLMText } from "@/lib/get-llm-text";
import { alternativesSource } from "@/lib/source.alternatives";
import { notFound } from "next/navigation";

export const revalidate = false;

export async function GET(
  _req: Request,
  { params }: RouteContext<"/llms.mdx/alternatives/[[...slug]]">,
) {
  const { slug } = await params;
  const page = alternativesSource.getPage(slug);
  if (!page) notFound();

  return new Response(await getLLMText(page), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}

export function generateStaticParams() {
  return alternativesSource.generateParams();
}
