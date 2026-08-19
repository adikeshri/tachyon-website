import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { RootProvider } from "fumadocs-ui/provider/next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://tachyon.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Tachyon — Fast, lightweight search built in Rust",
    template: "%s · Tachyon",
  },
  description:
    "Tachyon is an open-source search engine designed for fast full-text search without the operational complexity of heavyweight search infrastructure.",
  openGraph: {
    type: "website",
    siteName: "Tachyon",
    title: "Tachyon — Fast, lightweight search built in Rust",
    description:
      "Open-source, self-hosted full-text search without the operational complexity of heavyweight search infrastructure.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tachyon — Fast, lightweight search built in Rust",
    description:
      "Open-source, self-hosted full-text search without the operational complexity of heavyweight search infrastructure.",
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
        <RootProvider
          search={{
            options: {
              api: "/search-api",
            },
          }}
        >
          {children}
        </RootProvider>
        <Analytics />
      </body>
    </html>
  );
}
