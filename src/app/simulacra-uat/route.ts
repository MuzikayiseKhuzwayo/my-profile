import { serveShowcase } from "@/lib/showcase";

export async function GET() {
  return serveShowcase({
    file: "simulacra-uat.html",
    slug: "simulacra-uat",
    name: "Simulacra UAT",
    description:
      "Persona-driven Playwright browser testing agents built by Muzi Khuzwayo to explore web apps, surface UX friction, and score usability before release.",
    applicationCategory: "DeveloperApplication",
    codeRepository: "https://github.com/MuzikayiseKhuzwayo/simulacra-uat-tester",
  });
}
