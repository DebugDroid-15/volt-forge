"use client";

import React, { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";

interface CrystalLatticeProps {
  position?: [number, number, number];
  scale?: number;
  dopantType?: "n" | "p" | "none";
  visible?: boolean;
}

/**
 * Physically structured Diamond-Cubic Silicon (100) unit-cell cluster
 * rendered in a single InstancedMesh draw call for multiscale inspection.
 */
export function CrystalLattice({
  position = [0, 0, 0],
  scale = 0.22,
  dopantType = "none",
  visible = true,
}: CrystalLatticeProps) {
  const meshRef = useRef<THREE.InstancedMesh | null>(null);

  const atoms = useMemo(() => {
    const pts: { pos: [number, number, number]; isDopant: boolean }[] = [];
    const baseCoords: [number, number, number][] = [
      [0, 0, 0],
      [0.5, 0.5, 0],
      [0.5, 0, 0.5],
      [0, 0.5, 0.5],
      [0.25, 0.25, 0.25],
      [0.75, 0.75, 0.25],
      [0.75, 0.25, 0.75],
      [0.25, 0.75, 0.75],
    ];

    for (let gx = -1; gx <= 1; gx++) {
      for (let gz = -1; gz <= 1; gz++) {
        baseCoords.forEach(([bx, by, bz], idx) => {
          const isDopant = dopantType !== "none" && gx === 0 && gz === 0 && idx === 4;
          pts.push({
            pos: [(gx + bx - 0.5) * scale, (by - 0.5) * scale, (gz + bz - 0.5) * scale],
            isDopant,
          });
        });
      }
    }
    return pts;
  }, [scale, dopantType]);

  useLayoutEffect(() => {
    if (!meshRef.current) return;
    const dummy = new THREE.Object3D();
    const siColor = new THREE.Color("#38bdf8");
    const dopantColor = new THREE.Color(dopantType === "n" ? "#10b981" : "#f97316");

    atoms.forEach((atom, i) => {
      dummy.position.set(...atom.pos);
      const s = atom.isDopant ? 1.35 : 1.0;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
      meshRef.current!.setColorAt(i, atom.isDopant ? dopantColor : siColor);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) meshRef.current.instanceColor.needsUpdate = true;
  }, [atoms, dopantType]);

  if (!visible) return null;

  return (
    <group position={position}>
      <instancedMesh ref={meshRef} args={[undefined, undefined, atoms.length]}>
        <sphereGeometry args={[scale * 0.14, 10, 10]} />
        <meshStandardMaterial metalness={0.6} roughness={0.25} />
      </instancedMesh>
    </group>
  );
}
