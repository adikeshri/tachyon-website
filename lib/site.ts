export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://tachyon.adityakeshri.com"
).replace(/\/$/, "");

export const siteName = "Tachyon";

export const tagline = "Fast, lightweight search built in Rust";

export const siteDescription =
  "Tachyon is an open-source search engine designed for fast full-text search without the operational complexity of heavyweight search infrastructure.";

export const shortDescription =
  "Open-source, self-hosted full-text search without the operational complexity of heavyweight search infrastructure.";

// No official account exists yet — set NEXT_PUBLIC_TWITTER_HANDLE once one
// does. Left undefined rather than a placeholder so metadata doesn't imply
// a Twitter/X account that isn't real.
export const twitterHandle = process.env.NEXT_PUBLIC_TWITTER_HANDLE;

export function absoluteUrl(path: string): string {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
