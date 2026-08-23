import { defineDocs } from "fumadocs-mdx/macro";
import { loader } from "fumadocs-core/source";
import { pageSchema } from "fumadocs-core/source/schema";
import { z } from "zod";

const compare = defineDocs({
  dir: "content/compare",
  docs: {
    postprocess: { includeProcessedMarkdown: true },
    schema: pageSchema.extend({
      competitor: z.string(),
      summary: z.string(),
    }),
  },
});

export const compareSource = loader({
  baseUrl: "/compare",
  source: compare.toFumadocsSource(),
});
