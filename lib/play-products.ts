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
