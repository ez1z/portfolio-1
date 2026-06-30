"use client";

import { useAstra } from "@/lib/store";
import { GITHUB_USER } from "@/lib/github";

export default function AboutWindow() {
  const stats = useAstra((s) => s.githubStats);
  return (
    <div className="px-6 py-6 text-slate-200">
      <div className="flex items-center gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://github.com/${GITHUB_USER}.png`}
          alt=""
          className="h-16 w-16 rounded-full border border-white/15"
        />
        <div>
          <div className="text-lg font-semibold">{/* TODO: your name */}Eziz</div>
          <div className="text-sm text-slate-400">{/* TODO: title, e.g. Full-stack developer */}Developer · Türkmenabat</div>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-slate-300">
        {/* TODO: 2–3 sentence bio. */}
        Builder of web &amp; mobile apps. This portfolio is a walkable model of my hometown, Türkmenabat.
      </p>
      {stats && (
        <div className="mt-4 grid grid-cols-3 gap-3 text-center">
          {([["Repos", stats.repos], ["Followers", stats.followers], ["Stars", stats.stars]] as const).map(
            ([k, v]) => (
              <div key={k} className="rounded-lg border border-white/10 bg-white/5 py-2">
                <div className="text-lg font-semibold">{v}</div>
                <div className="text-[10px] uppercase tracking-wide text-slate-400">{k}</div>
              </div>
            ),
          )}
        </div>
      )}
    </div>
  );
}
