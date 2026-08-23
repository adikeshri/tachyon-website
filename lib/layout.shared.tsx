import Image from "next/image";
import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="flex items-center gap-2">
          <Image src="/logo.png" alt="Tachyon" width={22} height={22} className="rounded-md" />
          <span className="font-mono text-sm font-semibold tracking-tight">tachyon</span>
        </span>
      ),
    },
    githubUrl: "https://github.com/adikeshri/tachyon",
    links: [
      { text: "Docs", url: "/docs" },
      { text: "API", url: "/api" },
      { text: "Blog", url: "/blog" },
      { text: "Compare", url: "/compare" },
      { text: "Benchmarks", url: "/benchmarks" },
      { text: "Architecture", url: "/architecture" },
      { text: "Roadmap", url: "/roadmap" },
      { text: "Changelog", url: "/changelog" },
    ],
  };
}
