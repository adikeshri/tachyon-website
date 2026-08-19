import type { Metadata } from "next";
import { changelogSource } from "@/lib/source.changelog";
import { getMDXComponents } from "@/components/mdx";
import { GITHUB_URL } from "@/lib/github";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Release history for Tachyon.",
  alternates: { canonical: "/changelog" },
};

export default function ChangelogPage() {
  const entries = changelogSource
    .getPages()
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Changelog</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Release history for Tachyon, newest first.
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
        <div className="mt-10 flex flex-col gap-12">
          {entries.map((entry) => {
            const MDX = entry.data.body;
            return (
              <article key={entry.url} className="border-t border-border pt-8 first:border-t-0 first:pt-0">
                <h2 className="text-xl font-semibold tracking-tight">
                  {entry.data.title}
                </h2>
                <div className="prose-tight mt-4 text-muted-foreground">
                  <MDX components={getMDXComponents()} />
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
