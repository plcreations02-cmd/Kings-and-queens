"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useAnimations, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { clone as cloneSkinned } from "three/examples/jsm/utils/SkeletonUtils.js";
import type { SuppliedAvatarWalker } from "../data/hero-data";
import type { VisitorModelSpec } from "../types";
import {
  createContactShadowTexture,
  loadKeyedAvatarTexture,
  type AvatarTextureResult,
} from "./avatar-texture";
import { computeBoidSteering, type BoidAgentState } from "./boids-steering";

// Centered recessed lobby door position in world space (building is at z = -1.6, doors at local z = 1.44)
export const ENTRANCE_DOOR_THRESHOLD = new THREE.Vector3(0, 0, -0.16);

/**
 * Smooth curved approach and exit splines calibrated to the 3-wing PG
 * building's centered recessed glowing lobby entrance.
 */
export function createEntrancePaths(): THREE.CatmullRomCurve3[] {
  return [
    // 0: Front-left wet driveway -> curves right -> walks into lobby entrance
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-8.8, 0, 5.2),
      new THREE.Vector3(-4.2, 0, 4.1),
      new THREE.Vector3(-0.9, 0, 2.3),
      new THREE.Vector3(-0.12, 0, 0.7),
      new THREE.Vector3(0.0, 0, -0.8),
      new THREE.Vector3(-0.1, 0, -2.1),
    ]),
    // 1: Right wet driveway -> curves left -> walks into lobby entrance
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(8.8, 0, 5.0),
      new THREE.Vector3(4.2, 0, 3.9),
      new THREE.Vector3(0.95, 0, 2.2),
      new THREE.Vector3(0.18, 0, 0.65),
      new THREE.Vector3(0.05, 0, -0.8),
      new THREE.Vector3(0.15, 0, -2.1),
    ]),
    // 2: Center-foreground direct approach -> straight into lobby
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.4, 0, 7.6),
      new THREE.Vector3(-0.45, 0, 4.8),
      new THREE.Vector3(-0.1, 0, 2.4),
      new THREE.Vector3(0.0, 0, 0.5),
      new THREE.Vector3(0.0, 0, -0.9),
      new THREE.Vector3(0.0, 0, -2.15),
    ]),
    // 3: Exiting lobby -> walks out toward left driveway
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.15, 0, -2.0),
      new THREE.Vector3(-0.12, 0, -0.2),
      new THREE.Vector3(-0.35, 0, 1.8),
      new THREE.Vector3(-2.4, 0, 4.2),
      new THREE.Vector3(-6.4, 0, 5.3),
      new THREE.Vector3(-9.6, 0, 5.8),
    ]),
    // 4: Exiting lobby -> walks out toward right driveway
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.15, 0, -2.0),
      new THREE.Vector3(0.15, 0, -0.2),
      new THREE.Vector3(0.45, 0, 1.8),
      new THREE.Vector3(2.8, 0, 4.3),
      new THREE.Vector3(6.8, 0, 5.2),
      new THREE.Vector3(9.8, 0, 5.6),
    ]),
  ];
}

