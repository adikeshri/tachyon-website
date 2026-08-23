import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/hero";
import { FeatureGrid } from "@/components/feature-grid";
import { CodeBlock } from "@/components/code-block";
import { QueryPipelineDiagram } from "@/components/architecture-diagram";
import { GithubStatsBadge } from "@/components/github-stats-badge";
import { getRepoStats } from "@/lib/github";
import {
  softwareApplicationJsonLd,
  softwareSourceCodeJsonLd,
  jsonLdScriptProps,
} from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const createCollectionExample = `curl -X POST localhost:8108/collections \\
  -H 'Content-Type: application/json' \\
  -d '{
    "name": "products",
    "fields": [
      {"name": "title",       "type": "text"},
      {"name": "description", "type": "text"},
      {"name": "brand",       "type": "keyword", "facet": true},
      {"name": "price",       "type": "int",     "filter": true, "sort": true}
    ]
  }'`;

const indexDocumentsExample = `curl -X POST localhost:8108/collections/products/documents \\
  -H 'Content-Type: application/json' \\
  -d '[
    {"id": "1", "title": "Wireless Mouse", "brand": "Logitech", "price": 2999},
    {"id": "2", "title": "Mechanical Keyboard", "brand": "Razer", "price": 8999}
  ]'`;

const searchExample = `curl 'localhost:8108/collections/products/search?q=wireless+mouse'`;

export default async function Home() {
  const stats = await getRepoStats();

  return (
    <>
      <script
        {...jsonLdScriptProps([
          softwareApplicationJsonLd({ version: stats?.latestRelease }),
          softwareSourceCodeJsonLd(),
        ])}
      />
      <Hero />

      <section className="mx-auto max-w-3xl px-4 py-8 text-center sm:px-6">
        <p className="text-balance text-lg text-muted-foreground">
          Search infrastructure doesn&apos;t need to be complicated. Tachyon
          provides the core capabilities developers need to build fast
          application search while remaining lightweight, self-hostable, and
          easy to operate.
        </p>
      </section>

      <FeatureGrid />

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-semibold tracking-tight">Quickstart</h2>
          <p className="mt-2 text-muted-foreground">
            Run Tachyon, create a collection, index documents, search. That&apos;s the whole workflow.
          </p>
        </div>

        <div className="flex min-w-0 flex-col gap-6">
          <div className="min-w-0">
            <div className="mb-2 text-sm font-medium text-muted-foreground">
              1. Run Tachyon
            </div>
            <CodeBlock
              label="docker"
              code="docker run -p 8108:8108 adikeshri/tachyon"
              eventName="quickstart_copy_run"
            />
          </div>
          <div className="min-w-0">
            <div className="mb-2 text-sm font-medium text-muted-foreground">
              2. Create a collection
            </div>
            <CodeBlock
              label="bash"
              code={createCollectionExample}
              eventName="quickstart_copy_create_collection"
            />
          </div>
          <div className="min-w-0">
            <div className="mb-2 text-sm font-medium text-muted-foreground">
              3. Index documents
            </div>
            <CodeBlock
              label="bash"
              code={indexDocumentsExample}
              eventName="quickstart_copy_index"
            />
          </div>
          <div className="min-w-0">
            <div className="mb-2 text-sm font-medium text-muted-foreground">
              4. Search
            </div>
            <CodeBlock
              label="bash"
              code={searchExample}
              eventName="quickstart_copy_search"
            />
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/docs/quickstart"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
          >
            Read the full Quickstart
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-semibold tracking-tight">Why Tachyon?</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="rounded-lg border border-border p-6">
              <div className="text-sm font-medium">Heavy search infrastructure</div>
              <p className="mt-2 text-sm text-muted-foreground">
                Complex deployment, large resource footprint, extensive
                configuration before you can run a query.
              </p>
            </div>
            <div className="rounded-lg border border-border p-6">
              <div className="text-sm font-medium">Lightweight search libraries</div>
              <p className="mt-2 text-sm text-muted-foreground">
                Easy to embed, but you&apos;re responsible for building the rest
                of the search-engine experience yourself.
              </p>
            </div>
            <div className="rounded-lg border border-accent/40 bg-accent/5 p-6">
              <div className="text-sm font-medium">Tachyon</div>
              <p className="mt-2 text-sm text-muted-foreground">
                A standalone search engine focused on performance,
                simplicity, self-hosting, and developer experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
          <h2 className="text-2xl font-semibold tracking-tight">How a query flows</h2>
          <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
            Requests are parsed, run through the query engine against the
            inverted index and filters, ranked with BM25, then returned.
          </p>
          <div className="mx-auto mt-8 max-w-xs text-foreground">
            <QueryPipelineDiagram className="w-full" />
          </div>
          <Link
            href="/architecture"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
          >
            Explore the architecture
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 px-4 py-16 text-center sm:px-6">
          <h2 className="text-2xl font-semibold tracking-tight">Open source, self-hosted</h2>
          <GithubStatsBadge />
        </div>
      </section>
    </>
  );
}
