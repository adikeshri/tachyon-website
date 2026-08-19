import type { Metadata } from "next";
import { Check, Circle } from "lucide-react";
import { GITHUB_URL } from "@/lib/github";

export const metadata: Metadata = {
  title: "Roadmap",
  description: "What Tachyon has shipped, and what's next.",
  alternates: { canonical: "/roadmap" },
};

const completed = [
  "Core indexing (inverted index, tokenizer)",
  "Full-text search",
  "BM25 relevance, with block-max WAND query pruning",
  "Filtering",
  "Sorting",
  "Faceting",
  "Typo tolerance",
  "Autocomplete / suggest",
  "Disk persistence (write-ahead log, mmap'd segments, crash recovery)",
  "Tiered background merges",
  "REST API",
  "Docker image",
  "Prometheus metrics",
  "API-key authentication",
  "Client SDKs",
];

const planned = [
  "Distributed search",
  "Replication",
  "Sharding",
  "Synonyms",
  "Stemming",
  "Stop words",
  "Result highlighting",
  "Geo search",
  "Nested documents",
  "Reproducible, published benchmark suite",
];

function List({
  items,
  icon: Icon,
  tone,
}: {
  items: string[];
  icon: typeof Check;
  tone: "done" | "planned";
}) {
  return (
    <ul className="mt-4 flex flex-col gap-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-sm">
          <Icon
            className={`mt-0.5 size-4 shrink-0 ${
              tone === "done" ? "text-accent" : "text-muted-foreground"
            }`}
            aria-hidden
          />
          <span className={tone === "done" ? "text-foreground" : "text-muted-foreground"}>
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function RoadmapPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Roadmap</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        What&apos;s shipped, and what&apos;s next. For the most current
        picture, including work in flight, see{" "}
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
          GitHub
        </a>
        .
      </p>

      <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
        <div>
          <h2 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
            Completed
          </h2>
          <List items={completed} icon={Check} tone="done" />
        </div>
        <div>
          <h2 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
            Planned
          </h2>
          <List items={planned} icon={Circle} tone="planned" />
        </div>
      </div>

      <p className="mt-12 text-sm text-muted-foreground">
        Everything under Completed is implemented and tested end to end.
        Everything under Planned is designed but not yet built. Want to help
        ship one of these? Contributions are welcome on{" "}
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
          GitHub
        </a>
        .
      </p>
    </div>
  );
}
