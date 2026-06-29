"use client";

// The inscription. Fades in over the constellation once the camera has tilted up:
// "Per Aspera Ad Astra" → "Through hardships to the stars." Esc (or the link) returns.

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useAstra } from "@/lib/store";

export default function EndingOverlay() {
  const active = useAstra((s) => s.endingActive);
  const endEnding = useAstra((s) => s.endEnding);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && endEnding();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, endEnding]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[60] flex flex-col items-center justify-start pt-[9vh] text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2 }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 12, letterSpacing: "0.1em" }}
            animate={{ opacity: 1, y: 0, letterSpacing: "0.35em" }}
            transition={{ delay: 4.5, duration: 3 }}
            className="font-serif text-2xl text-slate-100/95 sm:text-4xl"
          >
            Per Aspera Ad Astra
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 6.8, duration: 3 }}
            className="mt-5 text-sm tracking-[0.2em] text-slate-400/80 sm:text-base"
          >
            Through hardships to the stars.
          </motion.p>
          <motion.button
            onClick={endEnding}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 10, duration: 2 }}
            className="pointer-events-auto mt-14 text-xs tracking-widest text-slate-500 transition-colors hover:text-slate-300"
          >
            ↻ return to the city
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
