import type { MetadataRoute } from "next";
import { GUIDES } from "@houyat/data/guides";
import { LIVE_VENDORS } from "@houyat/lib/catalog";

const BASE = "https://afterthebeepstudio.ca";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const houyatPages = [
    "/houyat",
    "/houyat/dates",
    "/houyat/directory",
    "/houyat/budget",
    "/houyat/shortlist",
    "/houyat/guides",
    "/houyat/for-vendors",
  ];

  return [
    {
      url: `${BASE}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...houyatPages.map((path) => ({
      url: `${BASE}${path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "/houyat" || path === "/houyat/dates" ? 0.9 : 0.7,
    })),
    ...GUIDES.map((guide) => ({
      url: `${BASE}/houyat/guides/${guide.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...LIVE_VENDORS.map((vendor) => ({
      url: `${BASE}/houyat/vendors/${vendor.id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
