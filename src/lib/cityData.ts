// Real Türkmenabat layout, baked from OSM (scripts/build-city.mjs) into
// city.generated.json. Buildings are axis-aligned boxes in meters (1 unit = 1 m);
// the renderer (City.tsx) and the collider (Player.tsx) share this exact data.
import data from "./city.generated.json";

export const CITY_PALETTE = ["#3b4252", "#434c5e", "#2e3440", "#4c566a", "#d8dee9", "#c8d0dc", "#bcc6d4", "#aeb9c9"];

export interface Building {
  key: number;
  x: number; z: number; w: number; d: number; h: number;
  color: string;
}

let cache: Building[] | null = null;
export function getBuildings(): Building[] {
  if (cache) return cache;
  cache = data.buildings.map((b, key) => ({
    key, x: b[0], z: b[1], w: b[2], d: b[3], h: b[4], color: CITY_PALETTE[b[5]] ?? CITY_PALETTE[0],
  }));
  return cache;
}

export function getBounds() { return data.bounds; }
export function getRoads(): number[][] { return data.roads; }
export function getWater(): number[][] { return data.water; }
export function getLabels(): { name: string; x: number; z: number }[] { return data.labels; }

export interface Box { x: number; z: number; w: number; d: number; h: number; }
