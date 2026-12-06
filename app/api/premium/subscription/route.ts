// POST /api/premium/subscription — GitaTalk Premium ₹499/month +
// AutoPay (SANNI decision 2026-12-05: Premium MONTHLY hai —
// ₹499/month FINAL. ₹49/week AB NAHI.)
//
// Flow: logged-in user → Razorpay POST /v1/subscriptions (plan_id
// env var RAZORPAY_PREMIUM_PLAN_ID se, kabhi hardcode nahi) → DB me
// `pending` row (status 'created') → Razorpay ka auth URL (short_url)
// wapas → user wahan OTP se mandate authorize karta hai → webhook
// (`subscription.authenticated/activated/charged`) Premium deta hai.
//
// TEST MODE ONLY: keys env se aate hain; is code me koi live charge
// nahi hota. plan_id abhi SANNI ne nahi diya — jab tak env var set
// nahi hota, ye route 503 deta hai (UI "jald aa raha hai" dikhata
// hai). total_count = 12 (12 mahine = 1 saal) — plan ka suggestion;
// SANNI confirm karenge (PR body me flag hai).
//
// Wallet se bilkul alag: isse wallet balance nahi badhta, koi bonus
// nahi, wallet AutoPay (packs ₹11/21/51/101/121/151, cap ₹500/month)
// ko chheda nahi gaya. Gurudakshina isme kabhi nahi kat-ti.
import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import { getUser } from "@/auth";
import { db } from "@/index";
import { users, premiumSubscriptions } from "@/schema";
import { eq, desc } from "drizzle-orm";
import {
  PREMIUM_SUBSCRIPTION_TOTAL_COUNT,
  PREMIUM_AUTH_LINK_VALID_DAYS,
  PREMIUM_MONTHLY_PRICE_PAISE,
  PREMIUM_MONTHLY_PRICE_RUPEES,
  DUPLICATE_BLOCKING_STATUSES,
  isPremiumActive,
} from "@/lib/premium-subscription";
import { ensurePremiumSubscriptionsTable } from "@/lib/premium-sync";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function getRazorpay() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) return null;
  return new Razorpay({ key_id: keyId, key_secret: keySecret });
}

