export type RenderTier = "desktop" | "tablet" | "mobile";

export interface RenderProfile {
  tier: RenderTier;
  dpr: [number, number];
  shadowMapSize: number;
  rainCount: number;
  rippleCount: number;
  reflectorResolution: number;
  enableReflector: boolean;
  enableContactShadows: boolean;
  enableEnvironment: boolean;
  enablePostFX: boolean;
  enableBokeh: boolean;
  avatarCap: number;
}

export function getRenderProfile(width: number): RenderProfile {
  if (width < 768) {
    return {
      tier: "mobile",
      dpr: [1, 1],
      shadowMapSize: 512,
      rainCount: 120,
      rippleCount: 8,
      reflectorResolution: 256,
      enableReflector: false,
      enableContactShadows: false,
      enableEnvironment: false,
      enablePostFX: false,
      enableBokeh: false,
      avatarCap: 3,
    };
  }
  if (width < 1100) {
    return {
      tier: "tablet",
      dpr: [1, 1.25],
      shadowMapSize: 1024,
      rainCount: 380,
      rippleCount: 20,
      reflectorResolution: 256,
      enableReflector: true,
      enableContactShadows: true,
      enableEnvironment: true,
      enablePostFX: true,
      enableBokeh: false,
      avatarCap: 6,
    };
  }
  return {
    tier: "desktop",
    dpr: [1, 1.25],
    shadowMapSize: 1024,
    rainCount: 480,
    rippleCount: 24,
    reflectorResolution: 256,
    enableReflector: true,
    enableContactShadows: true,
    enableEnvironment: true,
    enablePostFX: true,
    enableBokeh: false,
    avatarCap: 7,
  };
}
