import { Star, CircleDot, Scale, Tag } from "lucide-react";
import { getRepoStats, GITHUB_URL } from "@/lib/github";

function formatCount(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  return String(n);
}

export async function GithubStatsBadge() {
  const stats = await getRepoStats();

  if (!stats) {
    return (
      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        View on GitHub
      </a>
    );
  }

  return (
    <a
      href={GITHUB_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      <span className="inline-flex items-center gap-1.5">
        <Star className="size-4" aria-hidden />
        {formatCount(stats.stars)} stars
      </span>
      <span className="inline-flex items-center gap-1.5">
        <CircleDot className="size-4" aria-hidden />
        {stats.openIssues} open issues
      </span>
      {stats.latestRelease ? (
        <span className="inline-flex items-center gap-1.5">
          <Tag className="size-4" aria-hidden />
          {stats.latestRelease}
        </span>
      ) : null}
      {stats.license ? (
        <span className="inline-flex items-center gap-1.5">
          <Scale className="size-4" aria-hidden />
          {stats.license}
        </span>
      ) : null}
    </a>
  );
}
