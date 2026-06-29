"use client";

// The loading IS the intro (spec: no spinner). System lines appear one by one on
// black, then the overlay fades to reveal the city behind it. Sets `booted` when done.

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useAstra } from "@/lib/store";

const LINES = [
  "Initializing...",
  "Loading city systems...",
  "Synchronizing infrastructure...",
  "Connecting districts...",
  "Loading engineering profile...",
  "Done.",
];

const LINE_DELAY = 650; // ms between lines
const HOLD_AFTER = 700; // ms to hold on "Done." before fading

export default function BootSequence() {
  const booted = useAstra((s) => s.booted);
  const setBooted = useAstra((s) => s.setBooted);
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    if (visible >= LINES.length) {
      const t = setTimeout(() => setBooted(true), HOLD_AFTER);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setVisible((n) => n + 1), LINE_DELAY);
    return () => clearTimeout(t);
  }, [visible, setBooted]);

  return (
    <AnimatePresence>
      {!booted && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        >
          <div className="font-mono text-sm sm:text-base text-sky-200/80 w-[22rem] max-w-[80vw]">
            {LINES.slice(0, visible).map((line, i) => (
              <motion.p
                key={line}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
                className={i === LINES.length - 1 ? "text-emerald-300/90 mt-2" : ""}
              >
                {line}
              </motion.p>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
