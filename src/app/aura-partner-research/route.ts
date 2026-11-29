import { serveShowcase } from "@/lib/showcase";

export async function GET() {
  return serveShowcase({
    file: "aura-partner-research.html",
    slug: "aura-partner-research",
    name: "Aura Partner Research",
    description:
      "Local GitHub developer discovery and IMAP outreach draft cockpit powered by Gemini and FastAPI built by Muzi Khuzwayo.",
    applicationCategory: "BusinessApplication",
    codeRepository: "https://github.com/MuzikayiseKhuzwayo/aura-research",
  });
}
