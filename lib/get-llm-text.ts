interface MarkdownPage {
  url: string;
  data: {
    title: string;
    description?: string;
    getText: (type: "raw" | "processed") => Promise<string>;
  };
}

/**
 * Renders a page as plain Markdown for agent consumption: a header naming
 * the page and its canonical URL (so a chunked/retrieved excerpt can still
 * be traced back to source), then the full processed MDX body. Structural
 * typing here (rather than InferPageType per source) lets one helper serve
 * every fumadocs source in the site without a union of every page schema.
 */
export async function getLLMText(page: MarkdownPage): Promise<string> {
  const processed = await page.data.getText("processed");

  return `# ${page.data.title}
URL: ${page.url}

${page.data.description ?? ""}

${processed}`;
}
