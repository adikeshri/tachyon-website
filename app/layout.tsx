import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { RootProvider } from "fumadocs-ui/provider/next";
import { siteUrl, siteName, tagline, siteDescription, shortDescription, twitterHandle } from "@/lib/site";
import { organizationJsonLd, websiteJsonLd, jsonLdScriptProps } from "@/lib/structured-data";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  authors: [{ name: "Tachyon" }],
  creator: "Tachyon",
  category: "technology",
  keywords: [
    "search engine",
    "open source search engine",
    "self-hosted search",
    "rust search engine",
    "full-text search",
    "typesense alternative",
    "algolia alternative",
    "elasticsearch alternative",
    "bm25",
    "typo tolerant search",
    "faceted search",
  ],
  title: {
    default: `${siteName} — ${tagline}`,
    template: `%s · ${siteName}`,
  },
  description: siteDescription,
  alternates: {
    types: {
      "application/rss+xml": [
        { url: "/changelog/rss.xml", title: `${siteName} Changelog` },
        { url: "/blog/rss.xml", title: `${siteName} Blog` },
      ],
    },
  },
  openGraph: {
    type: "website",
    siteName,
    title: `${siteName} — ${tagline}`,
    description: shortDescription,
  },
  twitter: {
    card: "summary_large_image",
    site: twitterHandle,
    creator: twitterHandle,
    title: `${siteName} — ${tagline}`,
    description: shortDescription,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col antialiased">
        <script {...jsonLdScriptProps([organizationJsonLd(), websiteJsonLd()])} />
        <RootProvider
          search={{
            options: {
              api: "/search-api",
            },
          }}
        >
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
