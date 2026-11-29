import { serveShowcase } from "@/lib/showcase";

export async function GET() {
  return serveShowcase({
    file: "dubstrata-btc-harness.html",
    slug: "dubstrata-btc-harness",
    name: "5-Minute BTC Harness",
    description:
      "Zero-lookahead trading and backtesting engine for 5-minute Bitcoin contracts on Polymarket and Kalshi built by Muzi Khuzwayo.",
    applicationCategory: "FinanceApplication",
    codeRepository: "https://github.com/MuzikayiseKhuzwayo/prediction-market-analysis",
  });
}
