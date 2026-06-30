"use client";

// Third-person character controller — hand-rolled (no physics engine) because the world
// is flat ground + axis-aligned boxes, so AABB collision is exact and ~150 lines beats
// pulling in a WASM physics dep on bleeding-edge React 19. Movement is camera-relative;
// WASD/arrows move, Space jumps, Shift runs, and dragging the mouse orbits the camera.

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import BlockyCharacter from "./BlockyCharacter";
import { getBuildings, getBounds } from "@/lib/cityData";
import { PROJECTS } from "@/lib/projects";
import { INTERACTABLES } from "@/lib/interactables";
import { nearest } from "@/lib/proximity";
import { arrowFor } from "@/lib/bearing";
import { useAstra } from "@/lib/store";

const ENTER_RADIUS = 7; // meters — how close before the "Press Enter" prompt shows

const R = 0.5; // player radius
const WALK = 14;  // m/s — real city is large
const RUN = 32;
const GRAVITY = 22;
const JUMP = 8.5;
const CAM_DIST = 9;
const TURN_RATE = 8; // shared rate for facing-lerp AND peek decay (equal => no heading overshoot)

// World bounds (computed once from OSM data, ~±2993m × ±2772m)
const B = getBounds();
// ponytail: brute-force clamp, no spatial hash needed
const clampX = (x: number) => THREE.MathUtils.clamp(x, B.minX + 2, B.maxX - 2);
const clampZ = (z: number) => THREE.MathUtils.clamp(z, B.minZ + 2, B.maxZ - 2);

function lerpAngle(a: number, b: number, t: number) {
  const d = Math.atan2(Math.sin(b - a), Math.cos(b - a));
  return a + d * t;
}

