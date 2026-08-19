import { defineDocs } from "fumadocs-mdx/macro";
import { loader } from "fumadocs-core/source";
import { pageSchema } from "fumadocs-core/source/schema";
import { z } from "zod";

const changelog = defineDocs({
  dir: "content/changelog",
  docs: {
    schema: pageSchema.extend({
      date: z.coerce.date(),
      url: z.string(),
      kind: z.enum(["server", "sdk"]),
    }),
  },
});

export const changelogSource = loader({
  baseUrl: "/changelog",
  source: changelog.toFumadocsSource(),
});
