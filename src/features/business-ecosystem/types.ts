export type EcosystemPillar = "marketplace" | "employee" | "vendor";

export type EcosystemIconName =
  | "building"
  | "bedDouble"
  | "armchair"
  | "wrench"
  | "trendingUp"
  | "userPlus"
  | "users"
  | "shieldCheck"
  | "calendarCheck"
  | "wallet"
  | "messageSquare"
  | "handshake"
  | "badgeCheck"
  | "layers"
  | "clipboardList"
  | "receipt"
  | "star"
  | "bellRing";

export interface EcosystemFeatureItem {
  id: string;
  pillar: EcosystemPillar;
  pillarLabel: string;
  title: string;
  summary: string;
  iconName: EcosystemIconName;
}

export interface GroupCapability {
  id: string;
  label: string;
  detail: string;
  iconName: EcosystemIconName;
}
