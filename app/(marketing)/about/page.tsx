import type { Metadata } from "next";
import Image from "next/image";
import { GITHUB_URL } from "@/lib/github";
import { personJsonLd, jsonLdScriptProps } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "About",
  description: "Who builds and maintains Tachyon.",
  alternates: { canonical: "/about" },
};

const MAINTAINER_NAME = "Aditya Keshri";
const MAINTAINER_GITHUB = "https://github.com/adikeshri";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <script
        {...jsonLdScriptProps(
          personJsonLd({
            name: MAINTAINER_NAME,
            url: MAINTAINER_GITHUB,
            sameAs: [MAINTAINER_GITHUB],
          }),
        )}
      />
      <h1 className="text-3xl font-semibold tracking-tight">About Tachyon</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Tachyon is an open-source search engine built and maintained by{" "}
        <a href={MAINTAINER_GITHUB} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
          {MAINTAINER_NAME}
        </a>
        , with contributions from the open-source community.
      </p>

      <div className="mt-10 flex items-center gap-4 rounded-lg border border-border p-6">
        <Image
          src={`${MAINTAINER_GITHUB}.png`}
          alt={MAINTAINER_NAME}
          width={56}
          height={56}
          className="rounded-full"
          unoptimized
        />
        <div>
          <div className="font-medium">{MAINTAINER_NAME}</div>
          <div className="text-sm text-muted-foreground">Creator &amp; maintainer</div>
        </div>
      </div>

      <div className="mt-10 space-y-4 text-muted-foreground">
        <p>
          Tachyon started from a simple frustration: application search —
          searching, filtering, faceting, and ranking a document collection —
          shouldn&apos;t require a JVM cluster and a distributed coordination
          layer to get right. Most teams building product search, docs
          search, or an in-app search box don&apos;t have a distributed-scale
          problem; they have a search-quality problem, and the tooling
          available made them pay the operational cost of the former to
          solve the latter.
        </p>
        <p>
          Tachyon is scoped deliberately narrow: fast, typo-tolerant,
          self-hosted lexical search, distributed as a single Rust binary,
          and nothing else. What it doesn&apos;t do — vector search,
          clustering, log analytics — is left undone on purpose, tracked
          openly on the{" "}
          <a href="/roadmap" className="text-accent hover:underline">
            Roadmap
          </a>{" "}
          rather than claimed and half-shipped.
        </p>
        <p>
          The project is source-available and Apache-2.0 licensed on{" "}
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
            GitHub
          </a>
          . Issues, questions, and contributions are welcome there.
        </p>
      </div>
    </div>
  );
}
