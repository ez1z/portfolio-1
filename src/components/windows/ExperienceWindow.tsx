"use client";

// TODO: replace ENTRIES with your real education / work history.
const ENTRIES = [
  { when: "2023 — now", what: "TODO role / school", where: "TODO org" },
  { when: "2021 — 2023", what: "TODO", where: "TODO" },
];

export default function ExperienceWindow() {
  return (
    <div className="px-6 py-6 text-slate-200">
      <ol className="relative border-l border-white/15 pl-5">
        {ENTRIES.map((e, i) => (
          <li key={i} className="mb-5">
            <div className="absolute -left-1.5 h-3 w-3 rounded-full bg-sky-300" />
            <div className="text-xs text-slate-400">{e.when}</div>
            <div className="font-medium">{e.what}</div>
            <div className="text-sm text-slate-400">{e.where}</div>
          </li>
        ))}
      </ol>
    </div>
  );
}
