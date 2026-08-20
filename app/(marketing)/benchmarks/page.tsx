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
          We publish an official number here only once it can be reproduced
          by someone other than us — hardware, dataset, and query mix fully
          disclosed, following the{" "}
          <Link href="#methodology" className="text-accent hover:underline">
            full methodology
          </Link>{" "}
          further down this page. Until then, see the preliminary comparison
          below for a directional, fully-disclosed data point. See the{" "}
          <Link href="/roadmap" className="text-accent hover:underline">
            Roadmap
          </Link>{" "}
          for where the benchmark suite stands.
        </p>
      </div>

      <h2 className="mt-12 text-xl font-semibold tracking-tight">
        Preliminary comparison (informal, single run)
      </h2>
      <p className="mt-4 text-muted-foreground">
        This is not the reproducible, published benchmark suite described
        below — that is still an open item on the{" "}
        <Link href="/roadmap" className="text-accent hover:underline">
          Roadmap
        </Link>
        . It is one ad hoc run against Tachyon vs. Typesense, done in a single
        sitting on a laptop, with no repeated trials and no concurrency
        sweep. It&apos;s published here anyway, fully disclosed, because a
        directional data point with its limitations stated is more useful
        than no data point. Treat every number below as informal until it&apos;s
        superseded by the real suite.
      </p>

      <div className="mt-6 rounded-lg border border-border p-6">
        <div className="text-sm font-medium">
          What this run does and doesn&apos;t satisfy from the methodology below
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {preliminaryCoverage.map((item) => (
            <div key={item.title} className="flex gap-3">
              <span
                className={
                  item.met
                    ? "mt-0.5 shrink-0 font-mono text-xs text-accent"
                    : "mt-0.5 shrink-0 font-mono text-xs text-muted-foreground"
                }
              >
                {item.met ? "MET" : "GAP"}
              </span>
              <div>
                <div className="text-sm font-medium">{item.title}</div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <h3 className="mt-10 text-base font-semibold tracking-tight">
        Hardware
      </h3>
      <p className="mt-2 text-muted-foreground">
        MacBook Air, Apple M4, 24 GB unified memory, macOS 26.5.2. Both
        containers ran through Docker Desktop 29.7.2 (Linux VM, kernel
        6.12.76-linuxkit), which had 10 CPUs and 7.75 GiB RAM allocated —
        that VM allocation, not the full host, is the effective ceiling both
        engines ran under. One engine ran at a time; they never competed for
        resources with each other, but ordinary background activity on the
        host was not suppressed or controlled for.
      </p>

      <h3 className="mt-8 text-base font-semibold tracking-tight">
        Software under test
      </h3>
      <p className="mt-2 text-muted-foreground">
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">
          adikeshri/tachyon:latest
        </code>{" "}
        (digest{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
          sha256:92a0dd9b…0445dd
        </code>
        ) vs.{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">
          typesense/typesense:30.2
        </code>{" "}
        (digest{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
          sha256:610f2d34…c1e110
        </code>
        ), the latest stable Typesense tag at the time — 31.0 existed only as
        a release candidate. Not a commit-pinned Tachyon build, which the
        methodology below requires; the published image tag is the closest
        substitute used here. Both ran with default configuration: no
        non-default flags for Tachyon; Typesense was started with only{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">
          --data-dir
        </code>{" "}
        and{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">
          --api-key
        </code>
        . Typesense&apos;s default response highlighting was left on and
        Tachyon has no highlighting feature to disable — the two are not
        doing identical work per query, and that gap is not backed out of
        the latency numbers below.
      </p>

      <h3 className="mt-8 text-base font-semibold tracking-tight">
        Dataset
      </h3>
      <p className="mt-2 text-muted-foreground">
        Synthetic product-catalog documents — <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">title</code>,{" "}
        <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">description</code>,{" "}
        <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">brand</code> (faceted keyword),{" "}
        <code className="rounded bg-muted px-1 py-0.5 font-mono text-xs">price</code> (filterable/sortable int) —
        generated from a fixed vocabulary and a fixed random seed, roughly
        150–250 bytes per document. The same generated corpus, and the same
        document ids, were reused for both engines and all three sizes: the
        1M run is the first 1,000,000 lines of the same file the 5M run
        reads in full. No real-world data was used, and no field this small
        stresses long-document tokenization or storage the way a real
        catalog with longer body text would.
      </p>

      <h3 className="mt-8 text-base font-semibold tracking-tight">
        Query mix and concurrency
      </h3>
      <p className="mt-2 text-muted-foreground">
        500 queries, drawn from the same fixed vocabulary as the corpus so
        every term actually appears in it: 150 single-word product-noun
        queries, 100 single-word adjective queries, 150 two-word
        adjective+noun queries, and 100 brand+noun queries, in a fixed
        random order reused across both engines and all three sizes. No
        filters, facets, or sort clauses were exercised — every query was a
        plain text search. All 500 ran sequentially from a single client
        over one persistent connection; the first 5 were discarded as
        connection/cache warmup and excluded from the latency figures below.
        Nothing here measures throughput under concurrent load or query
        types other than plain text search — both are open gaps against the
        methodology below.
      </p>

      <h3 className="mt-8 text-base font-semibold tracking-tight">
        How memory was measured
      </h3>
      <p className="mt-2 text-muted-foreground">
        Real per-process resident memory, read from{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">
          /proc/&lt;pid&gt;/status
        </code>{" "}
        inside each container — not <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">docker stats</code>,
        whose container-wide cgroup figure includes reclaimable page cache
        and understates how an mmap-based engine like Tachyon actually
        behaves. <strong>Peak</strong> is the highest reading sampled once a
        second across ingest and the full query run. <strong>Steady</strong> is
        a reading taken about five seconds after the 500 queries finish —
        deliberately after query traffic, not right after ingest, so it
        reflects working-set memory once the collection has been touched by
        realistic reads rather than a cold snapshot.
      </p>

      <h3 className="mt-10 text-lg font-semibold tracking-tight">Results</h3>
      <p className="mt-2 text-sm text-muted-foreground">
        The better-performing value in each row is highlighted in{" "}
        <span className="font-semibold text-success">green</span>.
      </p>
      <div className="mt-4 space-y-8">
        {preliminaryResults.map((group) => (
          <div key={group.scale}>
            <div className="text-sm font-medium text-muted-foreground">
              {group.scale} documents
            </div>
            <div className="mt-2 overflow-x-auto rounded-lg border border-border">
              <table className="w-full min-w-[480px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50 text-left">
                    <th className="px-4 py-2 font-medium">Metric</th>
                    <th className="px-4 py-2 font-medium">Tachyon</th>
                    <th className="px-4 py-2 font-medium">Typesense 30.2</th>
                  </tr>
                </thead>
                <tbody>
                  {group.rows.map((row) => {
                    const tachyonWins = row.higherIsBetter
                      ? row.tachyon > row.typesense
                      : row.tachyon < row.typesense;
                    const typesenseWins = row.higherIsBetter
                      ? row.typesense > row.tachyon
                      : row.typesense < row.tachyon;
                    return (
                      <tr key={row.label} className="border-b border-border last:border-0">
                        <td className="px-4 py-2 text-muted-foreground">{row.label}</td>
                        <td
                          className={
                            tachyonWins
                              ? "px-4 py-2 font-mono text-xs font-semibold text-success"
                              : "px-4 py-2 font-mono text-xs text-muted-foreground"
                          }
                        >
                          {row.format(row.tachyon)}
                        </td>
                        <td
                          className={
                            typesenseWins
                              ? "px-4 py-2 font-mono text-xs font-semibold text-success"
                              : "px-4 py-2 font-mono text-xs text-muted-foreground"
                          }
                        >
                          {row.format(row.typesense)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-8 text-sm text-muted-foreground">
        Directionally: Tachyon ingested faster and used substantially less
        memory at every size tested, with Typesense&apos;s baseline single-node
        consensus overhead (~200–300 MiB before any data is loaded) a large
        part of the gap at 100K documents specifically. Tachyon&apos;s on-disk
        footprint was larger than Typesense&apos;s at 1M and 5M documents — it
        trades disk space for the lower memory use. None of this should be
        read as a substitute for the real benchmark suite below; it&apos;s a
        single, fully-disclosed data point.
      </p>

      <h2 className="mt-16 text-xl font-semibold tracking-tight">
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

      <h2
        id="methodology"
        className="mt-12 scroll-mt-20 text-xl font-semibold tracking-tight"
      >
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

const preliminaryCoverage: { title: string; body: string; met: boolean }[] = [
  {
    title: "Hardware",
    body: "Fully disclosed below — laptop model, chip, host RAM, and the Docker Desktop VM's CPU/RAM allocation.",
    met: true,
  },
  {
    title: "Dataset",
    body: "Corpus size, document shape, and generation method documented below. Synthetic only.",
    met: true,
  },
  {
    title: "Configuration",
    body: "Both engines ran on default configuration; the flags used are listed below.",
    met: true,
  },
  {
    title: "Version",
    body: "Pinned to a Docker image tag and digest, not a specific Tachyon commit or release.",
    met: false,
  },
  {
    title: "Query types",
    body: "One blended pool of plain-text queries. No separate filtered, faceted, or sorted numbers.",
    met: false,
  },
  {
    title: "Concurrency",
    body: "Single client, sequential requests only. No throughput or latency-under-load figures.",
    met: false,
  },
];

const fmtSeconds = (n: number) => `${n.toFixed(2)}s`;
const fmtThroughput = (n: number) => `${n.toFixed(1)}K docs/s`;
const fmtMiB = (n: number) => `${n.toFixed(1)} MiB`;
const fmtMs = (n: number) => `${n.toFixed(2)} ms`;

type MetricRow = {
  label: string;
  higherIsBetter?: boolean;
  tachyon: number;
  typesense: number;
  format: (n: number) => string;
};

const preliminaryResults: { scale: string; rows: MetricRow[] }[] = [
  {
    scale: "100K",
    rows: [
      { label: "Ingest time", tachyon: 0.99, typesense: 1.57, format: fmtSeconds },
      { label: "Ingest throughput", higherIsBetter: true, tachyon: 101.3, typesense: 63.6, format: fmtThroughput },
      { label: "Memory, peak", tachyon: 24.2, typesense: 367.1, format: fmtMiB },
      { label: "Memory, steady", tachyon: 24.2, typesense: 343.3, format: fmtMiB },
      { label: "Disk size", tachyon: 56.2, typesense: 40.8, format: fmtMiB },
      { label: "Search latency, best case", tachyon: 1.0, typesense: 1.82, format: fmtMs },
      { label: "Search latency, p95", tachyon: 4.01, typesense: 5.41, format: fmtMs },
      { label: "Search latency, p99", tachyon: 4.84, typesense: 6.62, format: fmtMs },
      { label: "Search latency, worst case", tachyon: 6.16, typesense: 8.89, format: fmtMs },
    ],
  },
  {
    scale: "1M",
    rows: [
      { label: "Ingest time", tachyon: 11.73, typesense: 18.25, format: fmtSeconds },
      { label: "Ingest throughput", higherIsBetter: true, tachyon: 85.3, typesense: 54.8, format: fmtThroughput },
      { label: "Memory, peak", tachyon: 108.3, typesense: 486.8, format: fmtMiB },
      { label: "Memory, steady", tachyon: 108.3, typesense: 462.9, format: fmtMiB },
      { label: "Disk size", tachyon: 590.7, typesense: 444.5, format: fmtMiB },
      { label: "Search latency, best case", tachyon: 3.76, typesense: 4.3, format: fmtMs },
      { label: "Search latency, p95", tachyon: 11.07, typesense: 17.61, format: fmtMs },
      { label: "Search latency, p99", tachyon: 19.42, typesense: 19.55, format: fmtMs },
      { label: "Search latency, worst case", tachyon: 25.55, typesense: 44.73, format: fmtMs },
    ],
  },
  {
    scale: "5M",
    rows: [
      { label: "Ingest time", tachyon: 79.74, typesense: 105.41, format: fmtSeconds },
      { label: "Ingest throughput", higherIsBetter: true, tachyon: 62.7, typesense: 47.4, format: fmtThroughput },
      { label: "Memory, peak", tachyon: 426.7, typesense: 995.1, format: fmtMiB },
      { label: "Memory, steady", tachyon: 426.3, typesense: 944.7, format: fmtMiB },
      { label: "Disk size", tachyon: 2875.6, typesense: 1764.6, format: fmtMiB },
      { label: "Search latency, best case", tachyon: 15.6, typesense: 15.28, format: fmtMs },
      { label: "Search latency, p95", tachyon: 38.98, typesense: 89.12, format: fmtMs },
      { label: "Search latency, p99", tachyon: 65.16, typesense: 101.69, format: fmtMs },
      { label: "Search latency, worst case", tachyon: 106.39, typesense: 280.02, format: fmtMs },
    ],
  },
];
