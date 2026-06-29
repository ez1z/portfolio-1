"use client";

// The finale. When endingActive: force night, take over the camera, slowly tilt it up
// from the observatory to the sky, and fade in a constellation spelling an "A" (Astra).
// Player.tsx yields the camera while this runs; EndingOverlay fades in the inscription.

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useAstra } from "@/lib/store";

// Constellation "A" in the x-y plane, high in the sky toward -z.
const Z = -52;
const NODES: [number, number, number][] = [
  [-5, 24, Z], // left base
  [5, 24, Z], // right base
  [0, 38, Z], // apex
  [-2.6, 30, Z], // mid-left
  [2.6, 30, Z], // mid-right
];
const EDGES: [number, number][] = [
  [0, 2], // L–apex
  [1, 2], // R–apex
  [3, 4], // crossbar
];

export default function Ending() {
  const active = useAstra((s) => s.endingActive);
  const setTimeOfDay = useAstra((s) => s.setTimeOfDay);
  const start = useRef(0);
  const linesRef = useRef<THREE.LineSegments>(null);
  const groupRef = useRef<THREE.Group>(null);
  const lookAt = useMemo(() => new THREE.Vector3(0, 3, -20), []);
  const camGoal = useMemo(() => new THREE.Vector3(0, 9, -8), []);

  const linePositions = useMemo(() => {
    const arr: number[] = [];
    for (const [a, b] of EDGES) arr.push(...NODES[a], ...NODES[b]);
    return new Float32Array(arr);
  }, []);

  useEffect(() => {
    if (active) {
      start.current = performance.now() / 1000;
      setTimeOfDay("night");
    }
  }, [active, setTimeOfDay]);

  useFrame((state, delta) => {
    if (!active) return;
    const t = performance.now() / 1000 - start.current;

    // Move camera to the vantage, then tilt the look-target up into the sky.
    state.camera.position.lerp(camGoal, 1 - Math.exp(-delta * 1.5));
    const k = Math.min(t / 6, 1);
    const ease = k * k * (3 - 2 * k); // smoothstep
    lookAt.set(0, THREE.MathUtils.lerp(3, 40, ease), THREE.MathUtils.lerp(-20, -52, ease));
    state.camera.lookAt(lookAt);

    // Fade the constellation in (t = 4..8s).
    const op = THREE.MathUtils.clamp((t - 4) / 3, 0, 1);
    if (linesRef.current) (linesRef.current.material as THREE.LineBasicMaterial).opacity = op;
    if (groupRef.current) {
      groupRef.current.visible = op > 0;
      groupRef.current.children.forEach((c) => {
        const m = (c as THREE.Mesh).material as THREE.MeshStandardMaterial;
        if (m) m.emissiveIntensity = op * 3;
      });
    }
  });

  if (!active) return null;

  return (
    <group>
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#cfe0ff" transparent opacity={0} />
      </lineSegments>
      <group ref={groupRef}>
        {NODES.map((p, i) => (
          <mesh key={i} position={p}>
            <sphereGeometry args={[0.5, 12, 12]} />
            <meshStandardMaterial color="#ffffff" emissive="#dfeaff" emissiveIntensity={0} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
