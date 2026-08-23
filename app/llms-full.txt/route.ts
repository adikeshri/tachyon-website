import { docsSource } from "@/lib/source.docs";
import { apiSource } from "@/lib/source.api";
import { compareSource } from "@/lib/source.compare";
import { alternativesSource } from "@/lib/source.alternatives";
import { blogSource } from "@/lib/source.blog";
import { getLLMText } from "@/lib/get-llm-text";

export const revalidate = false;

export async function GET() {
  const pages = [
    ...docsSource.getPages(),
    ...apiSource.getPages(),
    ...compareSource.getPages(),
    ...alternativesSource.getPages(),
    ...blogSource.getPages(),
  ];
  const scanned = await Promise.all(pages.map(getLLMText));

  return new Response(scanned.join("\n\n---\n\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
