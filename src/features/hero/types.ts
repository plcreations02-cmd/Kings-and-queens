export interface NavItem {
  label: string;
  href: string;
}

export interface FloatingInfoCardData {
  id: string;
  title: string;
  metric: string;
  subtitle: string;
  badge: string;
  positionClass: string;
  iconName: "bed" | "calendar" | "users" | "key" | "building";
  leaderSide?: "left" | "right";
  leaderLength?: number;
  showRing?: boolean;
  delay: number;
}

/**
 * Specification for a future rigged GLB visitor model placed under `public/models/visitors/`.
 * Each GLB should include embedded skeletal animations (e.g. `Walk` / `Idle`).
 */
export interface VisitorModelSpec {
  id: string;
  /** Public URL to the rigged `.glb` file, e.g. `/models/visitors/visitor-girl.glb`. */
  modelUrl: string;
  /** Name of the embedded walking animation clip. Defaults to first clip matching "walk". */
  walkClipName?: string;
  /** Optional idle animation clip name. */
  idleClipName?: string;
  pathIndex: number;
  initialProgress: number;
  speed: number;
  scale?: number;
  direction: "enter" | "exit";
  /** Optional subtle material tint to differentiate cloned characters. */
  tintColor?: string;
  /** Whether the visitor walks along the path or waits naturally with idle clip. */
  mode?: "walk" | "idle";
  /** Optional standing world position for idle waiting visitors. */
  idlePosition?: [number, number, number];
  /** Optional yaw rotation in radians for idle waiting visitors. */
  idleYaw?: number;
}
