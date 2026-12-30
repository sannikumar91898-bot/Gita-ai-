/**
 * Wallet ledger writer — records one paid ₹2 tool deduction in the
 * `wallet_transactions` table (see schema.ts).
 *
 * SAFETY: this must NEVER break a generation. It is only called AFTER
 * the generation succeeded (and, for Kundli, after the save that can
 * still trigger a refund), and any failure here is logged and swallowed
 * — the user already has their result, the missing ledger row is just
 * a gap in history, never a lost payment.
 *
 * Free generations are not recorded (no money moved). Recharges are
 * not recorded here either — they already live in `payments`.
 * Chat message charges ARE recorded (kind 'chat') so the wallet
 * history shows every ₹2 chat deduction too.
 */
import { eq } from "drizzle-orm";
import { db } from "@/index";
import { users, walletTransactions } from "@/schema";

export type WalletLedgerKind =
  | "chat"
  | "kundli"
  | "matching"
  | "palmistry"
  | "face-reading";

/**
 * Record one paid deduction. `amountPaise` is the positive amount
 * charged (e.g. 200 for one ₹2 generation); the stored row is negative.
 * The balance-after is re-read from the users table so it reflects
 * the real balance at record time, not a stale pre-charge read.
 */
export async function recordWalletCharge(
  userId: string,
  kind: WalletLedgerKind,
  amountPaise: number
): Promise<void> {
  try {
    const rows = await db
      .select({ balance: users.walletBalancePaise })
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);
    await db.insert(walletTransactions).values({
      userId,
      kind,
      amountPaise: -Math.abs(amountPaise),
      balanceAfterPaise: rows[0]?.balance ?? null,
    });
  } catch (error) {
    // Ledger failure must never fail the user's generation.
    console.error("[wallet-ledger] Failed to record charge:", error);
  }
}
