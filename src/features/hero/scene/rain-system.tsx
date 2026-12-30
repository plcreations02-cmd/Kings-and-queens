"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface RainSystemProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

const RAIN_AREA_X = 28;
const RAIN_AREA_Z = 24;
const RAIN_HEIGHT = 17;

/**
 * Single-draw-call procedural rainfall (`LineSegments`) + instanced wet-ground
 * water ripples (`InstancedMesh`) matching the cinematic nighttime mood.
 */
export function RainSystem({ isMobile, reducedMotion }: RainSystemProps) {
  const count = isMobile ? 240 : 680;
  const rippleCount = isMobile ? 16 : 36;
  const mistCount = isMobile ? 28 : 72;

  const linesRef = useRef<THREE.LineSegments>(null);
  const ripplesRef = useRef<THREE.InstancedMesh>(null);
  const mistRef = useRef<THREE.Points>(null);

  const mistTex = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
      g.addColorStop(0, "rgba(218, 232, 244, 0.34)");
      g.addColorStop(0.55, "rgba(186, 206, 224, 0.14)");
      g.addColorStop(1, "rgba(186, 206, 224, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 64, 64);
    }
    const t = new THREE.CanvasTexture(canvas);
    t.needsUpdate = true;
    return t;
  }, []);

  const mistGeo = useMemo(() => {
    const pos = new Float32Array(mistCount * 3);
    for (let i = 0; i < mistCount; i++) {
      const rx = Math.sin(i * 31.7) * 43758.5453;
      const ry = Math.sin(i * 59.3) * 43758.5453;
      const rz = Math.sin(i * 83.1) * 43758.5453;
      pos[i * 3] = ((rx - Math.floor(rx)) - 0.5) * 26;
      pos[i * 3 + 1] = 0.25 + (ry - Math.floor(ry)) * 2.2;
      pos[i * 3 + 2] = ((rz - Math.floor(rz)) - 0.35) * 14 + 1.2;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, [mistCount]);

  const { geometry, speeds, basePositions } = useMemo(() => {
    const pos = new Float32Array(count * 2 * 3);
    const spd = new Float32Array(count);
    const base = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const seedA = Math.sin(i * 12.9898) * 43758.5453;
      const seedB = Math.sin(i * 78.233) * 43758.5453;
      const seedC = Math.sin(i * 39.425) * 43758.5453;
      const rx = seedA - Math.floor(seedA);
      const ry = seedB - Math.floor(seedB);
      const rz = seedC - Math.floor(seedC);

      const x = (rx - 0.5) * RAIN_AREA_X;
      const y = ry * RAIN_HEIGHT;
      const z = (rz - 0.35) * RAIN_AREA_Z;
      const streakLen = 0.42 + (rx * 0.32);

      base[i * 3] = x;
      base[i * 3 + 1] = y;
      base[i * 3 + 2] = z;
      spd[i] = 9.5 + rz * 6.5;

      const idx = i * 6;
      pos[idx] = x;
      pos[idx + 1] = y;
      pos[idx + 2] = z;
      pos[idx + 3] = x + 0.045;
      pos[idx + 4] = y - streakLen;
      pos[idx + 5] = z;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return { geometry: geo, speeds: spd, basePositions: base };
  }, [count]);

  const rippleGeo = useMemo(() => {
    return new THREE.RingGeometry(0.14, 0.175, 24);
  }, []);

  const rippleData = useMemo(() => {
    return Array.from({ length: rippleCount }, (_, i) => {
      const rx = Math.sin(i * 19.31) * 43758.5453;
      const rz = Math.sin(i * 47.77) * 43758.5453;
      const rp = Math.sin(i * 91.13) * 43758.5453;
      return {
        x: (rx - Math.floor(rx) - 0.5) * 18,
        z: (rz - Math.floor(rz) - 0.12) * 11 + 1.8,
        initialPhase: rp - Math.floor(rp),
        speed: 0.45 + (i % 5) * 0.08,
      };
    });
  }, [rippleCount]);

  const ripplePhasesRef = useRef<number[]>([]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    return () => {
      geometry.dispose();
      rippleGeo.dispose();
      mistGeo.dispose();
      mistTex.dispose();
    };
  }, [geometry, mistGeo, mistTex, rippleGeo]);

  useFrame((_, rawDelta) => {
    const delta = reducedMotion ? 0 : Math.min(rawDelta, 0.05);

    // Update falling rain buffer positions in place
    if (linesRef.current) {
      const attr = linesRef.current.geometry.getAttribute(
        "position",
      ) as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;

      for (let i = 0; i < count; i++) {
        const idx = i * 6;
        const speed = speeds[i] ?? 11;
        let y = (arr[idx + 1] ?? 0) - speed * delta;
        let x = (arr[idx] ?? 0) - delta * 0.55;
        const len = 0.44 + (i % 4) * 0.08;

        if (y < 0) {
          y = RAIN_HEIGHT;
          x = basePositions[i * 3] ?? 0;
        }
        arr[idx] = x;
        arr[idx + 1] = y;
        arr[idx + 3] = x + 0.048;
        arr[idx + 4] = y - len;
      }
      attr.needsUpdate = true;
    }

    // Update expanding water splash ripples on the wet courtyard
    if (ripplesRef.current) {
      for (let i = 0; i < rippleCount; i++) {
        const item = rippleData[i];
        if (!item) continue;
        const currentPhase = ripplePhasesRef.current[i] ?? item.initialPhase;
        const nextPhase = (currentPhase + item.speed * delta) % 1;
        ripplePhasesRef.current[i] = nextPhase;
        const scale = 0.3 + nextPhase * 1.65;
        dummy.position.set(item.x, 0.012, item.z);
        dummy.rotation.set(-Math.PI / 2, 0, 0);
        dummy.scale.setScalar(scale);
        dummy.updateMatrix();
        ripplesRef.current.setMatrixAt(i, dummy.matrix);
      }
      ripplesRef.current.instanceMatrix.needsUpdate = true;
    }

    // Subtle low-altitude wind-driven mist / rain-spray drift
    if (mistRef.current && !reducedMotion) {
      const attr = mistRef.current.geometry.getAttribute(
        "position",
      ) as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      for (let i = 0; i < mistCount; i++) {
        const idx = i * 3;
        let x = (arr[idx] ?? 0) - delta * (0.28 + (i % 4) * 0.08);
        if (x < -14) x = 14;
        arr[idx] = x;
      }
      attr.needsUpdate = true;
    }
  });

  return (
    <group name="procedural-rain-system">
      <lineSegments ref={linesRef} geometry={geometry} frustumCulled={false}>
        <lineBasicMaterial
          color="#dcebf7"
          transparent
          opacity={reducedMotion ? 0.14 : 0.24}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      <instancedMesh
        ref={ripplesRef}
        args={[rippleGeo, undefined, rippleCount]}
        frustumCulled={false}
      >
        <meshBasicMaterial
          color="#d8e8f5"
          transparent
          opacity={0.22}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </instancedMesh>

      <points ref={mistRef} geometry={mistGeo} frustumCulled={false}>
        <pointsMaterial
          map={mistTex}
          size={isMobile ? 2.1 : 2.6}
          transparent
          opacity={reducedMotion ? 0.16 : 0.28}
          depthWrite={false}
        />
      </points>
    </group>
  );
}
