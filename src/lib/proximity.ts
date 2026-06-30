// Pure proximity helpers — no imports, so node can run the test directly
// (`node --experimental-strip-types`). Positions are in meters (world units).

export interface Interactable {
  id: string;
  label: string;
  x: number;
  z: number;
}

export function nearest(px: number, pz: number, list: Interactable[]) {
  let best: { item: Interactable; dist: number } | null = null;
  for (const item of list) {
    const dist = Math.hypot(px - item.x, pz - item.z);
    if (!best || dist < best.dist) best = { item, dist };
  }
  return best;
}
