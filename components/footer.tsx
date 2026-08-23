import Link from "next/link";
import Image from "next/image";
import { GITHUB_URL } from "@/lib/github";

const columns = [
  {
    title: "Product",
    links: [
      { href: "/docs", label: "Documentation" },
      { href: "/api", label: "API Reference" },
      { href: "/benchmarks", label: "Benchmarks" },
      { href: "/architecture", label: "Architecture" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "Compare",
    links: [
      { href: "/compare", label: "vs. other engines" },
      { href: "/compare/typesense", label: "vs. Typesense" },
      { href: "/compare/elasticsearch", label: "vs. Elasticsearch" },
      { href: "/alternatives", label: "Alternatives" },
    ],
  },
  {
    title: "Project",
    links: [
      { href: "/blog", label: "Blog" },
      { href: "/roadmap", label: "Roadmap" },
      { href: "/changelog", label: "Changelog" },
      { href: "/about", label: "About" },
      { href: GITHUB_URL, label: "GitHub", external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="Tachyon" width={24} height={24} className="rounded-md" />
            <span className="font-mono text-sm font-semibold tracking-tight">tachyon</span>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Fast, lightweight, open-source search engine built in Rust. Licensed
            under Apache-2.0.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-12">
          {columns.map((col) => (
            <div key={col.title}>
              <div className="text-sm font-medium text-foreground">{col.title}</div>
              <ul className="mt-3 flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      target={"external" in link && link.external ? "_blank" : undefined}
                      rel={"external" in link && link.external ? "noopener noreferrer" : undefined}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-border px-4 py-4 text-center text-xs text-muted-foreground sm:px-6">
        © {new Date().getFullYear()} Tachyon. Source available on{" "}
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
          GitHub
        </a>
        .
      </div>
    </footer>
  );
}
