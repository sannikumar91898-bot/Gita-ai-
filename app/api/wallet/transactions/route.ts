// GET /api/wallet/transactions — the logged-in user's wallet history,
// newest first. Two real sources, merged (see lib/wallet-history.ts):
//  - recharges: `payments` rows with status='paid' (already recorded
//    today, so past recharges show up immediately);
//  - paid ₹2 deductions: `wallet_transactions` rows, recorded only
//    from the change that introduced the ledger — earlier deductions
//    were never stored anywhere, so they cannot be shown.
// If the wallet_transactions table has not been migrated yet in
// production, the deductions query fails and we fall back to
// recharges only instead of 500ing — deductions appear once
// drizzle/0002_wallet_transactions.sql is applied to the DB.
// Guests (no session) get 401; the wallet page shows a login note.
import { NextResponse } from "next/server";
import { and, desc, eq } from "drizzle-orm";
import { getUser } from "@/auth";
import { db } from "@/index";
import { payments, walletTransactions } from "@/schema";
import { mergeHistory, type HistoryKind } from "@/lib/wallet-history";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const user = await getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const paidRecharges = await db
      .select()
      .from(payments)
      .where(
        and(eq(payments.userId, user.id), eq(payments.status, "paid"))
      )
      .orderBy(desc(payments.paidAt))
      .limit(50);

    // Deductions live in wallet_transactions, which only exists once
    // drizzle/0002_wallet_transactions.sql has been applied to the DB.
    // Until then, show recharges only instead of failing the request.
    let charges: Array<{
      id: string;
      kind: string;
      amountPaise: number;
      balanceAfterPaise: number | null;
      createdAt: Date;
    }> = [];
    try {
      charges = await db
        .select()
        .from(walletTransactions)
        .where(eq(walletTransactions.userId, user.id))
        .orderBy(desc(walletTransactions.createdAt))
        .limit(50);
    } catch (e: any) {
      console.warn(
        "[API /wallet/transactions] wallet_transactions unavailable, showing recharges only:",
        e?.message
      );
    }

    return NextResponse.json(
      {
        transactions: mergeHistory(
          paidRecharges.map((p) => ({
            id: p.id,
            amountPaise: p.amountPaise,
            paidAt: p.paidAt,
            createdAt: p.createdAt,
          })),
          // kind is constrained in the DB to the four tool ids
          // (see drizzle/0002_wallet_transactions.sql).
          charges.map((c) => ({
            id: c.id,
            kind: c.kind as HistoryKind,
            amountPaise: c.amountPaise,
            balanceAfterPaise: c.balanceAfterPaise,
            createdAt: c.createdAt,
          })),
          50
        ),
      },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (error: any) {
    console.error("[API /wallet/transactions] Error:", error?.message);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
