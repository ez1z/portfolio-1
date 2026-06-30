"use client";

import { useAstra } from "@/lib/store";

export default function AchievementsWindow() {
  const stats = useAstra((s) => s.githubStats);
  return (
    <div className="px-6 py-6 text-slate-200">
      <ul className="space-y-2 text-sm">
        {stats && <li>⭐ {stats.stars} GitHub stars across {stats.repos} public repos</li>}
        {stats && stats.languages.length > 0 && <li>🧰 Works across {stats.languages.slice(0, 5).join(", ")}</li>}
        <li>{/* TODO */}🏆 TODO: award / hackathon / certificate</li>
        <li>{/* TODO */}🏆 TODO: another achievement</li>
      </ul>
    </div>
  );
}
