"use client";

// Gamified objectives panel + completion detection. Watches the store (player position,
// open window, terminal) and marks tasks done, with a small toast on each completion.

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useAstra } from "@/lib/store";
import { DISTRICTS } from "@/lib/districts";
import { TASKS } from "@/lib/tasks";

const PROJECT_IDS = new Set(["pulse", "unipath", "aegis", "partnerup"]);

export default function Tasks() {
  const booted = useAstra((s) => s.booted);
  const completed = useAstra((s) => s.completed);
  const complete = useAstra((s) => s.completeTask);
  const playerPos = useAstra((s) => s.playerPos);
  const activeWindow = useAstra((s) => s.activeWindow);
  const terminalOpen = useAstra((s) => s.terminalOpen);
  const endingActive = useAstra((s) => s.endingActive);
  const startEnding = useAstra((s) => s.startEnding);
  const [toast, setToast] = useState<string | null>(null);
  const prevDone = useRef(0);

  useEffect(() => {
    if (terminalOpen) complete("terminal");
  }, [terminalOpen, complete]);

  useEffect(() => {
    if (activeWindow && PROJECT_IDS.has(activeWindow)) complete("open-project");
  }, [activeWindow, complete]);

  useEffect(() => {
    const [x, , z] = playerPos;
    const near = (c: [number, number], r = 6) => (x - c[0]) ** 2 + (z - c[1]) ** 2 < r * r;
    if (near(DISTRICTS.engineering.center)) complete("engineering");
    if (near([0, -16], 5)) {
      complete("observatory");
      startEnding(); // reaching the Observatory begins the finale
    }
  }, [playerPos, complete, startEnding]);

  // Toast when a new task completes.
  useEffect(() => {
    const done = Object.keys(completed).length;
    if (done > prevDone.current && prevDone.current > 0) {
      setToast("Objective complete ✓");
      const t = setTimeout(() => setToast(null), 1800);
      return () => clearTimeout(t);
    }
    prevDone.current = done;
  }, [completed]);

  if (!booted || endingActive) return null;

  return (
    <>
      <div className="pointer-events-none fixed bottom-4 left-4 z-30 w-64 rounded-xl border border-white/10 bg-slate-950/50 p-3 backdrop-blur-md">
        <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-300/70">
          Objectives
        </div>
        <ul className="flex flex-col gap-1">
          {TASKS.map((task) => {
            const done = !!completed[task.id];
            return (
              <li key={task.id} className="flex items-start gap-2 text-[12px]">
                <span className={done ? "text-emerald-400" : "text-slate-500"}>
                  {done ? "✓" : "○"}
                </span>
                <span className={done ? "text-slate-500 line-through" : "text-slate-200/90"}>
                  {task.label}
                </span>
              </li>
            );
          })}
        </ul>
        <div className="mt-2 border-t border-white/10 pt-2 text-[10px] text-slate-400/70">
          WASD / arrows · Space jump · Shift run · ~ terminal
        </div>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-lg border border-emerald-400/30 bg-black/70 px-4 py-2 text-sm text-emerald-300 backdrop-blur"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
