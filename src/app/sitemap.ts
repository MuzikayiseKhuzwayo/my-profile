import type { MetadataRoute } from "next";

const BASE_URL = "https://muzikhuzwayo.xyz";

const ROUTES: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/about", priority: 0.9 },
  { path: "/projects", priority: 0.8 },
  { path: "/ventures", priority: 0.8 },
  { path: "/watch", priority: 0.7 },
  { path: "/strata", priority: 0.6 },
  { path: "/dubstrata-btc-harness", priority: 0.6 },
  { path: "/simulacra-uat", priority: 0.6 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map(({ path, priority }) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
  }));
}
