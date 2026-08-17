import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GitHubIcon } from "@/components/icons";
import { GITHUB_URL } from "@/lib/github";

export function Hero() {
  return (
    <section className="mx-auto flex max-w-4xl flex-col items-center px-4 py-24 text-center sm:px-6 sm:py-32">
      <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
        Fast, lightweight search built in Rust.
      </h1>
      <p className="mt-6 max-w-2xl text-balance text-lg text-muted-foreground">
        Tachyon is an open-source search engine designed for fast full-text
        search without the operational complexity of heavyweight search
        infrastructure.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/docs/getting-started"
          className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
        >
          Get Started
          <ArrowRight className="size-4" aria-hidden />
        </Link>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
        >
          <GitHubIcon className="size-4" />
          View on GitHub
        </a>
        <Link
          href="/benchmarks"
          className="inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          See Benchmarks
        </Link>
      </div>
    </section>
  );
}
