import { docsSource } from "@/lib/source.docs";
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
  techArticleJsonLd,
  urlBreadcrumbTrail,
  jsonLdScriptProps,
} from "@/lib/structured-data";
import { gitLastModified } from "@/lib/last-modified";

const GITHUB_REPO_URL = "https://github.com/adikeshri/tachyon-website";

export default async function Page(props: PageProps<"/docs/[[...slug]]">) {
  const params = await props.params;
  const page = docsSource.getPage(params.slug);
  if (!page) notFound();

  const MDX = page.data.body;
  const breadcrumbItems = urlBreadcrumbTrail({
    url: page.url,
    pageTitle: page.data.title,
    rootLabel: "Docs",
  });
  const lastModified = page.absolutePath ? gitLastModified(page.absolutePath) : undefined;

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      <script
        {...jsonLdScriptProps([
          techArticleJsonLd({
            title: page.data.title,
            description: page.data.description ?? "",
            url: page.url,
            dateModified: lastModified?.toISOString(),
          }),
          breadcrumbJsonLd(breadcrumbItems),
        ])}
      />
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <div className="mb-4">
        <ViewOptionsPopover
          markdownUrl={`${page.url}.md`}
          githubUrl={`${GITHUB_REPO_URL}/blob/main/content/docs/${params.slug?.join("/") ?? "index"}.mdx`}
        />
      </div>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            a: createRelativeLink(docsSource, page),
          })}
        />
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return docsSource.generateParams();
}

export async function generateMetadata(
  props: PageProps<"/docs/[[...slug]]">,
): Promise<Metadata> {
  const params = await props.params;
  const page = docsSource.getPage(params.slug);
  if (!page) notFound();

  const path = `/docs/${params.slug?.join("/") ?? ""}`;

  return {
    title: page.data.seoTitle ?? page.data.title,
    description: page.data.description,
    keywords: page.data.keywords,
    alternates: {
      canonical: path,
      types: { "text/markdown": `${path}.md` },
    },
  };
}
