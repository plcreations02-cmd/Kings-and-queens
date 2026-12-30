export type WalletIconName =
  | "wallet"
  | "arrowDownLeft"
  | "arrowUpRight"
  | "activity"
  | "history"
  | "landmark"
  | "fileText"
  | "bell";

export interface WalletCapability {
  id: string;
  title: string;
  summary: string;
  iconName: WalletIconName;
}
