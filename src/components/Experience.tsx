"use client";

// Top-level composition: the 3D scene (client-only) underneath, the 2D UI overlay
// on top. Picks the 3D world or the accessible 2D Fallback based on capabilities, and
// loads live GitHub data into the store on mount (used by `stats` + city growth).

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import BootSequence from "@/components/ui/BootSequence";
import Desktop from "@/components/ui/Desktop";
import Window from "@/components/ui/Window";
import Terminal from "@/components/ui/Terminal";
import DevMode from "@/components/ui/DevMode";
import Minimap from "@/components/ui/Minimap";
import Prompt from "@/components/ui/Prompt";
import Signage from "@/components/ui/Signage";
import Tasks from "@/components/ui/Tasks";
import EndingOverlay from "@/components/ui/EndingOverlay";
import Fallback from "@/components/ui/Fallback";
import { useAstra } from "@/lib/store";
import { fetchGitHubStats } from "@/lib/github";
import { detectMode, type ExperienceMode } from "@/lib/capabilities";

// R3F touches window/WebGL — never server-render it.
const Scene = dynamic(() => import("@/components/three/Scene"), { ssr: false });

export default function Experience() {
  const setGithubStats = useAstra((s) => s.setGithubStats);
  const [mode, setMode] = useState<ExperienceMode | null>(null);

  // Capability check + live GitHub data, both client-only and run once.
  useEffect(() => {
    setMode(detectMode());
    fetchGitHubStats().then(setGithubStats);
  }, [setGithubStats]);

  if (mode === null) return <div className="fixed inset-0 bg-black" />;
  if (mode === "fallback") return <Fallback />;

  return (
    <main className="fixed inset-0 overflow-hidden bg-black">
      <Scene />
      <Desktop />
      <Minimap />
      <Signage />
      <Prompt />
      <Tasks />
      <Window />
      <Terminal />
      <DevMode />
      <EndingOverlay />
      <BootSequence />
    </main>
  );
}