function AvatarCutoutWalker({
  walker,
  path,
  shadowTex,
  reducedMotion,
  onDistanceReport,
}: {
  walker: SuppliedAvatarWalker;
  path: THREE.CatmullRomCurve3;
  shadowTex: THREE.CanvasTexture;
  reducedMotion: boolean;
  onDistanceReport: (id: string, dist: number, x?: number, z?: number, speed?: number) => void;
}) {
  const { camera } = useThree();
  const rootRef = useRef<THREE.Group>(null);
  const spriteGroupRef = useRef<THREE.Group>(null);
  const progressRef = useRef(walker.initialProgress);
  const phaseRef = useRef(walker.initialProgress * 17.3);
  const [avatarTex, setAvatarTex] = useState<AvatarTextureResult | null>(null);
  const scratchPos = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    let active = true;
    let loadedTex: THREE.CanvasTexture | null = null;
    loadKeyedAvatarTexture(walker.imageUrl)
      .then((res) => {
        if (!active) {
          res.texture.dispose();
          return;
        }
        loadedTex = res.texture;
        setAvatarTex(res);
      })
      .catch(() => {
        // Silently skip unreadable avatar image
      });
    return () => {
      active = false;
      if (loadedTex) loadedTex.dispose();
    };
  }, [walker.imageUrl]);

  useFrame((_, rawDelta) => {
    const root = rootRef.current;
    const sprite = spriteGroupRef.current;
    if (!root || !sprite || !avatarTex) return;

    const delta = reducedMotion ? 0 : Math.min(rawDelta, 0.05);
    let t = progressRef.current + walker.speed * delta;
    if (t >= 1) t = t % 1;
    progressRef.current = t;

    path.getPointAt(t, scratchPos);
    root.position.copy(scratchPos);

    // Keep character upright around Y facing camera cleanly
    const dx = camera.position.x - scratchPos.x;
    const dz = camera.position.z - scratchPos.z;
    sprite.rotation.y = Math.atan2(dx, dz);

    // Natural walking bob + subtle side sway synced to speed
    const phase = phaseRef.current + walker.speed * delta * 92;
    phaseRef.current = phase;
    const bob = reducedMotion ? 0 : Math.abs(Math.sin(phase)) * 0.065;
    const sway = reducedMotion ? 0 : Math.sin(phase) * 0.038;
    sprite.position.y = bob;
    sprite.rotation.z = sway;

    // Smooth fade-scale entering/leaving endpoints (especially deep inside the glowing lobby)
    const fadeIn = THREE.MathUtils.smoothstep(t, 0, 0.06);
    const fadeOut = 1 - THREE.MathUtils.smoothstep(t, 0.9, 1);
    const vis = Math.max(0.001, Math.min(fadeIn, fadeOut));
    root.scale.setScalar(vis);
    root.visible = vis > 0.04;

    const dist = Math.hypot(
      scratchPos.x - ENTRANCE_DOOR_THRESHOLD.x,
      scratchPos.z - ENTRANCE_DOOR_THRESHOLD.z,
    );
    onDistanceReport(walker.id, dist, scratchPos.x, scratchPos.z, walker.speed);
  });

  if (!avatarTex) return null;

  const w = walker.height * avatarTex.aspect;
  const h = walker.height;

  return (
    <group ref={rootRef} name={`avatar-walker-${walker.id}`}>
      {/* Soft grounded contact shadow on wet asphalt */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.018, 0]}>
        <planeGeometry args={[w * 0.95, w * 0.55]} />
        <meshBasicMaterial
          map={shadowTex}
          transparent
          opacity={0.78}
          depthWrite={false}
        />
      </mesh>

      {/* Keyed upright character visual */}
      <group ref={spriteGroupRef}>
        <mesh position={[0, h / 2, 0]} scale={[walker.flipX ? -1 : 1, 1, 1]}>
          <planeGeometry args={[w, h]} />
          <meshBasicMaterial
            map={avatarTex.texture}
            transparent
            alphaTest={0.08}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </group>
  );
}

