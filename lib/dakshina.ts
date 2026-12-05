// Guru Dakshina — REAL donation (SANNI decision 2026-12-05).
// Shared helpers for the three /api/dakshina routes. This is a DONATION,
// not a recharge: the amount NEVER goes into the user's wallet balance,
// there is NEVER a 10% bonus, and there is NO auto-refund (refund is
// manual, from the Razorpay dashboard). The money goes straight to the
// Razorpay merchant (SANNI) account.

import { sql } from "drizzle-orm";
import { db } from "@/index";

export const DAKSHINA_MIN_RUPEES = 1;
export const DAKSHINA_MAX_RUPEES = 100000;

export function isValidDakshinaAmount(amount: unknown): amount is number {
  const n = Number(amount);
  return (
    Number.isInteger(n) && n >= DAKSHINA_MIN_RUPEES && n <= DAKSHINA_MAX_RUPEES
  );
}

const CREATE_TABLE_SQL = sql`CREATE TABLE IF NOT EXISTS public.dakshina_donations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  order_id TEXT NOT NULL UNIQUE,
  payment_id TEXT UNIQUE,
  amount_paise INTEGER NOT NULL CHECK (amount_paise > 0),
  currency TEXT NOT NULL DEFAULT 'INR',
  status TEXT NOT NULL DEFAULT 'created' CHECK (status IN ('created', 'paid', 'failed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  paid_at TIMESTAMPTZ
)`;

// Idempotent bootstrap (same statement as drizzle/0005): Dakshina works
// right after deploy even if the migration file was not applied by hand
// yet. Returns false only when the DB refuses DDL.
export async function ensureDakshinaTable(): Promise<boolean> {
  try {
    await db.execute(CREATE_TABLE_SQL);
    return true;
  } catch (error: any) {
    console.error("[dakshina] ensure table failed:", error?.message);
    return false;
  }
}

/** Receipt shown to the user after a successful donation. */
export function toReceipt(row: {
  amountPaise: number;
  paymentId: string | null;
  paidAt: Date | null;
}) {
  return {
    amountRupees: row.amountPaise / 100,
    paymentId: row.paymentId,
    paidAt: row.paidAt ? row.paidAt.toISOString() : null,
  };
}
