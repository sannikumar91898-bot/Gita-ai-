/**
 * GitaTalk paywall — single source of truth for the "2 free per tool,
 * 3rd onwards paid" funnel (agreed 2026-12-02).
 *
 * Paid tools (login required, 2 free generations PER TOOL):
 *   kundli, matching, palmistry, face-reading
 * Free without login, no counting:
 *   rashifal / daily horoscope, panchang, ratna / gemstone
 *
 * PRICING — DO NOT CHANGE:
 * The per-generation price stays exactly as before: **₹2 (200 paise)**
 * for every paid tool. ₹11 / ₹21 are NOT per-generation prices —
 * they are the WALLET TOP-UP packs (app/api/payment/create-order/
 * route.ts, ALLOWED_AMOUNTS = [11, 21, 51, 101, 121, 151]).
 * A ₹11 top-up therefore buys about 5 paid generations; a ₹21
 * top-up about 10. SANNI's instruction is to keep the amounts and
 * instead make the experience/value feel worth far more than the
 * ₹11/₹21 paid — do not "fix" the price to ₹11/₹21 per generation.
 *
 * Premium (₹49/week, see entitlement.ts) bypasses this paywall:
 * premium users get unlimited generations for these 4 tools.
 * The 20-second AI-chat trial in entitlement.ts is separate and
 * untouched by this module.
 *
 * Counting is server-side only: the counters live in the users
 * table (freeKundliUsed, matchingCount, freePalmScansUsed,
 * freeFaceScansUsed — already in schema.ts, no migration needed)
 * and are only ever incremented by the API routes, never from a
 * client-supplied value.
 */

export type PaidToolId = "kundli" | "matching" | "palmistry" | "face-reading";

/** Free generations per paid tool, per logged-in user. */
export const FREE_GENERATIONS_PER_TOOL = 2;

/** Price charged from the wallet for the 3rd+ generation, in paise.
 *  Unchanged from before: ₹2 per generation for every paid tool. */
export const TOOL_PRICE_PAISE: Record<PaidToolId, number> = {
  kundli: 200, // ₹2
  matching: 200, // ₹2
  palmistry: 200, // ₹2
  "face-reading": 200, // ₹2
};

export const TOOL_PRICE_RUPEES: Record<PaidToolId, number> = {
  kundli: 2,
  matching: 2,
  palmistry: 2,
  "face-reading": 2,
};

/** Human-readable names for paywall copy. */
export const TOOL_LABELS: Record<PaidToolId, string> = {
  kundli: "Kundli",
  matching: "Kundli Matching",
  palmistry: "Palmistry",
  "face-reading": "Face Reading",
};

/** Tools that are free without login and are never counted. */
export const FREE_TOOLS = ["rashifal", "panchang", "ratna"] as const;

/** Premium (₹49/week) is active when premiumUntil is in the future. */
export function isPremiumActive(
  premiumUntil: Date | string | null | undefined,
  now: Date = new Date(),
): boolean {
  if (!premiumUntil) return false;
  const until = premiumUntil instanceof Date ? premiumUntil : new Date(premiumUntil);
  return !Number.isNaN(until.getTime()) && until.getTime() > now.getTime();
}

/** Free generations left for a tool, given how many were already used. */
export function freeGenerationsLeft(used: number | null | undefined): number {
  return Math.max(0, FREE_GENERATIONS_PER_TOOL - (used ?? 0));
}

/**
 * Badge copy for the UI. Shows "Free 2/2" before the first free
 * generation, "Free 1/2" after one, and "" once the free quota is
 * used up (the paywall takes over then). Premium shows "Unlimited".
 */
export function freeBadgeText(
  freeLeft: number | "unlimited" | null | undefined,
): string {
  if (freeLeft === "unlimited") return "Premium: Unlimited";
  if (freeLeft === null || freeLeft === undefined) return "";
  if (freeLeft <= 0) return "";
  return `Free ${freeLeft}/2`;
}

/** Everything the client needs to render the 3rd-attempt paywall. */
export function paywallInfo(tool: PaidToolId): {
  tool: PaidToolId;
  label: string;
  pricePaise: number;
  priceRupees: number;
  code: "WALLET_RECHARGE_REQUIRED";
  /** Smallest wallet top-up pack (₹11) — buys ~5 paid generations. */
  topUpRupees: number;
} {
  return {
    tool,
    label: TOOL_LABELS[tool],
    pricePaise: TOOL_PRICE_PAISE[tool],
    priceRupees: TOOL_PRICE_RUPEES[tool],
    code: "WALLET_RECHARGE_REQUIRED",
    topUpRupees: 11,
  };
}
