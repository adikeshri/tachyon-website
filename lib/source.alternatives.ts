import { defineDocs } from "fumadocs-mdx/macro";
import { loader } from "fumadocs-core/source";
import { pageSchema } from "fumadocs-core/source/schema";
import { z } from "zod";

const alternatives = defineDocs({
  dir: "content/alternatives",
  docs: {
    postprocess: { includeProcessedMarkdown: true },
    schema: pageSchema.extend({
      category: z.string(),
    }),
  },
});

export const alternativesSource = loader({
  baseUrl: "/alternatives",
  source: alternatives.toFumadocsSource(),
});
