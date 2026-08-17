import Link from "next/link";
import {
  Search,
  BarChart3,
  SpellCheck,
  Filter,
  ArrowUpDown,
  LayoutGrid,
  HardDrive,
  Webhook,
  Container,
  Cpu,
  type LucideIcon,
} from "lucide-react";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}

const features: Feature[] = [
  {
    icon: Search,
    title: "Search",
    description: "Full-text search with relevance ranking.",
    href: "/docs/searching",
  },
  {
    icon: BarChart3,
    title: "BM25",
    description: "Industry-standard lexical relevance scoring.",
    href: "/docs/relevance-bm25",
  },
  {
    icon: SpellCheck,
    title: "Typo Tolerance",
    description: "Handle common spelling mistakes.",
    href: "/docs/typo-tolerance",
  },
  {
    icon: Filter,
    title: "Filtering",
    description: "Filter results using structured fields.",
    href: "/docs/filtering",
  },
  {
    icon: ArrowUpDown,
    title: "Sorting",
    description: "Sort results using configured fields.",
    href: "/docs/sorting",
  },
  {
    icon: LayoutGrid,
    title: "Faceting",
    description: "Build faceted search experiences.",
    href: "/docs/faceting",
  },
  {
    icon: HardDrive,
    title: "Persistence",
    description: "Durable indexes and data persistence.",
    href: "/docs/persistence",
  },
  {
    icon: Webhook,
    title: "REST API",
    description: "Simple HTTP API for integration.",
    href: "/api",
  },
  {
    icon: Container,
    title: "Docker",
    description: "Easy containerized deployment.",
    href: "/docs/deployment",
  },
  {
    icon: Cpu,
    title: "Rust",
    description: "Performance-oriented implementation with Rust.",
    href: "/architecture",
  },
];

export function FeatureGrid() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
        {features.map((feature) => (
          <Link
            key={feature.title}
            href={feature.href}
            className="group flex flex-col gap-3 bg-background p-6 transition-colors hover:bg-muted"
          >
            <feature.icon className="size-5 text-accent" aria-hidden />
            <div>
              <div className="text-sm font-medium">{feature.title}</div>
              <p className="mt-1 text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
