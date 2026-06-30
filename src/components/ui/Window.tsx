"use client";

// macOS-style glass window shell. Reads `activeWindow`, opens with a spring bounce,
// closes on the red traffic light or Esc. The body comes from the CONTENT registry;
// ids without registered content fall back to a placeholder (filled in later phases).

import { useEffect } from "react";
import type { ComponentType } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useAstra } from "@/lib/store";
import { DESKTOP_ITEMS } from "@/lib/desktop";
import { PROJECTS_BY_ID } from "@/lib/projects";
import ProjectsWindow from "@/components/windows/ProjectsWindow";
import PulseWindow from "@/components/windows/PulseWindow";
import UniPathWindow from "@/components/windows/UniPathWindow";
import AegisWindow from "@/components/windows/AegisWindow";
import PartnerUpWindow from "@/components/windows/PartnerUpWindow";
import AboutWindow from "@/components/windows/AboutWindow";
import ExperienceWindow from "@/components/windows/ExperienceWindow";
import AchievementsWindow from "@/components/windows/AchievementsWindow";
import ContactWindow from "@/components/windows/ContactWindow";
import ResumeWindow from "@/components/windows/ResumeWindow";
import SettingsWindow from "@/components/windows/SettingsWindow";

const DESKTOP_TITLES = Object.fromEntries(DESKTOP_ITEMS.map((i) => [i.id, i.label]));

const CONTENT: Record<string, ComponentType> = {
  projects: ProjectsWindow,
  pulse: PulseWindow,
  unipath: UniPathWindow,
  aegis: AegisWindow,
  partnerup: PartnerUpWindow,
  about: AboutWindow,
  experience: ExperienceWindow,
  achievements: AchievementsWindow,
  contact: ContactWindow,
  resume: ResumeWindow,
  settings: SettingsWindow,
};

export default function Window() {
  const activeWindow = useAstra((s) => s.activeWindow);
  const openWindow = useAstra((s) => s.openWindow);

  useEffect(() => {
    if (!activeWindow) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && openWindow(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeWindow, openWindow]);

  const id = activeWindow;
  const Body = id ? CONTENT[id] : undefined;
  const title = id ? PROJECTS_BY_ID[id]?.name ?? DESKTOP_TITLES[id] ?? id : "";

  return (
    <AnimatePresence>
      {id && (
        <motion.div
          key={id}
          initial={{ opacity: 0, scale: 0.92, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 8 }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
          className="pointer-events-auto fixed left-1/2 top-1/2 z-40 w-[min(40rem,90vw)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-white/15 bg-slate-900/60 shadow-2xl shadow-black/50 backdrop-blur-xl"
        >
          {/* Title bar */}
          <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-3">
            <button
              onClick={() => openWindow(null)}
              aria-label="Close"
              className="h-3 w-3 rounded-full bg-red-400/90 transition-transform hover:scale-110"
            />
            <span className="h-3 w-3 rounded-full bg-amber-300/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
            <span className="ml-2 text-sm font-medium text-slate-200/90">{title}</span>
          </div>

          {/* Body */}
          {Body ? (
            <Body />
          ) : (
            <div className="px-6 py-10 text-center">
              <p className="text-slate-300/80">
                <span className="font-medium text-slate-100">{title}</span> window
              </p>
              <p className="mt-2 text-sm text-slate-400/70">Content coming soon.</p>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
