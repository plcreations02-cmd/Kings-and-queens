export type CommunityIconName =
  | "users"
  | "badgeCheck"
  | "calendar"
  | "bookOpen"
  | "award"
  | "megaphone"
  | "network"
  | "scale"
  | "calculator"
  | "messageSquare"
  | "compass"
  | "shieldCheck"
  | "heartHandshake"
  | "layers"
  | "tv"
  | "newspaper"
  | "sparkles"
  | "coffee"
  | "dumbbell"
  | "partyPopper"
  | "building"
  | "creditCard"
  | "checkCircle";

export interface ShowcaseItem {
  id: string;
  title: string;
  summary: string;
  iconName: CommunityIconName;
}

export interface MembershipPillar {
  id: string;
  category: string;
  title: string;
  chargeType: string;
  description: string;
  highlights: string[];
  emphasis?: "primary" | "default";
}

export interface FooterLinkItem {
  label: string;
  href?: string;
  note?: string;
}

export interface OfficialContact {
  display: string;
  telHref: string;
  whatsappHref: string;
}
