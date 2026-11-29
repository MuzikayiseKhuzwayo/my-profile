import { serveShowcase } from "@/lib/showcase";

export async function GET() {
  return serveShowcase({
    file: "meta-marker.html",
    slug: "meta-marker",
    name: "Meta-Marker",
    description:
      "Real-time market regime detector and indicator scoring engine wired into MetaTrader 5 built by Muzi Khuzwayo.",
    applicationCategory: "FinanceApplication",
    codeRepository: "https://github.com/MuzikayiseKhuzwayo/meta-marker",
  });
}
