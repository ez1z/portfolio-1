// Pure geo helpers for the city bake. No three / no DOM — testable with node:assert.
const M_PER_DEG_LAT = 111320;

export function project(lon, lat, lon0, lat0) {
  const x = (lon - lon0) * M_PER_DEG_LAT * Math.cos((lat0 * Math.PI) / 180);
  const z = -(lat - lat0) * M_PER_DEG_LAT;
  return [x, z];
}

export function polygonAABB(ring) {
  let minX = Infinity, minZ = Infinity, maxX = -Infinity, maxZ = -Infinity;
  for (const [x, z] of ring) {
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (z < minZ) minZ = z;
    if (z > maxZ) maxZ = z;
  }
  return { x: (minX + maxX) / 2, z: (minZ + maxZ) / 2, w: maxX - minX, d: maxZ - minZ };
}

export function bbox(features) {
  let minLon = Infinity, minLat = Infinity, maxLon = -Infinity, maxLat = -Infinity;
  const walk = (c) => {
    if (typeof c[0] === "number") {
      const [lo, la] = c;
      if (lo < minLon) minLon = lo;
      if (lo > maxLon) maxLon = lo;
      if (la < minLat) minLat = la;
      if (la > maxLat) maxLat = la;
    } else for (const x of c) walk(x);
  };
  for (const f of features) if (f.geometry) walk(f.geometry.coordinates);
  return { minLon, minLat, maxLon, maxLat };
}
