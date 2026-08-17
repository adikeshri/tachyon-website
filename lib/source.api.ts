import { defineDocs } from "fumadocs-mdx/macro";
import { loader } from "fumadocs-core/source";

const api = defineDocs({
  dir: "content/api",
});

export const apiSource = loader({
  baseUrl: "/api",
  source: api.toFumadocsSource(),
});
