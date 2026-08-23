import { defineDocs } from "fumadocs-mdx/macro";
import { loader } from "fumadocs-core/source";
import { pageSchema } from "fumadocs-core/source/schema";
import { z } from "zod";

const api = defineDocs({
  dir: "content/api",
  docs: {
    postprocess: { includeProcessedMarkdown: true },
    schema: pageSchema.extend({
      seoTitle: z.string().optional(),
      keywords: z.array(z.string()).optional(),
    }),
  },
});

export const apiSource = loader({
  baseUrl: "/api",
  source: api.toFumadocsSource(),
});