// GET — user ki current Premium subscription status (wallet page ke
// ₹499 card ke liye). Login zaroori. Kabhi 500 nahi — status na mile
// to "no subscription" jawab deta hai.
export async function GET() {
  try {
    const user = await getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const planConfigured = !!process.env.RAZORPAY_PREMIUM_PLAN_ID;

    let sub: typeof premiumSubscriptions.$inferSelect | null = null;
    try {
      const rows = await db
        .select()
        .from(premiumSubscriptions)
        .where(eq(premiumSubscriptions.userId, user.id))
        .orderBy(desc(premiumSubscriptions.createdAt))
        .limit(1);
      sub = rows[0] ?? null;
    } catch {
      // Table abhi bani nahi (migration apply nahi hui) — iska matlab
      // subscription hai hi nahi, 500 karke UI todna nahi hai.
      sub = null;
    }

    const fresh = await db
      .select({ premiumUntil: users.premiumUntil })
      .from(users)
      .where(eq(users.id, user.id))
      .limit(1);
    const premiumUntil = fresh[0]?.premiumUntil ?? user.premiumUntil ?? null;

    return NextResponse.json({
      planConfigured,
      priceRupees: PREMIUM_MONTHLY_PRICE_RUPEES,
      pricePaise: PREMIUM_MONTHLY_PRICE_PAISE,
      hasSubscription: !!sub,
      status: sub?.status ?? null,
      subscriptionId: sub?.razorpaySubscriptionId ?? null,
      shortUrl: sub?.shortUrl ?? null,
      currentPeriodEnd: sub?.currentPeriodEnd
        ? sub.currentPeriodEnd.toISOString()
        : null,
      cancelAtCycleEnd: sub?.cancelAtCycleEnd ?? false,
      premiumUntil: premiumUntil ? premiumUntil.toISOString() : null,
      isPremiumActive: isPremiumActive(premiumUntil),
    });
  } catch (error: any) {
    console.error("[premium] status error:", error?.message);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

// POST — naya ₹499/month subscription banao, auth URL wapas do.
export async function POST() {
  try {
    const user = await getUser();
    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized. Please login again." },
        { status: 401 }
      );
    }

    // plan_id SANNI ne abhi nahi diya — hardcode karna mana hai.
    // Env var set hote hi ye route kaam karne lagega.
    const planId = process.env.RAZORPAY_PREMIUM_PLAN_ID;
    if (!planId) {
      return NextResponse.json(
        {
          error: "PREMIUM_PLAN_NOT_CONFIGURED",
          message: "Premium plan abhi configure nahi hua hai. Jaldi aa raha hai.",
        },
        { status: 503 }
      );
    }

    const razorpay = getRazorpay();
    if (!razorpay) {
      return NextResponse.json(
        { error: "Payment gateway config missing." },
        { status: 500 }
      );
    }

    // Table bootstrap (same statement as drizzle/0006).
    const ready = await ensurePremiumSubscriptionsTable();
    if (!ready) {
      return NextResponse.json(
        { error: "Database error. Please try again later." },
        { status: 500 }
      );
    }

    // Duplicate mandate roko: ek user ka ek active subscription hi
    // ho sakta hai. Pehle se active/pending/halted hai to naya mat
    // banao — purane ka auth URL wapas do (user wahi authorize kare).
    const existing = await db
      .select()
      .from(premiumSubscriptions)
      .where(eq(premiumSubscriptions.userId, user.id))
      .orderBy(desc(premiumSubscriptions.createdAt))
      .limit(1);
    const current = existing[0];
    if (
      current &&
      (DUPLICATE_BLOCKING_STATUSES as string[]).includes(current.status)
    ) {
      return NextResponse.json({
        alreadyExists: true,
        subscriptionId: current.razorpaySubscriptionId,
        shortUrl: current.shortUrl,
        status: current.status,
      });
    }

    // Razorpay subscription banao. `notes.userId` se webhook me user
    // ki pehchan hoti hai. `customer_notify: 1` — Razorpay khud 24h
    // pre-debit notification bhejta hai (RBI §6). `expire_by` — auth
    // link 7 din me expire ho jayega, taaki purana link hamesha ke
    // liye khula na rahe.
    let subscription;
    try {
      subscription = await razorpay.subscriptions.create({
        plan_id: planId,
        total_count: PREMIUM_SUBSCRIPTION_TOTAL_COUNT,
        quantity: 1,
        customer_notify: 1,
        expire_by: Math.floor(Date.now() / 1000) +
          PREMIUM_AUTH_LINK_VALID_DAYS * 24 * 60 * 60,
        notes: { userId: user.id, product: "gitatalk-premium-499" },
      });
    } catch (razorpayError: any) {
      console.error("[premium] Razorpay create failed:", razorpayError);
      return NextResponse.json(
        {
          error: "Razorpay API failed.",
          details:
            razorpayError?.error?.description || razorpayError.message,
        },
        { status: 502 }
      );
    }

    // DB me `created` row save karo — webhook aane se pehle row honi
    // chahiye, taaki user mil jaye. (User ko short_url tabhi milta
    // hai jab row save ho jaye, isliye webhook row se pehle nahi aa
    // sakta.)
    try {
      await db.insert(premiumSubscriptions).values({
        userId: user.id,
        razorpaySubscriptionId: subscription.id,
        razorpayPlanId: planId,
        status: "created",
        shortUrl: subscription.short_url ?? null,
      });
    } catch (dbError: any) {
      // Razorpay par subscription ban gaya, DB me save nahi hua —
      // orphan subscription. Paisa abhi kata nahi hai (mandate
      // authorize nahi hua), lekin support ko subscriptionId chahiye
      // taaki reconcile/cancel kar sake.
      console.error(
        "[premium] DB insert failed after Razorpay create:",
        dbError?.message,
        "razorpaySubscriptionId:",
        subscription.id
      );
      return NextResponse.json(
        {
          error: "Database error. Please contact support.",
          subscriptionId: subscription.id,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      subscriptionId: subscription.id,
      shortUrl: subscription.short_url,
      status: subscription.status,
      priceRupees: PREMIUM_MONTHLY_PRICE_RUPEES,
      totalCount: PREMIUM_SUBSCRIPTION_TOTAL_COUNT,
    });
  } catch (error: any) {
    console.error("[premium] create error:", error?.message);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
