# tachyon-website

The public website for [Tachyon](https://github.com/adikeshri/tachyon) —
homepage, documentation, API reference, benchmarks, architecture, roadmap,
changelog, comparisons, alternatives, blog, and FAQ.

Built with Next.js (App Router) + TypeScript + Tailwind CSS, with
[Fumadocs](https://fumadocs.dev) powering the docs-style sections (`/docs`,
`/api`, `/compare`, `/alternatives`, `/blog`). No backend — static/ISR
output, deployable anywhere Next.js runs.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run lint    # eslint
```

## Structure

```
app/
  (marketing)/       Home, Benchmarks, Architecture, Roadmap, Changelog, FAQ, About
  docs/               Fumadocs route for /docs
  api/                Fumadocs route for /api
  compare/            Fumadocs route for /compare
  alternatives/       Fumadocs route for /alternatives
  blog/               Fumadocs route for /blog
  llms.txt/           Site-wide llms.txt index (fumadocs-core/source llms())
  llms-full.txt/       Every page's content concatenated, for full-corpus retrieval
  llms.mdx/           Per-page raw Markdown, rewritten from *.md URLs (see next.config.ts)
  search-api/         Search API route backing the docs/api search dialog
components/            Shared UI (Navbar, Footer, Hero, FeatureGrid, ...)
content/
  docs/               Docs MDX, incl. docs/guides/ and docs/concepts/ subfolders
  api/                API reference MDX
  compare/            One-on-one comparison pages (Tachyon vs. X)
  alternatives/        Listicle-style "N alternatives to X" pages
  blog/               Engineering blog posts
  changelog/          Changelog MDX (one file per release)
lib/                  Fumadocs source loaders, site identity, structured data (JSON-LD),
                       GitHub stats fetcher, analytics, RSS builder, git-based lastModified
middleware.ts         Logs AI-crawler requests / assistant referrals for Phase 5 tracking
scripts/
  indexnow-ping.mjs          Notify Bing/Yandex of changed URLs after deploy
  llm-visibility-eval.mjs    Monthly eval: does an LLM mention Tachyon for ~15 fixed prompts
```

Documentation, API reference, comparisons, alternatives, blog posts, and
changelog content are all plain MDX files under `content/` — adding or
editing a page doesn't require touching application code, just the file and
its `meta.json` ordering.

## SEO / GEO infrastructure

See [SEO-PLAN.md](SEO-PLAN.md) for the full plan this implements. Summary of
what's wired up:

- **Structured data** (`lib/structured-data.ts`) — Organization, WebSite,
  SoftwareApplication, SoftwareSourceCode, TechArticle, BreadcrumbList,
  FAQPage, BlogPosting, ItemList JSON-LD across the relevant pages.
- **Agent-readable content** — `/llms.txt`, `/llms-full.txt`, and
  `<page>.md` for every docs/api/compare/alternatives/blog page (via
  `next.config.ts` rewrites to `app/llms.mdx/*`). Each docs/api/compare/
  alternatives/blog page also has a "Copy as Markdown" action
  (`ViewOptionsPopover` from `fumadocs-ui`).
- **`robots.ts`** — explicit allow rules for the major AI crawlers
  (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, etc.), not just a
  blanket `*` rule.
- **`sitemap.ts`** — every content page, with `lastModified` derived from
  git history (`lib/last-modified.ts`).
- **RSS** — `/changelog/rss.xml` and `/blog/rss.xml`.
- **`lib/site.ts`** — single source of truth for the site URL (reads
  `NEXT_PUBLIC_SITE_URL`, defaults to a placeholder — see Open items) and
  other identity constants used throughout metadata.

## Open items

Everything above is implemented in-repo. What's left needs an account,
credential, or action outside this codebase:

- **Production domain isn't finalized.** `lib/site.ts` defaults to
  `https://tachyonsearch.dev` — set `NEXT_PUBLIC_SITE_URL` once a real
  domain is registered and confirmed owned. `tachyon.dev` currently
  resolves to a Namecheap parking IP and does not appear to be owned by
  this project.
- **Google Search Console / Bing Webmaster Tools** aren't verified — set
  `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` / `NEXT_PUBLIC_BING_SITE_VERIFICATION`
  once you've created the properties.
- **IndexNow** — the key file is in `public/`, but `scripts/indexnow-ping.mjs`
  needs to actually be run against a deployed site to have any effect.
- **Analytics** (`lib/analytics.ts`) is wired for Plausible but no-ops
  until `NEXT_PUBLIC_ANALYTICS_SRC`/`NEXT_PUBLIC_ANALYTICS_DOMAIN` point at
  a real account.
- **No real reproducible benchmark suite yet** — `/benchmarks` has one
  fully-disclosed preliminary run against Typesense; the reproducible,
  versioned suite described in its own methodology section is still open,
  and lives in the engine repo, not this one.
- **Off-site work** (directory listings, Wikidata, community posts, a
  Tachyon MCP server) is entirely outside this repo — see SEO-PLAN.md
  Phase 4.
- **`content/blog/index.mdx`, `content/compare/index.mdx`, and
  `content/alternatives/index.mdx`** are hand-written static hub pages, not
  generated — update them when adding a new entry to those sections.
