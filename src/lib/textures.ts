// Procedural pixel textures for the Minecraft look — generated on a canvas (client only),
// cached as singletons, NearestFilter for crisp blocky pixels. Cheap: one tiny upload each.

import * as THREE from "three";

function pixelTexture(canvas: HTMLCanvasElement): THREE.Texture {
  const t = new THREE.CanvasTexture(canvas);
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.NearestFilter;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// White base with darker block-grid lines — multiplied by a building's color to read as
// stacked blocks. Tiled per world-unit (one cell ≈ one block).
let gridTex: THREE.Texture | null = null;
export function blockGridTexture(): THREE.Texture {
  if (gridTex) return gridTex;
  const c = document.createElement("canvas");
  c.width = c.height = 16;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 16, 16);
  // faint per-pixel variation
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.06})`;
    ctx.fillRect(Math.floor(Math.random() * 16), Math.floor(Math.random() * 16), 1, 1);
  }
  // block edges
  ctx.strokeStyle = "rgba(0,0,0,0.22)";
  ctx.lineWidth = 1;
  ctx.strokeRect(0.5, 0.5, 15, 15);
  gridTex = pixelTexture(c);
  return gridTex;
}

let grassTex: THREE.Texture | null = null;
export function grassTexture(): THREE.Texture {
  if (grassTex) return grassTex;
  const c = document.createElement("canvas");
  c.width = c.height = 16;
  const ctx = c.getContext("2d")!;
  const greens = ["#4f7a3a", "#578442", "#487036", "#5c8a45"];
  for (let x = 0; x < 16; x++) {
    for (let y = 0; y < 16; y++) {
      ctx.fillStyle = greens[Math.floor(Math.random() * greens.length)];
      ctx.fillRect(x, y, 1, 1);
    }
  }
  grassTex = pixelTexture(c);
  return grassTex;
}

let roadTex: THREE.Texture | null = null;
export function roadTexture(): THREE.Texture {
  if (roadTex) return roadTex;
  const c = document.createElement("canvas");
  c.width = c.height = 16;
  const ctx = c.getContext("2d")!;
  const grays = ["#3a3f47", "#41464f", "#363b42", "#2f343b"];
  for (let x = 0; x < 16; x++) {
    for (let y = 0; y < 16; y++) {
      ctx.fillStyle = grays[Math.floor(Math.random() * grays.length)];
      ctx.fillRect(x, y, 1, 1);
    }
  }
  ctx.strokeStyle = "rgba(0,0,0,0.25)";
  ctx.strokeRect(0.5, 0.5, 15, 15);
  roadTex = pixelTexture(c);
  return roadTex;
}

// Steve's face on the front of the head (8x8 pixel art).
let faceTex: THREE.Texture | null = null;
export function steveFaceTexture(): THREE.Texture {
  if (faceTex) return faceTex;
  const F = "#b88a60"; // skin
  const H = "#3a2a1a"; // hair
  const E = "#ffffff"; // eye white
  const P = "#5a3b87"; // pupil (Steve's purple/blue)
  const M = "#6e4a32"; // mouth / nose shadow
  const grid = [
    [H, H, H, H, H, H, H, H],
    [H, H, H, H, H, H, H, H],
    [F, F, F, F, F, F, F, F],
    [F, E, P, F, F, P, E, F],
    [F, F, F, F, F, F, F, F],
    [F, M, F, F, F, F, M, F], // mouth corners up — smile
    [F, F, M, M, M, M, F, F], // mouth base
    [F, F, F, F, F, F, F, F],
  ];
  const c = document.createElement("canvas");
  c.width = c.height = 8;
  const ctx = c.getContext("2d")!;
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      ctx.fillStyle = grid[y][x];
      ctx.fillRect(x, y, 1, 1);
    }
  }
  faceTex = pixelTexture(c);
  faceTex.wrapS = faceTex.wrapT = THREE.ClampToEdgeWrapping;
  return faceTex;
}
