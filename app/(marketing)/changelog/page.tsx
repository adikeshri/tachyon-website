import type { Metadata } from "next";
import Link from "next/link";
import { changelogSource } from "@/lib/source.changelog";
import { getMDXComponents } from "@/components/mdx";
import { GITHUB_URL } from "@/lib/github";
import { itemListJsonLd, jsonLdScriptProps } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Release history for Tachyon.",
  alternates: { canonical: "/changelog" },
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

export default function ChangelogPage() {
  const entries = changelogSource
    .getPages()
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <script
        {...jsonLdScriptProps(
          itemListJsonLd({
            name: "Tachyon Changelog",
            items: entries.map((entry) => ({ name: entry.data.title, url: entry.url })),
          }),
        )}
      />
      <h1 className="text-3xl font-semibold tracking-tight">Changelog</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Release history for Tachyon and its SDKs, newest first. Subscribe via{" "}
        <a href="/changelog/rss.xml" className="text-accent hover:underline">
          RSS
        </a>
        .
      </p>

      {entries.length === 0 ? (
        <div className="mt-10 rounded-lg border border-border p-6">
          <div className="text-sm font-medium">First release in progress</div>
          <p className="mt-2 text-sm text-muted-foreground">
            Versioned releases will be listed here as they ship. In the
            meantime, every change lands in{" "}
            <a
              href={`${GITHUB_URL}/commits`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline"
            >
              commit history on GitHub
            </a>
            .
          </p>
        </div>
      ) : (
        <ol className="mt-12 flex flex-col gap-9 border-l border-border pl-6 sm:pl-8">
          {entries.map((entry) => {
            const { title, description, date, kind } = entry.data;
            const isSdk = kind === "sdk";
            const MDX = entry.data.body;

            return (
              <li key={entry.url} className="relative">
                <span
                  className={`absolute top-1.5 -left-[29px] size-2.5 rounded-full border-2 border-background sm:-left-[37px] ${
                    isSdk ? "bg-accent" : "bg-foreground"
                  }`}
                  aria-hidden
                />

                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-semibold tracking-wide uppercase ${
                      isSdk
                        ? "bg-accent/10 text-accent"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {isSdk ? "SDK" : "Engine"}
                  </span>
                  <time
                    dateTime={date.toISOString()}
                    className="text-xs text-muted-foreground"
                  >
                    {dateFormatter.format(date)}
                  </time>
                </div>

                <Link
                  href={entry.url}
                  className="mt-1.5 inline-flex items-center gap-1.5 text-lg font-semibold tracking-tight hover:text-accent"
                >
                  {title}
                </Link>

                <p className="mt-1 text-sm text-muted-foreground">{description}</p>

                <div className="prose-tight mt-2 text-sm text-muted-foreground [&_a]:text-accent [&_a]:hover:underline [&_li]:mt-1 [&_ul]:list-disc [&_ul]:pl-5">
                  <MDX components={getMDXComponents()} />
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
