import { compareSource } from "@/lib/source.compare";
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  ViewOptionsPopover,
} from "fumadocs-ui/layouts/docs/page";
import { notFound } from "next/navigation";
import { getMDXComponents } from "@/components/mdx";
import type { Metadata } from "next";
import { createRelativeLink } from "fumadocs-ui/mdx";
import {
  breadcrumbJsonLd,
  comparisonWebPageJsonLd,
  urlBreadcrumbTrail,
  jsonLdScriptProps,
} from "@/lib/structured-data";
import { gitLastModified } from "@/lib/last-modified";

const GITHUB_REPO_URL = "https://github.com/adikeshri/tachyon-website";

export default async function Page(props: PageProps<"/compare/[[...slug]]">) {
  const params = await props.params;
  const page = compareSource.getPage(params.slug);
  if (!page) notFound();

  const MDX = page.data.body;
  const breadcrumbItems = urlBreadcrumbTrail({
    url: page.url,
    pageTitle: page.data.title,
    rootLabel: "Compare",
  });

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      <script
        {...jsonLdScriptProps([
          comparisonWebPageJsonLd({
            title: page.data.title,
            description: page.data.description ?? "",
            url: page.url,
          }),
          breadcrumbJsonLd(breadcrumbItems),
        ])}
      />
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <div className="mb-4">
        <ViewOptionsPopover
          markdownUrl={`${page.url}.md`}
          githubUrl={`${GITHUB_REPO_URL}/blob/main/content/compare/${params.slug?.join("/") ?? "index"}.mdx`}
        />
      </div>
      <DocsBody>
        <MDX components={getMDXComponents({ a: createRelativeLink(compareSource, page) })} />
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return compareSource.generateParams();
}

export async function generateMetadata(
  props: PageProps<"/compare/[[...slug]]">,
): Promise<Metadata> {
  const params = await props.params;
  const page = compareSource.getPage(params.slug);
  if (!page) notFound();

  const path = `/compare/${params.slug?.join("/") ?? ""}`;
  const lastModified = page.absolutePath ? gitLastModified(page.absolutePath) : undefined;

  return {
    title: page.data.title,
    description: page.data.description,
    alternates: { canonical: path },
    other: lastModified ? { "last-modified": lastModified.toISOString() } : undefined,
  };
}
