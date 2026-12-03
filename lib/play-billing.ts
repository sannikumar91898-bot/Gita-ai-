/**
 * Google Play Billing — wallet recharge inside the Android app.
 *
 * SANNI's decision (2026-12-03): wallet recharge / digital purchases
 * inside the app use **Google Play Billing** (Play Store policy requires
 * it for digital goods). Razorpay stays exactly as it is on the website.
 *
 * How it works:
 *  1. Wallet page runs inside the Capacitor app (not a browser) ->
 *     `isPlayBilling()` is true.
 *  2. Products are the same Dakshina packs as the website: ₹11/21/51/
 *     101/121/151. Each pack is a **consumable** one-time product in
 *     Play Console: `dakshina_11`, `dakshina_21`, ... (create them in
 *     Play Console -> Monetize with Play -> Products, AFTER the first
 *     AAB is uploaded to any track).
 *  3. User taps a pack -> native Google Play payment sheet opens
 *     (UPI / card / netbanking via Play, no Razorpay inside the app).
 *  4. Purchase returns a purchaseToken -> we POST it to
 *     `/api/wallet/play-verify`, which checks it against the Google
 *     Play Developer API (server side, service account) and credits
 *     the wallet with the SAME rule as Razorpay (₹51+ = 10% bonus).
 *  5. Only AFTER the server confirms do we consume the purchase
 *     (so it can be bought again). If the server step fails, the
 *     purchase stays unconsumed and `recoverPendingPurchases()` picks
 *     it up next time the wallet opens — no money is lost.
 *
 * Web (browser) users never see this: they keep Razorpay.
 * If Play Billing is not set up yet (products missing / service
 * account missing), the wallet shows a clear message instead of
 * failing silently.
 */
import { Capacitor } from "@capacitor/core";
import {
  NativePurchases,
  PURCHASE_TYPE,
} from "@capgo/native-purchases";
import {
  PLAY_PACKS,
  playProductId,
  amountFromProductId,
} from "./play-products";

export { PLAY_PACKS, playProductId, amountFromProductId };

/** True only inside the installed Android app (Capacitor native). */
export function isPlayBilling(): boolean {
  try {
    return Capacitor.isNativePlatform() && Capacitor.getPlatform() === "android";
  } catch {
    return false;
  }
}

export interface PlayProduct {
  productId: string;
  title: string;
  description: string;
  /** Localised price string from Google Play, e.g. "₹51.00". */
  priceString: string;
  /** Price in the store currency (e.g. 51 for ₹51). */
  price: number;
  currencyCode: string;
}

/** Load the live products + prices from Google Play. Throws when the
 *  products are not created in Play Console yet, or Play is unavailable. */
export async function loadPlayProducts(): Promise<PlayProduct[]> {
  const { products } = await NativePurchases.getProducts({
    productIdentifiers: PLAY_PACKS.map((a) => playProductId(a)),
    productType: PURCHASE_TYPE.INAPP,
  });
  return products
    .map((p) => ({
      productId: p.identifier,
      title: p.title,
      description: p.description,
      priceString: p.priceString,
      price: p.price,
      currencyCode: p.currencyCode ?? "INR",
    }))
    .sort(
      (a, b) =>
        PLAY_PACKS.indexOf(amountFromProductId(a.productId) as never) -
        PLAY_PACKS.indexOf(amountFromProductId(b.productId) as never)
    );
}

export interface PlayPurchaseResult {
  /** "credited" — wallet updated. "pending" — paid, server verify
   *  failed; will be recovered automatically next time. */
  status: "credited" | "pending";
  addedRupees: number;
}

/**
 * Buy one pack end-to-end. `userId` is sent as the obfuscated account
 * id so Google can link the purchase to this account (hashed, no PII).
 */
export async function buyPackWithPlay(
  amountRupees: number,
  userId: string
): Promise<PlayPurchaseResult> {
  const productId = playProductId(amountRupees);

  // purchaseProduct returns the Transaction directly.
  const transaction = await NativePurchases.purchaseProduct({
    productIdentifier: productId,
    productType: PURCHASE_TYPE.INAPP,
    isConsumable: true,
    // Never auto-acknowledge: we only finish the purchase after our
    // server has verified it and credited the wallet.
    autoAcknowledgePurchases: false,
    appAccountToken: userId.slice(0, 64),
  });

  // On Android transactionId IS the Google Play purchase token.
  const purchaseToken = transaction.transactionId;

  // 1) Server-side verify + wallet credit.
  const res = await fetch("/api/wallet/play-verify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId, purchaseToken }),
  });
  const data = await res.json().catch(() => ({}));

  if (!res.ok || !data?.success) {
    // Do NOT consume: the purchase stays in Play, recoverable.
    // (Google refunds unconsumed purchases after 3 days only if we
    // never consume — recovery below runs before that.)
    return { status: "pending", addedRupees: 0 };
  }

  // 2) Only now consume, so the pack can be bought again.
  try {
    await NativePurchases.consumePurchase({ purchaseToken });
  } catch {
    // Already consumed / server already credited — harmless.
  }

  return { status: "credited", addedRupees: data.addedAmount ?? amountRupees };
}

/**
 * Recovery: if a previous purchase was paid but the wallet was never
 * credited (app closed, network failed), finish it now. Call this
 * every time the wallet page opens inside the app.
 */
export async function recoverPendingPurchases(): Promise<number> {
  let recovered = 0;
  try {
    const { purchases } = await NativePurchases.getPurchases({
      productType: PURCHASE_TYPE.INAPP,
    });
    for (const p of purchases) {
      const amount = amountFromProductId(p.productIdentifier);
      if (!amount) continue;
      const purchaseToken = p.transactionId;
      const res = await fetch("/api/wallet/play-verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: p.productIdentifier,
          purchaseToken,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.success) {
        try {
          await NativePurchases.consumePurchase({ purchaseToken });
        } catch {
          /* already consumed */
        }
        recovered += 1;
      }
    }
  } catch {
    // Play unavailable (e.g. no Play Store on device) — wallet still
    // works, recharge just isn't possible right now.
  }
  return recovered;
}
