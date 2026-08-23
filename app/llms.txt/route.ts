import { llms } from "fumadocs-core/source";
import { docsSource } from "@/lib/source.docs";
import { apiSource } from "@/lib/source.api";
import { compareSource } from "@/lib/source.compare";
import { alternativesSource } from "@/lib/source.alternatives";
import { blogSource } from "@/lib/source.blog";
import { siteName, siteDescription, siteUrl } from "@/lib/site";

export const revalidate = false;

export function GET() {
  const header = `# ${siteName}

> ${siteDescription}

Tachyon is an open-source, typo-tolerant full-text search engine distributed
as a single Rust binary. It adds BM25 relevance ranking, typo tolerance,
filters, facets, sorting, and autocomplete to an application without a JVM
cluster or a distributed coordination layer.

- Install: \`docker run -p 8108:8108 adikeshri/tachyon\`
- Source: https://github.com/adikeshri/tachyon
- License: Apache-2.0
- Full page-by-page content: ${siteUrl}/llms-full.txt
- Any docs or API page as Markdown: append \`.md\` to its URL

## Docs
`;

  const docsIndex = llms(docsSource).index();
  const apiIndex = llms(apiSource).index();
  const compareIndex = llms(compareSource).index();
  const alternativesIndex = llms(alternativesSource).index();
  const blogIndex = llms(blogSource).index();

  return new Response(
    [
      header,
      docsIndex,
      "\n## API Reference\n",
      apiIndex,
      "\n## Compare\n",
      compareIndex,
      "\n## Alternatives\n",
      alternativesIndex,
      "\n## Blog\n",
      blogIndex,
    ].join("\n"),
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
}
