"use client";

// The 3D layer. Phase 1: a fixed hero camera on the overview pose, dawn lighting,
// soft fog for depth. Phase 2 replaces the static camera with a rig that lerps to
// `cameraTarget` poses. Loaded with ssr:false (see Experience.tsx) — R3F needs the DOM.

import { Canvas } from "@react-three/fiber";
import City from "./City";
import { DISTRICTS } from "@/lib/districts";

const HERO = DISTRICTS.overview.pose;

export default function Scene() {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: HERO.position, fov: 45 }}
      gl={{ antialias: true }}
    >
      {/* Dawn-before-sunrise mood: cool ambient + low warm key light. */}
      <color attach="background" args={["#0b1020"]} />
      <fog attach="fog" args={["#0b1020", 28, 70]} />

      <ambientLight intensity={0.35} color="#9fb4d8" />
      <hemisphereLight intensity={0.5} color="#bcd0f0" groundColor="#1a2238" />
      <directionalLight
        position={[18, 22, 10]}
        intensity={1.1}
        color="#ffd9a0"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-40}
        shadow-camera-right={40}
        shadow-camera-top={40}
        shadow-camera-bottom={-40}
      />

      <City />
    </Canvas>
  );
}
