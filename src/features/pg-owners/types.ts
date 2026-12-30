export type OwnerIconName =
  | "bed"
  | "shield"
  | "calendar"
  | "wallet"
  | "chart"
  | "message"
  | "users"
  | "bell";

export interface OwnerCapability {
  id: string;
  title: string;
  summary: string;
  iconName: OwnerIconName;
}
