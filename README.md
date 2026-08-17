# tachyon-website

The public website for [Tachyon](https://github.com/adikeshri/tachyon) —
homepage, documentation, API reference, benchmarks, architecture, roadmap,
and changelog.

Built with Next.js (App Router) + TypeScript + Tailwind CSS, with
[Fumadocs](https://fumadocs.dev) powering `/docs` and `/api`. No backend —
static/ISR output, deployable anywhere Next.js runs.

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
  (marketing)/    Home, Benchmarks, Architecture, Roadmap, Changelog
  docs/           Fumadocs route for /docs
  api/            Fumadocs route for /api
  search-api/     Search API route backing the docs/api search dialog
components/       Shared UI (Navbar, Footer, Hero, FeatureGrid, ...)
content/
  docs/           Docs MDX (edit these, no app code changes needed)
  api/            API reference MDX
  changelog/      Changelog MDX (one file per release)
lib/              Fumadocs source loaders, GitHub stats fetcher, analytics
```

Documentation, API reference, and changelog content are all plain MDX files
under `content/` — adding or editing a page doesn't require touching
application code, just the file and its `meta.json` ordering.

## Open items

- No real benchmark numbers are published yet — `/benchmarks` is
  methodology-only until a reproducible run exists.
- `content/changelog/` has no entries yet — add one MDX file per release as
  they're cut.
- Analytics (`lib/analytics.ts`) is wired but no-ops until a vendor is
  configured.
- The production domain hasn't been chosen yet.
