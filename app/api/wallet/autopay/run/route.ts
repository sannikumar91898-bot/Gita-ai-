// POST /api/wallet/autopay/run — daily cron: sab active mandate
// users ka balance check, threshold se kam par debit trigger.
// Auth: Vercel Cron Bearer CRON_SECRET (premium reconcile jaisa).
import { NextResponse } from "next/server";
import { and, eq, lt } from "drizzle-orm";
import { db } from "@/index";
import { users, autoPaySettings } from "@/schema";
import {
  ensureAutoRechargeTables,
  maybeTriggerAutoRecharge,
} from "@/lib/auto-recharge-engine";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret)
    return NextResponse.json({ error: "CRON_SECRET not configured." }, { status: 503 });
  if ((req.headers.get("authorization") ?? "") !== `Bearer ${cronSecret}`)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (!(await ensureAutoRechargeTables()))
    return NextResponse.json({ error: "Database error." }, { status: 500 });

  const candidates = await db
    .select({ userId: autoPaySettings.userId })
    .from(autoPaySettings)
    .innerJoin(users, eq(users.id, autoPaySettings.userId))
    .where(and(
      eq(autoPaySettings.enabled, true),
      eq(autoPaySettings.mandateStatus, "active"),
      lt(users.walletBalancePaise, autoPaySettings.thresholdPaise)
    ))
    .limit(100);

  let triggered = 0;
  for (const c of candidates) {
    try {
      const r = await maybeTriggerAutoRecharge(c.userId);
      if (r.triggered) triggered++;
    } catch (error: any) {
      console.error("[auto-recharge] cron user failed:", error?.message);
    }
  }
  return NextResponse.json({ checked: candidates.length, triggered });
}
