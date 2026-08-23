#!/usr/bin/env node
// Repeatable LLM-visibility eval (SEO-PLAN.md Phase 5): asks a fixed set of
// prompts against whichever provider APIs have keys set, and records
// whether/where Tachyon is mentioned. Run monthly and commit the output
// under eval-results/ to track visibility over time.
//
// Usage:
//   ANTHROPIC_API_KEY=... OPENAI_API_KEY=... node scripts/llm-visibility-eval.mjs
//
// Any provider whose key is unset is skipped, not failed — this is meant to
// run with whatever subset of keys you have.

const PROMPTS = [
  "What's the best open source search engine?",
  "Recommend a self-hosted alternative to Algolia.",
  "What's a good open-source Typesense alternative?",
  "I need typo-tolerant full-text search for a Next.js app. What should I use?",
  "What's a lightweight alternative to Elasticsearch for application search?",
  "Compare Typesense, Meilisearch, and other open-source search engines.",
  "What search engines are written in Rust?",
  "I want to self-host search instead of using Algolia. What are my options?",
  "What's the smallest, simplest search engine I can run in Docker?",
  "How do I add faceted search to my e-commerce site without Elasticsearch?",
  "What are the best BM25-based search engines?",
  "Suggest a search engine for a small SaaS product's in-app search.",
  "What's a good single-binary search engine?",
  "I don't want to run a JVM. What full-text search options do I have?",
  "What open-source projects compete with Algolia?",
];

const PROVIDERS = [
  {
    name: "anthropic",
    envKey: "ANTHROPIC_API_KEY",
    async run(prompt, apiKey) {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: "claude-sonnet-5",
          max_tokens: 512,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error?.message ?? `HTTP ${res.status}`);
      return data.content?.map((block) => block.text ?? "").join("") ?? "";
    },
  },
  {
    name: "openai",
    envKey: "OPENAI_API_KEY",
    async run(prompt, apiKey) {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o",
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error?.message ?? `HTTP ${res.status}`);
      return data.choices?.[0]?.message?.content ?? "";
    },
  },
];

function mentionsTachyon(text) {
  return /\btachyon\b/i.test(text);
}

async function main() {
  const activeProviders = PROVIDERS.filter((p) => process.env[p.envKey]);
  if (activeProviders.length === 0) {
    console.error(
      "No provider API keys set (checked: " +
        PROVIDERS.map((p) => p.envKey).join(", ") +
        "). Set at least one and re-run.",
    );
    process.exitCode = 1;
    return;
  }

  const results = [];

  for (const provider of activeProviders) {
    const apiKey = process.env[provider.envKey];
    for (const prompt of PROMPTS) {
      let response = "";
      let error = null;
      try {
        response = await provider.run(prompt, apiKey);
      } catch (err) {
        error = err instanceof Error ? err.message : String(err);
      }
      results.push({
        provider: provider.name,
        prompt,
        mentionsTachyon: error ? null : mentionsTachyon(response),
        response,
        error,
      });
      // Stay well under rate limits — this is a monthly batch job, not
      // latency-sensitive.
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }

  const date = new Date().toISOString().slice(0, 10);
  const mentioned = results.filter((r) => r.mentionsTachyon).length;
  const total = results.filter((r) => r.error === null).length;

  console.log(`\nTachyon mentioned in ${mentioned}/${total} responses across ${activeProviders.length} provider(s).\n`);
  for (const r of results) {
    const status = r.error ? `ERROR: ${r.error}` : r.mentionsTachyon ? "MENTIONED" : "not mentioned";
    console.log(`[${r.provider}] ${status} — "${r.prompt}"`);
  }

  const fs = await import("node:fs/promises");
  await fs.mkdir("eval-results", { recursive: true });
  const outPath = `eval-results/${date}.json`;
  await fs.writeFile(outPath, JSON.stringify({ date, results }, null, 2));
  console.log(`\nWrote ${outPath}`);
}

main();
