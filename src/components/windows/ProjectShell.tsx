"use client";

// Shared chrome for a project window: title, tagline, stack chips, live/repo links,
// then the project's signature interactive demo as children.

import type { ReactNode } from "react";
import type { Project } from "@/lib/projects";

export default function ProjectShell({
  project,
  children,
}: {
  project: Project;
  children: ReactNode;
}) {
  return (
    <div className="max-h-[68vh] overflow-y-auto px-6 py-5">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-xl font-semibold text-white">{project.name}</h2>
        <span className="text-xs text-slate-400/80">{project.building}</span>
      </div>
      <p className="mt-1 text-sm text-slate-300/85">{project.tagline}</p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {project.stack.map((s) => (
          <span
            key={s}
            className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-slate-300/80"
          >
            {s}
          </span>
        ))}
      </div>

      <div className="mt-3 flex gap-2">
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-900 transition-opacity hover:opacity-90"
            style={{ backgroundColor: project.accent }}
          >
            Open live app ↗
          </a>
        )}
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg border border-white/15 px-3 py-1.5 text-sm text-slate-200 transition-colors hover:bg-white/10"
        >
          Source ↗
        </a>
      </div>

      <div className="mt-5 border-t border-white/10 pt-5">{children}</div>
    </div>
  );
}
