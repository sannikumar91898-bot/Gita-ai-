/**
 * Wallet history — pure helpers for GET /api/wallet/transactions.
 *
 * Sources (no fake data, ever):
 *  - Recharges: `payments` rows with status='paid'. The row stores the
 *    pack amount the user paid; the wallet is credited pack + 10% bonus
 *    on packs of ₹51 or more (same rule in verify / webhook / reconcile).
 *  - Paid deductions: `wallet_transactions` rows (₹2 per generation),
 *    recorded only from the change that introduced the ledger — earlier
 *    deductions were never stored anywhere, so they cannot be shown.
 *  - Guru Dakshina (donations): `dakshina_donations` rows with
 *    status='paid'. A donation is NOT a recharge — it never adds wallet
 *    balance, so it shows as a negative (given-away) amount with no
 *    balance-after, and `creditedPaise` (10% bonus) never applies.
 */

export type HistoryKind =
  | "recharge"
  | "chat"
  | "kundli"
  | "matching"
  | "palmistry"
  | "face-reading"
  | "dakshina";

export interface HistoryItem {
  id: string;
  kind: HistoryKind;
  /** Signed paise: positive for a recharge, negative for a deduction. */
  amountPaise: number;
  /** Wallet balance (paise) right after this entry, when known. */
  balanceAfterPaise: number | null;
  createdAt: string; // ISO date
}

/** Bonus rule, kept in sync with app/api/payment/verify|webhook and
 *  app/api/wallet/reconcile: packs of ₹51+ get 10% extra (floored). */
export function creditedPaise(packPaise: number): number {
  const packRupees = packPaise / 100;
  if (packRupees >= 51) {
    return packPaise + Math.floor(packRupees * 0.1) * 100;
  }
  return packPaise;
}

export interface RechargeRow {
  id: string;
  amountPaise: number;
  paidAt: Date | null;
  createdAt: Date;
}

export interface ChargeRow {
  id: string;
  kind: HistoryKind;
  amountPaise: number;
  balanceAfterPaise: number | null;
  createdAt: Date;
}

/** A paid Guru Dakshina row (donation, never a recharge). */
export interface DakshinaRow {
  id: string;
  amountPaise: number;
  paidAt: Date | null;
  createdAt: Date;
}

/** Merge the sources into one newest-first list, capped at `limit`. */
export function mergeHistory(
  recharges: RechargeRow[],
  charges: ChargeRow[],
  donations: DakshinaRow[] = [],
  limit = 50
): HistoryItem[] {
  const items: HistoryItem[] = [
    ...recharges.map((p) => ({
      id: `pay-${p.id}`,
      kind: "recharge" as const,
      amountPaise: creditedPaise(p.amountPaise),
      balanceAfterPaise: null,
      createdAt: (p.paidAt ?? p.createdAt).toISOString(),
    })),
    ...charges.map((c) => ({
      id: `tx-${c.id}`,
      kind: c.kind,
      amountPaise: c.amountPaise,
      balanceAfterPaise: c.balanceAfterPaise,
      createdAt: c.createdAt.toISOString(),
    })),
    // Donation: money given away, wallet balance unchanged — negative
    // amount, no bonus, no balance-after.
    ...donations.map((d) => ({
      id: `dak-${d.id}`,
      kind: "dakshina" as const,
      amountPaise: -Math.abs(d.amountPaise),
      balanceAfterPaise: null,
      createdAt: (d.paidAt ?? d.createdAt).toISOString(),
    })),
  ];
  items.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  return items.slice(0, limit);
}
