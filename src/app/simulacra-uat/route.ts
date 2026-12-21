import { serveShowcase } from "@/lib/showcase";

export async function GET() {
  return serveShowcase({
    file: "simulacra-uat.html",
    slug: "simulacra-uat",
    name: "Simulacra UAT",
    description:
      "Open-source persona-driven Playwright browser testing agent built by Muzi Khuzwayo using CDP Accessibility Tree snapshots, frustration budgets, optional Ollama/local LLM privacy, and System Usability Scale (SUS) telemetry.",
    applicationCategory: "DeveloperApplication",
    codeRepository: "https://github.com/MuzikayiseKhuzwayo/simulacra-uat-tester",
  });
}
