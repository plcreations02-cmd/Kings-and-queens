export type OperationsPillar = "maintenance" | "procurement" | "finance";

export type OperationsIconName =
  | "wrench"
  | "zap"
  | "droplets"
  | "sparkles"
  | "clipboardCheck"
  | "handshake"
  | "shoppingBasket"
  | "milk"
  | "carrot"
  | "packageCheck"
  | "truck"
  | "calendarClock"
  | "building"
  | "hammer"
  | "armchair"
  | "wallet";

export interface OperationsChecklistItem {
  id: string;
  label: string;
  iconName: OperationsIconName;
}

export interface OperationsTickerItem {
  id: string;
  pillar: OperationsPillar;
  pillarLabel: string;
  title: string;
  summary: string;
  iconName: OperationsIconName;
}
