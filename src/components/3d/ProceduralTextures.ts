"use client";

import * as THREE from "three";

const textureCache = new Map<string, THREE.DataTexture>();

function deterministicHash(x: number, y: number, seed: number): number {
  const n = Math.sin(x * 12.9898 + y * 78.233 + seed * 37.719) * 43758.5453;
  return n - Math.floor(n);
}

/**
 * Generates a tileable procedural roughness/micro-surface DataTexture.
 * Cached by key to avoid redundant GPU uploads.
 */
export function getProceduralRoughnessMap(
  kind: "silicon-wafer" | "brushed-metal" | "pcb-weave",
  size = 128
): THREE.DataTexture {
  const key = `${kind}-${size}`;
  const existing = textureCache.get(key);
  if (existing) return existing;

  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      let val = 128;

      if (kind === "silicon-wafer") {
        // Subtle die-street micro-grid + polished monocrystalline base
        const grid = x % 16 === 0 || y % 16 === 0 ? 45 : 0;
        const micro = deterministicHash(x, y, 1) * 14;
        val = Math.min(255, 38 + grid + micro);
      } else if (kind === "brushed-metal") {
        // Anisotropic horizontal brushed streaks
        const streak = deterministicHash(Math.floor(x / 6), y, 2) * 52;
        val = Math.min(255, 42 + streak);
      } else {
        // Woven fiberglass FR-4 substrate
        const weave = ((Math.sin((x / size) * Math.PI * 16) + Math.cos((y / size) * Math.PI * 16)) * 0.5 + 0.5) * 65;
        val = Math.min(255, 110 + weave + deterministicHash(x, y, 3) * 20);
      }

      data[idx] = val;
      data[idx + 1] = val;
      data[idx + 2] = val;
      data[idx + 3] = 255;
    }
  }

  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}
