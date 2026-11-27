import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://muzikhuzwayo.xyz/sitemap.xml",
    host: "https://muzikhuzwayo.xyz",
  };
}
