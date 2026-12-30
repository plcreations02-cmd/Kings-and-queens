import type { EcosystemFeatureItem, GroupCapability } from "../types";

export const MARKETPLACE_CAPABILITIES: GroupCapability[] = [
  {
    id: "mp-property",
    label: "PG property marketplace",
    detail: "Discover and showcase PG properties for purchase or partnership.",
    iconName: "building",
  },
  {
    id: "mp-rooms",
    label: "Room and bed listings",
    detail: "Present available capacity formats and setup options clearly.",
    iconName: "bedDouble",
  },
  {
    id: "mp-furniture",
    label: "Furniture and appliance marketplace",
    detail: "Source beds, desks, wardrobes, and daily living essentials.",
    iconName: "armchair",
  },
  {
    id: "mp-equipment",
    label: "PG equipment buying and selling",
    detail: "Trade operational hardware and utilities across PG owners.",
    iconName: "wrench",
  },
  {
    id: "mp-expansion",
    label: "Property and business expansion opportunities",
    detail: "Explore new locations and growth collaborations in one place.",
    iconName: "trendingUp",
  },
];

export const EMPLOYEE_CAPABILITIES: GroupCapability[] = [
  {
    id: "emp-registration",
    label: "Employee registration",
    detail: "Structured onboarding slots for incoming staff members.",
    iconName: "userPlus",
  },
  {
    id: "emp-directory",
    label: "Staff directory",
    detail: "Organized overview of active roles across properties.",
    iconName: "users",
  },
  {
    id: "emp-roles",
    label: "Role and responsibility management",
    detail: "Assign clear duties across front desk, operations, and care.",
    iconName: "shieldCheck",
  },
  {
    id: "emp-attendance",
    label: "Attendance management",
    detail: "Visual daily shift and presence tracking layouts.",
    iconName: "calendarCheck",
  },
  {
    id: "emp-payroll",
    label: "Salary and payroll management",
    detail: "Structured monthly compensation and record organization.",
    iconName: "wallet",
  },
  {
    id: "emp-comms",
    label: "Employee communication",
    detail: "Direct updates and coordination inside one workspace.",
    iconName: "messageSquare",
  },
];

export const VENDOR_CAPABILITIES: GroupCapability[] = [
  {
    id: "ven-registration",
    label: "Vendor registration",
    detail: "Onboard service partners with structured business profiles.",
    iconName: "handshake",
  },
  {
    id: "ven-directory",
    label: "Verified vendor directory",
    detail: "Browse organized service partners across key categories.",
    iconName: "badgeCheck",
  },
  {
    id: "ven-categories",
    label: "Service categories",
    detail: "Filter by electrical, plumbing, housekeeping, food, and more.",
    iconName: "layers",
  },
  {
    id: "ven-assignment",
    label: "Vendor assignment and coordination",
    detail: "Match requests with partners and track progress cleanly.",
    iconName: "clipboardList",
  },
  {
    id: "ven-payments",
    label: "Payment tracking",
    detail: "Follow vendor payout schedules and completed service records.",
    iconName: "receipt",
  },
  {
    id: "ven-ratings",
    label: "Ratings and reviews",
    detail: "Capture service quality feedback for better decisions.",
    iconName: "star",
  },
  {
    id: "ven-reminders",
    label: "Service reminders and notifications",
    detail: "Stay ahead of recurring maintenance and scheduled visits.",
    iconName: "bellRing",
  },
];

export const ECOSYSTEM_CAROUSEL_ITEMS: EcosystemFeatureItem[] = [
  {
    id: "car-mp-1",
    pillar: "marketplace",
    pillarLabel: "Marketplace",
    title: "PG Property Marketplace",
    summary: "Showcase and discover accommodation properties ready for growth.",
    iconName: "building",
  },
  {
    id: "car-mp-2",
    pillar: "marketplace",
    pillarLabel: "Marketplace",
    title: "Furniture & Appliances",
    summary: "Equip rooms efficiently through an owner-focused trade space.",
    iconName: "armchair",
  },
  {
    id: "car-emp-1",
    pillar: "employee",
    pillarLabel: "Employees",
    title: "Role & Shift Management",
    summary: "Define clear staff responsibilities and daily duty coverage.",
    iconName: "shieldCheck",
  },
  {
    id: "car-emp-2",
    pillar: "employee",
    pillarLabel: "Employees",
    title: "Attendance & Payroll",
    summary: "Keep attendance slots and salary records organized together.",
    iconName: "calendarCheck",
  },
  {
    id: "car-ven-1",
    pillar: "vendor",
    pillarLabel: "Vendors",
    title: "Verified Vendor Directory",
    summary: "Connect with dependable partners across core PG services.",
    iconName: "badgeCheck",
  },
  {
    id: "car-ven-2",
    pillar: "vendor",
    pillarLabel: "Vendors",
    title: "Service Coordination",
    summary: "Assign tasks, track progress, and manage recurring reminders.",
    iconName: "clipboardList",
  },
  {
    id: "car-mp-3",
    pillar: "marketplace",
    pillarLabel: "Marketplace",
    title: "Expansion Opportunities",
    summary: "Identify equipment upgrades and multi-property growth paths.",
    iconName: "trendingUp",
  },
  {
    id: "car-emp-3",
    pillar: "employee",
    pillarLabel: "Employees",
    title: "Team Communication",
    summary: "Share operational updates and announcements smoothly.",
    iconName: "messageSquare",
  },
  {
    id: "car-ven-3",
    pillar: "vendor",
    pillarLabel: "Vendors",
    title: "Ratings & Payment Tracking",
    summary: "Review service quality alongside structured payout records.",
    iconName: "star",
  },
];