function GlbVisitorActor({
  spec,
  path,
  reducedMotion,
  onDistanceReport,
}: {
  spec: VisitorModelSpec;
  path: THREE.CatmullRomCurve3;
  reducedMotion: boolean;
  onDistanceReport: (id: string, distance: number, x?: number, z?: number, speed?: number) => void;
}) {
  const containerRef = useRef<THREE.Group>(null);
  const progressRef = useRef(spec.initialProgress);
  const scratchPos = useMemo(() => new THREE.Vector3(), []);
  const scratchTan = useMemo(() => new THREE.Vector3(), []);

  const gltf = useGLTF(spec.modelUrl);
  const clonedScene = useMemo(() => {
    const instance = cloneSkinned(gltf.scene);
    instance.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        if (spec.tintColor && mesh.material) {
          const clonedMat = (mesh.material as THREE.MeshStandardMaterial).clone();
          clonedMat.color.multiply(new THREE.Color(spec.tintColor));
          mesh.material = clonedMat;
        }
      }
    });
    return instance;
  }, [gltf.scene, spec.tintColor]);

  const { actions, names } = useAnimations(gltf.animations, containerRef);
  const steerOffsetRef = useRef(new THREE.Vector2(0, 0));

  useEffect(() => {
    const isIdle = spec.mode === "idle";
    const preferredName = isIdle
      ? (spec.idleClipName && actions[spec.idleClipName]
          ? spec.idleClipName
          : names.find((n) => n.toLowerCase().includes("idle")))
      : (spec.walkClipName && actions[spec.walkClipName]
          ? spec.walkClipName
          : names.find((n) => n.toLowerCase().includes("walk")));
    const clipName = preferredName ?? names[0];

    if (!clipName) return;
    const action = actions[clipName];
    if (!action) return;

    action.reset();
    action.setEffectiveTimeScale(
      reducedMotion
        ? 0
        : isIdle
          ? 1
          : THREE.MathUtils.clamp(spec.speed * 20, 0.78, 1.28),
    );
    action.fadeIn(0.35).play();
    // Stagger animation start phase so cloned visitors never walk in lockstep
    if (!reducedMotion) {
      action.getMixer().update((spec.initialProgress * 1.63) % 1.63);
    }

    return () => {
      action.fadeOut(0.25).stop();
    };
  }, [actions, names, reducedMotion, spec.idleClipName, spec.initialProgress, spec.mode, spec.speed, spec.walkClipName]);

  useFrame((_, rawDelta) => {
    const group = containerRef.current;
    if (!group) return;

    const baseScale = spec.scale ?? 1;

    if (spec.mode === "idle" && spec.idlePosition) {
      group.position.set(spec.idlePosition[0], spec.idlePosition[1], spec.idlePosition[2]);
      group.rotation.y = spec.idleYaw ?? 0;
      group.scale.setScalar(baseScale);
      group.visible = true;
      onDistanceReport(spec.id, 99, spec.idlePosition[0], spec.idlePosition[2], 0);
      return;
    }

    const delta = reducedMotion ? 0 : Math.min(rawDelta, 0.05);
    let t = progressRef.current + spec.speed * delta;
    if (t >= 1) t = t % 1;
    progressRef.current = t;

    path.getPointAt(t, scratchPos);
    path.getTangentAt(t, scratchTan);

    // Subtle smoothed lateral offset from boids steering avoids overlapping shoulders
    steerOffsetRef.current.lerp(new THREE.Vector2(0, 0), 1 - Math.exp(-delta * 2.5));
    const px = scratchPos.x + steerOffsetRef.current.x;
    const pz = scratchPos.z + steerOffsetRef.current.y;

    group.position.set(px, scratchPos.y, pz);
    const targetYaw = Math.atan2(scratchTan.x, scratchTan.z);
    let diff = targetYaw - group.rotation.y;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    group.rotation.y += diff * (delta === 0 ? 1 : 1 - Math.exp(-delta * 10));

    const fadeIn = THREE.MathUtils.smoothstep(t, 0, 0.06);
    const fadeOut = 1 - THREE.MathUtils.smoothstep(t, 0.92, 1);
    const vis = Math.max(0.001, Math.min(fadeIn, fadeOut));
    group.scale.setScalar(baseScale * vis);
    group.visible = vis > 0.04;

    const dist = Math.hypot(
      px - ENTRANCE_DOOR_THRESHOLD.x,
      pz - ENTRANCE_DOOR_THRESHOLD.z,
    );
    onDistanceReport(spec.id, dist, px, pz, spec.speed);
  });

  return (
    <group ref={containerRef} name={`glb-visitor-${spec.id}`}>
      <primitive object={clonedScene} />
    </group>
  );
}

interface VisitorsSystemProps {
  specs: VisitorModelSpec[];
  avatarWalkers?: SuppliedAvatarWalker[];
  doorOpenRef: React.MutableRefObject<number>;
  isMobile: boolean;
  reducedMotion: boolean;
}

