export type CustomerIconName =
  | "calendar"
  | "creditCard"
  | "wallet"
  | "receipt"
  | "message"
  | "users"
  | "bell"
  | "headphones";

export interface CustomerBenefit {
  id: string;
  title: string;
  summary: string;
  iconName: CustomerIconName;
}
