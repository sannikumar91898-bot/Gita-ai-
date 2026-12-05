// POST /api/dakshina/reconcile — verify fail hone par backup.
// User ke 'created' Dakshina orders ko Razorpay se check karta hai; jo
// captured milte hain unhe 'paid' mark karta hai aur receipt wapas deta
// hai. Recharge reconcile se BILKUL ALAG: yahan kabhi wallet credit ya
// bonus nahi hota — sirf donation status update hota hai.
import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import { db } from "@/index";
import { dakshinaDonations } from "@/schema";
import { eq, and } from "drizzle-orm";
import { getUser } from "@/auth";
import { toReceipt } from "@/lib/dakshina";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
  try {
    const user = await getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const pending = await db
      .select()
      .from(dakshinaDonations)
      .where(
        and(
          eq(dakshinaDonations.userId, user.id),
          eq(dakshinaDonations.status, "created")
        )
      );

    if (pending.length === 0) {
      return NextResponse.json({
        success: true,
        message: "No pending donations found.",
        recoveredCount: 0,
        receipts: [],
      });
    }

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID!,
      key_secret: process.env.RAZORPAY_KEY_SECRET!,
    });

    let recoveredCount = 0;
    const receipts: ReturnType<typeof toReceipt>[] = [];

    for (const donation of pending) {
      try {
        const rzpOrders: any = await razorpay.orders.fetchPayments(donation.orderId);
        const capturedPayment = rzpOrders.items?.find((p: any) => p.status === "captured");
        if (!capturedPayment) continue;

        if (capturedPayment.amount !== donation.amountPaise) {
          console.error(`[Dakshina Reconcile] Amount mismatch for ${donation.orderId}`);
          continue;
        }
        if (capturedPayment.currency !== "INR") {
          console.error(`[Dakshina Reconcile] Currency mismatch for ${donation.orderId}`);
          continue;
        }
        if (capturedPayment.order_id !== donation.orderId) {
          console.error(`[Dakshina Reconcile] Order ID mismatch for ${donation.orderId}`);
          continue;
        }

        // Sirf status flip — KOI wallet credit nahi, koi bonus nahi.
        const updated = await db.transaction(async (tx) => {
          const rows = await tx
            .update(dakshinaDonations)
            .set({
              paymentId: capturedPayment.id,
              status: "paid",
              paidAt: new Date(),
            })
            .where(
              and(
                eq(dakshinaDonations.id, donation.id),
                eq(dakshinaDonations.status, "created")
              )
            )
            .returning();
          return rows;
        });

        if (updated.length > 0) {
          recoveredCount++;
          receipts.push(toReceipt(updated[0]));
        }
      } catch (err: any) {
        console.error(`[Dakshina Reconcile] Failed for order ${donation.orderId}:`, err.message);
      }
    }

    return NextResponse.json({
      success: true,
      message: `Recovered ${recoveredCount} donations.`,
      recoveredCount,
      receipts,
    });
  } catch (error: any) {
    console.error("[Dakshina Reconcile] Error:", error.message);
    return NextResponse.json({ error: "Reconciliation failed" }, { status: 500 });
  }
}
