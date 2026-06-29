"use client";

// Phase 1 placeholder city: themed boxes on a grid. Deliberately primitive —
// it carries the whole flow (boot, camera, terminal, windows) until bespoke GLTF
// models swap in around Phase 4. ponytail: boxes now, models when the flow is locked.

import { useMemo } from "react";
import { useAstra } from "@/lib/store";

interface Building {
  key: number;
  position: [number, number, number];
  size: [number, number, number];
  color: string;
}

// Design-language palette: white concrete + glass navy, a few warm/sky accents.
const PALETTE = ["#e9edf2", "#dfe5ec", "#c9d3df", "#1f2a44", "#2b3a5e"];
const ACCENTS = ["#7fb0ff", "#8fd6a8", "#ffd9a0"];

// Deterministic pseudo-random so the skyline is stable across renders/SSR.
function rng(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function useCity(): Building[] {
  return useMemo(() => {
    const rand = rng(42);
    const buildings: Building[] = [];
    const span = 5; // grid half-extent -> ~11x11 blocks, minus a road gap
    let key = 0;
    for (let gx = -span; gx <= span; gx++) {
      for (let gz = -span; gz <= span; gz++) {
        // Leave cross-shaped avenues for the "roads".
        if (gx === 0 || gz === 0) continue;
        if (rand() < 0.18) continue; // gaps = parks/plazas
        const h = 0.8 + rand() * (Math.abs(gx) + Math.abs(gz) < 4 ? 7 : 3.5);
        const w = 0.7 + rand() * 0.5;
        const accent = rand() < 0.08;
        buildings.push({
          key: key++,
          position: [gx * 2.2, h / 2, gz * 2.2],
          size: [w, h, w],
          color: accent
            ? ACCENTS[Math.floor(rand() * ACCENTS.length)]
            : PALETTE[Math.floor(rand() * PALETTE.length)],
        });
      }
    }
    return buildings;
  }, []);
}

export default function City() {
  const buildings = useCity();
  const wireframe = useAstra((s) => s.wireframe);

  return (
    <group>
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color="#cfd6df" roughness={0.95} wireframe={wireframe} />
      </mesh>

      {buildings.map((b) => (
        <mesh key={b.key} position={b.position} castShadow receiveShadow>
          <boxGeometry args={b.size} />
          <meshStandardMaterial
            color={b.color}
            roughness={0.5}
            metalness={0.1}
            wireframe={wireframe}
          />
        </mesh>
      ))}
    </group>
  );
}
