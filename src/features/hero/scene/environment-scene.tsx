"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, MeshReflectorMaterial } from "@react-three/drei";
import * as THREE from "three";
import type { PbrTextureSet } from "./pbr-textures";
import type { RenderProfile } from "./render-profile";

interface EnvironmentSceneProps {
  profile: RenderProfile;
  reducedMotion: boolean;
  textures: PbrTextureSet;
}

/**
 * Generates a delicate alpha-masked branching twig & leaf cluster CanvasTexture
 * replacing solid low-poly icosahedron tree blobs.
 */
function createTwigFoliageTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, 256, 256);

    // Delicate dark branching twigs
    ctx.strokeStyle = "rgba(42, 36, 32, 0.9)";
    ctx.lineCap = "round";
    const drawBranch = (x: number, y: number, len: number, angle: number, width: number, depth: number) => {
      if (depth <= 0) return;
      const nx = x + Math.cos(angle) * len;
      const ny = y + Math.sin(angle) * len;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(nx, ny);
      ctx.stroke();

      // Sparse damp autumn/overcast foliage dots at branch tips
      if (depth <= 2) {
        for (let i = 0; i < 6; i++) {
          const lx = nx + (Math.sin(i * 4.3 + depth) * 14);
          const ly = ny + (Math.cos(i * 3.1 + depth) * 12);
          ctx.fillStyle = i % 2 === 0 ? "rgba(56, 68, 58, 0.72)" : "rgba(74, 82, 68, 0.58)";
          ctx.beginPath();
          ctx.ellipse(lx, ly, 6.5, 3.8, angle + i * 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      drawBranch(nx, ny, len * 0.72, angle - 0.42, width * 0.7, depth - 1);
      drawBranch(nx, ny, len * 0.72, angle + 0.38, width * 0.7, depth - 1);
    };

    drawBranch(128, 240, 56, -Math.PI / 2, 5.5, 4);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Recursive multi-level branching tree with alpha-masked delicate twig/leaf cards.
 */
function DetailedBranchingTree({
  position,
  scale = 1,
  phase = 0,
  reducedMotion,
  twigTex,
}: {
  position: [number, number, number];
  scale?: number;
  phase?: number;
  reducedMotion: boolean;
  twigTex: THREE.CanvasTexture;
}) {
  const crownRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (reducedMotion || !crownRef.current) return;
    const t = clock.getElapsedTime();
    crownRef.current.rotation.z = Math.sin(t * 0.65 + phase) * 0.016;
  });

  const limbs = useMemo(
    () => [
      { pos: [-0.45, 2.35, 0.1] as [number, number, number], rot: [0.12, 0.1, 0.62] as [number, number, number], len: 1.75, r: 0.068 },
      { pos: [0.48, 2.5, -0.08] as [number, number, number], rot: [-0.14, 0.2, -0.58] as [number, number, number], len: 1.85, r: 0.07 },
      { pos: [0.05, 2.95, 0.35] as [number, number, number], rot: [0.46, 0, 0.08] as [number, number, number], len: 1.4, r: 0.052 },
      { pos: [-0.22, 3.05, -0.35] as [number, number, number], rot: [-0.42, 0.1, 0.25] as [number, number, number], len: 1.45, r: 0.052 },
      // Secondary upper twigs
      { pos: [-1.1, 3.2, 0.28] as [number, number, number], rot: [0.18, 0.3, 0.85] as [number, number, number], len: 1.15, r: 0.03 },
      { pos: [1.15, 3.4, -0.22] as [number, number, number], rot: [-0.15, 0.1, -0.82] as [number, number, number], len: 1.2, r: 0.03 },
    ],
    [],
  );

  const twigCards = useMemo(
    () => [
      { pos: [-1.25, 3.4, 0.25] as [number, number, number], rot: [0, 0.25, 0.18] as [number, number, number], s: 2.3 },
      { pos: [-0.6, 3.85, 0.1] as [number, number, number], rot: [0, -0.4, 0.08] as [number, number, number], s: 2.5 },
      { pos: [1.2, 3.55, -0.15] as [number, number, number], rot: [0, -0.2, -0.16] as [number, number, number], s: 2.4 },
      { pos: [0.55, 4.1, 0.2] as [number, number, number], rot: [0, 0.45, -0.1] as [number, number, number], s: 2.4 },
      { pos: [0.0, 4.35, -0.1] as [number, number, number], rot: [0, 0.12, 0.02] as [number, number, number], s: 2.6 },
    ],
    [],
  );

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.4, 0]} castShadow>
        <cylinderGeometry args={[0.085, 0.19, 2.8, 10]} />
        <meshStandardMaterial color="#312b26" roughness={0.94} />
      </mesh>
      {limbs.map((b, idx) => (
        <mesh key={idx} position={b.pos} rotation={b.rot} castShadow>
          <cylinderGeometry args={[b.r * 0.45, b.r, b.len, 7]} />
          <meshStandardMaterial color="#342d27" roughness={0.92} />
        </mesh>
      ))}
      <group ref={crownRef}>
        {twigCards.map((tc, idx) => (
          <mesh key={idx} position={tc.pos} rotation={tc.rot}>
            <planeGeometry args={[tc.s, tc.s]} />
            <meshStandardMaterial
              map={twigTex}
              emissive="#4a5e4c"
              emissiveIntensity={0.18}
              transparent
              alphaTest={0.18}
              side={THREE.DoubleSide}
              roughness={0.88}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function PuddleCausticOverlay({ reducedMotion }: { reducedMotion: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
        },
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uTime;
          varying vec2 vUv;
          void main() {
            vec2 p = vUv * 10.0;
            float w1 = sin(p.x * 1.4 + uTime * 1.1) * cos(p.y * 1.2 - uTime * 0.8);
            float w2 = sin((p.x + p.y) * 1.9 - uTime * 0.9);
            float shimmer = smoothstep(0.45, 1.0, abs(w1 + w2) * 0.5);
            float mask = smoothstep(0.5, 0.12, length(vUv - 0.5));
            gl_FragColor = vec4(vec3(0.75, 0.86, 0.95), shimmer * mask * 0.08);
          }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  );

  useEffect(() => {
    return () => {
      mat.dispose();
    };
  }, [mat]);

  useFrame(({ clock }) => {
    if (reducedMotion || !meshRef.current) return;
    const shaderMat = meshRef.current.material as THREE.ShaderMaterial;
    if (shaderMat.uniforms?.uTime) {
      shaderMat.uniforms.uTime.value = clock.getElapsedTime();
    }
  });

  return (
    <mesh
      ref={meshRef}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, 0.011, 2.2]}
      material={mat}
    >
      <planeGeometry args={[18, 8]} />
    </mesh>
  );
}
function DistantLightning({ reducedMotion }: { reducedMotion: boolean }) {
  const lightRef = useRef<THREE.DirectionalLight>(null);
  const boltRef = useRef<THREE.Line>(null);

  const boltGeo = useMemo(() => {
    const pts = [
      new THREE.Vector3(8.2, 16.5, -10.5),
      new THREE.Vector3(9.1, 13.8, -10.5),
      new THREE.Vector3(8.6, 13.2, -10.5),
      new THREE.Vector3(10.4, 10.6, -10.5),
      new THREE.Vector3(9.9, 10.0, -10.5),
      new THREE.Vector3(11.6, 7.4, -10.5),
    ];
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, []);

  const boltLine = useMemo(() => {
    const mat = new THREE.LineBasicMaterial({
      color: "#e6f4ff",
      transparent: true,
      opacity: 0.16,
    });
    return new THREE.Line(boltGeo, mat);
  }, [boltGeo]);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    const cycle = t % 11;
    const flash =
      cycle > 0 && cycle < 0.12
        ? 1
        : cycle > 0.22 && cycle < 0.34
          ? 0.62
          : 0;
    if (lightRef.current) {
      lightRef.current.intensity = 0.22 + flash * 1.45;
    }
    if (boltRef.current) {
      const mat = boltRef.current.material as THREE.LineBasicMaterial;
      mat.opacity = 0.16 + flash * 0.68;
    }
  });

  return (
    <group>
      <primitive ref={boltRef} object={boltLine} />
      <directionalLight
        ref={lightRef}
        position={[12, 16, -12]}
        intensity={0.32}
        color="#d8ebff"
      />
    </group>
  );
}

