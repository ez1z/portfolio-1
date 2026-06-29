"use client";

// Konami code unlocks dev mode. Phase 3: just the unlock + a badge. The actual
// overlays (FPS, camera path, collision boxes) land in Phase 7 — this sets the flag.

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useAstra } from "@/lib/store";

const KONAMI = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a",
];

export default function DevMode() {
  const devMode = useAstra((s) => s.devMode);
  const setDevMode = useAstra((s) => s.setDevMode);
  const [toast, setToast] = useState(false);

  useEffect(() => {
    let pos = 0;
    const onKey = (e: KeyboardEvent) => {
      pos = e.key === KONAMI[pos] ? pos + 1 : e.key === KONAMI[0] ? 1 : 0;
      if (pos === KONAMI.length) {
        pos = 0;
        setDevMode(true);
        setToast(true);
        setTimeout(() => setToast(false), 2500);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setDevMode]);

  return (
    <>
      {devMode && (
        <span className="pointer-events-none fixed right-3 top-3 z-40 rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2 py-1 font-mono text-xs text-emerald-300/90">
          DEV MODE
        </span>
      )}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none fixed left-1/2 top-6 z-50 -translate-x-1/2 rounded-lg border border-white/15 bg-black/70 px-4 py-2 font-mono text-sm text-emerald-300 backdrop-blur"
          >
            Developer Mode enabled
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
