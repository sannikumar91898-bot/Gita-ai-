// POST /api/premium/subscription/reconcile — Daily reconcile
// (Step 6). Razorpay status vs DB status match karo, taaki webhook
// miss ho gaya ho to bhi Premium sahi rahe.
//
// Auth: Vercel Cron `Authorization: Bearer $CRON_SECRET` bhejta hai
// (vercel.json me daily 03:00 IST schedule hai). CRON_SECRET env
// var set hona chahiye — bina iske route 503 deta hai. Ye route
// login se nahi khulta (poori table sync karta hai, ek user ka nahi).
//
// Har active-ish subscription ko Razorpay se fetch karke wahi sync
// lagta hai jo webhook lagata hai (lib/premium-sync.ts) — active →
// grant, halted → revoke, cancelled/completed/expired → clamp to
// period end. TEST MODE ONLY jab tak live keys set na hon.
import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import { db } from "@/index";
import { premiumSubscriptions } from "@/schema";
import { inArray } from "drizzle-orm";
import {
  RECONCILE_STATUSES,
  isSubscriptionStatus,
} from "@/lib/premium-subscription";
import {
  ensurePremiumSubscriptionsTable,
  syncSubscriptionFromRazorpay,
} from "@/lib/premium-sync";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const cronSecret = process.env.CRON_SECRET;
    if (!cronSecret) {
      return NextResponse.json(
        { error: "CRON_SECRET not configured." },
        { status: 503 }
      );
    }
    const auth = req.headers.get("authorization") ?? "";
    if (auth !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) {
      return NextResponse.json(
        { error: "Payment gateway config missing." },
        { status: 500 }
      );
    }

    const ready = await ensurePremiumSubscriptionsTable();
    if (!ready) {
      return NextResponse.json(
        { error: "Database error. Please try again later." },
        { status: 500 }
      );
    }

    const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });

    const rows = await db
      .select()
      .from(premiumSubscriptions)
      .where(inArray(premiumSubscriptions.status, [...RECONCILE_STATUSES]));

    let updated = 0;
    let granted = 0;
    let revoked = 0;
    let clamped = 0;
    const errors: { subscriptionId: string; error: string }[] = [];

    for (const row of rows) {
      try {
        const fresh = await razorpay.subscriptions.fetch(
          row.razorpaySubscriptionId
        );
        if (!isSubscriptionStatus(fresh.status)) {
          errors.push({
            subscriptionId: row.razorpaySubscriptionId,
            error: `unknown Razorpay status: ${fresh.status}`,
          });
          continue;
        }
        const result = await syncSubscriptionFromRazorpay(fresh);
        if (!result.updated) {
          errors.push({
            subscriptionId: row.razorpaySubscriptionId,
            error: result.reason ?? "sync_failed",
          });
          continue;
        }
        updated += 1;
        if (result.premiumAction === "grant") granted += 1;
        if (result.premiumAction === "revoke") revoked += 1;
        if (result.premiumAction === "clamp") clamped += 1;
      } catch (error: any) {
        errors.push({
          subscriptionId: row.razorpaySubscriptionId,
          error: error?.error?.description || error?.message || "fetch_failed",
        });
      }
    }

    return NextResponse.json({
      checked: rows.length,
      updated,
      granted,
      revoked,
      clamped,
      errors,
    });
  } catch (error: any) {
    console.error("[premium] reconcile error:", error?.message);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
