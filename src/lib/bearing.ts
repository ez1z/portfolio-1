// Direction glyph from player->target, rotated into the camera's frame so "up" = ahead.
// Pure (no imports) so the test runs under node --experimental-strip-types.
const ARROWS = ["↑", "↗", "→", "↘", "↓", "↙", "←", "↖"]; // 0 = ahead, then clockwise

export function arrowFor(px: number, pz: number, tx: number, tz: number, camYaw: number): string {
  // Camera forward is (sin camYaw, cos camYaw). atan2(dx, dz) is the world heading of the
  // target; subtracting camYaw rotates it into the camera frame (0 => straight ahead).
  const dx = tx - px;
  const dz = tz - pz;
  const rel = Math.atan2(dx, dz) - camYaw;
  const a = ((rel % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
  const idx = Math.round(a / (Math.PI / 4)) % 8;
  return ARROWS[idx];
}
