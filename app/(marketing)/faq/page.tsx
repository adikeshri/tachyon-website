import type { Metadata } from "next";
import Link from "next/link";
import { faqJsonLd, jsonLdScriptProps } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about Tachyon — production readiness, resource usage, licensing, and how it compares to other engines.",
  alternates: { canonical: "/faq" },
};

const faqs: { question: string; answer: React.ReactNode; plainAnswer: string }[] = [
  {
    question: "Is Tachyon production ready?",
    answer: (
      <>
        Tachyon is under active development. Every feature documented is
        tested end to end, but you should read{" "}
        <Link href="/docs/persistence" className="text-accent hover:underline">
          Persistence
        </Link>{" "}
        for the exact durability guarantees before relying on it for data you
        can&apos;t afford to lose, and check the{" "}
        <Link href="/roadmap" className="text-accent hover:underline">
          Roadmap
        </Link>{" "}
        for what hasn&apos;t shipped yet — clustering and replication in
        particular, which affect how much redundancy you have in production.
      </>
    ),
    plainAnswer:
      "Tachyon is under active development. Every documented feature is tested end to end, but it has no clustering or replication yet, so a single instance is a single point of failure. Read the Persistence docs for exact durability guarantees before relying on it for data you can't afford to lose.",
  },
  {
    question: "How much RAM does Tachyon need?",
    answer: (
      <>
        There&apos;s no fixed number — memory usage tracks how much of the
        corpus is actively being queried, not total corpus size, because
        segments are memory-mapped and decoded lazily. See{" "}
        <Link href="/docs/persistence" className="text-accent hover:underline">
          Persistence
        </Link>{" "}
        for how that works, and the{" "}
        <Link href="/benchmarks" className="text-accent hover:underline">
          preliminary benchmark
        </Link>{" "}
        for measured memory figures at 100K/1M/5M documents as a reference
        point.
      </>
    ),
    plainAnswer:
      "There's no fixed number. Memory usage tracks how much of the corpus is actively queried, not total corpus size, because segments are memory-mapped and decoded lazily rather than held resident. See the Persistence docs for the mechanism and the Benchmarks page for measured figures at 100K/1M/5M documents.",
  },
  {
    question: "Does Tachyon support vector or semantic search?",
    answer: (
      <>
        No. Tachyon does lexical (BM25) search, not vector or hybrid search —
        it is explicitly not a vector database. See the{" "}
        <Link href="/roadmap" className="text-accent hover:underline">
          Roadmap
        </Link>{" "}
        for the current status; it is not on the near-term roadmap today.
      </>
    ),
    plainAnswer:
      "No. Tachyon is a lexical (BM25) search engine, not a vector database — it does not do vector or hybrid semantic search. It is not on the near-term roadmap.",
  },
  {
    question: "Can Tachyon replace Elasticsearch?",
    answer: (
      <>
        For application search specifically — searching, filtering, faceting,
        sorting a document collection — often yes. For log analytics,
        aggregations, or anything that depends on the broader ELK/Kibana
        ecosystem, no; Tachyon doesn&apos;t have an aggregation framework or a
        dashboard product. See{" "}
        <Link href="/compare/elasticsearch" className="text-accent hover:underline">
          Tachyon vs. Elasticsearch
        </Link>{" "}
        for the detailed comparison.
      </>
    ),
    plainAnswer:
      "For application search — searching, filtering, faceting, sorting a document collection — often yes. For log analytics, the aggregation framework, or anything depending on Kibana, no. See the Tachyon vs. Elasticsearch comparison for detail.",
  },
  {
    question: "Is Tachyon free? What license is it under?",
    answer: (
      <>
        Yes. Tachyon is open source under the{" "}
        <a
          href="https://www.apache.org/licenses/LICENSE-2.0"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:underline"
        >
          Apache-2.0 license
        </a>
        , free to self-host with no usage limits, no per-record or per-search
        cost, and no copyleft obligations on how you use it.
      </>
    ),
    plainAnswer:
      "Yes. Tachyon is open source under the Apache-2.0 license — free to self-host, no usage limits, no per-record or per-search cost, and no copyleft obligations.",
  },
  {
    question: "How does Tachyon compare to Typesense?",
    answer: (
      <>
        They&apos;re the closest architectural match on the market: both
        typo-tolerant, self-hosted, single-binary engines. The biggest
        differences are memory model (Typesense holds its index in RAM;
        Tachyon mmaps segments) and license (GPL-3.0 vs. Apache-2.0). See{" "}
        <Link href="/compare/typesense" className="text-accent hover:underline">
          Tachyon vs. Typesense
        </Link>{" "}
        for the full comparison, including a preliminary benchmark.
      </>
    ),
    plainAnswer:
      "They're the closest architectural match on the market: both typo-tolerant, self-hosted, single-binary engines. The biggest differences are memory model (Typesense holds its index in RAM; Tachyon memory-maps segments) and license (GPL-3.0 vs. Apache-2.0).",
  },
  {
    question: "Does Tachyon support clustering or replication?",
    answer: (
      <>
        Not yet. Tachyon runs as a single node today, by design — see{" "}
        <Link href="/architecture#future-architecture" className="text-accent hover:underline">
          Architecture → Future Architecture
        </Link>
        . Distributed search, replication, and sharding are the next major
        milestones on the{" "}
        <Link href="/roadmap" className="text-accent hover:underline">
          Roadmap
        </Link>
        .
      </>
    ),
    plainAnswer:
      "Not yet. Tachyon runs as a single node today, by design. Distributed search, replication, and sharding are the next major milestones on the Roadmap.",
  },
  {
    question: "What languages does Tachyon have official SDKs for?",
    answer: (
      <>
        TypeScript/JavaScript, Python, and C#/.NET — see{" "}
        <Link href="/docs/sdks" className="text-accent hover:underline">
          SDKs
        </Link>
        . Anything else can use the REST{" "}
        <Link href="/api" className="text-accent hover:underline">
          API
        </Link>{" "}
        directly; it&apos;s plain JSON over HTTP with no SDK required.
      </>
    ),
    plainAnswer:
      "TypeScript/JavaScript, Python, and C#/.NET have official SDKs. Any other language can use the REST API directly — it's plain JSON over HTTP, no SDK required.",
  },
  {
    question: "How do I run Tachyon in production?",
    answer: (
      <>
        As a single Docker container with a persistent volume for
        `--data-dir` — see{" "}
        <Link href="/docs/deployment" className="text-accent hover:underline">
          Deployment
        </Link>
        . There&apos;s no official Compose or Kubernetes manifest, but the{" "}
        <Link href="/docs/guides/docker-compose" className="text-accent hover:underline">
          Docker Compose
        </Link>{" "}
        and{" "}
        <Link href="/docs/guides/kubernetes" className="text-accent hover:underline">
          Kubernetes
        </Link>{" "}
        guides walk through adapting Tachyon&apos;s image and flags to either.
      </>
    ),
    plainAnswer:
      "As a single Docker container with a persistent volume for --data-dir. There's no official Compose or Kubernetes manifest, but the Docker Compose and Kubernetes guides walk through adapting Tachyon's image and flags to either.",
  },
  {
    question: "Does Tachyon support typo tolerance out of the box?",
    answer: (
      <>
        Yes, on by default, using Damerau-Levenshtein edit distance scaled to
        query-token length. See{" "}
        <Link href="/docs/typo-tolerance" className="text-accent hover:underline">
          Typo Tolerance
        </Link>{" "}
        for the exact thresholds and how to tune or disable it per
        collection.
      </>
    ),
    plainAnswer:
      "Yes, on by default, using Damerau-Levenshtein edit distance scaled to query-token length. It can be tuned or disabled per collection.",
  },
];

export default function FAQPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <script {...jsonLdScriptProps(faqJsonLd(faqs.map((f) => ({ question: f.question, answer: f.plainAnswer }))))} />
      <h1 className="text-3xl font-semibold tracking-tight">Frequently asked questions</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Straight answers, including where the answer is &quot;not yet.&quot;
      </p>

      <dl className="mt-12 flex flex-col gap-10">
        {faqs.map((faq) => (
          <div key={faq.question}>
            <dt className="text-lg font-semibold tracking-tight">{faq.question}</dt>
            <dd className="mt-2 text-muted-foreground">{faq.answer}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
