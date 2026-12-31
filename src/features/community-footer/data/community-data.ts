import type {
  FooterLinkItem,
  MembershipPillar,
  OfficialContact,
  ShowcaseItem,
} from "../types";

export const OFFICIAL_CONTACTS: readonly OfficialContact[] = [
  {
    display: "+91 96061 35280",
    telHref: "tel:+919606135280",
    whatsappHref: "https://wa.me/919606135280",
  },
  {
    display: "+91 98443 34307",
    telHref: "tel:+919844334307",
    whatsappHref: "https://wa.me/919844334307",
  },
] as const;

export const COMMUNITY_ITEMS: ShowcaseItem[] = [
  {
    id: "com-1",
    title: "PG owner community",
    summary: "Connect with fellow PG owners navigating shared operational goals.",
    iconName: "users",
  },
  {
    id: "com-2",
    title: "Association membership",
    summary: "Participate in a unified association identity built for PG owners.",
    iconName: "badgeCheck",
  },
  {
    id: "com-3",
    title: "Networking & owner meetings",
    summary: "Join structured meetups to build trusted local connections.",
    iconName: "network",
  },
  {
    id: "com-4",
    title: "Knowledge-sharing programmes",
    summary: "Exchange practical insights and modern accommodation practices.",
    iconName: "bookOpen",
  },
  {
    id: "com-5",
    title: "Events & award programmes",
    summary: "Celebrate milestones, hospitality excellence, and community growth.",
    iconName: "award",
  },
  {
    id: "com-6",
    title: "Community announcements",
    summary: "Stay informed with timely association updates and notices.",
    iconName: "megaphone",
  },
  {
    id: "com-7",
    title: "Professional connections",
    summary: "Reach peers, advisors, and ecosystem partners under one roof.",
    iconName: "calendar",
  },
];

export const WELFARE_ITEMS: ShowcaseItem[] = [
  {
    id: "wel-1",
    title: "Legal assistance",
    summary: "Access structured pathways to explore legal guidance for PG operations.",
    iconName: "scale",
  },
  {
    id: "wel-2",
    title: "Auditor & accounting assistance",
    summary: "Connect with accounting and compliance support resources.",
    iconName: "calculator",
  },
  {
    id: "wel-3",
    title: "Professional consultation",
    summary: "Seek informed perspectives on property, staffing, and governance topics.",
    iconName: "messageSquare",
  },
  {
    id: "wel-4",
    title: "Business guidance",
    summary: "Learn practical approaches to strengthen and grow PG operations.",
    iconName: "compass",
  },
  {
    id: "wel-5",
    title: "Association support",
    summary: "Collective voice and shared representation for participating owners.",
    iconName: "shieldCheck",
  },
  {
    id: "wel-6",
    title: "PG owner welfare initiatives",
    summary: "Community-minded programmes centered on owner well-being and resilience.",
    iconName: "heartHandshake",
  },
  {
    id: "wel-7",
    title: "Centralised information & assistance",
    summary: "One organized reference point for essential guidelines and updates.",
    iconName: "layers",
  },
];

export const LIFESTYLE_ITEMS: ShowcaseItem[] = [
  {
    id: "lif-1",
    title: "Entertainment opportunities",
    summary: "Engaging activities and shared moments that enrich PG living.",
    iconName: "tv",
  },
  {
    id: "lif-2",
    title: "News & information",
    summary: "Curated updates and practical reads for residents and owners.",
    iconName: "newspaper",
  },
  {
    id: "lif-3",
    title: "Wellness initiatives",
    summary: "Thoughtful programmes supporting healthier daily routines.",
    iconName: "sparkles",
  },
  {
    id: "lif-4",
    title: "Refreshments & lifestyle facilities",
    summary: "Welcoming communal touches designed for everyday comfort.",
    iconName: "coffee",
  },
  {
    id: "lif-5",
    title: "PG gym & fitness facilities",
    summary: "Active living spaces promoting balance and regular fitness.",
    iconName: "dumbbell",
  },
  {
    id: "lif-6",
    title: "Community activities",
    summary: "Gatherings and celebrations that bring residents together.",
    iconName: "partyPopper",
  },
];

export const MEMBERSHIP_PILLARS: MembershipPillar[] = [
  {
    id: "mem-setup",
    category: "Onboarding Contribution",
    title: "Installation / Registration",
    chargeType: "One-time onboarding — Amount on confirmation",
    description:
      "Covers initial property onboarding, ecosystem setup, and PG owner membership registration.",
    highlights: [
      "PG owner membership onboarding",
      "Ecosystem profile & property setup",
      "Guided orientation to platform tools",
    ],
  },
  {
    id: "mem-subscription",
    category: "Platform Access",
    title: "Monthly Subscription",
    chargeType: "Platform charge — Amount on confirmation",
    description:
      "Ongoing access to the Kings & Queens digital platform capabilities for managing PG operations and resident experience.",
    highlights: [
      "Owner & resident experience tools",
      "Operations, wallet & communication modules",
      "Ongoing platform updates & support",
    ],
    emphasis: "primary",
  },
  {
    id: "mem-association",
    category: "Community & Welfare",
    title: "Association Contribution",
    chargeType: "Association charge — Separate from subscription",
    description:
      "Dedicated contribution supporting the PG owner association, networking events, and welfare initiatives.",
    highlights: [
      "Community meetings & knowledge sharing",
      "Events, awards & owner networking",
      "Association & professional support access",
    ],
  },
];

export const FOOTER_QUICK_LINKS: FooterLinkItem[] = [
  { label: "Home", href: "/#home" },
  { label: "Explore PGs", href: "/#explore" },
  { label: "For PG Owners", href: "/#owners" },
  { label: "Customer Experience", href: "/#customer" },
  { label: "Community", href: "/#community" },
  { label: "Membership", href: "/#membership" },
  { label: "Contact", href: "/#contact" },
];

export const FOOTER_PLATFORM_LINKS: FooterLinkItem[] = [
  { label: "PG Marketplace", href: "/#ecosystem" },
  { label: "Employee Management", href: "/#ecosystem" },
  { label: "Vendor Management", href: "/#ecosystem" },
  { label: "PG Operations", href: "/#operations" },
  { label: "Smart Wallet", href: "/#wallet" },
  { label: "Customer Services", href: "/#customer" },
];

export const FOOTER_SUPPORT_LINKS: FooterLinkItem[] = [
  { label: "Contact Us", href: "/#contact" },
  { label: "Help and Support", href: "/#contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/terms" },
];
