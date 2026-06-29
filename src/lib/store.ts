// The seam between the 3D canvas and the 2D DOM UI. Both read this; neither talks
// to the other directly. Terminal types `night` -> setTimeOfDay; an icon click ->
// flyTo. Phase 1 wires `booted`; later phases consume the rest.

import { create } from "zustand";
import type { DistrictId } from "./districts";

export type TimeOfDay = "dawn" | "day" | "evening" | "night";
export type Weather = "clear" | "cloudy" | "rain" | "fog";

interface AstraState {
  /** False until the boot sequence finishes; gates the cinematic reveal. */
  booted: boolean;
  setBooted: (b: boolean) => void;

  timeOfDay: TimeOfDay;
  setTimeOfDay: (t: TimeOfDay) => void;

  weather: Weather;
  setWeather: (w: Weather) => void;

  /** District the camera is currently flying to / resting at. */
  cameraTarget: DistrictId;
  flyTo: (id: DistrictId) => void;

  /** Which project/section window is open, if any. */
  activeWindow: DistrictId | null;
  openWindow: (id: DistrictId | null) => void;

  wireframe: boolean;
  toggleWireframe: () => void;
}

export const useAstra = create<AstraState>((set) => ({
  booted: false,
  setBooted: (booted) => set({ booted }),

  timeOfDay: "dawn", // spec: the city opens before sunrise
  setTimeOfDay: (timeOfDay) => set({ timeOfDay }),

  weather: "clear",
  setWeather: (weather) => set({ weather }),

  cameraTarget: "overview",
  flyTo: (cameraTarget) => set({ cameraTarget }),

  activeWindow: null,
  openWindow: (activeWindow) => set({ activeWindow }),

  wireframe: false,
  toggleWireframe: () => set((s) => ({ wireframe: !s.wireframe })),
}));
