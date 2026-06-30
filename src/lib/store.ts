// The seam between the 3D world and the 2D DOM UI. Both read this; neither talks to the
// other directly. Character mode: the Player controller writes playerPos here; the
// minimap/tasks read it; terminal `goto` and desktop icons requestTeleport.

import { create } from "zustand";
import type { GitHubStats } from "./github";

export type TimeOfDay = "dawn" | "day" | "evening" | "night";

interface AstraState {
  /** False until the boot sequence finishes. */
  booted: boolean;
  setBooted: (b: boolean) => void;

  timeOfDay: TimeOfDay;
  setTimeOfDay: (t: TimeOfDay) => void;

  /** Which window is open, if any (lib/desktop.ts + lib/projects.ts ids). */
  activeWindow: string | null;
  openWindow: (id: string | null) => void;

  wireframe: boolean;
  toggleWireframe: () => void;

  terminalOpen: boolean;
  toggleTerminal: () => void;

  devMode: boolean;
  setDevMode: (b: boolean) => void;

  /** Character world position [x,y,z], written by the Player controller (throttled). */
  playerPos: [number, number, number];
  setPlayerPos: (p: [number, number, number]) => void;

  /** Nearest interactable within interact range, written by the Player controller. */
  nearby: { id: string; label: string; dist: number } | null;
  setNearby: (n: { id: string; label: string; dist: number } | null) => void;

  /** Nearest landmarks with direction + distance for the wayfinding HUD (Player-written). */
  signposts: { id: string; label: string; dist: number; arrow: string }[];
  setSignposts: (s: { id: string; label: string; dist: number; arrow: string }[]) => void;

  /** Teleport request consumed by the Player controller, then cleared. */
  teleportTarget: [number, number, number] | null;
  requestTeleport: (p: [number, number, number]) => void;
  clearTeleport: () => void;

  /** Gamified task completion (lib/tasks.ts). */
  completed: Record<string, true>;
  completeTask: (id: string) => void;

  /** The Observatory finale — takes over the camera + hides the HUD. */
  endingActive: boolean;
  startEnding: () => void;
  endEnding: () => void;

  /** Live GitHub data (null until /api/github resolves). Powers `stats`. */
  githubStats: GitHubStats | null;
  /** True once the GitHub fetch settles (success or failure) — triggers city growth. */
  dataReady: boolean;
  setGithubStats: (s: GitHubStats | null) => void;
}

export const useAstra = create<AstraState>((set, get) => ({
  booted: false,
  setBooted: (booted) => set({ booted }),

  timeOfDay: "dawn",
  setTimeOfDay: (timeOfDay) => set({ timeOfDay }),

  activeWindow: null,
  openWindow: (activeWindow) => set({ activeWindow }),

  wireframe: false,
  toggleWireframe: () => set((s) => ({ wireframe: !s.wireframe })),

  terminalOpen: false,
  toggleTerminal: () => set((s) => ({ terminalOpen: !s.terminalOpen })),

  devMode: false,
  setDevMode: (devMode) => set({ devMode }),

  playerPos: [0, 0, 8],
  setPlayerPos: (playerPos) => set({ playerPos }),

  nearby: null,
  setNearby: (nearby) => set({ nearby }),

  signposts: [],
  setSignposts: (signposts) => set({ signposts }),

  teleportTarget: null,
  requestTeleport: (teleportTarget) => set({ teleportTarget }),
  clearTeleport: () => set({ teleportTarget: null }),

  completed: {},
  completeTask: (id) => {
    if (get().completed[id]) return;
    set((s) => ({ completed: { ...s.completed, [id]: true } }));
  },

  endingActive: false,
  startEnding: () => set({ endingActive: true }),
  endEnding: () => set({ endingActive: false }),

  githubStats: null,
  dataReady: false,
  setGithubStats: (githubStats) => set({ githubStats, dataReady: true }),
}));

// Dev hook: inspect/drive state from the console (window.astra.getState()).
if (typeof window !== "undefined") {
  (window as unknown as { astra: typeof useAstra }).astra = useAstra;
}
