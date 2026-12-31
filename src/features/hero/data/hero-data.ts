import type {
  FloatingInfoCardData,
  NavItem,
  VisitorModelSpec,
} from "../types";

export const HERO_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Explore PGs", href: "#explore" },
  { label: "For PG Owners", href: "#owners" },
  { label: "About", href: "#community" },
  { label: "Contact", href: "#contact" },
];

export const HERO_FLOATING_CARDS: FloatingInfoCardData[] = [
  {
    id: "room-availability",
    title: "Room Availability",
    metric: "18 / 24 Open",
    subtitle: "Private & Twin Sharing",
    badge: "Sample",
    positionClass: "top-[24%] left-[44%] xl:left-[47%]",
    iconName: "bed",
    leaderSide: "right",
    leaderLength: 52,
    showRing: true,
    delay: 0.85,
  },
  {
    id: "resident-management",
    title: "Resident Management",
    metric: "Smart Living",
    subtitle: "Digital Rent & Support",
    badge: "Sample",
    positionClass: "bottom-[36%] left-[42%] xl:left-[45%]",
    iconName: "users",
    leaderSide: "right",
    leaderLength: 42,
    delay: 1.02,
  },
  {
    id: "pg-booking",
    title: "PG Booking",
    metric: "Instant Move-In",
    subtitle: "Zero Brokerage · Verified",
    badge: "Sample",
    positionClass: "top-[16%] right-[2.5%] xl:right-[3.5%]",
    iconName: "calendar",
    leaderSide: "left",
    leaderLength: 44,
    delay: 1.12,
  },
  {
    id: "access-control",
    title: "Smart Access",
    metric: "Biometric Entry",
    subtitle: "24/7 CCTV & Keyless",
    badge: "Sample",
    positionClass: "top-[41%] right-[2%] xl:right-[3%]",
    iconName: "key",
    leaderSide: "left",
    leaderLength: 46,
    delay: 1.22,
  },
  {
    id: "property-info",
    title: "Property Info",
    metric: "5-Storey · Sky Lounge",
    subtitle: "Glass Balconies · Wi-Fi",
    badge: "Verified",
    positionClass: "bottom-[11%] right-[3%] xl:right-[4%]",
    iconName: "building",
    leaderSide: "left",
    leaderLength: 36,
    delay: 1.32,
  },
];

export interface SuppliedAvatarWalker {
  id: string;
  imageUrl: string;
  pathIndex: number;
  initialProgress: number;
  speed: number;
  height: number;
  flipX?: boolean;
}

/**
 * All 7 supplied visitor avatar images from `src/avtar-for-pg/` (copied to `public/avatars/`).
 * They walk smoothly along the 5 entrance/exit splines into the centered recessed PG lobby.
 */
export const SUPPLIED_AVATAR_WALKERS: SuppliedAvatarWalker[] = [
  { id: "a1", imageUrl: "/avatars/a1.png", pathIndex: 0, initialProgress: 0.22, speed: 0.068, height: 2.05 },
  { id: "a2", imageUrl: "/avatars/a2.png", pathIndex: 1, initialProgress: 0.42, speed: 0.062, height: 1.92, flipX: true },
  { id: "a3", imageUrl: "/avatars/a3.png", pathIndex: 2, initialProgress: 0.12, speed: 0.065, height: 2.02 },
  { id: "a4", imageUrl: "/avatars/a4.png", pathIndex: 0, initialProgress: 0.68, speed: 0.058, height: 1.94 },
  { id: "a5", imageUrl: "/avatars/a5.png", pathIndex: 3, initialProgress: 0.34, speed: 0.056, height: 2.04, flipX: true },
  { id: "a6", imageUrl: "/avatars/a6.png", pathIndex: 1, initialProgress: 0.78, speed: 0.06, height: 1.9, flipX: true },
  { id: "a7", imageUrl: "/avatars/a7.png", pathIndex: 4, initialProgress: 0.56, speed: 0.064, height: 2.02 },
];

/**
 * Genuine rigged 3D human visitors (CC0 1.0 Universal, `mintdotgg/free-animated-3d-characters`,
 * 17-bone skeleton, 20 embedded animation clips including `walk` and `idle-a`, PBR textures).
 * Cloned via `SkeletonUtils.clone` with staggered start progress, varied speeds, subtle
 * tint variation, boids crowd steering, and lobby door proximity triggers.
 */
export const REGISTERED_GLB_VISITORS: VisitorModelSpec[] = [
  {
    id: "visitor-glb-1",
    modelUrl: "/models/visitors/visitor-girl.glb",
    walkClipName: "walk",
    idleClipName: "idle-a",
    pathIndex: 0,
    initialProgress: 0.24,
    speed: 0.056,
    scale: 1.06,
    direction: "enter",
    mode: "walk",
  },
  {
    id: "visitor-glb-2",
    modelUrl: "/models/visitors/visitor-girl.glb",
    walkClipName: "walk",
    idleClipName: "idle-a",
    pathIndex: 1,
    initialProgress: 0.42,
    speed: 0.05,
    scale: 1.02,
    direction: "enter",
    mode: "walk",
    tintColor: "#dbeafe",
  },
  {
    id: "visitor-glb-3",
    modelUrl: "/models/visitors/visitor-girl.glb",
    walkClipName: "walk",
    idleClipName: "idle-a",
    pathIndex: 2,
    initialProgress: 0.16,
    speed: 0.054,
    scale: 1.08,
    direction: "enter",
    mode: "walk",
    tintColor: "#fef3c7",
  },
  {
    id: "visitor-glb-4",
    modelUrl: "/models/visitors/visitor-girl.glb",
    walkClipName: "walk",
    idleClipName: "idle-a",
    pathIndex: 3,
    initialProgress: 0.52,
    speed: 0.048,
    scale: 1.04,
    direction: "exit",
    mode: "walk",
    tintColor: "#dcfce7",
  },
  {
    id: "visitor-glb-idle",
    modelUrl: "/models/visitors/visitor-girl.glb",
    walkClipName: "walk",
    idleClipName: "idle-a",
    pathIndex: 0,
    initialProgress: 0.5,
    speed: 0,
    scale: 1.05,
    direction: "enter",
    mode: "idle",
    idlePosition: [1.85, 0, 1.55],
    idleYaw: -0.45,
    tintColor: "#e0e7ff",
  },
];
