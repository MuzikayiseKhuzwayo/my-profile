import { serveShowcase } from "@/lib/showcase";

export async function GET() {
  return serveShowcase({
    file: "aos.html",
    slug: "aos",
    name: "Agentic OS (AOS)",
    description:
      "Experimental local LLM operating system powered by Gemma, vector semantic file search, and streaming generative UI built by Muzi Khuzwayo.",
    applicationCategory: "DeveloperApplication",
    codeRepository: "https://github.com/MuzikayiseKhuzwayo/gemma4good",
  });
}
