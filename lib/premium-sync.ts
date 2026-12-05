// lib/premium-sync.ts — Razorpay subscription status → DB + Premium.
// Webhook (app/api/payment/webhook/route.ts) aur daily reconcile
// (app/api/premium/subscription/reconcile/route.ts) DONO isi ek
// function ko call karte hain, taaki Premium grant/revoke ka hisaab
// do jagah alag-alag na ho. Pure hisaab lib/premium-subscription.ts
// me hai; yahan sirf DB likhne ka kaam hai.
//
// Idempotency: grant/clamp/revoke same-value operations hain —
// webhook dobara aaye to premiumUntil wahi rehta hai (wahi pattern
// jo `payment.captured` webhook me status-guard se hai). Razorpay
// webhook payload me koi unique event id nahi hoti, isliye
// `webhook_events` table se dedupe possible nahi hai.
import { eq, sql } from "drizzle-orm";
import { db } from "@/index";
import { users, premiumSubscriptions } from "@/schema";
import {
  isSubscriptionStatus,
  premiumActionForStatus,
  premiumUntilAfterGrant,
  premiumUntilAfterCancel,
  premiumUntilAfterHalt,
  unixSecondsToDate,
  type PremiumAction,
  type PremiumSubscriptionStatus,
} from "./premium-subscription";

const CREATE_TABLE_SQL = sql`CREATE TABLE IF NOT EXISTS public.subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  razorpay_subscription_id TEXT NOT NULL UNIQUE,
  razorpay_plan_id TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'created' CHECK (status IN ('created', 'authenticated', 'active', 'pending', 'halted', 'cancelled', 'completed', 'expired')),
  current_period_start TIMESTAMPTZ,
  current_period_end TIMESTAMPTZ,
  cancel_at_cycle_end BOOLEAN NOT NULL DEFAULT FALSE,
  cancelled_at TIMESTAMPTZ,
  short_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
)`;

// Idempotent bootstrap (same statement as drizzle/0006): Premium works
// right after deploy even if the migration file was not applied by hand
// yet. Returns false only when the DB refuses DDL.
export async function ensurePremiumSubscriptionsTable(): Promise<boolean> {
  try {
    await db.execute(CREATE_TABLE_SQL);
    return true;
  } catch (error: any) {
    console.error("[premium] ensure table failed:", error?.message);
    return false;
  }
}

// Razorpay se aane wali subscription entity ka chhota sa shape —
// webhook ka JSON (`any`) aur SDK ka typed object dono isme fit
// hote hain.
export type RazorpaySubscriptionLike = {
  id: string;
  status: string;
  current_start?: number | null;
  current_end?: number | null;
  ended_at?: number | null;
};

export type SubscriptionSyncResult = {
  updated: boolean;
  reason?: string;
  status?: PremiumSubscriptionStatus;
  premiumAction?: PremiumAction;
  premiumUntil?: Date | null;
};

// Ek Razorpay subscription ko DB row + users.premiumUntil se sync
// karo. Row na mile (jaise dashboard link se bana subscription,
// jiska DB me koi record nahi) to kuch nahi karte — retry se bhi
// user nahi milega, isliye `updated: false` ke saath wapas aate
// hain; caller 200-ignored dega, 404 retry nahi.
export async function syncSubscriptionFromRazorpay(
  sub: RazorpaySubscriptionLike
): Promise<SubscriptionSyncResult> {
  if (!sub || typeof sub.id !== "string" || !sub.id) {
    return { updated: false, reason: "missing_subscription_id" };
  }
  if (!isSubscriptionStatus(sub.status)) {
    return { updated: false, reason: "unknown_status" };
  }
  const status = sub.status;
  const periodStart = unixSecondsToDate(sub.current_start);
  const periodEnd = unixSecondsToDate(sub.current_end);
  const endedAt = unixSecondsToDate(sub.ended_at);
  const premiumAction = premiumActionForStatus(status);

  const rows = await db
    .select()
    .from(premiumSubscriptions)
    .where(eq(premiumSubscriptions.razorpaySubscriptionId, sub.id))
    .limit(1);
  const row = rows[0];
  if (!row) {
    return { updated: false, reason: "unknown_subscription" };
  }

  const userRows = await db
    .select({ premiumUntil: users.premiumUntil })
    .from(users)
    .where(eq(users.id, row.userId))
    .limit(1);
  const currentPremiumUntil = userRows[0]?.premiumUntil ?? null;

  const now = new Date();
  let nextPremiumUntil: Date | null = null;
  if (premiumAction === "grant") {
    nextPremiumUntil = premiumUntilAfterGrant(
      currentPremiumUntil,
      periodEnd,
      now
    );
  } else if (premiumAction === "clamp") {
    nextPremiumUntil = premiumUntilAfterCancel(currentPremiumUntil, periodEnd);
  } else if (premiumAction === "revoke") {
    nextPremiumUntil = premiumUntilAfterHalt(currentPremiumUntil, now);
  }

  // Ek hi transaction me subscription row + premium update — aadha
  // kaam hokar atakna nahi chahiye (paisa kata, Premium na mila —
  // R1 risk — se bachne ke liye).
  await db.transaction(async (tx) => {
    await tx
      .update(premiumSubscriptions)
      .set({
        status,
        currentPeriodStart: periodStart,
        currentPeriodEnd: periodEnd,
        // `cancel_at_cycle_end` yahan chheda nahi jata — woh sirf
        // cancel API set karti hai. Cancel ke baad bhi Razorpay
        // period end tak status 'active' bhejta hai; us dauran flag
        // mit jaye to UI ko pata nahi chalega ki cancel ho chuka hai.
        cancelledAt:
          status === "cancelled" ? endedAt ?? now : row.cancelledAt,
        updatedAt: now,
      })
      .where(eq(premiumSubscriptions.id, row.id));

    if (nextPremiumUntil) {
      await tx
        .update(users)
        .set({ premiumUntil: nextPremiumUntil })
        .where(eq(users.id, row.userId));
    }
  });

  return {
    updated: true,
    status,
    premiumAction,
    premiumUntil: nextPremiumUntil ?? currentPremiumUntil,
  };
}
