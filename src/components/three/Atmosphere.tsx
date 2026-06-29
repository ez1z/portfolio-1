"use client";

// Lighting + sky + fog, driven only by timeOfDay (weather removed — night + clear).
// Generated offline Lightformer environment for soft ambient fill; physical Sky synced
// to the sun; crisp directional sun for shadows; faint pointer-following light.

import { useFrame, useThree } from "@react-three/fiber";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { Environment, Lightformer, Sky, Stars } from "@react-three/drei";
import { useAstra, type TimeOfDay } from "@/lib/store";

interface SkyCfg { turbidity: number; rayleigh: number; mie: number; sunPos: [number, number, number] }
interface Preset {
  sun: string;
  sunI: number;
  ambI: number;
  sunPos: [number, number, number];
  fog: string;
  fNear: number;
  fFar: number;
  envI: number;
  sky?: SkyCfg;
}

const PRESETS: Record<TimeOfDay, Preset> = {
  dawn:    { sun: "#ffd9a0", sunI: 1.3, ambI: 0.40, sunPos: [40, 16, 30],  fog: "#cdb7a8", fNear: 25, fFar: 120, envI: 0.7, sky: { turbidity: 9,  rayleigh: 2.4, mie: 0.006, sunPos: [40, 5, 30] } },
  day:     { sun: "#fff4e2", sunI: 2.0, ambI: 0.55, sunPos: [30, 60, 20],  fog: "#bcd3ea", fNear: 30, fFar: 160, envI: 0.9, sky: { turbidity: 5,  rayleigh: 1.0, mie: 0.004, sunPos: [30, 60, 20] } },
  evening: { sun: "#ff8c42", sunI: 1.4, ambI: 0.32, sunPos: [-35, 7, 20],  fog: "#3a2230", fNear: 22, fFar: 110, envI: 0.6, sky: { turbidity: 12, rayleigh: 3.4, mie: 0.011, sunPos: [-35, 2, 20] } },
  night:   { sun: "#9fb0d6", sunI: 0.4, ambI: 0.18, sunPos: [-12, 24, -8], fog: "#05070f", fNear: 20, fFar: 90,  envI: 0.3 },
};

export default function Atmosphere() {
  const { scene } = useThree();
  const timeOfDay = useAstra((s) => s.timeOfDay);

  const sunRef = useRef<THREE.DirectionalLight>(null);
  const ambRef = useRef<THREE.AmbientLight>(null);
  const ptrRef = useRef<THREE.PointLight>(null);

  const fog = useMemo(() => new THREE.Fog("#cdb7a8", 25, 120), []);
  const scratch = useMemo(() => new THREE.Color(), []);
  const sunTarget = useMemo(() => new THREE.Vector3(), []);

  useMemo(() => {
    scene.fog = fog;
    scene.background = null;
  }, [scene, fog]);

  useFrame((state, delta) => {
    const p = PRESETS[timeOfDay];
    const t = 1 - Math.exp(-delta * 1.8);

    fog.color.lerp(scratch.set(p.fog), t);
    fog.near += (p.fNear - fog.near) * t;
    fog.far += (p.fFar - fog.far) * t;

    const sun = sunRef.current;
    if (sun) {
      sun.color.lerp(scratch.set(p.sun), t);
      sun.intensity += (p.sunI - sun.intensity) * t;
      sun.position.lerp(sunTarget.set(...p.sunPos), t);
    }
    if (ambRef.current) ambRef.current.intensity += (p.ambI - ambRef.current.intensity) * t;
    if (ptrRef.current) ptrRef.current.position.set(state.pointer.x * 16, 6, -state.pointer.y * 16);
  });

  const p = PRESETS[timeOfDay];
  const showStars = timeOfDay === "night" || timeOfDay === "evening";

  return (
    <>
      <Suspense fallback={null}>
        <Environment resolution={256} environmentIntensity={p.envI}>
          <Lightformer form="rect" intensity={2.2} position={[0, 10, -14]} scale={[20, 10, 1]} color="#cfe0ff" />
          <Lightformer form="rect" intensity={1.4} position={[12, 7, 8]} scale={[10, 8, 1]} color="#ffe6c4" />
          <Lightformer form="ring" intensity={3} position={[-10, 8, 10]} scale={[4, 4, 1]} color="#ffffff" />
          <Lightformer form="rect" intensity={0.5} rotation-x={Math.PI / 2} position={[0, -6, 0]} scale={[40, 40, 1]} color="#1a2238" />
        </Environment>
      </Suspense>
      {p.sky && (
        <Sky
          key={timeOfDay}
          distance={45000}
          sunPosition={p.sky.sunPos}
          turbidity={p.sky.turbidity}
          rayleigh={p.sky.rayleigh}
          mieCoefficient={p.sky.mie}
          mieDirectionalG={0.8}
        />
      )}

      <ambientLight ref={ambRef} intensity={0.35} />
      <directionalLight
        ref={sunRef}
        intensity={1.3}
        position={[40, 16, 30]}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-camera-near={0.5}
        shadow-camera-far={200}
        shadow-camera-left={-50}
        shadow-camera-right={50}
        shadow-camera-top={50}
        shadow-camera-bottom={-50}
      />
      <pointLight ref={ptrRef} intensity={0.7} distance={34} color="#ffe6c0" />

      {showStars && <Stars radius={300} depth={60} count={3500} factor={5} fade speed={0.4} />}
    </>
  );
}
