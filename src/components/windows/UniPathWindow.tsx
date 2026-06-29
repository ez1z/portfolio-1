"use client";

// UniPath demo: live university search with filters, mirroring the real catalog —
// search by name, filter by country, toggle MoE-approved (tuition-transfer eligible).

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ProjectShell from "./ProjectShell";
import { PROJECTS_BY_ID } from "@/lib/projects";

type Uni = { name: string; country: string; tuition: number; moe: boolean; lang: string };

const UNIS: Uni[] = [
  { name: "Bilkent University", country: "Türkiye", tuition: 11000, moe: true, lang: "English" },
  { name: "Charles University", country: "Czechia", tuition: 0, moe: true, lang: "English" },
  { name: "University of Warsaw", country: "Poland", tuition: 9000, moe: true, lang: "English" },
  { name: "TU Munich", country: "Germany", tuition: 0, moe: false, lang: "German" },
  { name: "Sapienza Rome", country: "Italy", tuition: 1000, moe: true, lang: "English" },
  { name: "METU", country: "Türkiye", tuition: 6000, moe: true, lang: "English" },
];

const COUNTRIES = ["All", "Türkiye", "Germany", "Poland", "Czechia", "Italy"];

export default function UniPathWindow() {
  const [q, setQ] = useState("");
  const [country, setCountry] = useState("All");
  const [moeOnly, setMoeOnly] = useState(false);

  const results = useMemo(
    () =>
      UNIS.filter(
        (u) =>
          u.name.toLowerCase().includes(q.toLowerCase()) &&
          (country === "All" || u.country === country) &&
          (!moeOnly || u.moe),
      ),
    [q, country, moeOnly],
  );

  return (
    <ProjectShell project={PROJECTS_BY_ID.unipath}>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search universities…"
        className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 outline-none placeholder:text-slate-500 focus:border-sky-400/40"
      />
      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        {COUNTRIES.map((c) => (
          <button
            key={c}
            onClick={() => setCountry(c)}
            className={`rounded-full px-2.5 py-1 text-xs transition-colors ${
              country === c ? "bg-sky-400/25 text-sky-100" : "bg-white/5 text-slate-400 hover:text-slate-200"
            }`}
          >
            {c}
          </button>
        ))}
        <button
          onClick={() => setMoeOnly((m) => !m)}
          className={`ml-auto rounded-full px-2.5 py-1 text-xs transition-colors ${
            moeOnly ? "bg-emerald-400/25 text-emerald-100" : "bg-white/5 text-slate-400 hover:text-slate-200"
          }`}
        >
          MoE-approved
        </button>
      </div>

      <motion.ul layout className="mt-3 flex flex-col gap-2">
        <AnimatePresence mode="popLayout">
          {results.map((u) => (
            <motion.li
              key={u.name}
              layout
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2"
            >
              <div>
                <div className="text-sm text-slate-100">{u.name}</div>
                <div className="text-[11px] text-slate-400">
                  {u.country} · {u.lang}
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-slate-200">
                  {u.tuition === 0 ? "Free" : `$${u.tuition.toLocaleString()}/yr`}
                </div>
                {u.moe && <div className="text-[10px] text-emerald-300/80">MoE ✓</div>}
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
        {results.length === 0 && (
          <li className="py-6 text-center text-sm text-slate-500">No matches.</li>
        )}
      </motion.ul>
    </ProjectShell>
  );
}
