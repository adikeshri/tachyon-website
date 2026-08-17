import { defineDocs } from "fumadocs-mdx/macro";
import { loader } from "fumadocs-core/source";

const changelog = defineDocs({
  dir: "content/changelog",
});

export const changelogSource = loader({
  baseUrl: "/changelog",
  source: changelog.toFumadocsSource(),
});
