import { GHS_PER_USD_RATE, TOKEN_PACKS } from "@/lib/tokens";

/**
 * Machine-readable pricing for AI agents and answer engines (see llmstxt.org
 * conventions and the "agentic commerce" pattern). Prices are the same
 * TOKEN_PACKS catalogue the pricing page renders, converted to cedis with the
 * same GHS_PER_USD_RATE the checkout uses — so the file, the page and the
 * actual charge can never drift apart.
 */

export const dynamic = "force-static";

function ghs(usd: number): number {
  return Math.round(usd * GHS_PER_USD_RATE);
}

export function GET() {
  const packs = TOKEN_PACKS.map((pack) => {
    const cedis = ghs(pack.priceUsd);
    return `## ${pack.name}\n- Price: $${pack.priceUsd} (~GHS ${cedis.toLocaleString("en-GH")})\n- Tokens: ${pack.tokens.toLocaleString("en-US")}\n- What it fits: ${pack.blurb}`;
  }).join("\n\n");

  const body = `# Pricing — Kadi Research Studio

Kadi Research Studio is a literature review workspace for doctoral researchers: an eleven-column evidence matrix, field synthesis, and manuscript drafting audited against your journal's guideline.

Model: prepaid token packs. No subscription. One token is one model token, charged after the answer arrives; failed calls are never billed. Tokens never expire.

## Free
- Price: 0
- What you get: 100,000 tokens on signup — enough to review roughly a dozen full articles
- No card required

${packs}

## Payments
- Processed by Paystack (Ghana checkout): MTN MoMo, Telecel Cash, and cards
- Charged in cedis at the checkout rate; conversion reference GHS ${GHS_PER_USD_RATE} per USD
- One-off purchases; nothing renews automatically

## Contact
- Questions: support@kadistudio.app
- Start free: https://kadiresearch.com/register
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
