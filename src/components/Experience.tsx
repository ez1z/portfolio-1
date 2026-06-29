"use client";

// Top-level composition: the 3D scene (client-only) underneath, the 2D UI overlay
// on top. Keeps page.tsx a thin server component.

import dynamic from "next/dynamic";
import BootSequence from "@/components/ui/BootSequence";

// R3F touches window/WebGL — never server-render it.
const Scene = dynamic(() => import("@/components/three/Scene"), { ssr: false });

export default function Experience() {
  return (
    <main className="fixed inset-0 overflow-hidden bg-black">
      <Scene />
      <BootSequence />
    </main>
  );
}
