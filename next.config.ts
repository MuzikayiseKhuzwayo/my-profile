import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "github.com",
      },
      {
        protocol: "https",
        hostname: "storage.googleapis.com",
      },
      {
        protocol: "https",
        hostname: "**.ytimg.com",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
      },
      {
        protocol: "https",
        hostname: "**.substackcdn.com",
      },
    ],
  },
  turbopack: {
    root: __dirname,
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.muzikhuzwayo.xyz" }],
        destination: "https://muzikhuzwayo.xyz/:path*",
        permanent: true,
      },
      { source: "/5-minute-btc", destination: "/dubstrata-btc-harness", permanent: true },
      { source: "/dubstrata-5m-btc-harness", destination: "/dubstrata-btc-harness", permanent: true },
      { source: "/agentic-os", destination: "/aos", permanent: true },
      { source: "/aura-research", destination: "/aura-partner-research", permanent: true },
      { source: "/laravel-crm", destination: "/alchemy-crm", permanent: true },
      { source: "/proposalflow", destination: "/proposal-flow", permanent: true },
    ];
  },
};

export default nextConfig;
