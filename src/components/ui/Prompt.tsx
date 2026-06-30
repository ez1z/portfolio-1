"use client";

// Big "Press Enter" prompt shown when Steve is next to an interactable. Reads store.nearby
// (written by the Player controller). Enter-to-open is handled in Player's keydown listener.

import { AnimatePresence, motion } from "framer-motion";
import { useAstra } from "@/lib/store";

export default function Prompt() {
  const nearby = useAstra((s) => s.nearby);
  const activeWindow = useAstra((s) => s.activeWindow);
  const terminalOpen = useAstra((s) => s.terminalOpen);
  const show = !!nearby && !activeWindow && !terminalOpen;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          className="pointer-events-none fixed bottom-28 left-1/2 z-30 -translate-x-1/2 rounded-2xl border border-white/20 bg-black/70 px-6 py-4 text-center backdrop-blur-md"
        >
          <div className="flex items-center gap-3">
            <kbd className="rounded-lg border border-white/30 bg-white/10 px-3 py-1.5 text-lg font-semibold text-white">
              ⏎ Enter
            </kbd>
            <span className="text-lg text-white">
              Visit <b>{nearby!.label}</b>
            </span>
          </div>
          <div className="mt-1 text-xs text-slate-300/70">{nearby!.dist} m away</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
