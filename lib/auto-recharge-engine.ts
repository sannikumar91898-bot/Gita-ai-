// lib/auto-recharge-engine.ts — Wallet Auto Recharge debit engine.
// SANNI approval 2026-12-29 (alag approval, pehle paused tha).
//
// Flow (Razorpay Recurring Payments / UPI AutoPay + card/eMandate):
// 1. Mandate: customer + order(token: max ₹151/debit, frequency
//    as_presented, 5 saal) → Checkout recurring:true → user UPI PIN /
//    OTP se authorize karta hai. Pehla debit = chuna pack, wallet me
//    recharge credit hota hai (payments table, bonus samet).
// 2. token.confirmed webhook / verify par token_id save, status active.
// 3. Balance < ₹2 + active mandate + cap ke andar + koi open debit
//    nahi → naya order + POST /payments/create/recurring. Razorpay
//    RBI 24h pre-debit notice bhejta hai, debit ~25h baad hota hai.
// 4. payment.captured webhook purane path se wallet credit karta hai.
// 5. 1-tap cancel: enabled=false turant (hamara engine ruk jata hai)
//    + Razorpay token cancel API (mandate NPCI/bank se band).
// Gurudakshina isme kabhi nahi. Pricing packs nahi badle.
import Razorpay from "razorpay";
import { and, eq, gte, inArray, sql } from "drizzle-orm";
import { db } from "@/index";
import { users, payments, autoPaySettings, autoRechargeDebits } from "@/schema";
import {
  decideAutoRecharge,
  istMonthStart,
  mandateExpireAt,
  AUTO_RECHARGE_MANDATE_MAX_PAISE,
  AUTO_RECHARGE_NOTICE_HOURS,
} from "@/lib/auto-recharge";

export function getRazorpay() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) return null;
  return { client: new Razorpay({ key_id: keyId, key_secret: keySecret }), keyId, keySecret };
}

const DDL = [
  sql`ALTER TABLE public.auto_pay_settings ADD COLUMN IF NOT EXISTS razorpay_customer_id TEXT`,
  sql`ALTER TABLE public.auto_pay_settings ADD COLUMN IF NOT EXISTS razorpay_token_id TEXT`,
  sql`ALTER TABLE public.auto_pay_settings ADD COLUMN IF NOT EXISTS token_method TEXT`,
  sql`ALTER TABLE public.auto_pay_settings ADD COLUMN IF NOT EXISTS contact TEXT`,
  sql`ALTER TABLE public.auto_pay_settings ADD COLUMN IF NOT EXISTS mandate_expires_at TIMESTAMPTZ`,
  sql`CREATE TABLE IF NOT EXISTS public.auto_recharge_debits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    order_id TEXT NOT NULL UNIQUE,
    payment_id TEXT UNIQUE,
    amount_paise INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'created',
    notice_at TIMESTAMPTZ,
    scheduled_for TIMESTAMPTZ,
    failure_reason TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    paid_at TIMESTAMPTZ
  )`,
];

export async function ensureAutoRechargeTables(): Promise<boolean> {
  try {
    await db.execute(sql`CREATE TABLE IF NOT EXISTS public.auto_pay_settings (
      user_id UUID PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
      enabled BOOLEAN NOT NULL DEFAULT FALSE,
      amount_paise INTEGER NOT NULL DEFAULT 5100,
      threshold_paise INTEGER NOT NULL DEFAULT 200,
      monthly_cap_paise INTEGER NOT NULL DEFAULT 50000,
      mandate_status TEXT NOT NULL DEFAULT 'none',
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`);
    for (const stmt of DDL) await db.execute(stmt);
    return true;
  } catch (error: any) {
    console.error("[auto-recharge] ensure tables failed:", error?.message);
    return false;
  }
}

// Mandate registration order banao. Pehla debit = chuna pack amount,
// jo payments row se wallet recharge banega.
export async function createMandateOrder(user: {
  id: string; email: string | null; name: string | null;
}, amountPaise: number) {
  const rzp = getRazorpay();
  if (!rzp) throw new Error("RAZORPAY_NOT_CONFIGURED");
  if (!(await ensureAutoRechargeTables())) throw new Error("DB_NOT_READY");

  const existing = await db.select().from(autoPaySettings)
    .where(eq(autoPaySettings.userId, user.id)).limit(1);
  let customerId = existing[0]?.razorpayCustomerId ?? null;
  if (!customerId) {
    const customer: any = await (rzp.client as any).customers.create({
      name: user.name ?? "GitaTalk User",
      email: user.email ?? undefined,
      fail_existing: "0",
      notes: { userId: user.id, product: "gitatalk-wallet-auto-recharge" },
    });
    customerId = customer.id;
  }

  const expireAt = mandateExpireAt();
  const order: any = await rzp.client.orders.create({
    amount: amountPaise,
    currency: "INR",
    customer_id: customerId,
    payment_capture: true,
    receipt: `auto_mandate_${Date.now()}`,
    notes: { userId: user.id, product: "gitatalk-wallet-auto-recharge-mandate" },
    token: {
      max_amount: AUTO_RECHARGE_MANDATE_MAX_PAISE,
      frequency: "as_presented",
      expire_at: expireAt,
    },
  } as any);

  await db.insert(payments).values({
    userId: user.id, orderId: order.id, amountPaise, status: "created",
  });
  await db.insert(autoPaySettings).values({
    userId: user.id, enabled: true, amountPaise,
    mandateStatus: "pending", razorpayCustomerId: customerId,
    mandateExpiresAt: new Date(expireAt * 1000), updatedAt: new Date(),
  }).onConflictDoUpdate({
    target: autoPaySettings.userId,
    set: {
      enabled: true, amountPaise, mandateStatus: "pending",
      razorpayCustomerId: customerId,
      mandateExpiresAt: new Date(expireAt * 1000), updatedAt: new Date(),
    },
  });

  return { orderId: order.id, customerId, amountPaise, key: rzp.keyId };
}

