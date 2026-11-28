import type { MetadataRoute } from "next";

import { SITE_LAST_MODIFIED, SITE_URL } from "@/config/site";

const INDEXABLE_ROUTES = [
  "/",
  "/about",
  "/projects",
  "/resume",
  "/certifications",
  "/activities",
  "/contact",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return INDEXABLE_ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority:
      route === "/" ? 1 : route === "/projects" ? 0.9 : route === "/contact" ? 0.7 : 0.8,
  }));
}
