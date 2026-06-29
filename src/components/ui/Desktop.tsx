"use client";

// 2D desktop overlay: icons down the left edge. Click flies the camera to the district
// and opens the window. Appears only after boot, fades with the city reveal.

import { motion } from "framer-motion";
import { useAstra } from "@/lib/store";
import { DESKTOP_ITEMS } from "@/lib/desktop";
import { DISTRICTS } from "@/lib/districts";

export default function Desktop() {
  const booted = useAstra((s) => s.booted);
  const endingActive = useAstra((s) => s.endingActive);
  const requestTeleport = useAstra((s) => s.requestTeleport);
  const openWindow = useAstra((s) => s.openWindow);
  const toggleTerminal = useAstra((s) => s.toggleTerminal);

  if (!booted || endingActive) return null;

  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 0.4 }}
      className="pointer-events-none fixed left-4 top-4 z-30 flex flex-col gap-1.5"
      aria-label="Districts"
    >
      {DESKTOP_ITEMS.map((item) => (
        <button
          key={item.id}
          onClick={() => {
            if (item.id === "terminal") {
              toggleTerminal();
              return;
            }
            if (item.district) {
              const [x, z] = DISTRICTS[item.district].center;
              requestTeleport([x, 0, z]);
            }
            openWindow(item.id);
          }}
          className="pointer-events-auto group flex w-36 items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-left backdrop-blur-md transition-colors hover:border-white/25 hover:bg-white/10"
        >
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/10 text-sky-200/90 transition-colors group-hover:bg-sky-300/20">
            {item.glyph}
          </span>
          <span className="text-sm text-slate-200/90">{item.label}</span>
        </button>
      ))}
    </motion.nav>
  );
}