// Token cancel — 1-tap cancel ka Razorpay hissa. Hamari taraf
// enabled=false pehle hi ho chuka hota hai, isliye ye fail bhi ho to
// hamara engine debit nahi karega; user UPI app se bhi band kar sakta hai.
export async function cancelMandateToken(customerId: string, tokenId: string) {
  const rzp = getRazorpay();
  if (!rzp) return false;
  try {
    const res = await fetch(
      `https://api.razorpay.com/v1/customers/${customerId}/tokens/${tokenId}/cancel`,
      {
        method: "PUT",
        headers: {
          Authorization: "Basic " + Buffer.from(`${rzp.keyId}:${rzp.keySecret}`).toString("base64"),
        },
      }
    );
    return res.ok;
  } catch (error: any) {
    console.error("[auto-recharge] token cancel failed:", error?.message);
    return false;
  }
}

// Ek user ke liye threshold check + debit trigger. Cron aur wallet
// page ka self-check dono yahi chalate hain. Idempotent guard:
// open debit ho to doosra kabhi nahi.
export async function maybeTriggerAutoRecharge(userId: string) {
  if (!(await ensureAutoRechargeTables())) return { triggered: false, reason: "db_not_ready" };
  const rows = await db
    .select({ setting: autoPaySettings, balance: users.walletBalancePaise, email: users.email })
    .from(autoPaySettings)
    .innerJoin(users, eq(users.id, autoPaySettings.userId))
    .where(eq(autoPaySettings.userId, userId))
    .limit(1);
  const row = rows[0];
  if (!row) return { triggered: false, reason: "no_setting" };
  const s = row.setting;

  const open = await db.select({ id: autoRechargeDebits.id })
    .from(autoRechargeDebits)
    .where(and(
      eq(autoRechargeDebits.userId, userId),
      inArray(autoRechargeDebits.status, ["created", "notice_sent"])
    )).limit(1);
  const spentRows = await db
    .select({ total: sql<number>`COALESCE(SUM(${autoRechargeDebits.amountPaise}),0)` })
    .from(autoRechargeDebits)
    .where(and(
      eq(autoRechargeDebits.userId, userId),
      inArray(autoRechargeDebits.status, ["created", "notice_sent", "paid"]),
      gte(autoRechargeDebits.createdAt, istMonthStart())
    ));

  const decision = decideAutoRecharge({
    enabled: s.enabled,
    mandateStatus: s.mandateStatus,
    balancePaise: row.balance,
    thresholdPaise: s.thresholdPaise,
    amountPaise: s.amountPaise,
    monthlyCapPaise: s.monthlyCapPaise,
    monthSpentPaise: Number(spentRows[0]?.total ?? 0),
    hasOpenDebit: open.length > 0,
    hasContact: !!s.contact,
  });
  if (!decision.trigger) return { triggered: false, reason: decision.reason };
  if (!s.razorpayCustomerId || !s.razorpayTokenId || !row.email)
    return { triggered: false, reason: "mandate_incomplete" };

  const rzp = getRazorpay();
  if (!rzp) return { triggered: false, reason: "razorpay_not_configured" };

  const order: any = await rzp.client.orders.create({
    amount: s.amountPaise,
    currency: "INR",
    customer_id: s.razorpayCustomerId,
    payment_capture: true,
    receipt: `auto_recharge_${Date.now()}`,
    notes: { userId, product: "gitatalk-wallet-auto-recharge" },
  } as any);
  await db.insert(payments).values({
    userId, orderId: order.id, amountPaise: s.amountPaise, status: "created",
  });
  const [debit] = await db.insert(autoRechargeDebits).values({
    userId, orderId: order.id, amountPaise: s.amountPaise, status: "created",
  }).returning();

  // Recurring debit: Razorpay 24h PDN bhejta hai, phir debit karta hai.
  try {
    const res = await fetch("https://api.razorpay.com/v1/payments/create/recurring", {
      method: "POST",
      headers: {
        Authorization: "Basic " + Buffer.from(`${rzp.keyId}:${rzp.keySecret}`).toString("base64"),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: row.email,
        contact: s.contact,
        amount: s.amountPaise,
        currency: "INR",
        order_id: order.id,
        customer_id: s.razorpayCustomerId,
        token: s.razorpayTokenId,
        method: s.tokenMethod ?? "upi",
        recurring: true,
        description: "GitaTalk wallet auto recharge",
        notes: { userId, product: "gitatalk-wallet-auto-recharge" },
      }),
    });
    const data: any = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data?.error?.description ?? `HTTP ${res.status}`);
    const now = new Date();
    await db.update(autoRechargeDebits).set({
      status: "notice_sent",
      paymentId: data.id ?? null,
      noticeAt: now,
      scheduledFor: new Date(now.getTime() + AUTO_RECHARGE_NOTICE_HOURS * 3600 * 1000),
    }).where(eq(autoRechargeDebits.id, debit.id));
    return { triggered: true, orderId: order.id, amountPaise: s.amountPaise };
  } catch (error: any) {
    await db.update(autoRechargeDebits).set({
      status: "failed", failureReason: String(error?.message ?? error).slice(0, 300),
    }).where(eq(autoRechargeDebits.id, debit.id));
    await db.update(payments).set({ status: "failed" })
      .where(eq(payments.orderId, order.id));
    console.error("[auto-recharge] recurring debit failed:", error?.message);
    return { triggered: false, reason: "debit_create_failed" };
  }
}
