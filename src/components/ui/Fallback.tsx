"use client";

// Accessible 2D portfolio — served when WebGL is missing or on touch/small screens
// (the 3D world is a keyboard game). Same content, plain semantic HTML, no canvas.
// This is the spec-required WebGL fallback and doubles as the mobile experience.

import { useAstra } from "@/lib/store";
import { PROJECTS } from "@/lib/projects";
import { GITHUB_USER } from "@/lib/github";

export default function Fallback() {
  const g = useAstra((s) => s.githubStats);

  return (
    <main className="min-h-screen overflow-y-auto bg-slate-950 px-6 py-16 text-slate-200">
      <div className="mx-auto flex max-w-2xl flex-col gap-12">
        <header className="flex flex-col gap-3">
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Eziz Agamyradov</h1>
          <p className="text-slate-400">Software engineer. Through hardships to the stars.</p>
          <a
            href={`https://github.com/${GITHUB_USER}`}
            className="w-fit text-sm text-sky-400 underline-offset-4 hover:underline"
          >
            github.com/{GITHUB_USER}
          </a>
        </header>

        {g && (
          <section aria-labelledby="stats-heading" className="flex flex-col gap-3">
            <h2 id="stats-heading" className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              Live GitHub
            </h2>
            <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                ["Repos", g.repos],
                ["Stars", g.stars],
                ["Followers", g.followers],
                ["Coding since", g.since],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-white/10 bg-white/5 px-4 py-3">
                  <dd className="text-2xl font-semibold text-white">{value}</dd>
                  <dt className="text-xs text-slate-400">{label}</dt>
                </div>
              ))}
            </dl>
            {g.languages.length > 0 && (
              <p className="text-sm text-slate-400">{g.languages.slice(0, 8).join(" · ")}</p>
            )}
          </section>
        )}

        <section aria-labelledby="projects-heading" className="flex flex-col gap-4">
          <h2 id="projects-heading" className="text-xs font-semibold uppercase tracking-widest text-slate-500">
            Projects
          </h2>
          <ul className="flex flex-col gap-4">
            {PROJECTS.map((p) => (
              <li
                key={p.id}
                className="rounded-xl border border-white/10 bg-white/5 p-5"
                style={{ borderLeft: `3px solid ${p.accent}` }}
              >
                <h3 className="text-lg font-medium text-white">{p.name}</h3>
                <p className="mt-1 text-sm text-slate-300">{p.tagline}</p>
                <p className="mt-2 text-xs text-slate-500">{p.stack.join(" · ")}</p>
                <div className="mt-3 flex gap-4 text-sm">
                  {p.live && (
                    <a href={p.live} className="text-sky-400 underline-offset-4 hover:underline">
                      Live
                    </a>
                  )}
                  <a href={p.repo} className="text-sky-400 underline-offset-4 hover:underline">
                    Source
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <footer className="border-t border-white/10 pt-6 text-center font-serif text-lg text-slate-300">
          Per Aspera Ad Astra
        </footer>
      </div>
    </main>
  );
}
