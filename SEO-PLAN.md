# Tachyon discoverability plan — search engines + AI agents

Goal as stated: be the default first answer when someone Googles for a search
engine, or asks an AI agent to pick one.

## Reality check (read this first)

Two parts of that goal have very different difficulty:

- **Being retrievable and citable** when an agent or search engine looks —
  highly achievable, mostly mechanical, weeks not years. Most of this plan.
- **Being the default recommendation** — that comes from corpus density: how
  many *independent* pages mention Tachyon next to "search engine".
  Elasticsearch, Algolia, Meilisearch and Typesense have a decade of that.
  On-site work cannot manufacture it; Phase 4 (off-site) is the only lever,
  and it compounds slowly.

Two constraints that shape everything below:

1. **The name collides.** "Tachyon" is overwhelmingly a physics particle, plus
   several unrelated products. Ranking for the bare word is unwinnable *and
   worthless* — nobody searching "tachyon" wants a search engine. Every
   keyword decision here targets intent-bearing queries instead
   ("typesense alternative", "self-hosted search engine", "rust full-text
   search"), and uses schema.org markup to disambiguate the entity.
2. **The proof isn't published yet.** `README.md` still lists the reproducible
   benchmark suite as an open item, and `/benchmarks` says as much. Claims of
   "fast" without a reproducible suite get discounted by reviewers, by
   Google's helpful-content systems, and by LLMs. Phase 2.7 is not optional
   garnish — it's the credibility base the rest sits on.

---

## Phase 0 — Foundations (blocking; do before anything else)

Everything downstream bakes in an absolute URL. Changing the domain after
indexing means redirect chains and lost equity, so settle it first.

### 0.1 Decide the production domain — BLOCKER

`https://tachyon.dev` is hardcoded in three places:

- [app/layout.tsx:16](app/layout.tsx:16)
- [app/robots.ts:3](app/robots.ts:3)
- [app/sitemap.ts:5](app/sitemap.ts:5)

`README.md` says the production domain hasn't been chosen. `tachyon.dev`
currently resolves to `162.255.119.201`, a Namecheap parking address — i.e.
it appears to be registered by someone else. **Confirm whether you own it.**

If not, pick a domain that does double duty as a keyword and a
disambiguator — the hostname is itself a ranking and entity signal, and
"search" in the domain separates you from the particle:

- `tachyonsearch.dev` ← recommended
- `tachyon.sh`, `usetachyon.com`, `trytachyon.dev`

Whatever you pick, register it *and* the `.com` if cheap, and 301 the spares.

### 0.2 Single source of truth for site identity

Create `lib/site.ts`:

```ts
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://tachyonsearch.dev";
export const siteName = "Tachyon";
export const tagline = "Open-source full-text search engine built in Rust";
export const siteDescription = "...";
```

Replace the three hardcoded copies. Add to root metadata in
[app/layout.tsx](app/layout.tsx): `applicationName`, `authors`, `creator`,
`keywords`, `category`, and `verification` (Phase 0.4).

### 0.3 Canonical hygiene

`/docs`, `/api`, and all four marketing pages already set
`alternates.canonical` — good. Every new route added in this plan must set one
too. Add it to the checklist for new pages.

### 0.4 Register with the engines

- **Google Search Console** — verify via `metadata.verification.google`,
  submit `sitemap.xml`. Without this you are blind to query data.
- **Bing Webmaster Tools** — also feeds ChatGPT/Copilot web results, so this
  matters more for the AI half of the goal than its market share suggests.
- **IndexNow** — drop the key file in `public/`, ping on deploy. Near-instant
  recrawl on Bing/Yandex, ~15 minutes of work.

---

## Phase 1 — Make the site machine-readable

This is the "asking an AI agent" half. Cheap, fast, and the site currently has
none of it (`grep` for `ld+json` returns nothing).

### 1.1 JSON-LD structured data

Follow the bundled Next 16 guide at
`node_modules/next/dist/docs/01-app/02-guides/json-ld.md`: a native `<script
type="application/ld+json">`, with `JSON.stringify(x).replace(/</g,
'\\u003c')` for XSS safety. Do **not** use `next/script`.

Add `lib/structured-data.ts` with builders, then wire:

| Route | Schema |
|---|---|
| root layout | `Organization`, `WebSite` |
| `/` | `SoftwareApplication` + `SoftwareSourceCode` |
| `/docs/*`, `/api/*` | `TechArticle` + `BreadcrumbList` |
| `/docs/quickstart`, `/docs/installation` | `HowTo` |
| `/faq` | `FAQPage` |
| `/compare/*` | `WebPage` + comparison `ItemList` |
| `/changelog` | `ItemList` of releases |
| `/blog/*` | `BlogPosting` |

`SoftwareSourceCode` should carry `codeRepository`, `programmingLanguage:
"Rust"`, `license`, `runtimePlatform`. `SoftwareApplication` should carry
`applicationCategory: "DeveloperApplication"`, `operatingSystem`,
`softwareVersion`, `downloadUrl`, and `offers: { price: 0 }`.

Set expectations correctly: **schema markup is not a ranking boost.** Its
value here is (a) entity disambiguation — telling Google and every LLM
scraper that "Tachyon" is a software product, not a particle — and (b) clean
machine extraction. Given the name collision, (a) alone justifies the work.

Optional: `schema-dts` for type safety. Validate with the Rich Results Test
and validator.schema.org.

### 1.2 `llms.txt` and `llms-full.txt`

`fumadocs-core` ships this — `llms` is exported from
`fumadocs-core/source/llms` (verified present in the installed version).

- `app/llms.txt/route.ts` — a hand-written header (what Tachyon is, one-line
  install, links to the key pages) followed by
  `llms(docsSource).index()` and `llms(apiSource).index()`.
- `app/llms-full.txt/route.ts` — every page concatenated, via
  `await page.data.getText('processed')` (confirmed on the fumadocs-mdx page
  type).

Both `export const dynamic = 'force-static'`. Add both to `sitemap.ts` and
reference `llms.txt` from `robots.ts`.

### 1.3 Serve raw Markdown per page

The convention agents now expect (Next.js, Stripe, Anthropic all do this):
appending `.md` to any docs URL returns plain Markdown.

- Add a route that matches `/docs/*.md` and `/api/*.md` and returns
  `page.data.getText('processed')` as `text/markdown`.
- Optionally also honour `Accept: text/markdown` via `middleware.ts`.
- Emit `<link rel="alternate" type="text/markdown" href="…">` in each page's
  head so the alternate is discoverable.
- Add a visible **"Copy page as Markdown"** button to the docs layout.

This is the single most direct thing you can do for "an agent asked about
search and got a usable answer".

### 1.4 Upgrade `robots.ts`

Currently one blanket `allow: /`. Replace with explicit per-agent rules for
`GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-User`,
`Claude-SearchBot`, `PerplexityBot`, `Perplexity-User`, `Google-Extended`,
`Applebot-Extended`, `Bingbot`, `CCBot`, `Amazonbot`,
`meta-externalagent`, `Bytespider`.

Explicit allows are partly belt-and-braces, but they document intent and
they're what the crawler operators' own guidance asks for.

**Decide deliberately:** allowing `Google-Extended`, `CCBot` and
`Applebot-Extended` means your docs become training data. That is exactly what
you want here, but it's a one-way door for anything already crawled — say so
out loud rather than defaulting into it.

Keep `/search-api` disallowed. Make sure nothing blocks `/llms.txt`.

### 1.5 Sitemap improvements

[app/sitemap.ts](app/sitemap.ts) has no `lastModified`. Add it — derive at
build time from `git log -1 --format=%cI -- <mdx file>`, or add a
`lastUpdated` frontmatter field. Freshness signals matter for docs.

Also add: the new `/compare/*`, `/alternatives/*`, `/faq`, `/blog/*`, `/about`
routes, plus `/llms.txt`.

### 1.6 RSS/Atom for the changelog (and later, the blog)

`/changelog/rss.xml`, linked via `alternates.types`. Feeds get picked up by
aggregators and newsletters — cheap backlinks, and a recurring path into
crawler corpora.

Related: [app/(marketing)/changelog/page.tsx](app/(marketing)/changelog/page.tsx)
renders all 11 entries on one URL. Give each release its own page
(`/changelog/v4-2-0`) so individual releases can rank and be linked. The MDX
files already exist one-per-release under `content/changelog/`.

### 1.7 Per-page Open Graph images

Only a single static `app/opengraph-image.png` exists today. Add
`opengraph-image.tsx` (`ImageResponse`) to the docs, api, blog and compare
routes so shared links render the page title. Drives click-through from HN,
Reddit and X — which is where the backlinks come from.

---

## Phase 2 — Content that actually gets cited

Highest effort, highest return. Ordered by ROI.

### 2.1 Comparison pages — `/compare/*` (do this first)

The highest-intent queries in this category are comparative, and comparison
tables are what LLMs quote verbatim.

Build `content/compare/` as a third fumadocs source (mirroring
[lib/source.docs.ts](lib/source.docs.ts)) plus a shared comparison-table
component, so every page has identical structure — that consistency is what
makes them extractable.

Pages: `typesense`, `meilisearch`, `elasticsearch`, `opensearch`, `algolia`,
`quickwit`, `tantivy`, `sonic`, `postgres-full-text-search`, `redis-search`,
plus a `/compare` hub.

Each page needs: a one-paragraph answer-first summary, a feature matrix, real
numbers where you have them, an explicit **"choose the other one when…"**
section, and a migration snippet.

**Start with `/compare/typesense`** — you already have a fully-disclosed head-
to-head run on [/benchmarks](app/(marketing)/benchmarks/page.tsx). That page
is currently the best asset on the site and nothing links to it from a
comparison context.

Honesty is load-bearing, not politeness: pages that only say "we win" get
discounted by readers, by LLM judges, and by Google's helpful-content system.
The `/benchmarks` page's existing tone — stating its own gaps — is exactly
right. Keep it.

### 2.2 "Alternative to" content — `/alternatives/*`

Different intent from "vs" (migration, pricing, self-hosting), and a query
LLMs field constantly: *"open-source Algolia alternative"*.

**Do not clone the compare pages with different titles** — near-duplicate
doorway pages are actively penalised. Make these listicles instead: "7
open-source Algolia alternatives, compared" that genuinely reviews Meilisearch,
Typesense, OpenSearch *and* Tachyon. Listicle format is what LLMs quote, and an
honest one that includes competitors earns links a self-promo page never will.

Sequence: ship `/compare/*` first, add `/alternatives/*` only when you can
write a genuinely different page.

### 2.3 Integration guides — `/docs/guides/*`

"How do I add search to <framework>" is the exact question people type into
agents. One real, runnable tutorial each:

Next.js · React · Rails · Django · Laravel · Docker Compose · Kubernetes ·
Fly.io · Railway · e-commerce faceted search · autocomplete UI

### 2.4 `/faq`

Questions phrased exactly as people ask them, each answered in a
self-contained paragraph, with `FAQPage` schema:

- Is Tachyon production ready?
- How much RAM does Tachyon need?
- Does Tachyon support vector / semantic search? *(answer honestly: no — see
  the roadmap)*
- Can Tachyon replace Elasticsearch?
- Is Tachyon free? What's the license?
- How does Tachyon compare to Typesense?
- Does Tachyon support clustering / replication? *(not yet — roadmap)*

Note: Google restricted FAQ rich results to gov/health sites in 2023, so
expect no rich snippet. The value is LLM extraction and long-tail ranking.

### 2.5 Split concepts into addressable pages

[content/docs/concepts.mdx](content/docs/concepts.mdx) bundles the vocabulary
into one URL. Definitional content is disproportionately cited by LLMs and
pulls in people who don't yet know Tachyon exists. Give each its own page:
inverted index, BM25, typo tolerance / edit distance, faceting, block-max
WAND, write-ahead log, segment merging.
[content/docs/relevance-bm25.mdx](content/docs/relevance-bm25.mdx) is already
the right shape — use it as the template.

### 2.6 `/blog`

Engineering posts are the most linkable asset you can produce, and links are
the bottleneck for Phase 4. Same fumadocs pattern, plus RSS and `BlogPosting`
schema. Opening slate:

- "Benchmarking Tachyon against Typesense: full methodology and raw numbers"
- "Block-max WAND, explained"
- "Making typo tolerance fast with Damerau-Levenshtein automata"
- "Why we shipped a search engine as a single binary"

### 2.7 Publish the real benchmark suite

Listed as open in both `README.md` and on `/benchmarks`. Reproducible harness
in a public repo, published numbers, pinned to a commit. This is the citation
that everything else in Phase 4 hangs off — the artifact that turns "claims to
be fast" into "measured at X".

---

## Phase 3 — Rewrite the existing pages for extraction

### 3.1 Titles and descriptions should read like queries

Docs frontmatter currently uses nav labels as titles: `Searching`, `Sorting`,
`Faceting`. Those are fine in the sidebar and useless in a SERP.

Add an optional `seoTitle` (and `keywords`) field to the docs zod schema in
[lib/source.docs.ts](lib/source.docs.ts) so the `<title>` can diverge from the
nav label:

| Nav label | `<title>` |
|---|---|
| Searching | Search API — query parameters, pagination, and result format |
| Sorting | Sort search results by field value or relevance |
| Typo Tolerance | Typo-tolerant search with Damerau-Levenshtein edit distance |
| Relevance & BM25 | BM25 relevance ranking, explained and tuned |

### 3.2 Answer-first, entity-named openings

Retrieval chunks pages. A chunk that never names its subject cannot be cited.
Every page's first sentence — and every H2's first sentence — should be a
self-contained answer that names Tachyon.

[content/docs/index.mdx](content/docs/index.mdx) already does this well
("Tachyon is an open-source, typo-tolerant full-text search engine…"). Most
other pages open mid-thought. Sweep all 26 MDX files.

### 3.3 Homepage H1

[components/hero.tsx](components/hero.tsx) H1 reads "Fast, lightweight search
built in Rust." — it never names the product. The H1 is heavily weighted for
both entity association and chunk labelling. Change to something like
**"Tachyon — the open-source search engine built in Rust"**, keeping the
current line as the subhead.

### 3.4 Facts as tables

Defaults, limits, error codes, feature matrices, supported field types.
Structured facts get lifted verbatim into answers; prose does not.

### 3.5 Breadcrumbs

Visible breadcrumbs plus `BreadcrumbList` JSON-LD on `/docs/*` and `/api/*`.
`fumadocs-core/breadcrumb` is available.

### 3.6 Internal linking

Right now the nav and footer are effectively the only link paths, and docs
pages rarely link to each other. Add a "Related" block at the bottom of each
doc page, and contextual cross-links marketing → docs → compare. **Every new
page from Phase 2 needs inbound links from at least two existing pages** or it
ships orphaned.

### 3.7 Target keywords (never "tachyon")

Weave these into H1s, titles, descriptions and first paragraphs:

`open source search engine` · `self-hosted search` · `rust search engine` ·
`typesense alternative` · `algolia alternative self hosted` ·
`lightweight elasticsearch alternative` · `bm25 search engine` ·
`typo tolerant search` · `faceted search api` · `single binary search engine` ·
`docker search engine`

### 3.8 Attribution / E-E-A-T

Add `/about` with a named maintainer, bio, `Person` schema, and links to
GitHub/X. Put author + date on blog posts. Anonymous projects underperform on
both Google's quality systems and LLM trust heuristics.

### 3.9 Turn on analytics

[lib/analytics.ts](lib/analytics.ts) is wired for Plausible but no-ops without
`NEXT_PUBLIC_ANALYTICS_SRC`. Configure it — Phase 5 needs the data.

---

## Phase 4 — Off-site (the part that actually moves LLM defaults)

On-site work makes Tachyon **retrievable**. Only this phase makes it
**recommended**. Budget most of your ongoing time here.

### 4.1 The GitHub repo is your highest-authority page

`adikeshri/tachyon` is more represented in LLM training data than your site
will be for a long time. Treat its README as a primary SEO document:

- Repo description: one keyword-bearing sentence.
- `homepage` → the site.
- Topics: `search-engine`, `full-text-search`, `rust`, `bm25`,
  `typo-tolerance`, `faceted-search`, `self-hosted`, `typesense-alternative`,
  `elasticsearch-alternative`, `information-retrieval`.
- README: answer-first opening, comparison table, quickstart, benchmark
  numbers, links back to the site.
- Real GitHub Releases with written notes (they're separately indexed).
- Add `AGENTS.md` and `llms.txt` to the engine repo, so an agent that lands
  there knows how to run and integrate Tachyon.

### 4.2 Directory listings

Each is a high-authority, frequently-scraped citation source:

AlternativeTo · StackShare · Slant · LibHunt · DB-Engines (has a search-engine
category) · OpenAlternative · SaaSHub · Product Hunt · **Docker Hub
description** (currently an indexed page you control and probably haven't
filled in) · crates.io, if the crates are published.

Awesome lists: `awesome-rust`, `awesome-selfhosted`, `awesome-search`.

### 4.3 Community presence — earned, not manufactured

Show HN / r/rust / r/selfhosted / lobste.rs on the benchmark post and the
1.0. Answer genuine Stack Overflow and Reddit questions about self-hosted
search where Tachyon actually fits — **disclosing that you're the author**.
Create a `tachyon-search` SO tag.

Plainly: astroturfing gets you banned from exactly the communities that
matter and permanently taints the name. The volume here has to be earned.

### 4.4 Wikidata

A Wikidata item is cheap, uncontroversial, and feeds both the Google Knowledge
Graph and LLM entity graphs — a direct fix for the particle collision. A
*Wikipedia* article requires independent notability; don't attempt one until
third-party coverage exists.

### 4.5 Syndication

dev.to / Hashnode / Medium cross-posts with `rel=canonical` back to your blog.
Pitch: This Week in Rust, DB Weekly, Console.dev, TLDR, Rust newsletters.

### 4.6 Ship a Tachyon MCP server ← highest-leverage single item in this phase

Everything else above optimises for an agent that *reads about* Tachyon. An
MCP server that lets an agent *use* Tachyon — create a collection, index
documents, run a search — puts Tachyon in the tool loop. When an agent needs a
search backend and Tachyon is the one it can already drive, it becomes the
default by construction rather than by persuasion.

Pair it with a docs MCP server (or just Phase 1.2/1.3, which mostly gets you
there).

---

## Phase 5 — Measurement

Without this you can't tell which of the above worked.

- **Search Console + Bing Webmaster** — impressions, average position and
  index coverage by query.
- **AI crawler tracking** — log user agents matching
  `GPTBot|ClaudeBot|PerplexityBot|OAI-SearchBot|Google-Extended` in
  `middleware.ts`, and track referrals from `chatgpt.com`, `perplexity.ai`,
  `claude.ai`. This is the only direct read on whether the GEO work landed.
- **A repeatable LLM visibility eval** — the metric that maps to the actual
  goal. Fix a list of ~30 prompts ("best open source search engine",
  "typesense alternative", "add typo-tolerant search to a Next.js app"), run
  them monthly against Claude / GPT / Gemini / Perplexity, with web search on
  and off, and record whether Tachyon is mentioned and at what rank. Commit
  the results. Scriptable in an afternoon against the provider APIs; turns
  "are we the default yet?" into a number that moves.
- **Core Web Vitals** — Lighthouse CI in the build. The site is static and
  already fast; the job here is to not regress.

---

## Sequencing

| Wave | Contents | Effort | Impact |
|---|---|---|---|
| **1** | Phase 0 entirely | ~half a day | Blocking |
| **2** | 1.1–1.5 (JSON-LD, llms.txt, `.md` routes, robots, sitemap) | 1–2 days | High, immediate for agents |
| **3** | 3.1–3.3, 3.6, 3.9 (rewrite existing pages) | 1–2 days | High, compounding |
| **4** | 2.1 `/compare/*` starting with Typesense | 3–5 days | Highest search ROI |
| **5** | 2.7 benchmark suite + 2.6 first blog posts + 4.1 GitHub | ongoing | The credibility base |
| **6** | 2.3, 2.4, 2.5, 1.6, 1.7 | ongoing | Long tail |
| **7** | Phase 4 off-site + 4.6 MCP server | ongoing | The only thing that moves defaults |
| **8** | Phase 5 measurement, wired in from Wave 2 onward | ~1 day | Tells you what worked |

## Risks

- **Domain change after indexing** — the reason Phase 0 blocks everything.
- **Thin comparison pages** — near-duplicate `/compare` and `/alternatives`
  pages read as doorway pages and can suppress the whole site. Fewer, better,
  honest pages.
- **Over-claiming before 2.7** — performance claims without the reproducible
  suite are the fastest way to lose the HN/Reddit audience you need.
- **AI-crawler allows are effectively irreversible** for content already
  ingested. Intended here, but make it a decision.
- **Community seeding done badly** is worse than not doing it at all.
