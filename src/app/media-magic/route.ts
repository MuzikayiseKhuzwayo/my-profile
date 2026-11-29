import { serveShowcase } from "@/lib/showcase";

export async function GET() {
  return serveShowcase({
    file: "media-magic.html",
    slug: "media-magic",
    name: "Media Magic (Mina)",
    description:
      "Programmable Python and FFmpeg pipeline for automated silence cuts, captions, and slide-deck overlays built by Muzi Khuzwayo.",
    applicationCategory: "MultimediaApplication",
    codeRepository: "https://github.com/MuzikayiseKhuzwayo/mina-ai",
  });
}
