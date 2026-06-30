"use client";

import { GITHUB_USER } from "@/lib/github";

const LINKS = [
  { label: "Email", href: "mailto:eagamyradovv@gmail.com", text: "eagamyradovv@gmail.com" },
  { label: "GitHub", href: `https://github.com/${GITHUB_USER}`, text: `@${GITHUB_USER}` },
  { label: "LinkedIn", href: "#", text: "TODO" },
  { label: "Telegram", href: "#", text: "TODO" },
];

export default function ContactWindow() {
  return (
    <div className="px-6 py-6 text-slate-200">
      <div className="space-y-2">
        {LINKS.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm hover:bg-white/10"
          >
            <span className="text-slate-400">{l.label}</span>
            <span>{l.text}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
