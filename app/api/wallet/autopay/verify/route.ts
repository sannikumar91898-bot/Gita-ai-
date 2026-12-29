// POST /api/wallet/autopay/verify — Checkout ke baad signature check,
// Razorpay payment se token_id/contact/method save, mandate active,
// pehla pack wallet me credit (idempotent — webhook pehle kar chuka
// ho to dobara credit nahi).
import { NextResponse } from "next/server";
import crypto from "crypto";
import { and, eq, sql } from "drizzle-orm";
import { getUser } from "@/auth";
import { db } from "@/index";
import { users, payments, autoPaySettings } from "@/schema";
import { getRazorpay, ensureAutoRechargeTables } from "@/lib/auto-recharge-engine";
import { autoRechargeCreditPaise } from "@/lib/auto-recharge";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const user = await getUser();
  if (!user || user.isGuest)
    return NextResponse.json({ error: "Login required." }, { status: 401 });
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
    await request.json().catch(() => ({}));
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature)
    return NextResponse.json({ error: "Missing payment details" }, { status: 400 });

  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) return NextResponse.json({ error: "Gateway config missing" }, { status: 500 });
  const expected = crypto.createHmac("sha256", secret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`).digest("hex");
  if (expected.length !== razorpay_signature.length ||
      !crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(razorpay_signature)))
    return NextResponse.json({ error: "Invalid payment signature" }, { status: 400 });

  const rzp = getRazorpay();
  if (!rzp) return NextResponse.json({ error: "Gateway config missing" }, { status: 500 });
  await ensureAutoRechargeTables();

  const payment: any = await rzp.client.payments.fetch(razorpay_payment_id);
  if (payment.order_id !== razorpay_order_id || payment.status !== "captured")
    return NextResponse.json({ error: "Payment not captured yet." }, { status: 400 });

  const rows = await db.select().from(payments)
    .where(and(eq(payments.orderId, razorpay_order_id), eq(payments.userId, user.id)))
    .limit(1);
  const record = rows[0];
  if (!record) return NextResponse.json({ error: "Order not found." }, { status: 404 });
  if (payment.amount !== record.amountPaise)
    return NextResponse.json({ error: "Amount mismatch." }, { status: 400 });

  const tokenId = payment.token_id ?? null;
  await db.update(autoPaySettings).set({
    enabled: true,
    mandateStatus: tokenId ? "active" : "pending",
    razorpayTokenId: tokenId,
    tokenMethod: payment.method ?? null,
    contact: payment.contact ? String(payment.contact) : null,
    razorpayCustomerId: payment.customer_id ?? undefined,
    updatedAt: new Date(),
  }).where(eq(autoPaySettings.userId, user.id));

  // Pehla pack credit — sirf ek baar (status created → paid guard).
  if (record.status === "created") {
    try {
      await db.transaction(async (tx) => {
        const updated = await tx.update(payments)
          .set({ paymentId: razorpay_payment_id, status: "paid", paidAt: new Date() })
          .where(and(eq(payments.id, record.id), eq(payments.status, "created")))
          .returning();
        if (updated.length === 0) throw new Error("ALREADY_PROCESSED");
        await tx.update(users)
          .set({ walletBalancePaise: sql`${users.walletBalancePaise} + ${autoRechargeCreditPaise(record.amountPaise)}` })
          .where(eq(users.id, user.id));
      });
    } catch (error: any) {
      if (error?.message !== "ALREADY_PROCESSED") throw error;
    }
  }

  return NextResponse.json({
    success: true,
    mandateStatus: tokenId ? "active" : "pending",
  });
}
