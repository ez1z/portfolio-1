"use client";

// Top-right minimap. Small view = districts/landmarks + live player dot. Click to expand
// into a large overlay that draws the real street footprint (baked city data) once to a
// canvas; click any marker there to teleport. Bounds-projected, pure DOM + one canvas.

import { useEffect, useRef, useState } from "react";
import { useAstra } from "@/lib/store";
import { DISTRICTS } from "@/lib/districts";
import { INTERACTABLES } from "@/lib/interactables";
import { getBuildings, getBounds } from "@/lib/cityData";

const SMALL = 150;

export default function Minimap() {
  const booted = useAstra((s) => s.booted);
  const endingActive = useAstra((s) => s.endingActive);
  const [px, , pz] = useAstra((s) => s.playerPos);
  const requestTeleport = useAstra((s) => s.requestTeleport);
  const [expanded, setExpanded] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const b = getBounds();
  const span = Math.max(b.maxX - b.minX, b.maxZ - b.minZ);
  // pixel size: 0..size; percent: pass size=100
  const toPx = (x: number, z: number, size: number) => ({
    left: ((x - b.minX) / span) * size,
    top: ((z - b.minZ) / span) * size,
  });

  // Draw the street footprint once when the big map opens.
  useEffect(() => {
    if (!expanded) return;
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const size = c.width;
    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = "rgba(148,163,184,0.5)";
    for (const bl of getBuildings()) {
      const p = toPx(bl.x, bl.z, size);
      ctx.fillRect(p.left, p.top, 1.5, 1.5);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expanded]);

  // Esc closes the expanded map.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setExpanded(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!booted || endingActive) return null;

  const markers = [
    ...Object.values(DISTRICTS).map((d) => ({ id: d.id, label: d.label, x: d.center[0], z: d.center[1] })),
    ...INTERACTABLES,
  ];

  return (
    <>
      <button
        onClick={() => setExpanded(true)}
        aria-label="Open map"
        className="fixed right-4 top-4 z-30 overflow-hidden rounded-xl border border-white/15 bg-slate-950/50 backdrop-blur-md transition-transform hover:scale-[1.03]"
        style={{ width: SMALL, height: SMALL }}
      >
        {markers.map((m) => {
          const p = toPx(m.x, m.z, SMALL);
          return (
            <div
              key={m.id}
              className="absolute h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-300/70"
              style={{ left: p.left, top: p.top }}
            />
          );
        })}
        <div
          className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.7)]"
          style={{ left: toPx(px, pz, SMALL).left, top: toPx(px, pz, SMALL).top }}
        />
      </button>

      {expanded && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
          onClick={() => setExpanded(false)}
        >
          <div
            className="relative aspect-square h-[70vh] rounded-2xl border border-white/15 bg-slate-950/80 backdrop-blur-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <canvas ref={canvasRef} width={700} height={700} className="absolute inset-0 h-full w-full" />
            {markers.map((m) => {
              const p = toPx(m.x, m.z, 100);
              return (
                <button
                  key={m.id}
                  onClick={() => {
                    requestTeleport([m.x, 0, m.z]);
                    setExpanded(false);
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${p.left}%`, top: `${p.top}%` }}
                >
                  <div className="h-2 w-2 rounded-full bg-sky-300 shadow-[0_0_6px_2px_rgba(125,211,252,0.6)]" />
                  <span className="absolute left-3 top-[-4px] whitespace-nowrap text-[10px] text-slate-200">
                    {m.label}
                  </span>
                </button>
              );
            })}
            <div
              className="pointer-events-none absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-emerald-400"
              style={{ left: `${toPx(px, pz, 100).left}%`, top: `${toPx(px, pz, 100).top}%` }}
            />
            <button
              onClick={() => setExpanded(false)}
              className="absolute right-3 top-3 rounded-lg border border-white/20 bg-white/10 px-2 py-1 text-xs text-white hover:bg-white/15"
            >
              Close ✕
            </button>
          </div>
        </div>
      )}
    </>
  );
}
