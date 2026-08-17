import { createSearchAPI } from "fumadocs-core/search/server";
import { docsSource } from "@/lib/source.docs";
import { apiSource } from "@/lib/source.api";

export const { GET } = createSearchAPI("advanced", {
  indexes: [...docsSource.getPages(), ...apiSource.getPages()].map((page) => ({
    title: page.data.title,
    description: page.data.description,
    url: page.url,
    id: page.url,
    structuredData: page.data.structuredData,
  })),
});
