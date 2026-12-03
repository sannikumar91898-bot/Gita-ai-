// app/api/wallet/play-verify/route.ts
//
// Verifies a Google Play Billing purchase (from the Android app) and
// credits the wallet — the Play equivalent of app/api/payment/verify
// (Razorpay). Razorpay code is untouched; this route is only used
// inside the app (lib/play-billing.ts).
//
// Flow:
//  1. App buys a consumable product (dakshina_11 ... dakshina_151) and
//     sends { productId, purchaseToken } here.
//  2. We ask the Google Play Developer API (androidpublisher) whether
//     that token is a real, purchased, not-yet-consumed purchase of
//     this package + product, for the right amount.
//  3. If yes, we record it in `payments` (orderId = "play:<token>")
//     and credit the wallet with the SAME rule as Razorpay
//     (₹51+ packs get 10% extra — lib/wallet-history.ts: creditedPaise).
//  4. The app only consumes the purchase AFTER this returns success,
//     so a failed verify never loses money: the purchase stays
//     unconsumed and is recovered next time the wallet opens.
//
// Setup still needed (SANNI, before launch):
//  - Play Console -> Setup -> API access -> create/link a Google Cloud
//    project, enable the Android Publisher API, create a service
//    account with "View financial data / manage orders" permission,
//    download its JSON key.
//  - Set env var GOOGLE_PLAY_SERVICE_ACCOUNT_JSON to the whole JSON
//    (one line) in Vercel. Until then this route returns 503 and the
//    app shows "Play Billing setup pending" — no silent failure.
//  - Create the 6 products in Play Console (lib/play-products.ts).
import { NextResponse } from "next/server";
import { google } from "googleapis";
import { db } from "@/index";
import { users, payments } from "@/schema";
import { eq, sql, and } from "drizzle-orm";
import { getUser } from "@/auth";
import { amountFromProductId } from "@/lib/play-products";
import { creditedPaise } from "@/lib/wallet-history";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PACKAGE_NAME = "in.gitatalk.app";

function getPlayClient() {
  const raw = process.env.GOOGLE_PLAY_SERVICE_ACCOUNT_JSON;
  if (!raw) return null;
  try {
    const credentials = JSON.parse(raw);
    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ["https://www.googleapis.com/auth/androidpublisher"],
    });
    return google.androidpublisher({ version: "v3", auth });
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  try {
    const user = await getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { productId, purchaseToken } = await req.json();
    if (!productId || !purchaseToken) {
      return NextResponse.json(
        { error: "Missing productId or purchaseToken" },
        { status: 400 }
      );
    }

    // 1. Product must be one of our packs (prevents fake product ids).
    const amountRupees = amountFromProductId(productId);
    if (!amountRupees) {
      return NextResponse.json({ error: "Unknown product" }, { status: 400 });
    }
    const amountPaise = amountRupees * 100;

    // 2. Idempotency: same purchase token credited only once.
    const orderId = `play:${purchaseToken}`;
    const existing = await db
      .select()
      .from(payments)
      .where(eq(payments.orderId, orderId))
      .limit(1);
    if (existing[0]?.status === "paid") {
      return NextResponse.json({
        success: true,
        message: "Already processed.",
        addedAmount: creditedPaise(existing[0].amountPaise) / 100,
      });
    }

    // 3. Google Play Developer API check.
    const play = getPlayClient();
    if (!play) {
      return NextResponse.json(
        {
          error:
            "Play Billing is not configured yet (service account missing). Please try again later.",
        },
        { status: 503 }
      );
    }

    let purchase: any;
    try {
      const res = await play.purchases.products.get({
        packageName: PACKAGE_NAME,
        productId,
        token: purchaseToken,
      });
      purchase = res.data;
    } catch (e: any) {
      console.error("Play verify API error:", e?.message);
      return NextResponse.json(
        { error: "Could not verify with Google Play. Please try again." },
        { status: 502 }
      );
    }

    // purchaseState: 0 = purchased, 1 = canceled.
    if (purchase.purchaseState !== 0) {
      return NextResponse.json(
        { error: "Purchase is not completed (canceled/pending)." },
        { status: 400 }
      );
    }
    // consumptionState: 0 = not consumed, 1 = consumed.
    // (We consume only after crediting, so a legit fresh purchase is 0.
    // If it is already 1 but we never recorded it, crediting is still
    // safe because orderId is unique — the tx below will not double-pay.)
    if (purchase.consumptionState === 1 && !existing[0]) {
      return NextResponse.json(
        { error: "This purchase was already used." },
        { status: 400 }
      );
    }

    // 4. Record + credit atomically (same as Razorpay verify).
    const finalAmountToAdd = creditedPaise(amountPaise);
    try {
      await db.transaction(async (tx) => {
        if (existing[0]) {
          const updated = await tx
            .update(payments)
            .set({ status: "paid", paidAt: new Date() })
            .where(
              and(
                eq(payments.id, existing[0].id),
                eq(payments.status, "created")
              )
            )
            .returning();
          if (updated.length === 0) throw new Error("PAYMENT_ALREADY_PROCESSED");
        } else {
          await tx.insert(payments).values({
            userId: user.id,
            orderId,
            paymentId: purchaseToken,
            amountPaise,
            currency: "INR",
            status: "paid",
            paidAt: new Date(),
          });
        }
        await tx
          .update(users)
          .set({
            walletBalancePaise: sql`${users.walletBalancePaise} + ${finalAmountToAdd}`,
          })
          .where(eq(users.id, user.id));
      });
    } catch (e: any) {
      if (e?.message === "PAYMENT_ALREADY_PROCESSED") {
        return NextResponse.json({
          success: true,
          message: "Already processed.",
          addedAmount: finalAmountToAdd / 100,
        });
      }
      throw e;
    }

    return NextResponse.json({
      success: true,
      message: "Payment verified. Wallet updated.",
      addedAmount: finalAmountToAdd / 100,
    });
  } catch (error: any) {
    console.error("Play Verify Error:", error?.message);
    return NextResponse.json(
      { error: "Verification failed. Please contact support." },
      { status: 500 }
    );
  }
}
