import { serveShowcase } from "@/lib/showcase";

export async function GET() {
  return serveShowcase({
    file: "strata.html",
    slug: "strata",
    name: "Strata",
    description:
      "Multi-agent macro and geopolitical risk desk built by Muzi Khuzwayo using FastAPI, causal graphs, and Dubstrata MCP.",
    applicationCategory: "DeveloperApplication",
    codeRepository: "https://github.com/MuzikayiseKhuzwayo/dubstrata-investigation",
  });
}
