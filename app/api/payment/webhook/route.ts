// app/api/payment/webhook/route.ts
import { NextResponse } from "next/server";
import crypto from "crypto";
import { db } from "@/index";
import { users, payments, dakshinaDonations, autoPaySettings, autoRechargeDebits } from "@/schema";
import { eq, sql, and, inArray } from "drizzle-orm";
import {
  subscriptionEventToDbStatus,
} from "@/lib/premium-subscription";
import { syncSubscriptionFromRazorpay } from "@/lib/premium-sync";

export async function POST(req: Request) {
  try {
    // 1. Razorpay signature header aur raw body nikalein
    const signature = req.headers.get("x-razorpay-signature");
    const rawBody = await req.text(); // Webhook me raw body chahiye hoti hai

    if (!signature || !process.env.RAZORPAY_WEBHOOK_SECRET) {
      return NextResponse.json({ error: "Webhook secret or signature missing" }, { status: 400 });
    }

    // 2. Signature Verify Karein (Security ke liye)
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_WEBHOOK_SECRET)
      .update(rawBody)
      .digest("hex");

    // 🔥 CRITICAL FIX: Length check (Server crash se bachne ke liye) 🔥
    if (expectedSignature.length !== signature.length) {
      return NextResponse.json({ error: "Invalid webhook signature length" }, { status: 400 });
    }

    const isSignatureValid = crypto.timingSafeEqual(
      Buffer.from(expectedSignature, "utf-8"),
      Buffer.from(signature, "utf-8")
    );

    if (!isSignatureValid) {
      console.error("Webhook signature mismatch");
      return NextResponse.json({ error: "Invalid webhook signature" }, { status: 400 });
    }

    // 3. Body ko parse karein
    const body = JSON.parse(rawBody);

    // 🔥 PREMIUM SUBSCRIPTIONS (₹499/month AutoPay, SANNI 2026-12-05):
    // `subscription.*` events yahan handle hote hain — payment.captured
    // wale flow se pehle, kyunki subscription charge ka koi order
    // `payments` table me nahi hota. Webhook ko order nahi, DB me
    // `subscriptions` row ko `razorpay_subscription_id` se dhoondhna
    // hai (wahi jo create API ne save ki thi). Premium grant/revoke
    // ka poora hisaab lib/premium-sync.ts me hai (webhook + daily
    // reconcile dono wahi use karte hain) — idempotent: dobara aaye
    // to premiumUntil wahi rehta hai.
    // NOTE: dashboard link se bana subscription (jiska DB me koi row
    // nahi) yahan 200-ignored dega — retry se user nahi milega.
    // Aise subscription se Premium NAHI milega; user ko site se
    // subscribe karna hoga (PR body me flag hai).
    // WALLET AUTO RECHARGE mandate token events (2026-12-29):
    // token.confirmed = mandate active, cancelled/paused = band.
    if (typeof body.event === "string" && body.event.startsWith("token.")) {
      const entity = body.payload?.token?.entity;
      const tokenId = entity?.id;
      if (typeof tokenId !== "string")
        return NextResponse.json({ status: "ignored" }, { status: 200 });
      const status =
        body.event === "token.confirmed" ? "active"
        : body.event === "token.cancelled" ? "cancelled"
        : body.event === "token.paused" ? "paused" : null;
      if (!status) return NextResponse.json({ status: "ignored" }, { status: 200 });
      try {
        await db.update(autoPaySettings)
          .set({
            mandateStatus: status,
            ...(status === "cancelled" ? { enabled: false } : {}),
            updatedAt: new Date(),
          })
          .where(eq(autoPaySettings.razorpayTokenId, tokenId));
      } catch (e: any) {
        console.error("[auto-recharge] token webhook failed:", e?.message);
      }
      return NextResponse.json({ status: "success" }, { status: 200 });
    }

    if (typeof body.event === "string" && body.event.startsWith("subscription.")) {
      const dbStatus = subscriptionEventToDbStatus(body.event);
      if (!dbStatus) {
        return NextResponse.json({ status: "ignored" }, { status: 200 });
      }
      const entity = body.payload?.subscription?.entity;
      if (!entity || typeof entity.id !== "string") {
        console.error("[premium] subscription webhook: entity missing", body.event);
        return NextResponse.json({ status: "ignored" }, { status: 200 });
      }
      const result = await syncSubscriptionFromRazorpay(entity);
      if (!result.updated) {
        console.error(
          `[premium] subscription webhook ignored (${result.reason}):`,
          body.event,
          entity.id
        );
        return NextResponse.json(
          { status: "ignored", reason: result.reason },
          { status: 200 }
        );
      }
      return NextResponse.json({ status: "success" }, { status: 200 });
    }

    // Auto-recharge debit fail: debit row + payments row failed mark
    // karo taaki open-debit guard khule aur cap me na gina jaye.
    if (body.event === "payment.failed") {
      const failedEntity = body.payload?.payment?.entity;
      if (failedEntity?.order_id) {
        try {
          await db.update(autoRechargeDebits)
            .set({ status: "failed", paymentId: failedEntity.id ?? null,
                   failureReason: String(failedEntity.error_description ?? "payment.failed").slice(0, 300) })
            .where(and(eq(autoRechargeDebits.orderId, failedEntity.order_id),
                       inArray(autoRechargeDebits.status, ["created", "notice_sent"])));
          await db.update(payments).set({ status: "failed" })
            .where(and(eq(payments.orderId, failedEntity.order_id),
                       eq(payments.status, "created")));
        } catch (e: any) {
          console.error("[auto-recharge] payment.failed handling:", e?.message);
        }
      }
      return NextResponse.json({ status: "success" }, { status: 200 });
    }

    // Sirf 'payment.captured' event ko handle karein
    if (body.event !== "payment.captured") {
      return NextResponse.json({ status: "ignored" }, { status: 200 });
    }

    const paymentEntity = body.payload.payment.entity;
    const razorpay_order_id = paymentEntity.order_id;
    const razorpay_payment_id = paymentEntity.id;
    const amountPaise = paymentEntity.amount;

    // 🔥 NEW FIX: Currency Validation 🔥
    if (paymentEntity.currency !== "INR") {
      console.error("Webhook currency mismatch");
      return NextResponse.json({ error: "Currency mismatch" }, { status: 400 });
    }

    // 4. Database mein order dhundein (Sirf orderId se, status se nahi)
    const paymentRecord = await db.select().from(payments)
      .where(eq(payments.orderId, razorpay_order_id))
      .limit(1);

    const payment = paymentRecord[0];

    // 🔥 DAKSHINA GUARD: Guru Dakshina (donation) orders `payments`
    // table me nahi, `dakshina_donations` me bante hain. Agar order
    // wahan mila to use 'paid' mark karein — WALLET CREDIT BILKUL
    // NAHI (ye daan hai, recharge nahi; koi bonus bhi nahi). Is guard
    // ke bina webhook 404 deta aur Razorpay retry karta rehta.
    if (!payment) {
      const donationRecord = await db.select().from(dakshinaDonations)
        .where(eq(dakshinaDonations.orderId, razorpay_order_id))
        .limit(1);
      const donation = donationRecord[0];
      if (donation) {
        if (donation.status === "paid") {
          return NextResponse.json({ status: "already_processed" }, { status: 200 });
        }
        if (amountPaise !== donation.amountPaise) {
          console.error("Webhook dakshina amount mismatch");
          return NextResponse.json({ error: "Amount mismatch" }, { status: 400 });
        }
        const updatedDonation = await db.transaction(async (tx) => {
          const rows = await tx.update(dakshinaDonations)
            .set({
              paymentId: razorpay_payment_id,
              status: "paid",
              paidAt: new Date(),
            })
            .where(and(
              eq(dakshinaDonations.id, donation.id),
              eq(dakshinaDonations.status, "created")
            ))
            .returning();
          return rows;
        });
        if (updatedDonation.length === 0) {
          return NextResponse.json({ status: "already_processed" }, { status: 200 });
        }
        // NO wallet credit here — donation, not recharge.
        return NextResponse.json({ status: "success" }, { status: 200 });
      }
      // 🔥 FIX 1: Agar order database me hi nahi mila, toh 404 do (Razorpay retry karega)
      console.error(`Webhook Error: Order ${razorpay_order_id} not found in DB.`);
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    // 🔥 FIX 2: Agar order pehle se 'paid' hai, toh kuch mat karein (Idempotency)
    if (payment.status === "paid") {
      return NextResponse.json({ status: "already_processed" }, { status: 200 });
    }

    // Check karein ki amount match ho raha hai ya nahi
    if (amountPaise !== payment.amountPaise) {
      console.error("Webhook amount mismatch");
      return NextResponse.json({ error: "Amount mismatch" }, { status: 400 });
    }

    // 5. Bonus Logic (₹51 ya zyada par 10% extra)
    let finalAmountToAdd = payment.amountPaise;
    const amountInRupees = payment.amountPaise / 100;
    if (amountInRupees >= 51) {
      finalAmountToAdd += Math.floor(amountInRupees * 0.1) * 100;
    }

    // 6. 🔥 ATOMIC TRANSACTION (Double spending se bachne ke liye) 🔥
    await db.transaction(async (tx) => {
      const updatedPayment = await tx.update(payments)
        .set({ 
          paymentId: razorpay_payment_id, 
          status: "paid", 
          paidAt: new Date() 
        })
        .where(and(
          eq(payments.id, payment.id), 
          eq(payments.status, "created") // Safety check
        ))
        .returning();

      if (updatedPayment.length === 0) {
        throw new Error("PAYMENT_ALREADY_PROCESSED");
      }

      // User ke wallet me paise add karein
      await tx.update(users)
        .set({ walletBalancePaise: sql`${users.walletBalancePaise} + ${finalAmountToAdd}` })
        .where(eq(users.id, payment.userId)); 
    });

    // Auto-recharge debit tha to paid mark karo (manual recharge par
    // ye update khaali rahega, koi asar nahi).
    try {
      await db.update(autoRechargeDebits)
        .set({ status: "paid", paymentId: razorpay_payment_id, paidAt: new Date() })
        .where(eq(autoRechargeDebits.orderId, razorpay_order_id));
    } catch (e: any) {
      console.error("[auto-recharge] debit paid mark failed:", e?.message);
    }
    return NextResponse.json({ status: "success" }, { status: 200 });

  } catch (error: any) {
    console.error("Webhook Error:", error.message);
    
    if (error.message === "PAYMENT_ALREADY_PROCESSED") {
      return NextResponse.json({ status: "already_processed" }, { status: 200 });
    }
    
    return NextResponse.json({ error: "Webhook failed" }, { status: 500 });
  }
}