/**
 * Google Play product catalog — shared by the app (lib/play-billing.ts)
 * and the server (app/api/wallet/play-verify/route.ts).
 *
 * No Capacitor / browser imports here, so server routes can import it.
 *
 * Products are consumable one-time products in Play Console:
 * Monetize with Play -> Products -> Create product, one per pack.
 * Product IDs must match exactly, prices in INR.
 */
export const PLAY_PACKS = [11, 21, 51, 101, 121, 151] as const;

/**
 * Guru Dakshina — custom gratitude amounts (SANNI, 2026-12-03): when a
 * prediction comes true / the user's work gets done, they may wish to
 * give a large amount (₹101 / ₹501 / ₹1001 / ₹1100). No ₹151 cap.
 * These are separate Play products (same dakshina_<amount> naming).
 * The website worker is building the Wallet UI for them; the app side
 * is ready: buyPackWithPlay() and /api/wallet/play-verify accept any
 * amount in this list. They are NOT in PLAY_PACKS, so loadPlayProducts()
 * (the 6-pack grid) never breaks when these products don't exist in
 * Play Console yet. Bonus rule is the same as packs: ₹51+ = 10% extra.
 */
export const GURU_DAKSHINA_AMOUNTS = [101, 501, 1001, 1100] as const;

export function playProductId(amountRupees: number): string {
  return `dakshina_${amountRupees}`;
}

/** Returns the pack amount (₹) for a Play product id, or null if unknown. */
export function amountFromProductId(productId: string): number | null {
  const m = /^dakshina_(\d+)$/.exec(productId);
  if (!m) return null;
  const amount = Number(m[1]);
  if ((PLAY_PACKS as readonly number[]).includes(amount)) return amount;
  if ((GURU_DAKSHINA_AMOUNTS as readonly number[]).includes(amount)) {
    return amount;
  }
  return null;
}
