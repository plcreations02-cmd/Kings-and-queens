"use client";

import { useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { BokehPass } from "three/examples/jsm/postprocessing/BokehPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";

const ColorGradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uVignette: { value: 0.22 },
    uContrast: { value: 1.07 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float uVignette;
    uniform float uContrast;
    varying vec2 vUv;

    // Gentle soft-knee highlight roll-off to preserve warm interior detail
    vec3 rollOff(vec3 x) {
      return x / (1.0 + max(vec3(0.0), x - 0.85) * 0.35);
    }

    void main() {
      vec4 tex = texture2D(tDiffuse, vUv);
      vec3 col = tex.rgb;

      // Cool slate-blue overcast shadows + warm amber interior highlights
      float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
      vec3 shadowTint = vec3(0.91, 0.96, 1.05);
      vec3 highlightTint = vec3(1.06, 1.01, 0.94);
      col = mix(col * shadowTint, col * highlightTint, smoothstep(0.36, 0.95, luma));

      // Balanced contrast + highlight roll-off
      col = (col - 0.5) * uContrast + 0.5;
      col = rollOff(max(col, vec3(0.0)));

      // Restrained cinematic vignette
      vec2 center = vUv - vec2(0.5, 0.5);
      float dist = length(center);
      float vig = 1.0 - smoothstep(0.5, 0.98, dist) * uVignette;
      col *= vig;

      gl_FragColor = vec4(col, tex.a);
    }
  `,
};

/**
 * Modular native Three.js post-processing pipeline:
 * - Selective restrained bloom (only bright lamps & lobby highlights)
 * - Optional subtle Depth of Field (`BokehPass`, desktop only, focused on facade)
 * - Cool overcast / warm golden color grading with highlight roll-off
 * - ACES-compatible `OutputPass`
 *
 * Mount conditionally only when `enabled` so R3F's default renderer continues
 * running on mobile and reduced-motion devices.
 */
export function PostEffects({
  enableBokeh = false,
}: {
  enableBokeh?: boolean;
}) {
  const { gl, scene, camera, size } = useThree();

  const composer = useMemo(() => {
    const comp = new EffectComposer(gl);
    comp.setPixelRatio(Math.min(gl.getPixelRatio(), 1.5));
    comp.setSize(size.width, size.height);

    comp.addPass(new RenderPass(scene, camera));

    if (enableBokeh) {
      const bokehPass = new BokehPass(scene, camera, {
        focus: 30.8, // Locked cleanly onto the 3-wing facade plane
        aperture: 0.00018, // Very wide depth of field keeps building sharp
        maxblur: 0.0022,
      });
      comp.addPass(bokehPass);
    }

    comp.addPass(
      new UnrealBloomPass(
        new THREE.Vector2(size.width, size.height),
        0.18,
        0.48,
        1.05,
      ),
    );
    comp.addPass(new ShaderPass(ColorGradeShader));
    comp.addPass(new OutputPass());
    return comp;
  }, [camera, enableBokeh, gl, scene, size.height, size.width]);

  useEffect(() => {
    composer.setSize(size.width, size.height);
    return () => {
      composer.dispose();
    };
  }, [composer, size.height, size.width]);

  useFrame(() => {
    composer.render();
  }, 1);

  return null;
}
