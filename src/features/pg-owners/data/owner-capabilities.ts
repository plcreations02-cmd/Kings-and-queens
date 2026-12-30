import type { OwnerCapability } from "../types";

export const OWNER_CAPABILITIES: OwnerCapability[] = [
  {
    id: "room-bed-management",
    title: "Room and Bed Management",
    summary:
      "Organize floors, rooms, and bed layouts clearly across every property you operate.",
    iconName: "bed",
  },
  {
    id: "tenant-management-kyc",
    title: "Tenant Management and KYC",
    summary:
      "Keep resident onboarding, documentation, and profile workflows structured in one place.",
    iconName: "shield",
  },
  {
    id: "bookings-payments",
    title: "Bookings and Payments",
    summary:
      "Streamline reservation tracking and stay payment coordination without scattered spreadsheets.",
    iconName: "calendar",
  },
  {
    id: "owner-wallet",
    title: "PG Owner Wallet",
    summary:
      "Maintain a clear, unified view of property payout flows and financial organization.",
    iconName: "wallet",
  },
  {
    id: "reports-analytics",
    title: "Business Reports and Analytics",
    summary:
      "Spot occupancy trends and operational insights to guide smarter property decisions.",
    iconName: "chart",
  },
  {
    id: "community-chat",
    title: "PG Community Chat",
    summary:
      "Foster a welcoming residential community with direct, organized owner-to-resident messaging.",
    iconName: "message",
  },
  {
    id: "group-communication",
    title: "Tenant Group Communication",
    summary:
      "Share house updates, meal schedules, and maintenance notices with residents instantly.",
    iconName: "users",
  },
  {
    id: "alerts-notifications",
    title: "Alerts and Notifications",
    summary:
      "Stay ahead of important reminders, requests, and operational milestones automatically.",
    iconName: "bell",
  },
];
