#!/usr/bin/env node
// Notifies Bing/Yandex via IndexNow that URLs have changed, for near-instant
// recrawl instead of waiting on the next scheduled crawl. Run after deploy:
//   node scripts/indexnow-ping.mjs [url1] [url2] ...
// With no arguments, pings the site's root and sitemap only.
//
// Requires the key file at public/<INDEXNOW_KEY>.txt to already be deployed
// and reachable at https://<site>/<INDEXNOW_KEY>.txt — see SEO-PLAN.md
// Phase 0.4. This is a manual/CI utility, not called by the app itself.

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tachyon.adityakeshri.com";
const INDEXNOW_KEY = process.env.INDEXNOW_KEY ?? "2abfb45c11b804b443a42876a7e71fb8";

const host = new URL(SITE_URL).hostname;
const urls = process.argv.slice(2);
const urlList = urls.length > 0 ? urls : [SITE_URL, `${SITE_URL}/sitemap.xml`];

const body = {
  host,
  key: INDEXNOW_KEY,
  keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
  urlList,
};

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(body),
});

console.log(`IndexNow: submitted ${urlList.length} URL(s), status ${res.status}`);
if (!res.ok) {
  console.error(await res.text());
  process.exitCode = 1;
}
