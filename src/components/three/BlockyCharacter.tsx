"use client";

// Minecraft Steve, built from boxes with Steve's proportions + palette. The head uses a
// 6-material box so the face texture only shows on the front; limbs swing procedurally
// when moving (faster when running) — no rigged model / animation files needed.

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { steveFaceTexture } from "@/lib/textures";

const SKIN = "#b88a60";
const HAIR = "#3a2a1a";
const SHIRT = "#16a3a3"; // Steve cyan
const SLEEVE = SKIN;
const PANTS = "#3a3a8c"; // denim
const SHOE = "#5a5a6e";

export default function BlockyCharacter({
  moving,
  running,
}: {
  moving: boolean;
  running: boolean;
}) {
  const lLeg = useRef<THREE.Group>(null);
  const rLeg = useRef<THREE.Group>(null);
  const lArm = useRef<THREE.Group>(null);
  const rArm = useRef<THREE.Group>(null);
  const phase = useRef(0);
  const face = useMemo(() => steveFaceTexture(), []);

  useFrame((_, delta) => {
    const freq = running ? 13 : 8;
    const amp = running ? 0.95 : 0.6;
    if (moving) phase.current += delta * freq;
    const target = moving ? Math.sin(phase.current) * amp : 0;
    const ease = 1 - Math.exp(-delta * 12);
    if (lLeg.current) lLeg.current.rotation.x += (target - lLeg.current.rotation.x) * ease;
    if (rLeg.current) rLeg.current.rotation.x += (-target - rLeg.current.rotation.x) * ease;
    if (lArm.current) lArm.current.rotation.x += (-target - lArm.current.rotation.x) * ease;
    if (rArm.current) rArm.current.rotation.x += (target - rArm.current.rotation.x) * ease;
  });

  const m = (color: string) => (
    <meshStandardMaterial color={color} roughness={1} metalness={0} flatShading />
  );

  return (
    // origin at feet; +z is the front (faces the walk direction)
    <group>
      {/* Legs (pivot at hip y=0.75) */}
      <group ref={lLeg} position={[0.13, 0.75, 0]}>
        <mesh castShadow position={[0, -0.34, 0]}>
          <boxGeometry args={[0.24, 0.68, 0.24]} />
          {m(PANTS)}
        </mesh>
        <mesh castShadow position={[0, -0.72, 0.02]}>
          <boxGeometry args={[0.25, 0.1, 0.27]} />
          {m(SHOE)}
        </mesh>
      </group>
      <group ref={rLeg} position={[-0.13, 0.75, 0]}>
        <mesh castShadow position={[0, -0.34, 0]}>
          <boxGeometry args={[0.24, 0.68, 0.24]} />
          {m(PANTS)}
        </mesh>
        <mesh castShadow position={[0, -0.72, 0.02]}>
          <boxGeometry args={[0.25, 0.1, 0.27]} />
          {m(SHOE)}
        </mesh>
      </group>

      {/* Torso */}
      <mesh castShadow position={[0, 1.12, 0]}>
        <boxGeometry args={[0.5, 0.72, 0.25]} />
        {m(SHIRT)}
      </mesh>

      {/* Arms (pivot at shoulder y=1.48); sleeve cap teal, forearm skin */}
      <group ref={lArm} position={[0.37, 1.48, 0]}>
        <mesh castShadow position={[0, -0.12, 0]}>
          <boxGeometry args={[0.2, 0.24, 0.22]} />
          {m(SHIRT)}
        </mesh>
        <mesh castShadow position={[0, -0.46, 0]}>
          <boxGeometry args={[0.2, 0.46, 0.22]} />
          {m(SLEEVE)}
        </mesh>
      </group>
      <group ref={rArm} position={[-0.37, 1.48, 0]}>
        <mesh castShadow position={[0, -0.12, 0]}>
          <boxGeometry args={[0.2, 0.24, 0.22]} />
          {m(SHIRT)}
        </mesh>
        <mesh castShadow position={[0, -0.46, 0]}>
          <boxGeometry args={[0.2, 0.46, 0.22]} />
          {m(SLEEVE)}
        </mesh>
      </group>

      {/* Head — 6 materials: face on front (+z), hair on top/back */}
      <mesh castShadow position={[0, 1.74, 0]}>
        <boxGeometry args={[0.5, 0.5, 0.5]} />
        <meshStandardMaterial attach="material-0" color={SKIN} roughness={1} flatShading />
        <meshStandardMaterial attach="material-1" color={SKIN} roughness={1} flatShading />
        <meshStandardMaterial attach="material-2" color={HAIR} roughness={1} flatShading />
        <meshStandardMaterial attach="material-3" color={SKIN} roughness={1} flatShading />
        <meshStandardMaterial attach="material-4" map={face} roughness={1} flatShading />
        <meshStandardMaterial attach="material-5" color={HAIR} roughness={1} flatShading />
      </mesh>
    </group>
  );
}
