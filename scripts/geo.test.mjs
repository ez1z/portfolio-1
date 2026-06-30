// Run: node scripts/geo.test.mjs
import assert from "node:assert";
import { project, polygonAABB, bbox } from "./geo.mjs";

// project: origin maps to [0,0]
{
  const [x, z] = project(63.5, 39.07, 63.5, 39.07);
  assert.ok(Math.abs(x) < 1e-6 && Math.abs(z) < 1e-6, "origin -> 0,0");
}
// project: +lon is +x (east), +lat is -z (north = up the screen)
{
  const [x] = project(63.51, 39.07, 63.5, 39.07);
  assert.ok(x > 0, "east is +x");
  const [, z] = project(63.5, 39.08, 63.5, 39.07);
  assert.ok(z < 0, "north is -z");
}
// project: 0.01 deg lon at lat 39 ~ 865 m (111320*cos39*0.01)
{
  const [x] = project(63.51, 39.0, 63.5, 39.0);
  assert.ok(Math.abs(x - 865) < 10, `~865m got ${x}`);
}
// polygonAABB on a unit square of projected points
{
  const a = polygonAABB([[0,0],[10,0],[10,4],[0,4]]);
  assert.deepStrictEqual([a.x, a.z, a.w, a.d], [5, 2, 10, 4]);
}
// bbox over raw features
{
  const f = [{ geometry: { type: "Polygon", coordinates: [[[1,2],[3,4]]] } }];
  const b = bbox(f);
  assert.deepStrictEqual(b, { minLon:1, minLat:2, maxLon:3, maxLat:4 });
}
console.log("geo.test ok");
