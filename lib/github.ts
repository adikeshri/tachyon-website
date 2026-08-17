export const GITHUB_REPO = "adikeshri/tachyon";
export const GITHUB_URL = `https://github.com/${GITHUB_REPO}`;
export const DOCKER_HUB_URL = "https://hub.docker.com/r/adikeshri/tachyon";

export interface RepoStats {
  stars: number;
  openIssues: number;
  license: string | null;
  latestRelease: string | null;
}

async function safeFetchJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function getRepoStats(): Promise<RepoStats | null> {
  const repo = await safeFetchJson<{
    stargazers_count: number;
    open_issues_count: number;
    license: { spdx_id: string } | null;
  }>(`https://api.github.com/repos/${GITHUB_REPO}`);

  if (!repo) return null;

  const release = await safeFetchJson<{ tag_name: string }>(
    `https://api.github.com/repos/${GITHUB_REPO}/releases/latest`,
  );

  return {
    stars: repo.stargazers_count,
    openIssues: repo.open_issues_count,
    license: repo.license?.spdx_id ?? null,
    latestRelease: release?.tag_name ?? null,
  };
}
