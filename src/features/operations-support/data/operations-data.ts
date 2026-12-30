import type {
  OperationsChecklistItem,
  OperationsTickerItem,
} from "../types";

export const MAINTENANCE_ITEMS: OperationsChecklistItem[] = [
  { id: "m-1", label: "Maintenance requests", iconName: "clipboardCheck" },
  {
    id: "m-2",
    label: "Electrical & plumbing requirements",
    iconName: "zap",
  },
  { id: "m-3", label: "Cleaning & housekeeping", iconName: "sparkles" },
  { id: "m-4", label: "Repair coordination", iconName: "wrench" },
  {
    id: "m-5",
    label: "Service requests & status tracking",
    iconName: "calendarClock",
  },
  { id: "m-6", label: "Vendor coordination", iconName: "handshake" },
];

export const PROCUREMENT_ITEMS: OperationsChecklistItem[] = [
  { id: "p-1", label: "Grocery requirements", iconName: "shoppingBasket" },
  { id: "p-2", label: "Milk & dairy procurement", iconName: "milk" },
  { id: "p-3", label: "Vegetables & fruits", iconName: "carrot" },
  { id: "p-4", label: "Meat & essential supplies", iconName: "packageCheck" },
  { id: "p-5", label: "Daily purchase coordination", iconName: "calendarClock" },
  { id: "p-6", label: "Vendor & delivery coordination", iconName: "truck" },
];

export const FINANCE_ITEMS: OperationsChecklistItem[] = [
  {
    id: "f-1",
    label: "PG property purchase loan assistance",
    iconName: "building",
  },
  { id: "f-2", label: "PG renovation financing", iconName: "hammer" },
  {
    id: "f-3",
    label: "Furniture & equipment financing",
    iconName: "armchair",
  },
  {
    id: "f-4",
    label: "Business operating expense support",
    iconName: "wallet",
  },
];

export const OPERATIONS_TICKER_ITEMS: OperationsTickerItem[] = [
  {
    id: "t-1",
    pillar: "maintenance",
    pillarLabel: "Maintenance",
    title: "Repair Coordination",
    summary: "Track upkeep requests from logging to completion cleanly.",
    iconName: "wrench",
  },
  {
    id: "t-2",
    pillar: "procurement",
    pillarLabel: "Procurement",
    title: "Daily Grocery Flow",
    summary: "Organize staples, produce, and dairy needs for every day.",
    iconName: "shoppingBasket",
  },
  {
    id: "t-3",
    pillar: "finance",
    pillarLabel: "Financial Support",
    title: "Property Loan Assistance",
    summary: "Explore financing options to support future PG expansion.",
    iconName: "building",
  },
  {
    id: "t-4",
    pillar: "maintenance",
    pillarLabel: "Maintenance",
    title: "Housekeeping Schedules",
    summary: "Align cleaning routines and recurring service checks.",
    iconName: "sparkles",
  },
  {
    id: "t-5",
    pillar: "procurement",
    pillarLabel: "Procurement",
    title: "Supplier Delivery Tracking",
    summary: "Coordinate vendor dispatches for smooth kitchen operations.",
    iconName: "truck",
  },
  {
    id: "t-6",
    pillar: "finance",
    pillarLabel: "Financial Support",
    title: "Renovation & Equipment",
    summary: "Structured support pathways for upgrades and room essentials.",
    iconName: "hammer",
  },
  {
    id: "t-7",
    pillar: "maintenance",
    pillarLabel: "Maintenance",
    title: "Electrical & Plumbing",
    summary: "Keep utility checks and urgent fixes properly routed.",
    iconName: "droplets",
  },
  {
    id: "t-8",
    pillar: "finance",
    pillarLabel: "Financial Support",
    title: "Operating Expense Support",
    summary: "Explore working-capital support options for steady operations.",
    iconName: "wallet",
  },
];
