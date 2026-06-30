"use client";

import { useAstra, type TimeOfDay } from "@/lib/store";

const TIMES: TimeOfDay[] = ["dawn", "day", "evening", "night"];

export default function SettingsWindow() {
  const timeOfDay = useAstra((s) => s.timeOfDay);
  const setTimeOfDay = useAstra((s) => s.setTimeOfDay);
  const wireframe = useAstra((s) => s.wireframe);
  const toggleWireframe = useAstra((s) => s.toggleWireframe);
  return (
    <div className="px-6 py-6 text-slate-200">
      <div className="mb-5">
        <div className="mb-2 text-sm text-slate-400">Time of day</div>
        <div className="flex gap-2">
          {TIMES.map((t) => (
            <button
              key={t}
              onClick={() => setTimeOfDay(t)}
              className={`rounded-lg border px-3 py-1.5 text-sm capitalize ${
                t === timeOfDay
                  ? "border-sky-300 bg-sky-300/20"
                  : "border-white/15 bg-white/5 hover:bg-white/10"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <label className="flex items-center justify-between">
        <span className="text-sm text-slate-400">Wireframe world</span>
        <button
          onClick={toggleWireframe}
          className={`rounded-lg border px-3 py-1.5 text-sm ${
            wireframe ? "border-sky-300 bg-sky-300/20" : "border-white/15 bg-white/5"
          }`}
        >
          {wireframe ? "On" : "Off"}
        </button>
      </label>
    </div>
  );
}
