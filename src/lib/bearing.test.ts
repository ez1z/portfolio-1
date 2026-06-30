// Run: node --experimental-strip-types src/lib/bearing.test.ts
// camYaw is the camera/facing yaw; forward = (sin camYaw, cos camYaw). At camYaw 0 the
// camera faces +z, so a target ahead (+z) reads "↑" (up on screen), behind (-z) "↓".
import assert from "node:assert";
import { arrowFor } from "./bearing.ts";

assert.equal(arrowFor(0, 0, 0, 10, 0), "↑");  // ahead (+z)
assert.equal(arrowFor(0, 0, 0, -10, 0), "↓"); // behind (-z)
assert.equal(arrowFor(0, 0, 10, 0, 0), "→");  // right (+x)
assert.equal(arrowFor(0, 0, -10, 0, 0), "←"); // left (-x)
// rotate the frame: facing +x (camYaw=π/2), a target at +x is now ahead => "↑"
assert.equal(arrowFor(0, 0, 10, 0, Math.PI / 2), "↑");
console.log("bearing.test ok");
