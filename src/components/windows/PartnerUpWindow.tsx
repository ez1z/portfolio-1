"use client";

// PartnerUp demo: the host's reveal flow. A question goes to every phone; two answers
// come back; the host reveals them side-by-side and judges Match / No Match. Mirrors the
// real Socket.IO reveal + live scoreboard (here driven by a button instead of sockets).

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProjectShell from "./ProjectShell";
import { PROJECTS_BY_ID } from "@/lib/projects";

type Pair = { q: string; a: string; b: string; names: [string, string]; match: boolean };

const PAIRS: Pair[] = [
  { q: "Best superpower?", a: "Teleport", b: "Teleport", names: ["Aman", "Maya"], match: true },
  { q: "Pizza or burger?", a: "Pizza", b: "Burger", names: ["Sevinch", "Merdan"], match: false },
  { q: "Dream city?", a: "Tokyo", b: "Tokyo", names: ["Leyla", "Batyr"], match: true },
];

function Phone({ name, answer, revealed }: { name: string; answer: string; revealed: boolean }) {
  return (
    <div className="flex-1 rounded-2xl border border-white/15 bg-slate-950/60 p-2">
      <div className="rounded-xl bg-gradient-to-b from-slate-800/50 to-slate-900/50 px-3 py-4 text-center">
        <div className="text-[10px] text-cyan-300/70">{name}</div>
        <div className="mt-2 text-lg font-medium text-white">
          {revealed ? answer : "•••"}
        </div>
      </div>
    </div>
  );
}

export default function PartnerUpWindow() {
  const [i, setI] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const pair = PAIRS[i];

  const reveal = () => {
    if (revealed) return;
    setRevealed(true);
    if (pair.match) setScore((s) => s + 1);
  };
  const next = () => {
    setRevealed(false);
    setI((n) => (n + 1) % PAIRS.length);
  };

  return (
    <ProjectShell project={PROJECTS_BY_ID.partnerup}>
      <div className="flex items-center justify-between">
        <span className="text-sm text-slate-300">Projector</span>
        <span className="rounded-full bg-cyan-400/15 px-2.5 py-0.5 text-xs text-cyan-100">
          Score: {score}
        </span>
      </div>

      <div className="mt-2 rounded-xl border border-cyan-400/20 bg-cyan-400/5 px-3 py-3 text-center text-sm text-cyan-50">
        {pair.q}
      </div>

      <div className="mt-3 flex gap-3">
        <Phone name={pair.names[0]} answer={pair.a} revealed={revealed} />
        <Phone name={pair.names[1]} answer={pair.b} revealed={revealed} />
      </div>

      <div className="mt-3 h-8 text-center">
        <AnimatePresence>
          {revealed && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className={`text-lg font-semibold ${pair.match ? "text-emerald-300" : "text-rose-300"}`}
            >
              {pair.match ? "✦ Match! +1" : "✕ No match"}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-2 flex gap-2">
        <button
          onClick={reveal}
          disabled={revealed}
          className="flex-1 rounded-lg bg-cyan-400/20 py-2 text-sm text-cyan-50 transition-colors hover:bg-cyan-400/30 disabled:opacity-40"
        >
          Reveal
        </button>
        <button
          onClick={next}
          className="flex-1 rounded-lg border border-white/15 py-2 text-sm text-slate-200 transition-colors hover:bg-white/10"
        >
          Next pair
        </button>
      </div>
    </ProjectShell>
  );
}
