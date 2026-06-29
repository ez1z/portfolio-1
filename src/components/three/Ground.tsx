"use client";

// Blocky ground: a tiled grass plane with stone crossroads along the city's clear
// avenues (x=0, z=0). Pixel textures, flat — Minecraft style.

import { useMemo } from "react";
import { grassTexture, roadTexture } from "@/lib/textures";
import { useAstra } from "@/lib/store";

export default function Ground() {
  const wireframe = useAstra((s) => s.wireframe);

  const grass = useMemo(() => {
    const t = grassTexture();
    t.repeat.set(100, 100); // ~1 block per 2 units across the 200-wide plane
    return t;
  }, []);
  const roadX = useMemo(() => {
    const t = roadTexture().clone();
    t.needsUpdate = true;
    t.repeat.set(1, 80);
    return t;
  }, []);
  const roadZ = useMemo(() => {
    const t = roadTexture().clone();
    t.needsUpdate = true;
    t.repeat.set(80, 1);
    return t;
  }, []);

  if (wireframe) {
    return (
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial color="#10141c" wireframe />
      </mesh>
    );
  }

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial map={grass} roughness={1} metalness={0} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
        <planeGeometry args={[2.4, 200]} />
        <meshStandardMaterial map={roadX} roughness={1} metalness={0} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
        <planeGeometry args={[200, 2.4]} />
        <meshStandardMaterial map={roadZ} roughness={1} metalness={0} />
      </mesh>
    </group>
  );
}
