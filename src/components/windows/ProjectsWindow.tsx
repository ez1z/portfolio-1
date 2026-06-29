"use client";

// Launcher for the Engineering District: a grid of the real projects. Click opens that
// project's window. Same destinations as clicking the landmark towers in the city.

import { useAstra } from "@/lib/store";
import { PROJECTS } from "@/lib/projects";

export default function ProjectsWindow() {
  const openWindow = useAstra((s) => s.openWindow);

  return (
    <div className="max-h-[68vh] overflow-y-auto px-6 py-5">
      <p className="text-sm text-slate-300/85">Engineering District — built things.</p>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {PROJECTS.map((p) => (
          <button
            key={p.id}
            onClick={() => openWindow(p.id)}
            className="rounded-xl border border-white/10 bg-white/5 p-3 text-left transition-colors hover:bg-white/10"
          >
            <span className="block h-1.5 w-8 rounded-full" style={{ backgroundColor: p.accent }} />
            <div className="mt-2 text-sm font-medium text-white">{p.name}</div>
            <div className="text-[11px] text-slate-400">{p.building}</div>
            <p className="mt-1 text-[11px] leading-snug text-slate-400/80">{p.tagline}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
