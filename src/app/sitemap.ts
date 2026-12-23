import type { MetadataRoute } from "next";

const BASE_URL = "https://muzikhuzwayo.xyz";

const ROUTES: { path: string; priority: number; lastModified: string }[] = [
  { path: "", priority: 1, lastModified: "2026-12-23" },
  { path: "/about", priority: 0.9, lastModified: "2026-12-03" },
  { path: "/research", priority: 0.85, lastModified: "2026-12-20" },
  { path: "/research/point-in-time-causal-alt-data", priority: 0.8, lastModified: "2026-12-20" },
  { path: "/advisory", priority: 0.8, lastModified: "2026-12-23" },
  { path: "/projects", priority: 0.8, lastModified: "2026-12-23" },
  { path: "/projects/simulacra-uat", priority: 0.8, lastModified: "2026-12-23" },
  { path: "/ventures", priority: 0.8, lastModified: "2026-12-20" },
  { path: "/watch", priority: 0.7, lastModified: "2026-11-27" },
  { path: "/simulacra-uat", priority: 0.7, lastModified: "2026-12-21" },
  { path: "/dubstrata-btc-harness", priority: 0.7, lastModified: "2026-11-29" },
  { path: "/strata", priority: 0.7, lastModified: "2026-11-29" },
  { path: "/aos", priority: 0.6, lastModified: "2026-11-29" },
  { path: "/meta-marker", priority: 0.6, lastModified: "2026-11-29" },
  { path: "/aura-partner-research", priority: 0.6, lastModified: "2026-11-29" },
  { path: "/media-magic", priority: 0.6, lastModified: "2026-11-29" },
  { path: "/proposal-flow", priority: 0.6, lastModified: "2026-11-29" },
  { path: "/alchemy-crm", priority: 0.6, lastModified: "2026-11-29" },
  { path: "/privacy", priority: 0.3, lastModified: "2026-11-26" },
  { path: "/terms", priority: 0.3, lastModified: "2026-11-26" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map(({ path, priority, lastModified }) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
  }));
}
