import { serveShowcase } from "@/lib/showcase";

export async function GET() {
  return serveShowcase({
    file: "alchemy-crm.html",
    slug: "alchemy-crm",
    name: "Alchemy CRM",
    description:
      "Self-hosted Laravel and Livewire sales pipeline, deal kanban, and visitor live chat package built by Muzi Khuzwayo.",
    applicationCategory: "BusinessApplication",
    codeRepository: "https://github.com/MuzikayiseKhuzwayo/crm",
  });
}
