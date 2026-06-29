"use client";

// The hidden terminal. `~` (backquote) toggles it anywhere; the desktop Terminal icon
// does too. Input runs through lib/commands.ts; the component just owns history + focus.

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useAstra } from "@/lib/store";
import { DISTRICTS } from "@/lib/districts";
import { runCommand, type CommandApi } from "@/lib/commands";

const PROMPT = "eziz@astra:~$";
const BANNER = ["Astra OS — type 'help' to begin.", ""];

export default function Terminal() {
  const open = useAstra((s) => s.terminalOpen);
  const toggle = useAstra((s) => s.toggleTerminal);
  const requestTeleport = useAstra((s) => s.requestTeleport);
  const setTimeOfDay = useAstra((s) => s.setTimeOfDay);
  const toggleWireframe = useAstra((s) => s.toggleWireframe);
  const githubStats = useAstra((s) => s.githubStats);

  const [lines, setLines] = useState<string[]>(BANNER);
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  // `~` toggles globally; swallow it so it never lands in the input.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "`" || e.key === "~") {
        e.preventDefault();
        toggle();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const api: CommandApi = useMemo(
    () => ({
      goto: (id) => {
        const [x, z] = DISTRICTS[id].center;
        requestTeleport([x, 0, z]);
      },
      setTimeOfDay,
      toggleWireframe,
      clearScreen: () => setLines([]),
      githubStats,
    }),
    [requestTeleport, setTimeOfDay, toggleWireframe, githubStats],
  );

  const submit = () => {
    const echo = `${PROMPT} ${value}`;
    const out = runCommand(value, api);
    // clearScreen already emptied lines; only append if it wasn't a clear.
    setLines((prev) =>
      value.trim().toLowerCase() === "clear" ? [] : [...prev, echo, ...out],
    );
    setValue("");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", stiffness: 260, damping: 30 }}
          className="fixed inset-x-0 bottom-0 z-50 h-[45vh] border-t border-white/10 bg-black/80 backdrop-blur-md"
          onClick={() => inputRef.current?.focus()}
        >
          <div className="flex h-full flex-col p-4 font-mono text-sm text-emerald-300/90">
            <div className="flex-1 overflow-y-auto whitespace-pre-wrap leading-relaxed">
              {lines.map((line, i) => (
                <div key={i}>{line || " "}</div>
              ))}
              <div ref={endRef} />
            </div>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-sky-300/80">{PROMPT}</span>
              <input
                ref={inputRef}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && submit()}
                spellCheck={false}
                autoComplete="off"
                className="flex-1 bg-transparent text-emerald-200 caret-emerald-300 outline-none"
                aria-label="Terminal input"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
