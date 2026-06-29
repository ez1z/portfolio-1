"use client";

// Aegis demo: Today's Focus + tasks with priority/energy chips, plus the universal
// quick-capture (the real app's sub-5-second `+`). Type a line, Enter, it lands in tasks.

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProjectShell from "./ProjectShell";
import { PROJECTS_BY_ID } from "@/lib/projects";

type Task = { id: number; title: string; priority: "Critical" | "High" | "Medium" | "Low"; energy: string };

const SEED: Task[] = [
  { id: 1, title: "Ship Astra Phase 4", priority: "High", energy: "High focus" },
  { id: 2, title: "Reply to scholarship email", priority: "Critical", energy: "Low focus" },
  { id: 3, title: "Refactor Pulse detection rules", priority: "Medium", energy: "High focus" },
];

const PRIO: Record<Task["priority"], string> = {
  Critical: "bg-rose-400/15 text-rose-200",
  High: "bg-amber-400/15 text-amber-200",
  Medium: "bg-sky-400/15 text-sky-200",
  Low: "bg-slate-400/15 text-slate-300",
};

export default function AegisWindow() {
  const [tasks, setTasks] = useState<Task[]>(SEED);
  const [capture, setCapture] = useState("");

  const add = () => {
    const title = capture.trim();
    if (!title) return;
    setTasks((t) => [{ id: Date.now(), title, priority: "Medium", energy: "Medium focus" }, ...t]);
    setCapture("");
  };

  return (
    <ProjectShell project={PROJECTS_BY_ID.aegis}>
      <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/5 px-3 py-2.5">
        <div className="text-[11px] uppercase tracking-wide text-emerald-300/70">Today&apos;s Focus</div>
        <div className="mt-0.5 text-sm text-slate-100">Through hardships to the stars — ship the portfolio.</div>
      </div>

      <div className="mt-3 flex gap-2">
        <input
          value={capture}
          onChange={(e) => setCapture(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && add()}
          placeholder="Quick capture…  (Enter)"
          className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 outline-none placeholder:text-slate-500 focus:border-emerald-400/40"
        />
        <button
          onClick={add}
          className="rounded-lg bg-emerald-400/20 px-3 text-lg text-emerald-100 transition-colors hover:bg-emerald-400/30"
          aria-label="Capture"
        >
          +
        </button>
      </div>

      <ul className="mt-3 flex flex-col gap-2">
        <AnimatePresence initial={false}>
          {tasks.map((t) => (
            <motion.li
              key={t.id}
              layout
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2"
            >
              <span className="text-sm text-slate-100">{t.title}</span>
              <span className="flex items-center gap-1.5">
                <span className={`rounded-full px-2 py-0.5 text-[10px] ${PRIO[t.priority]}`}>{t.priority}</span>
                <span className="text-[10px] text-slate-400">{t.energy}</span>
              </span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      <p className="mt-3 text-[11px] text-slate-500">
        Notes · voice memos · deadlines · journaling · a zoomable brainstorm canvas — all offline.
      </p>
    </ProjectShell>
  );
}
