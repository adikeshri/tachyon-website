import type { Metadata } from "next";
import Link from "next/link";
import {
  QueryPipelineDiagram,
  StoragePipelineDiagram,
} from "@/components/architecture-diagram";

export const metadata: Metadata = {
  title: "Architecture",
  description:
    "How Tachyon indexes, stores, and queries data: the query pipeline, the storage engine, and what's ahead.",
  alternates: { canonical: "/architecture" },
};

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-border py-10 first:border-t-0 first:pt-0">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <div className="mt-3 space-y-3 text-muted-foreground">{children}</div>
    </section>
  );
}

export default function ArchitecturePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Architecture</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Tachyon is three crates wired together: <code>tachyon-index</code>{" "}
        (tokenizer and inverted index), <code>tachyon-query</code> (filter
        parsing, BM25 scoring, query execution), and{" "}
        <code>tachyon-storage</code> (write-ahead log and on-disk segment
        format), fronted by a single <code>tachyon-server</code> HTTP layer.
      </p>

      <Section id="query-pipeline" title="Query Pipeline">
        <p>
          A search request is parsed, run against the inverted index and any
          filters in parallel, ranked with BM25, and returned:
        </p>
        <div className="my-6 max-w-sm text-foreground">
          <QueryPipelineDiagram className="w-full" />
        </div>
        <p>
          For multi-term queries, execution uses block-max WAND pruning: the
          index tracks the maximum possible score contribution of each block
          of postings, so blocks that can&apos;t beat the current top-K
          results are skipped without being fully scored — the same
          candidate set and ranking as scoring everything, done in less
          work.
        </p>
      </Section>

      <Section id="inverted-index" title="Inverted Index">
        <p>
          Text fields are tokenized — alphanumeric runs become tokens,
          Unicode-normalized (NFD) with combining marks stripped, then
          lowercased and truncated at 64 characters. Han ideographs are
          segmented individually as standalone tokens; there is no stemming
          and no stop-word removal, so <code>&quot;running&quot;</code> and{" "}
          <code>&quot;run&quot;</code> are distinct tokens today. The
          inverted index maps each token to the postings list of documents
          containing it.
        </p>
      </Section>

      <Section id="bm25" title="BM25">
        <p>
          Ranking uses BM25, the standard lexical relevance function used
          across full-text search engines: term frequency in a document is
          rewarded, discounted by how common a term is across the whole
          collection, and normalized for document length. Fields can carry
          an optional per-field boost multiplier declared on the schema.
        </p>
      </Section>

      <Section id="storage-engine" title="Storage Engine">
        <p>
          New documents land in an in-memory memtable behind a write-ahead
          log. Once the memtable crosses{" "}
          <code>--max-memtable-docs</code> (default 100,000), it&apos;s
          flushed into a new, immutable, memory-mapped segment on disk.
          Every write goes through the WAL first — see{" "}
          <Link href="/docs/persistence" className="text-accent hover:underline">
            Persistence
          </Link>{" "}
          for the durability guarantees that follow from that.
        </p>
        <div className="my-6 max-w-xs text-foreground">
          <StoragePipelineDiagram className="w-full" />
        </div>
      </Section>

      <Section id="disk-segments" title="Disk Segments">
        <p>
          Each segment is a set of files — terms (an FST map), postings
          (fixed-size blocks with per-block skip metadata: max doc id, max
          term frequency, byte offset), columnar field values, and document
          bodies — each with a small magic-number and version header.
          Postings and column data are read lazily via mmap and decoded only
          for what a query actually touches, which is what keeps memory
          usage proportional to how much of the corpus is actively queried
          rather than to total corpus size.
        </p>
        <p>
          Because a search fans out across every committed segment plus the
          current memtable, segment count drives query latency independent
          of corpus size. A background tiered merge keeps that bounded: once
          a collection holds more than <code>--merge-trigger-segments</code>{" "}
          (default 8) segments, the smallest <code>--merge-fan-in</code>{" "}
          (default 4) by document count are folded into one.
        </p>
      </Section>

      <Section id="persistence" title="Persistence">
        <p>
          The write-ahead log is a sequence of checksummed frames — a
          record header, payload length, CRC32, then the JSON-encoded
          upsert or delete. On startup, the log is replayed to reconstruct
          anything not yet flushed to a segment; if it ends mid-record
          (a crash mid-write), replay stops at the first incomplete or
          checksum-failing frame and truncates there rather than refusing to
          start. How often the WAL is fsynced is the{" "}
          <code>--sync-interval-ms</code> flag — see{" "}
          <Link href="/docs/persistence" className="text-accent hover:underline">
            Persistence
          </Link>
          .
        </p>
      </Section>

      <Section id="concurrency" title="Concurrency">
        <p>
          Each collection guards its mutable state — the memtable, the
          segment list, and the WAL — behind a single read-write lock.
          Segments themselves are immutable and shared via reference
          counting, so a reader that has taken its snapshot of the segment
          list keeps querying it consistently even while a flush or merge
          swaps in new segments underneath for the next reader. Writes take
          the lock only briefly, to append to the memtable and WAL.
        </p>
      </Section>

      <Section id="memory-management" title="Memory Management">
        <p>
          The two levers that bound memory usage are{" "}
          <code>--max-memtable-docs</code> (how much unflushed data can
          accumulate in memory) and <code>--merge-fan-in</code> (a merge
          holds everything it&apos;s folding together in memory at once
          while it runs). Committed segment data itself is memory-mapped
          rather than loaded wholesale, so steady-state memory tracks the
          working set a workload actually touches.
        </p>
      </Section>

      <Section id="future-architecture" title="Future Architecture">
        <p>
          Tachyon runs as a single node today, by design — no clustering
          layer to operate. Distributed search, replication, and sharding are
          the next major milestones for teams that outgrow one node;
          synonyms, stemming, stop words, result highlighting, geo search,
          and nested documents extend the query surface after that. Full
          detail on the{" "}
          <Link href="/roadmap" className="text-accent hover:underline">
            Roadmap
          </Link>
          .
        </p>
      </Section>
    </div>
  );
}
