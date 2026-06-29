// Deterministic city layout — shared by the renderer (City.tsx) and the character
// collider (Player.tsx) so what you see is exactly what you collide with. Footprints are
// axis-aligned boxes, which makes street-level AABB collision trivial and exact.

export interface Building {
  key: number;
  x: number;
  z: number;
  w: number; // footprint width (x)
  d: number; // footprint depth (z)
  h: number; // height
  glassish: boolean;
  color: string;
}

const DARK = ["#3b4252", "#434c5e", "#2e3440", "#4c566a"];
const LIGHT = ["#d8dee9", "#c8d0dc", "#bcc6d4", "#aeb9c9"];

function rng(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

let cache: Building[] | null = null;

export function getBuildings(): Building[] {
  if (cache) return cache;
  const rand = rng(42);
  const out: Building[] = [];
  const span = 6;
  let key = 0;
  for (let gx = -span; gx <= span; gx++) {
    for (let gz = -span; gz <= span; gz++) {
      if (gx === 0 || gz === 0) continue; // road avenues stay clear
      if (rand() < 0.18) continue; // parks/plazas
      const central = Math.abs(gx) + Math.abs(gz) < 5;
      const h = 1.2 + rand() * (central ? 9 : 4);
      const w = 1.0 + rand() * 0.7;
      const dark = rand() < 0.5;
      out.push({
        key: key++,
        x: gx * 2.6,
        z: gz * 2.6,
        w,
        d: w,
        h,
        glassish: dark,
        color: dark ? DARK[Math.floor(rand() * DARK.length)] : LIGHT[Math.floor(rand() * LIGHT.length)],
      });
    }
  }
  cache = out;
  return out;
}

/** Collider footprints: buildings + the project landmark towers. */
export interface Box {
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
}
