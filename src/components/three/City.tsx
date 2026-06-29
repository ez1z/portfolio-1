"use client";

// Blocky city: flat-shaded box towers from the shared layout (lib/cityData). Minecraft
// look — matte, no glass reflections — but windows still glow at night via an emissive
// map (the lived-in city). Footprints here are exactly what the Player collides with.
// ponytail: renders ~1089 individual shadow-casting meshes. If FPS drops, first lever is
// castShadow={false} on the building mesh (keep receiveShadow). Only if still slow, move
// to InstancedMesh — but that loses per-building texture tiling; would need a per-instance
// UV-scale attribute via onBeforeCompile to preserve the Minecraft block look. Measure first.

import { useMemo } from "react";
import * as THREE from "three";
import { getBuildings } from "@/lib/cityData";
import { blockGridTexture } from "@/lib/textures";
import { useAstra, type TimeOfDay } from "@/lib/store";

const NIGHT_GLOW: Record<TimeOfDay, number> = { day: 0, dawn: 0.2, evening: 0.9, night: 1.6 };

let windowTex: THREE.Texture | null = null;
function getWindowTexture(): THREE.Texture {
  if (windowTex) return windowTex;
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, 64, 64);
  const cols = 5;
  const rows = 7;
  const pad = 2;
  const cw = 64 / cols;
  const ch = 64 / rows;
  for (let x = 0; x < cols; x++) {
    for (let y = 0; y < rows; y++) {
      if (Math.random() < 0.35) {
        const warm = 200 + Math.floor(Math.random() * 55);
        ctx.fillStyle = `rgb(${warm}, ${Math.floor(warm * 0.9)}, ${Math.floor(warm * 0.72)})`;
        ctx.fillRect(x * cw + pad, y * ch + pad, cw - pad * 2, ch - pad * 2);
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 3);
  tex.magFilter = THREE.NearestFilter; // crisp, blocky windows
  windowTex = tex;
  return tex;
}

export default function City() {
  const buildings = useMemo(() => getBuildings(), []);
  const wireframe = useAstra((s) => s.wireframe);
  const timeOfDay = useAstra((s) => s.timeOfDay);
  const tex = useMemo(() => (wireframe ? null : getWindowTexture()), [wireframe]);
  const glow = NIGHT_GLOW[timeOfDay];

  // Per-building block-grid map (cloned so each can tile by its own size = ~1 block/unit).
  const grids = useMemo(() => {
    if (wireframe) return null;
    const base = blockGridTexture();
    return buildings.map((b) => {
      const t = base.clone();
      t.needsUpdate = true;
      t.repeat.set(Math.max(1, Math.round(b.w)), Math.max(1, Math.round(b.h)));
      return t;
    });
  }, [buildings, wireframe]);

  return (
    <group>
      {buildings.map((b, i) => (
        <mesh key={b.key} position={[b.x, b.h / 2, b.z]} castShadow receiveShadow>
          <boxGeometry args={[b.w, b.h, b.d]} />
          <meshStandardMaterial
            color={b.color}
            map={grids ? grids[i] : null}
            roughness={1}
            metalness={0}
            flatShading
            emissive="#ffd9a8"
            emissiveMap={tex}
            emissiveIntensity={glow}
            wireframe={wireframe}
          />
        </mesh>
      ))}
    </group>
  );
}