export default function Player() {
  const gl = useThree((s) => s.gl);
  const group = useRef<THREE.Group>(null);
  const pos = useRef(new THREE.Vector3(0, 0, 0));
  const velY = useRef(0);
  const camOffset = useRef(0); // mouse peek offset — decays to 0 while moving
  const camPitch = useRef(0.5); // camera elevation (mouse-controlled)
  const faceYaw = useRef(Math.PI);
  const keys = useRef<Record<string, boolean>>({});
  const jumpQueued = useRef(false);
  const sinceSync = useRef(0);
  const [moving, setMoving] = useState(false);
  const [running, setRunning] = useState(false);

  // Static collider footprints: buildings + landmark towers.
  const colliders = useMemo(() => {
    const list = getBuildings().map((b) => ({ x: b.x, z: b.z, w: b.w, d: b.d, h: b.h }));
    for (const p of PROJECTS) list.push({ x: p.position[0], z: p.position[2], w: 1.6, d: 1.6, h: p.height });
    return list;
  }, []);

  const blocked = (px: number, pz: number, py: number) => {
    for (const b of colliders) {
      if (py < b.h - 0.05 && Math.abs(px - b.x) < b.w / 2 + R && Math.abs(pz - b.z) < b.d / 2 + R) {
        return true;
      }
    }
    return false;
  };

  useEffect(() => {
    const blockedInUI = () => {
      const s = useAstra.getState();
      if (s.terminalOpen || s.activeWindow) return true;
      const el = document.activeElement;
      return !!el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA");
    };
    const down = (e: KeyboardEvent) => {
      if (blockedInUI()) return;
      keys.current[e.code] = true;
      if (e.code === "Space") jumpQueued.current = true; // latch so quick taps register
      if (e.code === "Enter") {
        const s = useAstra.getState();
        if (s.nearby && !s.activeWindow && !s.terminalOpen) s.openWindow(s.nearby.id);
      }
      if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) e.preventDefault();
    };
    const up = (e: KeyboardEvent) => {
      keys.current[e.code] = false;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  // Mouse drag orbits the camera (yaw + pitch). Drag must start on the canvas so it
  // doesn't fight clicks on the DOM overlay (icons/windows sit above the canvas).
  useEffect(() => {
    const dom = gl.domElement;
    let dragging = false;
    const onDown = () => {
      dragging = true;
    };
    const onUp = () => {
      dragging = false;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      // Accumulate peek offset; clamp to ±π so it can't flip 180°
      camOffset.current = THREE.MathUtils.clamp(camOffset.current - e.movementX * 0.0035, -Math.PI, Math.PI);
      camPitch.current = THREE.MathUtils.clamp(camPitch.current + e.movementY * 0.0035, 0.12, 1.2);
    };
    dom.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointermove", onMove);
    return () => {
      dom.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointermove", onMove);
    };
  }, [gl]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05); // clamp big frame gaps (tab refocus)
    const store = useAstra.getState();

    // The finale owns the camera — freeze the player while it plays.
    if (store.endingActive) {
      if (moving) setMoving(false);
      return;
    }

    // Teleport (terminal `goto` / desktop icons) — snap camera behind Steve.
    if (store.teleportTarget) {
      pos.current.set(store.teleportTarget[0], store.teleportTarget[1], store.teleportTarget[2]);
      velY.current = 0;
      camOffset.current = 0; // clear peek so camera lands directly behind
      store.clearTeleport();
      const cp0 = camPitch.current;
      const snapFwd = new THREE.Vector3(Math.sin(faceYaw.current), 0, Math.cos(faceYaw.current));
      state.camera.position
        .copy(pos.current)
        .addScaledVector(snapFwd, -CAM_DIST * Math.cos(cp0))
        .add(new THREE.Vector3(0, CAM_DIST * Math.sin(cp0) + 1.4, 0));
    }

    const uiBlocked = store.terminalOpen || !!store.activeWindow;
    const k = keys.current;
    const f = (!uiBlocked && (k.KeyW || k.ArrowUp) ? 1 : 0) - (!uiBlocked && (k.KeyS || k.ArrowDown) ? 1 : 0);
    const s = (!uiBlocked && (k.KeyD || k.ArrowRight) ? 1 : 0) - (!uiBlocked && (k.KeyA || k.ArrowLeft) ? 1 : 0);
    const run = !uiBlocked && (k.ShiftLeft || k.ShiftRight);
    const hasInput = f !== 0 || s !== 0;

    // Peek offset eases back to 0 while steering — decay BEFORE deriving the yaw so the same
    // shrunk offset feeds camYaw, the movement basis, and the facing target this frame.
    if (hasInput) camOffset.current = THREE.MathUtils.damp(camOffset.current, 0, TURN_RATE, dt);

    // Camera yaw = Steve's facing + decaying mouse peek offset. Movement is computed from this
    // same yaw so screen-forward = away-from-camera.
    const camYaw = faceYaw.current + camOffset.current;
    const fwd = new THREE.Vector3(Math.sin(camYaw), 0, Math.cos(camYaw));
    // screen-right = cross(forward, up); the old sign was flipped (A/D were swapped).
    const right = new THREE.Vector3(-Math.cos(camYaw), 0, Math.sin(camYaw));
    const move = fwd.multiplyScalar(f).add(right.multiplyScalar(s));
    const isMoving = move.lengthSq() > 0.0001;

    if (isMoving) {
      move.normalize();
      const targetYaw = Math.atan2(move.x, move.z);
      // faceYaw lerp rate == peek decay rate (TURN_RATE) => a peek converts to at most an equal
      // facing change: amplification factor exactly 1, no heading overshoot or spin.
      faceYaw.current = lerpAngle(faceYaw.current, targetYaw, 1 - Math.exp(-dt * TURN_RATE));
      const speed = (run ? RUN : WALK) * dt;
      const nx = pos.current.x + move.x * speed;
      const nz = pos.current.z + move.z * speed;
      if (!blocked(nx, pos.current.z, pos.current.y)) pos.current.x = nx;
      if (!blocked(pos.current.x, nz, pos.current.y)) pos.current.z = nz;
      // World boundary — invisible walls so you can never leave the map.
      pos.current.x = clampX(pos.current.x);
      pos.current.z = clampZ(pos.current.z);
      store.completeTask("first-steps");
    }

    // Gravity + jump (latched on keydown so a quick tap isn't missed)
    const grounded = pos.current.y <= 0.001;
    if (jumpQueued.current && grounded && !uiBlocked) velY.current = JUMP;
    jumpQueued.current = false;
    velY.current -= GRAVITY * dt;
    pos.current.y = Math.max(0, pos.current.y + velY.current * dt);
    if (pos.current.y === 0) velY.current = 0;

    // Apply to character
    if (group.current) {
      group.current.position.copy(pos.current);
      group.current.rotation.y = faceYaw.current;
    }

    // Follow camera: trails Steve's facing (camYaw) with mouse peek-offset decaying while moving.
    // Exponential lerp to desired position prevents jarring jumps.
    const cp = camPitch.current;
    const horiz = CAM_DIST * Math.cos(cp);
    const vert = CAM_DIST * Math.sin(cp) + 1.4;
    const camFwd = new THREE.Vector3(Math.sin(camYaw), 0, Math.cos(camYaw));
    const desired = pos.current.clone().addScaledVector(camFwd, -horiz).add(new THREE.Vector3(0, vert, 0));
    state.camera.position.lerp(desired, 1 - Math.exp(-dt * 10));
    state.camera.lookAt(pos.current.x, pos.current.y + 1.6, pos.current.z);

    if (isMoving !== moving) setMoving(isMoving);
    if (!!run !== running) setRunning(!!run);

    // Throttled store sync for minimap / tasks
    sinceSync.current += dt;
    if (sinceSync.current > 0.12) {
      sinceSync.current = 0;
      store.setPlayerPos([pos.current.x, pos.current.y, pos.current.z]);

      // Proximity prompt: nearest interactable within ENTER_RADIUS (Press Enter to open).
      const n = nearest(pos.current.x, pos.current.z, INTERACTABLES);
      const cur = store.nearby;
      const next = n && n.dist < ENTER_RADIUS
        ? { id: n.item.id, label: n.item.label, dist: Math.round(n.dist) }
        : null;
      if (next?.id !== cur?.id || next?.dist !== cur?.dist) store.setNearby(next);

      // Wayfinding HUD: nearest 4 landmarks with a direction arrow (relative to facing) + meters.
      const signposts = INTERACTABLES
        .map((it) => ({ it, d: Math.hypot(pos.current.x - it.x, pos.current.z - it.z) }))
        .sort((a, b) => a.d - b.d)
        .slice(0, 4)
        .map(({ it, d }) => ({
          id: it.id,
          label: it.label,
          dist: Math.round(d),
          arrow: arrowFor(pos.current.x, pos.current.z, it.x, it.z, faceYaw.current),
        }));
      store.setSignposts(signposts);
    }
  });

  return (
    <group ref={group} position={[0, 0, 0]}>
      <BlockyCharacter moving={moving} running={running} />
    </group>
  );
}
