"use client";

// The four real projects as clickable landmark towers in the Engineering District.
// Hover brightens the glowing roof + shows a name tag; click flies the camera in and
// opens the project window. ponytail: boxes with an emissive cap stand in for bespoke
// models — the click/hover/label wiring is what matters and it survives the model swap.

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { useAstra } from "@/lib/store";
import { PROJECTS, type Project } from "@/lib/projects";

// The "city grows from your data" reveal: towers start as foundation stubs and rise to
// full height once GitHub data settles, each at its own pace for a construction feel.
const STUB = 0.06;

function Landmark({ project, index }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false);
  const openWindow = useAstra((s) => s.openWindow);
  const wireframe = useAstra((s) => s.wireframe);
  const dataReady = useAstra((s) => s.dataReady);

  const [px, , pz] = useAstra((s) => s.playerPos);

  const growRef = useRef<THREE.Group>(null);
  const grow = useRef(STUB); // scaleY: STUB → 1

  const [x, , z] = project.position;
  const h = project.height;
  const dist = Math.round(Math.hypot(px - x, pz - z));

  useFrame((_, delta) => {
    const target = dataReady ? 1 : STUB;
    grow.current = THREE.MathUtils.damp(grow.current, target, 1.8 + index * 0.4, delta);
    if (growRef.current) growRef.current.scale.y = grow.current;
  });

  return (
    <group
      position={[x, 0, z]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
      onClick={(e) => {
        e.stopPropagation();
        openWindow(project.id);
      }}
    >
      {/* Tower + cap rise together — group is anchored at ground (y=0), so scaling Y
          grows it upward out of the foundation. */}
      <group ref={growRef} scale-y={STUB}>
        <mesh position={[0, h / 2, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.4, h, 1.4]} />
          <meshStandardMaterial
            color="#eef2f7"
            roughness={0.35}
            metalness={0.2}
            wireframe={wireframe}
          />
        </mesh>

        {/* Glowing accent cap — the project's identity color. */}
        <mesh position={[0, h + 0.35, 0]}>
          <boxGeometry args={[1.5, 0.7, 1.5]} />
          <meshStandardMaterial
            color={project.accent}
            emissive={project.accent}
            emissiveIntensity={hovered ? 1.6 : 0.6}
            wireframe={wireframe}
          />
        </mesh>
      </group>

      {/* Always-on billboard: name + live distance; hover swaps to the building type. */}
      <Html position={[0, h + 1.4, 0]} center distanceFactor={40} zIndexRange={[10, 0]}>
        <div className="pointer-events-none -translate-y-2 whitespace-nowrap rounded-lg border border-white/20 bg-black/70 px-3 py-1.5 text-center backdrop-blur">
          <div className="text-sm font-medium text-white">{project.name}</div>
          <div className="text-[10px] text-slate-300/80">{hovered ? project.building : `${dist} m`}</div>
        </div>
      </Html>
    </group>
  );
}

export default function Landmarks() {
  return (
    <group>
      {PROJECTS.map((p, i) => (
        <Landmark key={p.id} project={p} index={i} />
      ))}
    </group>
  );
}
