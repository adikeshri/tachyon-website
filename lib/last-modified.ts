import { execFileSync } from "node:child_process";

/**
 * Best-effort git commit date for a content file, for sitemap freshness
 * signals. Falls back to undefined (Next.js omits lastModified) outside a
 * git checkout — e.g. a source tarball with no `.git` directory.
 */
export function gitLastModified(absolutePath: string): Date | undefined {
  try {
    const output = execFileSync(
      "git",
      ["log", "-1", "--format=%cI", "--", absolutePath],
      { cwd: process.cwd(), encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
    ).trim();
    return output ? new Date(output) : undefined;
  } catch {
    return undefined;
  }
}
