import { serveShowcase } from "@/lib/showcase";

export async function GET() {
  return serveShowcase({
    file: "proposal-flow.html",
    slug: "proposal-flow",
    name: "ProposalFlow",
    description:
      "Client brief extraction, structured proposal drafting, and built-in paced video teleprompter built by Muzi Khuzwayo.",
    applicationCategory: "BusinessApplication",
    codeRepository: "https://github.com/MuzikayiseKhuzwayo/upwork-proposal-gen",
  });
}
