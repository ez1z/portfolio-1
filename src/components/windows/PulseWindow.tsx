"use client";

// Pulse demo: the "what needs attention today" dashboard. Mirrors the real app's
// detection output — each item carries a category + a human-readable reason.

import { useState } from "react";
import { motion } from "framer-motion";
import ProjectShell from "./ProjectShell";
import { PROJECTS_BY_ID } from "@/lib/projects";

type Item = { title: string; category: string; reason: string; when: string };

const NEEDS: Item[] = [
  { title: "Scholarship deadline — DAAD", category: "Deadline", reason: "Detected 'apply by' + a date in the next 7 days", when: "in 3 days" },
  { title: "Tuition invoice #4471", category: "Payment", reason: "Matched an amount + 'due' from a billing sender", when: "in 5 days" },
  { title: "Interview — frontend role", category: "Interview", reason: "Calendar-style time + 'interview' in the subject", when: "Thu 14:00" },
];
const COMING: Item[] = [
  { title: "Exam: Linear Algebra", category: "Exam", reason: "'final exam' + room number detected", when: "next week" },
  { title: "Visa appointment", category: "Appointment", reason: "Embassy sender + confirmed slot", when: "in 9 days" },
];

const CHIP: Record<string, string> = {
  Deadline: "bg-rose-400/15 text-rose-200",
  Payment: "bg-amber-400/15 text-amber-200",
  Interview: "bg-sky-400/15 text-sky-200",
  Exam: "bg-violet-400/15 text-violet-200",
  Appointment: "bg-emerald-400/15 text-emerald-200",
};

function Row({ item }: { item: Item }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      onClick={() => setOpen((o) => !o)}
      className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-left transition-colors hover:bg-white/10"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm text-slate-100">{item.title}</span>
        <span className="shrink-0 text-xs text-slate-400">{item.when}</span>
      </div>
      <div className="mt-1.5 flex items-center gap-2">
        <span className={`rounded-full px-2 py-0.5 text-[10px] ${CHIP[item.category]}`}>
          {item.category}
        </span>
        {open && <span className="text-[11px] text-slate-400/80">{item.reason}</span>}
      </div>
    </button>
  );
}

export default function PulseWindow() {
  const [tab, setTab] = useState<"needs" | "coming">("needs");
  const items = tab === "needs" ? NEEDS : COMING;

  return (
    <ProjectShell project={PROJECTS_BY_ID.pulse}>
      <div className="mb-3 flex gap-2 text-sm">
        {(["needs", "coming"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-lg px-3 py-1 transition-colors ${
              tab === t ? "bg-white/15 text-white" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {t === "needs" ? "Needs attention" : "Coming up"}
          </button>
        ))}
      </div>
      <motion.div layout className="flex flex-col gap-2">
        {items.map((it) => (
          <Row key={it.title} item={it} />
        ))}
      </motion.div>
      <p className="mt-3 text-[11px] text-slate-500">Tap a row to see why Pulse surfaced it.</p>
    </ProjectShell>
  );
}
