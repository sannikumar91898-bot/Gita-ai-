// app/api/wallet/autopay/route.ts
// Auto Recharge preference — SANNI decision 2026-12-03 10:52 IST:
//   - DEFAULT OFF, never forced on anyone.
//   - A user may turn it ON themselves, ONLY for wallet recharge.
//     Gurudakshina is NEVER auto-pay (always manual).
//   - RBI e-mandate rules when ON: OTP permission, 24h pre-debit
//     notice, 1-tap cancel, clear cap (₹500/month, shown in the UI).
//
// SANNI approval 2026-12-29: debit engine asal bana hai
// (lib/auto-recharge-engine.ts). Ye route preference + 1-tap cancel
// sambhalti hai: OFF = enabled false turant (engine ruk gaya) +
// Razorpay token cancel. ON bina confirmed token ke "pending" rehta
// hai — mandate /mandate route + Checkout OTP/PIN se banta hai.

import { NextResponse } from "next/server";
import { eq, sql } from "drizzle-orm";
import { getUser } from "@/auth";
import { db } from "@/index";
import { autoPaySettings } from "@/schema";
import { ensureAutoRechargeTables, cancelMandateToken } from "@/lib/auto-recharge-engine";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Wallet packs only — auto-recharge uses the same packs as manual
// recharge (₹11/21/51/101/121/151). Anything else is rejected.
const PACK_PAISE = [1100, 2100, 5100, 10100, 12100, 15100];
const DEFAULT_AMOUNT_PAISE = 5100; // ₹51
const DEFAULT_THRESHOLD_PAISE = 200; // ₹2 — the price of one message
const DEFAULT_CAP_PAISE = 50000; // ₹500 / month, hard cap

const CREATE_TABLE_SQL = sql`CREATE TABLE IF NOT EXISTS public.auto_pay_settings (
  user_id UUID PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
  enabled BOOLEAN NOT NULL DEFAULT FALSE,
  amount_paise INTEGER NOT NULL DEFAULT 5100,
  threshold_paise INTEGER NOT NULL DEFAULT 200,
  monthly_cap_paise INTEGER NOT NULL DEFAULT 50000,
  mandate_status TEXT NOT NULL DEFAULT 'none',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
)`;

// Idempotent bootstrap (same statement as drizzle/0003): the setting
// works right after deploy even if the migration file was not applied
// by hand yet. Returns false only when the DB refuses DDL — the UI
// then shows the toggle as unavailable instead of crashing.
async function ensureTable(): Promise<boolean> {
  return ensureAutoRechargeTables();
}

function toResponse(row: typeof autoPaySettings.$inferSelect | undefined) {
  return {
    enabled: row?.enabled ?? false,
    amountPaise: row?.amountPaise ?? DEFAULT_AMOUNT_PAISE,
    thresholdPaise: row?.thresholdPaise ?? DEFAULT_THRESHOLD_PAISE,
    monthlyCapPaise: row?.monthlyCapPaise ?? DEFAULT_CAP_PAISE,
    mandateStatus: row?.mandateStatus ?? "none",
  };
}

export async function GET() {
  const user = await getUser();
  // Guests have no account to attach a mandate to.
  if (!user || user.isGuest) {
    return NextResponse.json({ ...toResponse(undefined), guest: true, dbReady: true });
  }
  const ready = await ensureTable();
  if (!ready) {
    return NextResponse.json({ ...toResponse(undefined), dbReady: false });
  }
  const rows = await db
    .select()
    .from(autoPaySettings)
    .where(eq(autoPaySettings.userId, user.id))
    .limit(1);
  return NextResponse.json({ ...toResponse(rows[0]), dbReady: true });
}

export async function POST(request: Request) {
  const user = await getUser();
  if (!user || user.isGuest) {
    return NextResponse.json(
      { error: "Login required to change Auto Recharge." },
      { status: 401 }
    );
  }
  const body: unknown = await request.json().catch(() => ({}));
  const enabled =
    !!body && typeof body === "object" && (body as any).enabled === true;
  const amountPaise =
    !!body &&
    typeof body === "object" &&
    typeof (body as any).amountPaise === "number" &&
    PACK_PAISE.includes((body as any).amountPaise)
      ? (body as any).amountPaise
      : DEFAULT_AMOUNT_PAISE;

  const ready = await ensureTable();
  if (!ready) {
    return NextResponse.json(
      { error: "Auto-pay setting could not be saved right now. Please try again later." },
      { status: 503 }
    );
  }

  const now = new Date();
  const existingRows = await db.select().from(autoPaySettings)
    .where(eq(autoPaySettings.userId, user.id)).limit(1);
  const existing = existingRows[0];
  const hasActiveToken = !!existing?.razorpayTokenId &&
    existing.mandateStatus === "active";
  // OFF = 1-tap cancel: pehle hamari taraf band (engine turant rukta
  // hai), phir Razorpay token cancel (mandate bank/NPCI se band).
  if (!enabled && existing?.razorpayCustomerId && existing?.razorpayTokenId) {
    await cancelMandateToken(existing.razorpayCustomerId, existing.razorpayTokenId);
  }
  const mandateStatus = !enabled
    ? "cancelled"
    : hasActiveToken ? "active" : "pending";
  await db
    .insert(autoPaySettings)
    .values({
      userId: user.id,
      enabled,
      amountPaise,
      thresholdPaise: DEFAULT_THRESHOLD_PAISE,
      monthlyCapPaise: DEFAULT_CAP_PAISE,
      mandateStatus,
      updatedAt: now,
    })
    .onConflictDoUpdate({
      target: autoPaySettings.userId,
      set: { enabled, amountPaise, mandateStatus, updatedAt: now },
    });

  const rows = await db
    .select()
    .from(autoPaySettings)
    .where(eq(autoPaySettings.userId, user.id))
    .limit(1);
  return NextResponse.json({ ...toResponse(rows[0]), dbReady: true });
}
