import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { notFound } from "next/navigation";
import { changelogSource } from "@/lib/source.changelog";
import { getMDXComponents } from "@/components/mdx";
import { breadcrumbJsonLd, jsonLdScriptProps } from "@/lib/structured-data";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
});

export default async function ChangelogEntryPage(props: PageProps<"/changelog/[slug]">) {
  const params = await props.params;
  const entry = changelogSource.getPage([params.slug]);
  if (!entry) notFound();

  const { title, description, date, url, kind } = entry.data;
  const isSdk = kind === "sdk";
  const MDX = entry.data.body;

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <script
        {...jsonLdScriptProps(
          breadcrumbJsonLd([
            { name: "Changelog", url: "/changelog" },
            { name: title, url: entry.url },
          ]),
        )}
      />
      <Link
        href="/changelog"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" aria-hidden />
        All releases
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
        <span
          className={`rounded-full px-2 py-0.5 text-[11px] font-semibold tracking-wide uppercase ${
            isSdk ? "bg-accent/10 text-accent" : "bg-muted text-muted-foreground"
          }`}
        >
          {isSdk ? "SDK" : "Engine"}
        </span>
        <time dateTime={date.toISOString()} className="text-xs text-muted-foreground">
          {dateFormatter.format(date)}
        </time>
      </div>

      <h1 className="mt-2 text-3xl font-semibold tracking-tight">{title}</h1>
      {description ? <p className="mt-3 text-lg text-muted-foreground">{description}</p> : null}

      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
      >
        View release on GitHub
        <ExternalLink className="size-3.5" aria-hidden />
      </a>

      <div className="prose-tight mt-8 text-muted-foreground [&_a]:text-accent [&_a]:hover:underline [&_li]:mt-1 [&_ul]:list-disc [&_ul]:pl-5">
        <MDX components={getMDXComponents()} />
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return changelogSource.getPages().map((page) => ({ slug: page.slugs[0] }));
}

export async function generateMetadata(
  props: PageProps<"/changelog/[slug]">,
): Promise<Metadata> {
  const params = await props.params;
  const entry = changelogSource.getPage([params.slug]);
  if (!entry) notFound();

  return {
    title: entry.data.title,
    description: entry.data.description,
    alternates: { canonical: entry.url },
  };
}
