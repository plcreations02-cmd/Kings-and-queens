export const SITE_URL = "https://kingsandqueens.tech";
export const SITE_NAME = "Kings & Queens";
export const SITE_TITLE = "Kings & Queens — Find Your Perfect PG";
export const SITE_DESCRIPTION =
  "Discover comfortable PG accommodation and experience smarter, simpler PG living with Kings & Queens.";

export const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Kings & Queens — Find Your Perfect PG",
} as const;

export const SITE_LAST_MODIFIED = "2026-12-31";

export const INDEXABLE_ROUTES = [
  { path: "/", changeFrequency: "weekly" as const, priority: 1 },
  { path: "/privacy-policy", changeFrequency: "yearly" as const, priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly" as const, priority: 0.3 },
] as const;
