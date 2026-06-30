// Bakes export.geojson -> src/lib/city.generated.json.
// Run: npm run build:city  (re-run whenever export.geojson changes)
import fs from "node:fs";
import assert from "node:assert";
import { project, polygonAABB, bbox } from "./geo.mjs";

const SRC = "export.geojson";
const OUT = "src/lib/city.generated.json";
const LEVEL_M = 3;        // meters per building level
const MIN_FOOTPRINT = 3;  // ignore slivers below 3m on a side

const gj = JSON.parse(fs.readFileSync(SRC, "utf8"));
const feats = gj.features;
const b = bbox(feats);
const lon0 = (b.minLon + b.maxLon) / 2;
const lat0 = (b.minLat + b.maxLat) / 2;
const P = (lon, lat) => project(lon, lat, lon0, lat0);

// deterministic height for buildings missing building:levels
function fallbackLevels(i) {
  let s = (i * 2654435761) % 2147483647;
  return 2 + (s % 4); // 2..5 levels
}

const buildings = [];
const labels = [];
const roads = [];
const water = [];

feats.forEach((f, i) => {
  const p = f.properties || {};
  const g = f.geometry;
  if (!g) return;

  if (p.building && g.type === "Polygon") {
    const ring = g.coordinates[0].map(([lo, la]) => P(lo, la));
    const box = polygonAABB(ring);
    if (box.w < MIN_FOOTPRINT || box.d < MIN_FOOTPRINT) return;
    const levels = p["building:levels"] ? parseInt(p["building:levels"], 10) : fallbackLevels(i);
    const h = Math.max(3, (Number.isFinite(levels) ? levels : fallbackLevels(i)) * LEVEL_M);
    const colorIndex = i % 8; // resolved to palette at runtime
    buildings.push([round(box.x), round(box.z), round(box.w), round(box.d), round(h), colorIndex]);
    if (p.name) labels.push({ name: p.name, x: round(box.x), z: round(box.z) });
  } else if (p.highway && g.type === "LineString") {
    const width = roadWidth(p.highway);
    if (!width) return;
    const pts = g.coordinates.map(([lo, la]) => P(lo, la));
    for (let k = 0; k < pts.length - 1; k++) {
      roads.push([round(pts[k][0]), round(pts[k][1]), round(pts[k+1][0]), round(pts[k+1][1]), width]);
    }
    // ponytail: only LineString water (canals) baked; Polygon lakes/reservoirs skipped — Türkmenabat is canals
  } else if ((p.waterway || p.natural === "water" || p.water) && g.type === "LineString") {
    const pts = g.coordinates.map(([lo, la]) => P(lo, la));
    for (let k = 0; k < pts.length - 1; k++) {
      water.push([round(pts[k][0]), round(pts[k][1]), round(pts[k+1][0]), round(pts[k+1][1])]);
    }
  }
});

function roadWidth(type) {
  if (type === "primary" || type === "secondary") return 8;
  if (type === "tertiary" || type === "residential" || type === "unclassified") return 5;
  if (type === "service" || type === "living_street") return 3.5;
  return 0; // skip footways/paths
}
function round(n) { return Math.round(n * 10) / 10; }

const corners = [P(b.minLon, b.minLat), P(b.maxLon, b.maxLat)];
const xs = corners.map((c) => c[0]); const zs = corners.map((c) => c[1]);
const out = {
  origin: { lat: lat0, lon: lon0 },
  bounds: { minX: Math.min(...xs), maxX: Math.max(...xs), minZ: Math.min(...zs), maxZ: Math.max(...zs) },
  buildings, roads, water, labels,
};

// Self-check (ponytail: cheap invariant guard so a bad export fails loudly here, not in the browser)
assert.ok(buildings.length > 500, `expected >500 buildings, got ${buildings.length}`);
assert.ok(buildings.every((bx) => bx.every((n) => Number.isFinite(n))), "all building numbers finite");
assert.ok(out.bounds.minX < out.bounds.maxX && out.bounds.minZ < out.bounds.maxZ, "bounds ordered");

fs.writeFileSync(OUT, JSON.stringify(out));
console.log(`baked ${buildings.length} buildings, ${roads.length} road segs, ${water.length} water segs, ${labels.length} labels -> ${OUT}`);
