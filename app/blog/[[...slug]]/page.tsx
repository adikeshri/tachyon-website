import { blogSource } from "@/lib/source.blog";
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
  blogPostingJsonLd,
  urlBreadcrumbTrail,
  jsonLdScriptProps,
} from "@/lib/structured-data";

const GITHUB_REPO_URL = "https://github.com/adikeshri/tachyon-website";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
});

export default async function Page(props: PageProps<"/blog/[[...slug]]">) {
  const params = await props.params;
  const page = blogSource.getPage(params.slug);
  if (!page) notFound();

  const MDX = page.data.body;
  const isPost = Boolean(params.slug?.length);
  const breadcrumbItems = urlBreadcrumbTrail({
    url: page.url,
    pageTitle: page.data.title,
    rootLabel: "Blog",
  });

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      {isPost ? (
        <script
          {...jsonLdScriptProps([
            blogPostingJsonLd({
              title: page.data.title,
              description: page.data.description ?? "",
              url: page.url,
              datePublished: page.data.date.toISOString(),
              authorName: page.data.author,
            }),
            breadcrumbJsonLd(breadcrumbItems),
          ])}
        />
      ) : null}
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      {isPost ? (
        <div className="mb-4 text-sm text-muted-foreground">
          <time dateTime={page.data.date.toISOString()}>{dateFormatter.format(page.data.date)}</time>
          {" · "}
          {page.data.author}
        </div>
      ) : null}
      <div className="mb-4">
        <ViewOptionsPopover
          markdownUrl={`${page.url}.md`}
          githubUrl={`${GITHUB_REPO_URL}/blob/main/content/blog/${params.slug?.join("/") ?? "index"}.mdx`}
        />
      </div>
      <DocsBody>
        <MDX components={getMDXComponents({ a: createRelativeLink(blogSource, page) })} />
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return blogSource.generateParams();
}

export async function generateMetadata(
  props: PageProps<"/blog/[[...slug]]">,
): Promise<Metadata> {
  const params = await props.params;
  const page = blogSource.getPage(params.slug);
  if (!page) notFound();

  const path = `/blog/${params.slug?.join("/") ?? ""}`;
  const isPost = Boolean(params.slug?.length);

  return {
    title: page.data.title,
    description: page.data.description,
    alternates: {
      canonical: path,
      types: { "application/rss+xml": [{ url: "/blog/rss.xml", title: "Tachyon Blog" }] },
    },
    authors: isPost ? [{ name: page.data.author }] : undefined,
    openGraph: isPost
      ? {
          type: "article",
          publishedTime: page.data.date.toISOString(),
          authors: [page.data.author],
        }
      : undefined,
  };
}
