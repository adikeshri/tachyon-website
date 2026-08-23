import { alternativesSource } from "@/lib/source.alternatives";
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
  itemListJsonLd,
  urlBreadcrumbTrail,
  jsonLdScriptProps,
} from "@/lib/structured-data";
import { gitLastModified } from "@/lib/last-modified";

const GITHUB_REPO_URL = "https://github.com/adikeshri/tachyon-website";

export default async function Page(props: PageProps<"/alternatives/[[...slug]]">) {
  const params = await props.params;
  const page = alternativesSource.getPage(params.slug);
  if (!page) notFound();

  const MDX = page.data.body;
  const breadcrumbItems = urlBreadcrumbTrail({
    url: page.url,
    pageTitle: page.data.title,
    rootLabel: "Alternatives",
  });

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      <script
        {...jsonLdScriptProps([
          itemListJsonLd({
            name: page.data.title,
            items: alternativesSource.getPages().map((p) => ({ name: p.data.title, url: p.url })),
          }),
          breadcrumbJsonLd(breadcrumbItems),
        ])}
      />
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <div className="mb-4">
        <ViewOptionsPopover
          markdownUrl={`${page.url}.md`}
          githubUrl={`${GITHUB_REPO_URL}/blob/main/content/alternatives/${params.slug?.join("/") ?? "index"}.mdx`}
        />
      </div>
      <DocsBody>
        <MDX components={getMDXComponents({ a: createRelativeLink(alternativesSource, page) })} />
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return alternativesSource.generateParams();
}

export async function generateMetadata(
  props: PageProps<"/alternatives/[[...slug]]">,
): Promise<Metadata> {
  const params = await props.params;
  const page = alternativesSource.getPage(params.slug);
  if (!page) notFound();

  const path = `/alternatives/${params.slug?.join("/") ?? ""}`;
  const lastModified = page.absolutePath ? gitLastModified(page.absolutePath) : undefined;

  return {
    title: page.data.title,
    description: page.data.description,
    alternates: { canonical: path },
    other: lastModified ? { "last-modified": lastModified.toISOString() } : undefined,
  };
}
