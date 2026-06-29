"use client";

// The 3D world. Player owns movement + the follow camera; Atmosphere owns lighting/sky;
// Ground + City + Landmarks are the static blocky world. Loaded ssr:false (Experience).

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import City from "./City";
import Ground from "./Ground";
import Landmarks from "./Landmarks";
import Observatory from "./Observatory";
import Atmosphere from "./Atmosphere";
import Player from "./Player";
import Ending from "./Ending";
import Effects from "./Effects";

export default function Scene() {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [0, 5, 16], fov: 50 }}
      gl={{ antialias: false, powerPreference: "high-performance" }}
    >
      <Suspense fallback={null}>
        <Atmosphere />
        <Ground />
        <City />
        <Landmarks />
        <Observatory />
        <Player />
        <Ending />
        <Effects />
      </Suspense>
    </Canvas>
  );
}
