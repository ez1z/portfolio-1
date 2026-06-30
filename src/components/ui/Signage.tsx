"use client";

// Top-left wayfinding HUD: nearest landmarks with a direction arrow + distance in meters.
// Reads store.signposts (written by the Player controller).

import { useAstra } from "@/lib/store";

export default function Signage() {
  const booted = useAstra((s) => s.booted);
  const endingActive = useAstra((s) => s.endingActive);
  const signposts = useAstra((s) => s.signposts);

  if (!booted || endingActive || signposts.length === 0) return null;

  return (
    <div className="pointer-events-none fixed left-4 top-4 z-30 space-y-1 rounded-xl border border-white/15 bg-slate-950/50 px-3 py-2 backdrop-blur-md">
      {signposts.map((s) => (
        <div key={s.id} className="flex items-center gap-2 text-xs text-slate-200/90">
          <span className="w-4 text-center text-sky-300">{s.arrow}</span>
          <span className="flex-1">{s.label}</span>
          <span className="tabular-nums text-slate-300/70">{s.dist} m</span>
        </div>
      ))}
    </div>
  );
}
