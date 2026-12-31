import type { MetadataRoute } from "next";
import {
  INDEXABLE_ROUTES,
  SITE_LAST_MODIFIED,
  SITE_URL,
} from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return INDEXABLE_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
