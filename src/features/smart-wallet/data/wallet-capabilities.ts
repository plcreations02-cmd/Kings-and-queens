import type { WalletCapability } from "../types";

export const WALLET_CAPABILITIES: WalletCapability[] = [
  {
    id: "digital-wallet",
    title: "Digital Wallet",
    summary:
      "A unified digital wallet hub built to keep PG-related balances and records neatly structured.",
    iconName: "wallet",
  },
  {
    id: "rent-collection",
    title: "Rent Collection",
    summary:
      "Organize recurring resident stay dues and collection workflows without scattered follow-ups.",
    iconName: "arrowDownLeft",
  },
  {
    id: "vendor-payments",
    title: "Vendor Payments",
    summary:
      "Keep housekeeping, utility, and maintenance vendor payouts clearly mapped in one place.",
    iconName: "arrowUpRight",
  },
  {
    id: "payment-tracking",
    title: "Payment Tracking",
    summary:
      "Track pending, recorded, and completed payment statuses across every property easily.",
    iconName: "activity",
  },
  {
    id: "transaction-history",
    title: "Transaction History",
    summary:
      "Review an organized, searchable log of incoming and outgoing wallet activity anytime.",
    iconName: "history",
  },
  {
    id: "withdrawal-management",
    title: "Withdrawal Management",
    summary:
      "Coordinate structured withdrawal requests and payout tracking with clear visibility.",
    iconName: "landmark",
  },
  {
    id: "digital-statements",
    title: "Digital Statements",
    summary:
      "Keep monthly summaries and downloadable accounting records clean and audit-ready.",
    iconName: "fileText",
  },
  {
    id: "payment-notifications",
    title: "Payment Notifications",
    summary:
      "Receive timely alerts for dues, recorded entries, and wallet status updates.",
    iconName: "bell",
  },
];