export function EnvironmentScene({
  profile,
  reducedMotion,
  textures,
}: EnvironmentSceneProps) {
  const twigTex = useMemo(() => createTwigFoliageTexture(), []);
  useEffect(() => {
    return () => {
      twigTex.dispose();
    };
  }, [twigTex]);

  return (
    <group name="overcast-rain-environment">
      {/* Indirect GI / Sky-Ground reflection probe approximation */}
      {profile.enableEnvironment && (
        <Environment resolution={128} frames={1} environmentIntensity={0.72}>
          <Lightformer
            form="rect"
            intensity={1.5}
            color="#c7d8e8"
            scale={[24, 10, 1]}
            position={[0, 12, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={0.9}
            color="#ffd18a"
            scale={[10, 4, 1]}
            position={[0, 2, 6]}
            rotation={[0, Math.PI, 0]}
          />
          <Lightformer
            form="ring"
            intensity={0.6}
            color="#7a90a6"
            scale={14}
            position={[0, 6, -12]}
          />
        </Environment>
      )}

      {/* Architectural Contact AO grounding podium, planters, walls & trees — baked once */}
      {profile.enableContactShadows && (
        <ContactShadows
          position={[0, 0.014, 0.2]}
          opacity={0.42}
          scale={28}
          blur={2.1}
          far={6}
          resolution={256}
          frames={1}
          color="#0f172a"
        />
      )}

      {/* Stormy overcast daylight sky backdrop */}
      <mesh position={[0, 8.5, -22]}>
        <planeGeometry args={[92, 46]} />
        <meshBasicMaterial map={textures.skyMap} depthWrite={false} />
      </mesh>

      {/* Balanced cool overcast daylight */}
      <hemisphereLight args={["#b6cadd", "#2d3740", 1.18]} />
      <ambientLight intensity={0.44} color="#c7d8e8" />

      <directionalLight
        position={[-9, 17, 14]}
        intensity={1.25}
        color="#e4eef7"
        castShadow
        shadow-mapSize={[profile.shadowMapSize, profile.shadowMapSize]}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={16}
        shadow-camera-bottom={-6}
        shadow-camera-near={1}
        shadow-camera-far={52}
        shadow-bias={-0.0005}
      />

      <DistantLightning reducedMotion={reducedMotion} />

      {/* Restrained wet-puddle animated surface shimmer */}
      {profile.enableReflector && (
        <PuddleCausticOverlay reducedMotion={reducedMotion} />
      )}

      {/* Wet asphalt driveway & foreground courtyard with puddle roughness mask */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[84, 84]} />
        {!profile.enableReflector ? (
          <meshStandardMaterial
            map={textures.asphaltMap}
            roughnessMap={textures.asphaltRoughness}
            bumpMap={textures.asphaltBump}
            bumpScale={0.025}
            roughness={0.28}
            metalness={0.52}
          />
        ) : (
          <MeshReflectorMaterial
            blur={[160, 64]}
            resolution={profile.reflectorResolution}
            mixBlur={0.9}
            mixStrength={2.2}
            roughness={0.34}
            roughnessMap={textures.asphaltRoughness}
            map={textures.asphaltMap}
            bumpMap={textures.asphaltBump}
            bumpScale={0.02}
            depthScale={0.45}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.25}
            color="#8ea0b0"
            metalness={0.56}
            mirror={0.62}
          />
        )}
      </mesh>

      {/* Low light-concrete perimeter compound walls */}
      {[-11.8, 11.8].map((wx, idx) => (
        <group
          key={idx}
          position={[wx, 0, 1.3]}
          rotation={[0, idx === 0 ? 0.08 : -0.08, 0]}
        >
          <mesh position={[0, 0.56, 0]} receiveShadow castShadow>
            <boxGeometry args={[6.8, 1.12, 0.28, 16, 4, 2]} />
            <meshStandardMaterial
              map={textures.lightConcreteMap}
              roughnessMap={textures.lightConcreteRoughness}
              bumpMap={textures.lightConcreteBump}
              bumpScale={0.025}
              displacementMap={textures.lightConcreteBump}
              displacementScale={0.028}
              displacementBias={-0.014}
              color="#abb7c2"
              roughness={0.64}
            />
          </mesh>
          <mesh position={[0, 1.15, 0]}>
            <boxGeometry args={[6.88, 0.07, 0.36]} />
            <meshStandardMaterial color="#46535e" roughness={0.52} metalness={0.35} />
          </mesh>
        </group>
      ))}

      {/* Delicate multi-branch trees with alpha-masked twig foliage */}
      <DetailedBranchingTree
        position={[-10.9, 0, -2.5]}
        scale={1.38}
        phase={0.4}
        reducedMotion={reducedMotion}
        twigTex={twigTex}
      />
      <DetailedBranchingTree
        position={[11.1, 0, -2.3]}
        scale={1.42}
        phase={2.1}
        reducedMotion={reducedMotion}
        twigTex={twigTex}
      />
    </group>
  );
}
