"use client";

// Top-right minimap: districts as labelled dots + the live player position. Reads
// playerPos (throttled by the Player controller) — pure DOM, no canvas needed.

import { useAstra } from "@/lib/store";
import { DISTRICTS } from "@/lib/districts";

const SIZE = 150;
const SPAN = 44; // world half-extent the map covers

// world (x or z) -> 0..SIZE px
const toPx = (v: number) => ((v + SPAN) / (SPAN * 2)) * SIZE;

export default function Minimap() {
  const booted = useAstra((s) => s.booted);
  const endingActive = useAstra((s) => s.endingActive);
  const [px, , pz] = useAstra((s) => s.playerPos);

  if (!booted || endingActive) return null;

  return (
    <div
      className="pointer-events-none fixed right-4 top-4 z-30 rounded-xl border border-white/15 bg-slate-950/50 backdrop-blur-md"
      style={{ width: SIZE, height: SIZE }}
      aria-hidden
    >
      {/* crossroads */}
      <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/10" />
      <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/10" />

      {Object.values(DISTRICTS).map((d) => (
        <div
          key={d.id}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: toPx(d.center[0]), top: toPx(d.center[1]) }}
        >
          <div className="h-1.5 w-1.5 rounded-full bg-sky-300/70" />
          <span className="absolute left-2 top-[-3px] whitespace-nowrap text-[8px] text-slate-300/70">
            {d.label}
          </span>
        </div>
      ))}

      {/* player */}
      <div
        className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.7)]"
        style={{ left: toPx(px), top: toPx(pz) }}
      />
    </div>
  );
}
