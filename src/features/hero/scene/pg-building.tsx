"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { PbrTextureSet } from "./pbr-textures";

interface PgBuildingProps {
  doorOpenRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
  textures: PbrTextureSet;
}

const PODIUM_H = 2.68;
const FLOOR_H = 2.15;
const FLOOR_COUNT = 3;
const WING_W = 4.24;
const WING_D = 5.35; // Deeper cantilevered concrete shell
const WING_GAP = 1.32; // Wide sky/shadow separation between wings
const WING_X = WING_W + WING_GAP; // 5.56 center-to-center

function PatioLoungeChair({
  position,
  rotationY = 0,
}: {
  position: [number, number, number];
  rotationY?: number;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {[
        [-0.22, 0.14, -0.2],
        [0.22, 0.14, -0.2],
        [-0.22, 0.14, 0.2],
        [0.22, 0.14, 0.2],
      ].map((lp, idx) => (
        <mesh key={idx} position={lp as [number, number, number]} castShadow>
          <cylinderGeometry args={[0.022, 0.018, 0.28, 6]} />
          <meshStandardMaterial color="#3c342e" metalness={0.55} roughness={0.42} />
        </mesh>
      ))}
      <mesh position={[0, 0.3, 0]} castShadow>
        <boxGeometry args={[0.52, 0.09, 0.48]} />
        <meshStandardMaterial color="#b5a795" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.56, -0.21]} rotation={[-0.2, 0, 0]} castShadow>
        <boxGeometry args={[0.5, 0.44, 0.075]} />
        <meshStandardMaterial color="#a69784" roughness={0.86} />
      </mesh>
      {[-0.26, 0.26].map((ax, idx) => (
        <mesh key={idx} position={[ax, 0.42, -0.02]} castShadow>
          <boxGeometry args={[0.045, 0.04, 0.44]} />
          <meshStandardMaterial color="#5c4736" roughness={0.68} />
        </mesh>
      ))}
    </group>
  );
}

function PatioTable({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.36, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.035, 18]} />
        <meshStandardMaterial color="#5b4c40" roughness={0.55} metalness={0.18} />
      </mesh>
      <mesh position={[0, 0.18, 0]} castShadow>
        <cylinderGeometry args={[0.03, 0.035, 0.36, 8]} />
        <meshStandardMaterial color="#2a3036" metalness={0.75} roughness={0.32} />
      </mesh>
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.18, 0.2, 0.03, 14]} />
        <meshStandardMaterial color="#2a3036" metalness={0.75} roughness={0.32} />
      </mesh>
    </group>
  );
}

/**
 * True recessed 3D apartment opening (not a flat sticker plane):
 * side jambs, sill, lintel, interior warm ceiling & floor, recessed curtain plane,
 * and dark anodized sliding glass doors set forward of the room interior.
 */
