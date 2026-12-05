// POST /api/dakshina/verify — REAL Guru Dakshina (donation) verify.
// Recharge verify se BILKUL ALAG: HMAC + Razorpay capture/amount checks
// wahi sakht hain, lekin success par sirf `dakshina_donations` row ko
// 'paid' kiya jata hai — wallet balance me EK PAISA bhi nahi judta,
// koi 10% bonus nahi milta. Double-process guard (atomic status flip
// 'created' -> 'paid') recharge verify/webhook jaisa hi hai.
import { NextResponse } from "next/server";
import crypto from "crypto";
import Razorpay from "razorpay";
import { db } from "@/index";
import { dakshinaDonations } from "@/schema";
import { eq, and } from "drizzle-orm";
import { getUser } from "@/auth";
import { toReceipt } from "@/lib/dakshina";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const user = await getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await req.json();

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json({ error: "Missing payment details" }, { status: 400 });
    }

    // 1. HMAC Signature Verify
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(body.toString())
      .digest("hex");

    if (expectedSignature.length !== razorpay_signature.length) {
      return NextResponse.json({ error: "Invalid payment signature" }, { status: 400 });
    }

    const isSignatureValid = crypto.timingSafeEqual(
      Buffer.from(expectedSignature, "utf-8"),
      Buffer.from(razorpay_signature, "utf-8")
    );

    if (!isSignatureValid) {
      return NextResponse.json({ error: "Invalid payment signature" }, { status: 400 });
    }

    // 2. Donation record dhundo (dakshina ledger — payments table nahi)
    const donationRecord = await db
      .select()
      .from(dakshinaDonations)
      .where(
        and(
          eq(dakshinaDonations.orderId, razorpay_order_id),
          eq(dakshinaDonations.userId, user.id)
        )
      )
      .limit(1);

    const donation = donationRecord[0];
    if (!donation) {
      return NextResponse.json({ error: "Order not found." }, { status: 404 });
    }

    // Webhook ne pehle hi 'paid' kar diya ho to seedha receipt do.
    if (donation.status === "paid") {
      return NextResponse.json({
        success: true,
        message: "Donation already verified by webhook.",
        receipt: toReceipt(donation),
      });
    }

    // 3. Razorpay API se actual status check
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID!,
      key_secret: process.env.RAZORPAY_KEY_SECRET!,
    });

    const rzpPayment: any = await razorpay.payments.fetch(razorpay_payment_id);

    if (rzpPayment.status !== "captured") {
      return NextResponse.json({ error: "Payment is not captured yet." }, { status: 400 });
    }
    if (rzpPayment.currency !== "INR") {
      return NextResponse.json({ error: "Currency mismatch." }, { status: 400 });
    }
    if (rzpPayment.order_id !== razorpay_order_id) {
      return NextResponse.json({ error: "Order ID mismatch." }, { status: 400 });
    }
    if (rzpPayment.amount !== donation.amountPaise) {
      return NextResponse.json({ error: "Amount mismatch." }, { status: 400 });
    }

    // 4. ATOMIC TRANSACTION — sirf status flip, KOI wallet credit nahi.
    // Ye daan hai: user ko badle me kuch nahi milta, koi bonus nahi.
    const updated = await db.transaction(async (tx) => {
      const rows = await tx
        .update(dakshinaDonations)
        .set({
          paymentId: razorpay_payment_id,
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

    if (updated.length === 0) {
      // Kisi aur process (webhook) ne pehle hi process kar diya.
      return NextResponse.json({ success: true, message: "Already processed." }, { status: 200 });
    }

    return NextResponse.json({
      success: true,
      message: "Donation verified. Thank you!",
      receipt: toReceipt(updated[0]),
    });
  } catch (error: any) {
    console.error("Dakshina Verify Error:", error?.message);
    return NextResponse.json({ error: "Verification failed. Please contact support." }, { status: 500 });
  }
}
