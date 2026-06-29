// Live GitHub data (github.com/ez1z) — powers the real `stats` command and the
// "city grows from your data" reveal. Fetched once via /api/github (server-cached),
// then written into the store. Shape is small + honest: only what GitHub gives us
// unauthenticated.

export const GITHUB_USER = "ez1z";

export interface GitHubStats {
  user: string;
  repos: number;
  followers: number;
  stars: number; // total across public repos
  languages: string[]; // distinct languages, most-used first
  since: number; // account creation year — "years coding" floor
  topRepos: { name: string; stars: number; lang: string | null; url: string }[];
}

/** Fetch the aggregated stats from our own cached route. Returns null on failure. */
export async function fetchGitHubStats(): Promise<GitHubStats | null> {
  try {
    const res = await fetch("/api/github");
    if (!res.ok) return null;
    const data = (await res.json()) as Partial<GitHubStats>;
    return data && typeof data.repos === "number" ? (data as GitHubStats) : null;
  } catch {
    return null;
  }
}