function RecessedApartmentBay({
  width,
  height,
  position,
  isWarmBright,
  textures,
}: {
  width: number;
  height: number;
  position: [number, number, number];
  isWarmBright: boolean;
  textures: PbrTextureSet;
}) {
  const depth = 0.72;
  const curtainTex = isWarmBright
    ? textures.curtainGlowMap
    : textures.curtainAmberMap;
  const emissiveColor = isWarmBright ? "#ffcf7d" : "#eba652";

  return (
    <group position={position}>
      {/* Recessed glowing sheer curtain back wall */}
      <mesh position={[0, 0, -depth]}>
        <planeGeometry args={[width - 0.06, height - 0.06]} />
        <meshStandardMaterial
          map={curtainTex}
          emissiveMap={curtainTex}
          emissive={emissiveColor}
          emissiveIntensity={isWarmBright ? 0.78 : 0.62}
          roughness={0.72}
        />
      </mesh>

      {/* Interior warm ceiling soffit */}
      <mesh position={[0, height / 2 - 0.04, -depth / 2]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial color="#b0916d" emissive="#ffc46b" emissiveIntensity={0.28} roughness={0.78} />
      </mesh>

      {/* Interior warm floor */}
      <mesh position={[0, -height / 2 + 0.04, -depth / 2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial color="#594737" roughness={0.48} metalness={0.14} />
      </mesh>

      {/* Left & right structural side jambs */}
      <mesh position={[-width / 2, 0, -depth / 2]}>
        <boxGeometry args={[0.09, height, depth + 0.08]} />
        <meshStandardMaterial map={textures.metalMap} color="#2c3742" roughness={0.45} metalness={0.5} />
      </mesh>
      <mesh position={[width / 2, 0, -depth / 2]}>
        <boxGeometry args={[0.09, height, depth + 0.08]} />
        <meshStandardMaterial map={textures.metalMap} color="#2c3742" roughness={0.45} metalness={0.5} />
      </mesh>

      {/* Top lintel & bottom sill */}
      <mesh position={[0, height / 2 + 0.04, -depth / 2 + 0.04]}>
        <boxGeometry args={[width + 0.14, 0.1, depth + 0.14]} />
        <meshStandardMaterial map={textures.metalMap} color="#232d36" roughness={0.42} metalness={0.62} />
      </mesh>
      <mesh position={[0, -height / 2 - 0.02, -depth / 2 + 0.04]}>
        <boxGeometry args={[width + 0.12, 0.06, depth + 0.12]} />
        <meshStandardMaterial map={textures.metalMap} color="#2d3842" roughness={0.5} metalness={0.45} />
      </mesh>

      {/* Front sliding door center mullion */}
      <mesh position={[0, 0, 0.02]}>
        <boxGeometry args={[0.048, height - 0.04, 0.055]} />
        <meshStandardMaterial map={textures.metalMap} color="#1f2933" metalness={0.78} roughness={0.28} />
      </mesh>

      {/* Reflective outer glass pane */}
      <mesh position={[0, 0, 0.03]}>
        <planeGeometry args={[width - 0.08, height - 0.08]} />
        <meshPhysicalMaterial
          color="#dcecf7"
          transparent
          opacity={0.14}
          roughness={0.05}
          metalness={0.18}
          reflectivity={0.92}
        />
      </mesh>
    </group>
  );
}

/**
 * Single cantilevered wing rendered in its OWN local coordinate frame so every
 * slab, column, railing stanchion, glass shoe, chair, table, and ceiling downlight
 * aligns mathematically with the wing's `rotY` splay angle!
 */
function CantileveredWing({
  id,
  x,
  heightOffset,
  rotY,
  hasColumn,
  isCenter,
  textures,
}: {
  id: string;
  x: number;
  heightOffset: number;
  rotY: number;
  hasColumn: boolean;
  isCenter: boolean;
  textures: PbrTextureSet;
}) {
  const totalH = FLOOR_COUNT * FLOOR_H;
  const baseY = PODIUM_H + heightOffset;
  const topY = baseY + totalH;
  const frontZ = WING_D / 2;

  return (
    <group name={`wing-${id}`} position={[x, 0, 0]} rotation={[0, rotY, 0]}>
      {/* Deep projecting left concrete cheek wall */}
      <mesh position={[-WING_W / 2 - 0.16, (baseY + topY) / 2, 0.2]} castShadow receiveShadow>
        <boxGeometry args={[0.32, totalH + 0.34, WING_D + 0.25]} />
        <meshStandardMaterial
          map={textures.lightConcreteMap}
          roughnessMap={textures.lightConcreteRoughness}
          bumpMap={textures.lightConcreteBump}
          bumpScale={0.038}
          color="#dce4ec"
          roughness={0.56}
          metalness={0.12}
        />
      </mesh>

      {/* Deep projecting right concrete cheek wall */}
      <mesh position={[WING_W / 2 + 0.16, (baseY + topY) / 2, 0.2]} castShadow receiveShadow>
        <boxGeometry args={[0.32, totalH + 0.34, WING_D + 0.25]} />
        <meshStandardMaterial
          map={textures.lightConcreteMap}
          roughnessMap={textures.lightConcreteRoughness}
          bumpMap={textures.lightConcreteBump}
          bumpScale={0.038}
          color="#dce4ec"
          roughness={0.56}
          metalness={0.12}
        />
      </mesh>

      {/* Recessed dark slate rear structural wall (behind the inset room bays) */}
      <mesh position={[0, (baseY + topY) / 2, -1.15]} castShadow receiveShadow>
        <boxGeometry args={[WING_W + 0.02, totalH, 1.5]} />
        <meshStandardMaterial
          map={textures.darkSlateMap}
          roughnessMap={textures.darkSlateRoughness}
          bumpMap={textures.darkSlateBump}
          bumpScale={0.04}
          color="#5c6975"
          roughness={0.68}
          metalness={0.18}
        />
      </mesh>

      {/* Dark cladding pier between left & right apartment bays */}
      <mesh position={[0, (baseY + topY) / 2, 0.22]} castShadow receiveShadow>
        <boxGeometry args={[0.52, totalH, 0.92]} />
        <meshStandardMaterial
          map={textures.darkSlateMap}
          roughnessMap={textures.darkSlateRoughness}
          color="#55626d"
          roughness={0.66}
          metalness={0.18}
        />
      </mesh>

      {/* Thick projecting concrete roof slab + dark anodized parapet coping */}
      <mesh position={[0, topY + 0.1, 0.2]} castShadow receiveShadow>
        <boxGeometry args={[WING_W + 0.66, 0.26, WING_D + 0.3]} />
        <meshStandardMaterial
          map={textures.lightConcreteMap}
          roughnessMap={textures.lightConcreteRoughness}
          bumpMap={textures.lightConcreteBump}
          bumpScale={0.032}
          color="#e0e7ee"
          roughness={0.54}
        />
      </mesh>
      <mesh position={[0, topY + 0.26, 0.2]}>
        <boxGeometry args={[WING_W + 0.72, 0.08, WING_D + 0.36]} />
        <meshStandardMaterial
          map={textures.metalMap}
          roughnessMap={textures.metalRoughness}
          color="#465460"
          roughness={0.44}
          metalness={0.58}
        />
      </mesh>

      {/* Cylindrical concrete structural column (plinth + shaft + capital) */}
      {hasColumn && (
        <group
          position={[
            id === "left" ? -WING_W / 2 + 0.38 : WING_W / 2 - 0.38,
            (baseY + topY) / 2,
            frontZ - 0.52,
          ]}
        >
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.17, 0.17, totalH, 20]} />
            <meshStandardMaterial
              map={textures.lightConcreteMap}
              roughnessMap={textures.lightConcreteRoughness}
              color="#d3dce4"
              roughness={0.56}
            />
          </mesh>
          <mesh position={[0, -totalH / 2 + 0.12, 0]}>
            <cylinderGeometry args={[0.22, 0.24, 0.22, 20]} />
            <meshStandardMaterial color="#b3bfc9" roughness={0.62} />
          </mesh>
          <mesh position={[0, totalH / 2 - 0.12, 0]}>
            <cylinderGeometry args={[0.23, 0.2, 0.18, 20]} />
            <meshStandardMaterial color="#b3bfc9" roughness={0.62} />
          </mesh>
        </group>
      )}

      {/* 3 Upper Residential Floors */}
      {Array.from({ length: FLOOR_COUNT }, (_, fIdx) => {
        const fy = baseY + fIdx * FLOOR_H;
        const isWarmBright = (fIdx + (isCenter ? 1 : 0)) % 2 === 0;

        return (
          <group key={fIdx} position={[0, fy, 0]}>
            {/* Deep cantilevered floor slab */}
            <mesh position={[0, 0, 0.22]} castShadow receiveShadow>
              <boxGeometry args={[WING_W + 0.48, 0.2, WING_D + 0.22]} />
              <meshStandardMaterial
                map={textures.lightConcreteMap}
                roughnessMap={textures.lightConcreteRoughness}
                bumpMap={textures.lightConcreteBump}
                bumpScale={0.03}
                color="#d8e1e9"
                roughness={0.54}
              />
            </mesh>
            {/* Dark drip edge trim */}
            <mesh position={[0, -0.095, frontZ + 0.3]}>
              <boxGeometry args={[WING_W + 0.44, 0.04, 0.06]} />
              <meshStandardMaterial color="#3c4954" roughness={0.5} metalness={0.42} />
            </mesh>

            {/* 2 Recessed Ceiling Downlights aligned directly inside the wing soffit */}
            {[-1.08, 1.08].map((lx, idx) => (
              <mesh key={idx} position={[lx, FLOOR_H - 0.12, frontZ - 0.65]}>
                <cylinderGeometry args={[0.08, 0.08, 0.04, 14]} />
                <meshStandardMaterial
                  color="#fff3d6"
                  emissive="#ffbf66"
                  emissiveIntensity={1.65}
                  toneMapped={false}
                />
              </mesh>
            ))}

            {/* Two true recessed 3D apartment bays */}
            {[-1.14, 1.14].map((wx, bIdx) => (
              <RecessedApartmentBay
                key={bIdx}
                width={1.64}
                height={FLOOR_H - 0.34}
                position={[wx, FLOOR_H / 2 + 0.04, 0.64]}
                isWarmBright={isWarmBright}
                textures={textures}
              />
            ))}

            {/* Multi-part lounge chairs & round coffee table inside the deep balcony */}
            <PatioLoungeChair position={[-0.82, 0.1, frontZ - 0.85]} rotationY={0.34} />
            <PatioLoungeChair position={[0.82, 0.1, frontZ - 0.85]} rotationY={-0.36} />
            <PatioTable position={[0, 0.1, frontZ - 0.78]} />

            {/* Locally aligned glass railing base mounting shoes */}
            {[-1.3, 0, 1.3].map((bx, idx) => (
              <mesh key={idx} position={[bx, 0.135, frontZ + 0.14]}>
                <boxGeometry args={[1.18, 0.07, 0.085]} />
                <meshStandardMaterial map={textures.metalMap} color="#445361" metalness={0.78} roughness={0.3} />
              </mesh>
            ))}

            {/* Locally aligned vertical railing stanchions */}
            {[-1.92, -0.64, 0.64, 1.92].map((sx, idx) => (
              <mesh key={idx} position={[sx, 0.56, frontZ + 0.14]}>
                <boxGeometry args={[0.04, 0.92, 0.05]} />
                <meshStandardMaterial map={textures.metalMap} color="#34424f" metalness={0.82} roughness={0.28} />
              </mesh>
            ))}

            {/* Translucent architectural glass balustrade */}
            <mesh position={[0, 0.56, frontZ + 0.14]}>
              <boxGeometry args={[WING_W - 0.04, 0.9, 0.045]} />
              <meshPhysicalMaterial
                color="#cfe6f2"
                transparent
                opacity={0.26}
                roughness={0.06}
                metalness={0.2}
                reflectivity={0.94}
              />
            </mesh>

            {/* Brushed stainless top handrail */}
            <mesh position={[0, 1.02, frontZ + 0.14]}>
              <boxGeometry args={[WING_W + 0.06, 0.042, 0.078]} />
              <meshStandardMaterial color="#d8e2eb" metalness={0.86} roughness={0.2} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export function PgBuilding({
  doorOpenRef,
  reducedMotion,
  textures,
}: PgBuildingProps) {
  const leftDoorRef = useRef<THREE.Group>(null);
  const rightDoorRef = useRef<THREE.Group>(null);
  const grassBladesRef = useRef<THREE.InstancedMesh>(null);
  const shrubsRef = useRef<THREE.InstancedMesh>(null);
  const currentOpen = useRef(0);
  const windDummy = useMemo(() => new THREE.Object3D(), []);

  const bladeGeo = useMemo(() => new THREE.ConeGeometry(0.044, 0.68, 4), []);
  const shrubGeo = useMemo(() => new THREE.DodecahedronGeometry(0.24, 1), []);

  // Seeded procedural shrub scatter flanking planters and compound wall base
  useEffect(() => {
    if (!shrubsRef.current) return;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    const palette = ["#2d4732", "#35523b", "#263d2c", "#3e5e40", "#465e41"];
    let idx = 0;
    for (const side of [-1, 1]) {
      for (let i = 0; i < 14; i++) {
        const s1 = Math.sin(i * 17.3 + side * 4.1) * 43758.5453;
        const s2 = Math.sin(i * 41.9 + side * 9.7) * 43758.5453;
        const rx = s1 - Math.floor(s1);
        const rz = s2 - Math.floor(s2);
        const x = side * (2.2 + i * 0.68 + (rx - 0.5) * 0.35);
        const z = 2.0 + (rz - 0.5) * 0.5;
        const sx = 0.72 + rx * 0.68;
        const sy = 0.45 + rz * 0.55;
        dummy.position.set(x, 0.42 + sy * 0.14, z);
        dummy.rotation.set(0, rx * Math.PI * 2, 0);
        dummy.scale.set(sx, sy, sx);
        dummy.updateMatrix();
        shrubsRef.current.setMatrixAt(idx, dummy.matrix);
        color.set(palette[i % palette.length] ?? "#2d4732");
        shrubsRef.current.setColorAt(idx, color);
        idx++;
      }
    }
    shrubsRef.current.instanceMatrix.needsUpdate = true;
    if (shrubsRef.current.instanceColor) {
      shrubsRef.current.instanceColor.needsUpdate = true;
    }
  }, []);

  const grassSpecs = useMemo(() => {
    const arr: { x: number; y: number; z: number; angle: number; lean: number; hScale: number; phase: number }[] = [];
    for (const side of [-1, 1]) {
      for (let clump = 0; clump < 8; clump++) {
        const cx = side * (1.75 + clump * 0.8);
        const cz = 2.02 + (clump % 2) * 0.28;
        for (let b = 0; b < 9; b++) {
          const angle = (b / 9) * Math.PI * 2 + clump * 0.7;
          const lean = 0.22 + (b % 3) * 0.15;
          const hScale = 0.62 + ((clump * 5 + b * 3) % 7) * 0.13;
          arr.push({
            x: cx + Math.cos(angle) * 0.09,
            y: 0.44 + hScale * 0.22,
            z: cz + Math.sin(angle) * 0.09,
            angle,
            lean,
            hScale,
            phase: clump * 0.85 + b * 0.37,
          });
        }
      }
    }
    return arr;
  }, []);

  useEffect(() => {
    return () => {
      bladeGeo.dispose();
      shrubGeo.dispose();
    };
  }, [bladeGeo, shrubGeo]);

  useFrame(({ clock }, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const target = reducedMotion ? 0 : doorOpenRef.current;
    currentOpen.current = THREE.MathUtils.lerp(
      currentOpen.current,
      target,
      1 - Math.exp(-delta * 5.2),
    );
    const slideOffset = currentOpen.current * 0.68;
    if (leftDoorRef.current) {
      leftDoorRef.current.position.x = -0.58 - slideOffset;
    }
    if (rightDoorRef.current) {
      rightDoorRef.current.position.x = 0.58 + slideOffset;
    }

    // Wind-driven ornamental grass sway at staggered phases
    if (grassBladesRef.current) {
      const t = clock.getElapsedTime();
      for (let i = 0; i < grassSpecs.length; i++) {
        const g = grassSpecs[i];
        if (!g) continue;
        const gust = reducedMotion ? 0 : Math.sin(t * 1.45 + g.phase) * 0.085;
        windDummy.position.set(g.x, g.y, g.z);
        windDummy.rotation.set(
          Math.sin(g.angle) * g.lean + gust * 0.45,
          g.angle,
          -Math.cos(g.angle) * g.lean + gust,
        );
        windDummy.scale.set(1, g.hScale, 1);
        windDummy.updateMatrix();
        grassBladesRef.current.setMatrixAt(i, windDummy.matrix);
      }
      grassBladesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group name="three-wing-reconstructed-pg" position={[0, 0, -1.6]}>
      {/* =========================================
          GROUND-FLOOR DARK SLATE PODIUM & BALANCED LOBBY
          ========================================= */}
      <group name="ground-podium">
        {[-4.95, 4.95].map((px, idx) => (
          <group key={idx} position={[px, 0, -0.25]}>
            <mesh position={[0, PODIUM_H / 2, 0]} castShadow receiveShadow>
              <boxGeometry args={[7.25, PODIUM_H, 3.6]} />
              <meshStandardMaterial
                map={textures.darkSlateMap}
                roughnessMap={textures.darkSlateRoughness}
                bumpMap={textures.darkSlateBump}
                bumpScale={0.05}
                color="#7c8b96"
                roughness={0.5}
                metalness={0.2}
              />
            </mesh>
            {/* Horizontal reveal course */}
            <mesh position={[0, PODIUM_H * 0.52, 1.81]}>
              <boxGeometry args={[7.28, 0.055, 0.04]} />
              <meshStandardMaterial color="#1f2933" roughness={0.6} />
            </mesh>
            {/* Subtle exterior sconce downlight */}
            <group position={[idx === 0 ? 1.85 : -1.85, PODIUM_H * 0.74, 1.85]}>
              <mesh>
                <boxGeometry args={[0.14, 0.24, 0.1]} />
                <meshStandardMaterial color="#1e2730" metalness={0.78} roughness={0.3} />
              </mesh>
              <mesh position={[0, -0.1, 0.02]}>
                <boxGeometry args={[0.11, 0.04, 0.07]} />
                <meshStandardMaterial
                  color="#fff3d6"
                  emissive="#ffc46b"
                  emissiveIntensity={1.6}
                  toneMapped={false}
                />
              </mesh>
            </group>
          </group>
        ))}

        {/* Concrete planter boxes flanking the lobby entrance */}
        {[-4.95, 4.95].map((px, idx) => (
          <group key={idx} position={[px, 0.24, 2.25]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[6.95, 0.48, 1.2]} />
              <meshStandardMaterial
                map={textures.lightConcreteMap}
                roughnessMap={textures.lightConcreteRoughness}
                bumpMap={textures.lightConcreteBump}
                bumpScale={0.03}
                color="#d4dce3"
                roughness={0.6}
              />
            </mesh>
            <mesh position={[0, 0.21, 0]}>
              <boxGeometry args={[6.6, 0.09, 0.92]} />
              <meshStandardMaterial color="#1d241e" roughness={0.95} />
            </mesh>
            <mesh position={[0, 0.245, 0.56]}>
              <boxGeometry args={[7.0, 0.04, 0.09]} />
              <meshStandardMaterial color="#b9c4ce" roughness={0.55} />
            </mesh>
          </group>
        ))}

        {/* Centered recessed lobby — balanced exposure so interior depth reads crisply */}
        <group name="recessed-lobby-balanced">
          {/* Dark anodized entrance surround portal */}
          <mesh position={[-1.34, PODIUM_H / 2, 1.48]} castShadow>
            <boxGeometry args={[0.14, PODIUM_H, 0.28]} />
            <meshStandardMaterial map={textures.metalMap} color="#28323c" metalness={0.78} roughness={0.3} />
          </mesh>
          <mesh position={[1.34, PODIUM_H / 2, 1.48]} castShadow>
            <boxGeometry args={[0.14, PODIUM_H, 0.28]} />
            <meshStandardMaterial map={textures.metalMap} color="#28323c" metalness={0.78} roughness={0.3} />
          </mesh>
          <mesh position={[0, PODIUM_H - 0.08, 1.48]} castShadow>
            <boxGeometry args={[2.82, 0.16, 0.3]} />
            <meshStandardMaterial map={textures.metalMap} color="#28323c" metalness={0.78} roughness={0.3} />
          </mesh>

          {/* Subtle warm lobby floor */}
          <mesh position={[0, 0.03, 0.3]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[2.56, 3.3]} />
            <meshStandardMaterial
              color="#cbb89a"
              emissive="#e0b26b"
              emissiveIntensity={0.28}
              roughness={0.26}
              metalness={0.22}
            />
          </mesh>
          {/* Exterior walkway apron */}
          <mesh position={[0, 0.015, 2.45]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <planeGeometry args={[2.76, 1.9]} />
            <meshStandardMaterial
              color="#97a5b2"
              roughnessMap={textures.asphaltRoughness}
              roughness={0.28}
              metalness={0.36}
            />
          </mesh>
          {/* Balanced warm interior lobby back wall */}
          <mesh position={[0, PODIUM_H / 2, -1.15]}>
            <planeGeometry args={[2.56, PODIUM_H - 0.1]} />
            <meshStandardMaterial
              map={textures.curtainGlowMap}
              emissiveMap={textures.curtainGlowMap}
              emissive="#ffca7a"
              emissiveIntensity={0.56}
              roughness={0.72}
            />
          </mesh>
          {/* Side lobby warm walls */}
          <mesh position={[-1.26, PODIUM_H / 2, 0.15]} rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[2.6, PODIUM_H - 0.1]} />
            <meshStandardMaterial color="#cbb99e" emissive="#e8b366" emissiveIntensity={0.22} roughness={0.62} />
          </mesh>
          <mesh position={[1.26, PODIUM_H / 2, 0.15]} rotation={[0, -Math.PI / 2, 0]}>
            <planeGeometry args={[2.6, PODIUM_H - 0.1]} />
            <meshStandardMaterial color="#cbb99e" emissive="#e8b366" emissiveIntensity={0.22} roughness={0.62} />
          </mesh>
          {/* Reception desk clearly visible inside */}
          <mesh position={[0, 0.45, -0.35]} castShadow>
            <boxGeometry args={[1.65, 0.88, 0.44]} />
            <meshStandardMaterial color="#3c2f25" roughness={0.55} />
          </mesh>
          <mesh position={[0, 0.91, -0.35]}>
            <boxGeometry args={[1.7, 0.05, 0.48]} />
            <meshStandardMaterial color="#d8d1c7" roughness={0.42} />
          </mesh>
          {/* Warm interior ceiling soffit (no blown-out white clipping) */}
          <mesh position={[0, PODIUM_H - 0.12, 0.25]} rotation={[Math.PI / 2, 0, 0]}>
            <planeGeometry args={[2.46, 2.35]} />
            <meshStandardMaterial
              color="#f5dfb2"
              emissive="#ffca73"
              emissiveIntensity={0.92}
            />
          </mesh>

          {/* Automatic sliding glass doors with visible chrome handles */}
          <group ref={leftDoorRef} position={[-0.58, 1.18, 1.44]}>
            <mesh>
              <boxGeometry args={[1.14, 2.3, 0.045]} />
              <meshPhysicalMaterial
                color="#dceef5"
                transparent
                opacity={0.28}
                roughness={0.07}
                metalness={0.14}
              />
            </mesh>
            <mesh position={[0.42, -0.05, 0.045]}>
              <cylinderGeometry args={[0.016, 0.016, 0.58, 8]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.92} roughness={0.18} />
            </mesh>
          </group>
          <group ref={rightDoorRef} position={[0.58, 1.18, 1.44]}>
            <mesh>
              <boxGeometry args={[1.14, 2.3, 0.045]} />
              <meshPhysicalMaterial
                color="#dceef5"
                transparent
                opacity={0.28}
                roughness={0.07}
                metalness={0.14}
              />
            </mesh>
            <mesh position={[-0.42, -0.05, 0.045]}>
              <cylinderGeometry args={[0.016, 0.016, 0.58, 8]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.92} roughness={0.18} />
            </mesh>
          </group>

          {/* Restrained warm entrance point light */}
          <pointLight
            position={[0, 1.95, 1.5]}
            intensity={8.5}
            distance={12}
            decay={2}
            color="#ffd18a"
          />
        </group>

        {/* Podium top shadow-gap drip fascia */}
        <mesh position={[0, PODIUM_H + 0.05, 0.05]}>
          <boxGeometry args={[17.2, 0.11, 3.85]} />
          <meshStandardMaterial color="#27323c" roughness={0.5} metalness={0.35} />
        </mesh>
      </group>

      {/* =========================================
          3 DISTINCT CANTILEVERED WINGS (Wide gap + true local splay)
          ========================================= */}
      <CantileveredWing
        id="left"
        x={-WING_X}
        heightOffset={0.34}
        rotY={0.12}
        hasColumn
        isCenter={false}
        textures={textures}
      />
      <CantileveredWing
        id="center"
        x={0}
        heightOffset={-0.3}
        rotY={0}
        hasColumn={false}
        isCenter
        textures={textures}
      />
      <CantileveredWing
        id="right"
        x={WING_X}
        heightOffset={0.34}
        rotY={-0.12}
        hasColumn
        isCenter={false}
        textures={textures}
      />

      {/* Instanced wind-swaying ornamental grasses with subtle SSS foliage response */}
      <instancedMesh ref={grassBladesRef} args={[bladeGeo, undefined, 144]} castShadow>
        <meshStandardMaterial
          color="#3c5c3e"
          emissive="#2d472f"
          emissiveIntensity={0.14}
          roughness={0.82}
        />
      </instancedMesh>

      {/* Scattered procedural shrubs with per-instance scale, rotation, and color variation */}
      <instancedMesh ref={shrubsRef} args={[shrubGeo, undefined, 28]} castShadow>
        <meshStandardMaterial roughness={0.88} />
      </instancedMesh>
    </group>
  );
}
