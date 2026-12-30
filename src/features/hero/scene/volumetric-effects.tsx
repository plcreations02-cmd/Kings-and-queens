"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";

const VOLUMETRIC_VERTEX = `
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormalView = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const VOLUMETRIC_FRAGMENT = `
  uniform vec3 uColor;
  uniform float uIntensity;
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;
  void main() {
    vec3 viewDir = normalize(vViewPos);
    float edgeFade = pow(abs(dot(vNormalView, viewDir)), 1.65);
    float verticalFade = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.22, vUv.y);
    float alpha = edgeFade * verticalFade * uIntensity;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

/**
 * Warm volumetric light spill descending from the centered recessed lobby
 * entrance onto the wet walkway + subtle cool stormy daylight haze.
 */
export function VolumetricEffects() {
  const warmMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uColor: { value: new THREE.Color("#ffd085") },
          uIntensity: { value: 0.11 },
        },
        vertexShader: VOLUMETRIC_VERTEX,
        fragmentShader: VOLUMETRIC_FRAGMENT,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      }),
    [],
  );

  const coolMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uColor: { value: new THREE.Color("#c8dff2") },
          uIntensity: { value: 0.085 },
        },
        vertexShader: VOLUMETRIC_VERTEX,
        fragmentShader: VOLUMETRIC_FRAGMENT,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      }),
    [],
  );

  useEffect(() => {
    return () => {
      warmMat.dispose();
      coolMat.dispose();
    };
  }, [coolMat, warmMat]);

  return (
    <group name="volumetric-light-shafts">
      {/* Warm volumetric glow pouring from centered recessed lobby entrance */}
      <mesh position={[0, 1.45, 0.2]} material={warmMat}>
        <cylinderGeometry args={[1.3, 2.75, 2.9, 24, 1, true]} />
      </mesh>
      {/* Subtle cool overcast storm haze behind the right wing / lightning */}
      <mesh position={[8.2, 8.8, -7.2]} material={coolMat}>
        <cylinderGeometry args={[2.0, 4.5, 11.5, 20, 1, true]} />
      </mesh>
    </group>
  );
}
