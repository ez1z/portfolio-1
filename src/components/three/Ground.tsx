"use client";

// Ground sized to the real city bounds. Grass plane + OSM roads/canals as flat quads.
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { grassTexture, roadTexture } from "@/lib/textures";
import { getBounds, getRoads, getWater } from "@/lib/cityData";
import { useAstra } from "@/lib/store";

const dummy = new THREE.Object3D();

function Segments({ segs, y, color, tex, defaultWidth }: {
  segs: number[][]; y: number; color: string; tex: THREE.Texture | null; defaultWidth: number;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current; if (!mesh) return;
    segs.forEach((s, i) => {
      const [x1, z1, x2, z2] = s;
      const w = s[4] ?? defaultWidth;
      const len = Math.hypot(x2 - x1, z2 - z1) || 0.1;
      dummy.position.set((x1 + x2) / 2, y, (z1 + z2) / 2);
      dummy.rotation.set(-Math.PI / 2, 0, -Math.atan2(z2 - z1, x2 - x1));
      dummy.scale.set(len, w, 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [segs, y, defaultWidth]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, segs.length]} receiveShadow>
      <planeGeometry args={[1, 1]} />
      <meshStandardMaterial color={color} map={tex} roughness={1} metalness={0} />
    </instancedMesh>
  );
}

export default function Ground() {
  const wireframe = useAstra((s) => s.wireframe);
  const bounds = getBounds();
  const W = bounds.maxX - bounds.minX + 200;
  const D = bounds.maxZ - bounds.minZ + 200;
  const cx = (bounds.minX + bounds.maxX) / 2;
  const cz = (bounds.minZ + bounds.maxZ) / 2;
  const grass = useMemo(() => { const t = grassTexture(); t.repeat.set(W / 2, D / 2); return t; }, [W, D]);
  const roadTex = useMemo(() => roadTexture(), []);
  const roads = useMemo(() => getRoads(), []);
  const water = useMemo(() => getWater(), []);

  if (wireframe) {
    return (
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[cx, 0, cz]} receiveShadow>
        <planeGeometry args={[W, D]} />
        <meshStandardMaterial color="#10141c" wireframe />
      </mesh>
    );
  }
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[cx, 0, cz]} receiveShadow>
        <planeGeometry args={[W, D]} />
        <meshStandardMaterial map={grass} roughness={1} metalness={0} />
      </mesh>
      <Segments segs={roads} y={0.02} color="#3a3f47" tex={roadTex} defaultWidth={5} />
      <Segments segs={water} y={0.03} color="#2f5d7a" tex={null} defaultWidth={4} />
    </group>
  );
}
