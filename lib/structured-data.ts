import { absoluteUrl, siteName, siteUrl, siteDescription } from "@/lib/site";
import { GITHUB_URL } from "@/lib/github";

/**
 * Renders a JSON-LD payload as props for a native <script> tag.
 * Escapes `<` per Next.js's JSON-LD guidance to prevent injection via
 * content that ends up inside the serialized script body.
 */
export function jsonLdScriptProps(data: object | object[]) {
  return {
    type: "application/ld+json",
    dangerouslySetInnerHTML: {
      __html: JSON.stringify(data).replace(/</g, "\\u003c"),
    },
  } as const;
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": absoluteUrl("/#organization"),
    name: siteName,
    url: siteUrl,
    logo: absoluteUrl("/logo.png"),
    sameAs: [GITHUB_URL],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: siteName,
    url: siteUrl,
    description: siteDescription,
    publisher: { "@id": absoluteUrl("/#organization") },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: absoluteUrl("/docs?search={search_term_string}"),
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function softwareApplicationJsonLd(opts: {
  version?: string | null;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": absoluteUrl("/#software"),
    name: siteName,
    description: siteDescription,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Linux, macOS, Windows (via Docker)",
    softwareVersion: opts.version ?? undefined,
    url: siteUrl,
    downloadUrl: `${GITHUB_URL}/releases`,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    author: { "@id": absoluteUrl("/#organization") },
  };
}

export function softwareSourceCodeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: siteName,
    description: siteDescription,
    codeRepository: GITHUB_URL,
    programmingLanguage: "Rust",
    license: "https://www.apache.org/licenses/LICENSE-2.0",
    runtimePlatform: "Linux (Docker)",
    author: { "@id": absoluteUrl("/#organization") },
  };
}

function humanizeSlug(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/**
 * Builds a breadcrumb trail directly from a page's URL, rather than via
 * fumadocs' page-tree folder-index resolution — which only fills in
 * `folder.index` for certain tree shapes and silently drops the whole
 * trail otherwise. This is guaranteed non-empty for any page.
 */
export function urlBreadcrumbTrail(opts: {
  url: string;
  pageTitle: string;
  rootLabel: string;
}): { name: string; url: string }[] {
  const segments = opts.url.split("/").filter(Boolean);
  if (segments.length === 0) return [];

  const items: { name: string; url: string }[] = [
    { name: opts.rootLabel, url: `/${segments[0]}` },
  ];

  let acc = `/${segments[0]}`;
  for (let i = 1; i < segments.length; i++) {
    acc += `/${segments[i]}`;
    const isLast = i === segments.length - 1;
    items.push({ name: isLast ? opts.pageTitle : humanizeSlug(segments[i]), url: acc });
  }

  return items;
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.url),
    })),
  };
}

export function techArticleJsonLd(opts: {
  title: string;
  description: string;
  url: string;
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: opts.title,
    description: opts.description,
    url: absoluteUrl(opts.url),
    dateModified: opts.dateModified,
    author: { "@id": absoluteUrl("/#organization") },
    publisher: { "@id": absoluteUrl("/#organization") },
    isPartOf: { "@id": absoluteUrl("/#website") },
  };
}

export function howToJsonLd(opts: {
  name: string;
  description: string;
  url: string;
  steps: { name: string; text: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: opts.name,
    description: opts.description,
    url: absoluteUrl(opts.url),
    step: opts.steps.map((step) => ({
      "@type": "HowToStep",
      name: step.name,
      text: step.text,
    })),
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function blogPostingJsonLd(opts: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  authorName: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: opts.title,
    description: opts.description,
    url: absoluteUrl(opts.url),
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    author: { "@type": "Person", name: opts.authorName },
    publisher: { "@id": absoluteUrl("/#organization") },
    mainEntityOfPage: absoluteUrl(opts.url),
    isPartOf: { "@id": absoluteUrl("/#website") },
  };
}

export function itemListJsonLd(opts: {
  name: string;
  items: { name: string; url: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: opts.name,
    itemListElement: opts.items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.url),
    })),
  };
}

export function comparisonWebPageJsonLd(opts: {
  title: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: opts.title,
    description: opts.description,
    url: absoluteUrl(opts.url),
    isPartOf: { "@id": absoluteUrl("/#website") },
    about: { "@id": absoluteUrl("/#software") },
  };
}

export function personJsonLd(opts: {
  name: string;
  url?: string;
  sameAs?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: opts.name,
    url: opts.url,
    sameAs: opts.sameAs,
  };
}
