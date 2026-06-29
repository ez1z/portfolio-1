// Decides whether to run the full 3D experience or the accessible 2D fallback.
// The 3D world needs WebGL *and* a keyboard (it's a WASD third-person game), so touch
// / coarse-pointer devices and WebGL-less browsers get the same honest 2D portfolio.

export type ExperienceMode = "3d" | "fallback";

function hasWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Run client-side only. */
export function detectMode(): ExperienceMode {
  if (typeof window === "undefined") return "fallback";
  const coarse = window.matchMedia?.("(pointer: coarse)").matches;
  const small = window.innerWidth < 768;
  if (!hasWebGL() || coarse || small) return "fallback";
  return "3d";
}
