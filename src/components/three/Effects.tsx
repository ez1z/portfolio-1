"use client";

// Post stack for realism: ambient occlusion grounds objects in their surroundings,
// Bloom makes lit windows + landmark caps glow, ACES tone mapping gives filmic color,
// SMAA cleans edges (Canvas antialias is off), and a soft vignette frames the city.

import {
  EffectComposer,
  N8AO,
  Bloom,
  ToneMapping,
  Vignette,
  SMAA,
} from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";

export default function Effects() {
  return (
    <EffectComposer multisampling={0}>
      <N8AO aoRadius={2.2} intensity={1.3} distanceFalloff={1} halfRes />
      <Bloom luminanceThreshold={0.6} luminanceSmoothing={0.25} intensity={0.7} mipmapBlur />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
      <Vignette offset={0.3} darkness={0.55} />
      <SMAA />
    </EffectComposer>
  );
}
