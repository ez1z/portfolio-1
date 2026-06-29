// Server-side GitHub aggregation. Keeps the (rate-limited) GitHub calls off the
// client and behind an hourly cache. Works unauthenticated; set GITHUB_TOKEN to lift
// the 60 req/hr limit. Returns the GitHubStats shape, or 502 on upstream failure.

import { NextResponse } from "next/server";
import { GITHUB_USER, type GitHubStats } from "@/lib/github";

interface Repo {
  name: string;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  fork: boolean;
}

const ghHeaders = (): HeadersInit => {
  const h: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "astra-portfolio",
  };
  if (process.env.GITHUB_TOKEN) h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return h;
};

export async function GET() {
  try {
    const opts = { headers: ghHeaders(), next: { revalidate: 3600 } } as const;
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USER}`, opts),
      fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`, opts),
    ]);
    if (!userRes.ok || !reposRes.ok) {
      return NextResponse.json({ error: "github upstream" }, { status: 502 });
    }

    const user = (await userRes.json()) as { followers: number; created_at: string };
    const repos = ((await reposRes.json()) as Repo[]).filter((r) => !r.fork);

    const stars = repos.reduce((n, r) => n + r.stargazers_count, 0);
    const languages = [...new Set(repos.map((r) => r.language).filter(Boolean))] as string[];
    const topRepos = [...repos]
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 5)
      .map((r) => ({ name: r.name, stars: r.stargazers_count, lang: r.language, url: r.html_url }));

    const stats: GitHubStats = {
      user: GITHUB_USER,
      repos: repos.length,
      followers: user.followers,
      stars,
      languages,
      since: new Date(user.created_at).getFullYear(),
      topRepos,
    };
    return NextResponse.json(stats);
  } catch {
    return NextResponse.json({ error: "github fetch failed" }, { status: 502 });
  }
}
