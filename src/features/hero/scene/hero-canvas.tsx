"use client";

import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { WebGLFallback } from "../components/webgl-fallback";
import {
  REGISTERED_GLB_VISITORS,
  SUPPLIED_AVATAR_WALKERS,
} from "../data/hero-data";
import { EnvironmentScene } from "./environment-scene";
import { createPbrTextureSet } from "./pbr-textures";
import { PgBuilding } from "./pg-building";
import { PostEffects } from "./post-effects";
import { RainSystem } from "./rain-system";
import { getRenderProfile, type RenderProfile } from "./render-profile";
import { VisitorsSystem } from "./visitors-system";
import { VolumetricEffects } from "./volumetric-effects";

interface HeroCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

function isWebGLAvailable(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl")),
    );
  } catch {
    return false;
  }
}

class SceneErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function CameraRig({
  isMobile,
  reducedMotion,
  scrollProgressRef,
}: {
  isMobile: boolean;
  reducedMotion: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const pointerTarget = useRef({ x: 0, y: 0 });
  const introProgress = useRef(reducedMotion ? 1 : 0);

  useEffect(() => {
    if (reducedMotion) return;
    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerTarget.current.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerTarget.current.y = THREE.MathUtils.clamp(ny, -1, 1);
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [reducedMotion]);

  const lookTarget = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, rawDelta) => {
    const cam = state.camera;
    const delta = Math.min(rawDelta, 0.05);

    if (introProgress.current < 1) {
      introProgress.current = Math.min(1, introProgress.current + delta * 0.6);
    }
    // Smooth cubic ease-out for cinematic initial reveal
    const easedIntro = 1 - Math.pow(1 - introProgress.current, 3);
    const introOffsetZ = (1 - easedIntro) * 3.6;
    const introOffsetY = (1 - easedIntro) * 0.9;

    const scroll = reducedMotion ? 0 : scrollProgressRef.current;

    // Push the complete 3-wing building cleanly into the lower ~60% of the viewport
    // so the headline, subtitle, and CTAs sit in open overcast sky above the roofline.
    const basePosX = isMobile ? -0.2 : -0.35;
    const basePosY = isMobile ? 3.4 : 3.25;
    const basePosZ = isMobile ? 41.0 : 30.8;

    const baseTargetX = isMobile ? 0.0 : 0.0;
    const baseTargetY = isMobile ? 5.9 : 7.35;
    const baseTargetZ = -1.2;

    const parallaxX = reducedMotion ? 0 : pointerTarget.current.x * 0.72;
    const parallaxY = reducedMotion ? 0 : -pointerTarget.current.y * 0.35;

    const desiredX = basePosX + parallaxX + scroll * 1.1;
    const desiredY = basePosY + introOffsetY + parallaxY + scroll * 0.55;
    const desiredZ = basePosZ + introOffsetZ + scroll * 2.0;

    cam.position.x = THREE.MathUtils.lerp(
      cam.position.x,
      desiredX,
      1 - Math.exp(-delta * 4.2),
    );
    cam.position.y = THREE.MathUtils.lerp(
      cam.position.y,
      desiredY,
      1 - Math.exp(-delta * 4.2),
    );
    cam.position.z = THREE.MathUtils.lerp(
      cam.position.z,
      desiredZ,
      1 - Math.exp(-delta * 4.2),
    );

    lookTarget.set(
      baseTargetX + parallaxX * 0.18,
      baseTargetY + parallaxY * 0.1,
      baseTargetZ,
    );
    cam.lookAt(lookTarget);
  });

  return null;
}

export function HeroCanvas({ scrollProgressRef }: HeroCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const doorOpenRef = useRef(0);
  const [webglOk] = useState<boolean>(() => isWebGLAvailable());
  const [profile, setProfile] = useState<RenderProfile>(() =>
    getRenderProfile(typeof window === "undefined" ? 1280 : window.innerWidth),
  );
  const isMobile = profile.tier === "mobile";
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [isInView, setIsInView] = useState(true);

  const textures = useMemo(() => createPbrTextureSet(), []);
  useEffect(() => {
    return () => {
      textures.dispose();
    };
  }, [textures]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const checkInView = () => {
      const rect = el.getBoundingClientRect();
      // Pause WebGL immediately once hero scrolls past 85% out of viewport
      setIsInView(rect.bottom > rect.height * 0.15 && rect.top < window.innerHeight);
    };

    checkInView();
    window.addEventListener("scroll", checkInView, { passive: true });
    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        ([entry]) => {
          setIsInView(Boolean(entry?.isIntersecting));
        },
        { rootMargin: "0px", threshold: 0.15 },
      );
      observer.observe(el);
    }
    return () => {
      window.removeEventListener("scroll", checkInView);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateMedia = () => {
      setProfile(getRenderProfile(window.innerWidth));
      setReducedMotion(motionQuery.matches);
    };
    const handleVisibility = () => {
      setIsTabVisible(!document.hidden);
    };

    updateMedia();
    window.addEventListener("resize", updateMedia);
    motionQuery.addEventListener("change", updateMedia);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.removeEventListener("resize", updateMedia);
      motionQuery.removeEventListener("change", updateMedia);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  if (!webglOk) {
    return <WebGLFallback />;
  }

  return (
    <div ref={containerRef} className="h-full w-full">
      <SceneErrorBoundary fallback={<WebGLFallback />}>
        <Canvas
          shadows={!isMobile}
          dpr={profile.dpr}
          camera={{ fov: isMobile ? 48 : 38, near: 0.2, far: 100, position: [-0.6, 3.25, 25.2] }}
          frameloop={isTabVisible && isInView ? "always" : "demand"}
          gl={{
            antialias: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.06,
          }}
          className="h-full w-full"
          aria-label="Interactive 3D Kings & Queens three-wing PG accommodation building in overcast rain"
        >
          <color attach="background" args={["#64798c"]} />
          <fog attach="fog" args={["#64798c", 28, 66]} />

          <CameraRig
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            scrollProgressRef={scrollProgressRef}
          />

          <EnvironmentScene
            profile={profile}
            reducedMotion={reducedMotion}
            textures={textures}
          />
          <PgBuilding
            doorOpenRef={doorOpenRef}
            reducedMotion={reducedMotion}
            textures={textures}
          />
          <RainSystem isMobile={isMobile} reducedMotion={reducedMotion} />
          <VolumetricEffects />
          <VisitorsSystem
            specs={REGISTERED_GLB_VISITORS}
            avatarWalkers={SUPPLIED_AVATAR_WALKERS}
            doorOpenRef={doorOpenRef}
            isMobile={isMobile}
            reducedMotion={reducedMotion}
          />
          {profile.enablePostFX && !reducedMotion && (
            <PostEffects enableBokeh={profile.enableBokeh} />
          )}
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
