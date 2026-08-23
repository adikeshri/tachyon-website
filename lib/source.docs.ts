import { defineDocs } from "fumadocs-mdx/macro";
import { loader } from "fumadocs-core/source";
import { pageSchema } from "fumadocs-core/source/schema";
import { z } from "zod";

const docs = defineDocs({
  dir: "content/docs",
  docs: {
    postprocess: { includeProcessedMarkdown: true },
    schema: pageSchema.extend({
      // Nav labels stay short ("Searching", "Sorting"); seoTitle lets the
      // <title> tag and search-result snippet read like the query someone
      // would actually type, without changing the sidebar.
      seoTitle: z.string().optional(),
      keywords: z.array(z.string()).optional(),
    }),
  },
});

export const docsSource = loader({
  baseUrl: "/docs",
  source: docs.toFumadocsSource(),
});
