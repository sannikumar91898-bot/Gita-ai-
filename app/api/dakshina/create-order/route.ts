// POST /api/dakshina/create-order — REAL Guru Dakshina (donation).
// SANNI decision 2026-12-05: asli daan — paisa seedha Razorpay merchant
// (SANNI) account me jata hai, user ko badle me KOI wallet balance nahi
// milta, KOI bonus nahi milta. Isiliye order `dakshina_donations` table
// me banta hai, `payments` table me NAHI — taaki verify / webhook /
// reconcile ke wallet-credit paths is order ko chhoo hi na sakein.
// Amount: poori rupay ki rakam, ₹1 se ₹1,00,000 tak. Hamesha manual —
// AutoPay se koi lena-dena nahi.
import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import { getUser } from "@/auth";
import { db } from "@/index";
import { dakshinaDonations } from "@/schema";
import {
  ensureDakshinaTable,
  isValidDakshinaAmount,
} from "@/lib/dakshina";

export async function POST(req: Request) {
  try {
    const user = await getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized. Please login again." }, { status: 401 });
    }

    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) {
      console.error("❌ ERROR: Razorpay Keys missing in Environment Variables");
      return NextResponse.json({ error: "Payment gateway config missing." }, { status: 500 });
    }

    const { amount } = await req.json();
    if (!isValidDakshinaAmount(amount)) {
      return NextResponse.json(
        { error: "Invalid amount. Please enter an amount between ₹1 and ₹1,00,000." },
        { status: 400 }
      );
    }

    // Table bootstrap (same statement as drizzle/0005) — works right
    // after deploy even if the migration file was not applied by hand.
    const ready = await ensureDakshinaTable();
    if (!ready) {
      return NextResponse.json({ error: "Database error. Please try again later." }, { status: 500 });
    }

    const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });

    let order;
    try {
      order = await razorpay.orders.create({
        amount: Number(amount) * 100, // paise
        currency: "INR",
        receipt: `dakshina_${Date.now()}`,
        notes: { kind: "guru_dakshina_donation" },
      });
    } catch (razorpayError: any) {
      console.error("❌ RAZORPAY API ERROR (dakshina):", razorpayError);
      return NextResponse.json(
        {
          error: "Razorpay API failed. Check KYC or Keys.",
          details: razorpayError?.error?.description || razorpayError.message,
        },
        { status: 502 }
      );
    }

    try {
      await db.insert(dakshinaDonations).values({
        userId: user.id,
        orderId: order.id,
        amountPaise: Number(order.amount),
        status: "created",
      });
    } catch (dbError: any) {
      console.error("❌ DATABASE INSERT ERROR (dakshina):", dbError);
      return NextResponse.json(
        { error: "Database error. Did you run the dakshina migration?", details: dbError.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      key: keyId,
    });
  } catch (error: any) {
    console.error("❌ UNEXPECTED SERVER ERROR (dakshina create-order):", error);
    return NextResponse.json({ error: "Internal Server Error", details: error.message }, { status: 500 });
  }
}
