import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Benchmarks",
  description:
    "How Tachyon's performance will be measured and reported — methodology, hardware, and dataset sizes.",
  alternates: { canonical: "/benchmarks" },
};

const datasetSizes = ["100K", "1M", "10M", "100M"];

const methodology = [
  {
    title: "Hardware",
    body: "The exact instance type, CPU, memory, and disk used for every run will be published alongside the numbers — not just described in prose.",
  },
  {
    title: "Dataset",
    body: "Corpus size, average document size, field cardinality, and where the dataset itself comes from (synthetic vs. real-world) will be documented per benchmark.",
  },
  {
    title: "Query types",
    body: "Separate numbers for single-term, multi-term, filtered, faceted, and sorted queries — a single blended average hides too much.",
  },
  {
    title: "Concurrency",
    body: "Latency and throughput reported at a range of concurrent client counts, not just a single-client best case.",
  },
  {
    title: "Configuration",
    body: "Every non-default flag used for a run (memtable size, merge thresholds, sync interval) will be listed — configuration changes performance.",
  },
  {
    title: "Version",
    body: "Each result set will be pinned to a specific Tachyon commit or release, so numbers don't silently drift out of date.",
  },
];

export default function BenchmarksPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Benchmarks</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Numbers only get published here once they can be reproduced by
        someone other than us, following the methodology below.
      </p>

      <div className="mt-8 rounded-lg border border-accent/40 bg-accent/5 p-6">
        <div className="text-sm font-medium">Results coming soon</div>
        <p className="mt-2 text-sm text-muted-foreground">
          We publish a number here only once it can be reproduced by someone
          other than us — hardware, dataset, and query mix fully disclosed,
          following the methodology below. See the{" "}
          <Link href="/roadmap" className="text-accent hover:underline">
            Roadmap
          </Link>{" "}
          for where the benchmark suite stands.
        </p>
      </div>

      <h2 className="mt-12 text-xl font-semibold tracking-tight">
        Planned dataset sizes
      </h2>
      <p className="mt-2 text-muted-foreground">
        Where technically feasible, each benchmark will be run at:
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {datasetSizes.map((size) => (
          <span
            key={size}
            className="rounded-md border border-border bg-muted px-3 py-1 font-mono text-sm"
          >
            {size} documents
          </span>
        ))}
      </div>

      <h2 className="mt-12 text-xl font-semibold tracking-tight">
        Methodology
      </h2>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {methodology.map((item) => (
          <div key={item.title} className="rounded-lg border border-border p-5">
            <div className="text-sm font-medium">{item.title}</div>
            <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-12 text-xl font-semibold tracking-tight">
        Comparisons
      </h2>
      <p className="mt-2 text-muted-foreground">
        Once Tachyon&apos;s own numbers are published, comparative benchmarks
        will follow the same rule: same hardware, same dataset, equivalent
        queries, documented configuration for every system under test, no
        cherry-picked results.
      </p>
    </div>
  );
}
