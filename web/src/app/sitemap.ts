import type { MetadataRoute } from "next";
import { fixtures } from "@/content/fixtures";
import { env } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/newsletter",
    "/methodology",
    "/affiliate-disclosure",
    "/editorial-policy",
    "/sponsorship-policy",
    "/corrections",
    "/privacy",
    "/terms",
  ];

  const dynamic = [
    ...fixtures.reviews.map((r) => `/reviews/${r.slug}`),
    ...fixtures.bestLists.map((r) => `/best/${r.slug}`),
    ...fixtures.comparisons.map((r) => `/comparisons/${r.slug}`),
    ...fixtures.categories.map((r) => `/categories/${r.slug}`),
    ...fixtures.alternatives.map((r) => `/alternatives/${r.slug}`),
    ...fixtures.tutorials.map((r) => `/tutorials/${r.slug}`),
  ];

  return [...staticRoutes, ...dynamic].map((path) => ({
    url: `${env.appUrl}${path}`,
    lastModified: new Date("2026-07-31"),
  }));
}
