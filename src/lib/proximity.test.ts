// Run: node --experimental-strip-types src/lib/proximity.test.ts
import assert from "node:assert";
import { nearest } from "./proximity.ts";

const list = [
  { id: "a", label: "A", x: 0, z: 0 },
  { id: "b", label: "B", x: 100, z: 0 },
];
{
  const r = nearest(5, 0, list);
  assert.equal(r?.item.id, "a");
  assert.ok(Math.abs(r!.dist - 5) < 1e-6);
}
{
  const r = nearest(90, 0, list);
  assert.equal(r?.item.id, "b");
}
{
  assert.equal(nearest(0, 0, []), null);
}
console.log("proximity.test ok");