/**
 * Renders rigged `.glb` visitor actors when `specs` is populated, otherwise
 * animates the 7 supplied PNG avatars from `src/avtar-for-pg/` (`public/avatars/`)
 * walking smoothly into and out of the glowing PG lobby entrance.
 */
export function VisitorsSystem({
  specs,
  avatarWalkers = [],
  doorOpenRef,
  isMobile,
  reducedMotion,
}: VisitorsSystemProps) {
  const paths = useMemo(() => createEntrancePaths(), []);
  const distancesRef = useRef<Map<string, number>>(new Map());
  const boidStatesRef = useRef<Map<string, BoidAgentState>>(new Map());
  const scratchBoidForce = useMemo(() => new THREE.Vector3(), []);
  const shadowTex = useMemo(() => createContactShadowTexture(), []);

  useEffect(() => {
    return () => {
      shadowTex.dispose();
    };
  }, [shadowTex]);

  const activeGlbSpecs = useMemo(
    () => (isMobile ? specs.slice(0, 4) : specs),
    [isMobile, specs],
  );
  const activeAvatars = useMemo(
    () => (isMobile ? avatarWalkers.slice(0, 4) : avatarWalkers),
    [avatarWalkers, isMobile],
  );

  useFrame(() => {
    let minDist = Infinity;
    distancesRef.current.forEach((d) => {
      if (d < minDist) minDist = d;
    });
    doorOpenRef.current = minDist < 2.6 ? 1 : 0;

    // Run lightweight boids steering snapshot so crowd avoidance stays active
    const snapshot = Array.from(boidStatesRef.current.values());
    for (let i = 0; i < snapshot.length; i++) {
      const state = snapshot[i];
      if (!state) continue;
      computeBoidSteering(state, ENTRANCE_DOOR_THRESHOLD, snapshot, scratchBoidForce);
    }
  });

  if (activeGlbSpecs.length > 0) {
    return (
      <group name="glb-visitors-system">
        {activeGlbSpecs.map((spec) => {
          const path = paths[spec.pathIndex % paths.length];
          if (!path) return null;
          return (
            <Suspense key={spec.id} fallback={null}>
              <GlbVisitorActor
                spec={spec}
                path={path}
                reducedMotion={reducedMotion}
                onDistanceReport={(id, d, x, z, speed) => {
                  distancesRef.current.set(id, d);
                  if (x !== undefined && z !== undefined && speed !== undefined) {
                    const existing = boidStatesRef.current.get(id);
                    if (existing) {
                      existing.position.set(x, 0, z);
                    } else {
                      boidStatesRef.current.set(id, {
                        id,
                        position: new THREE.Vector3(x, 0, z),
                        velocity: new THREE.Vector3(),
                        speed,
                        direction: spec.direction,
                      });
                    }
                  }
                }}
              />
            </Suspense>
          );
        })}
      </group>
    );
  }

  return (
    <group name="supplied-avatars-system">
      {activeAvatars.map((walker) => {
        const path = paths[walker.pathIndex % paths.length];
        if (!path) return null;
        return (
          <AvatarCutoutWalker
            key={walker.id}
            walker={walker}
            path={path}
            shadowTex={shadowTex}
            reducedMotion={reducedMotion}
            onDistanceReport={(id, d, x, z, speed) => {
              distancesRef.current.set(id, d);
              if (x !== undefined && z !== undefined && speed !== undefined) {
                const existing = boidStatesRef.current.get(id);
                if (existing) {
                  existing.position.set(x, 0, z);
                } else {
                  boidStatesRef.current.set(id, {
                    id,
                    position: new THREE.Vector3(x, 0, z),
                    velocity: new THREE.Vector3(),
                    speed,
                    direction: walker.pathIndex >= 3 ? "exit" : "enter",
                  });
                }
              }
            }}
          />
        );
      })}
    </group>
  );
}
