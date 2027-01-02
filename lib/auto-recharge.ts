// lib/auto-recharge.ts — Wallet Auto Recharge pure helpers.
// SANNI approval 2026-12-29: debit engine asal banao.
// Pricing packs bilkul wahi: ₹11/21/51/101/121/151, cap ₹500/month,
// threshold ₹2. Koi DB/Razorpay import nahi — node --test se test hota hai.
export const AUTO_RECHARGE_PACK_PAISE = [1100, 2100, 5100, 10100, 12100, 15100];
export const AUTO_RECHARGE_DEFAULT_AMOUNT_PAISE = 5100;
export const AUTO_RECHARGE_THRESHOLD_PAISE = 200;
export const AUTO_RECHARGE_MONTHLY_CAP_PAISE = 50000;
// Mandate max per debit = sabse bada pack, taaki user baad me pack
// badle to naya mandate na banana pade. Asal debit hamesha chuna
// hua pack hi hota hai, aur monthly cap isse alag hard limit hai.
export const AUTO_RECHARGE_MANDATE_MAX_PAISE = 15100;
export const AUTO_RECHARGE_MANDATE_YEARS = 5;
// RBI PDN: debit se kam se kam 24h pehle notice. Razorpay PDN bhejkar
// debit ~25h par schedule karta hai; hum scheduledFor wahi dikhate hain.
export const AUTO_RECHARGE_NOTICE_HOURS = 25;

export function isAutoRechargePack(paise: unknown): paise is number {
  return typeof paise === "number" && AUTO_RECHARGE_PACK_PAISE.includes(paise);
}

// Wallet credit: manual recharge wala hi hisaab — ₹51+ par 10% bonus.
export function autoRechargeCreditPaise(amountPaise: number): number {
  const rupees = amountPaise / 100;
  return rupees >= 51
    ? amountPaise + Math.floor(rupees * 0.1) * 100
    : amountPaise;
}

// IST calendar month ki shuruaat (cap isi window me ginna hai).
export function istMonthStart(now: Date = new Date()): Date {
  const ist = new Date(now.getTime() + 5.5 * 60 * 60 * 1000);
  return new Date(
    Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), 1) -
      5.5 * 60 * 60 * 1000
  );
}

export type AutoRechargeDecision =
  | { trigger: true }
  | { trigger: false; reason: string };

export function decideAutoRecharge(input: {
  enabled: boolean;
  mandateStatus: string;
  balancePaise: number;
  thresholdPaise: number;
  amountPaise: number;
  monthlyCapPaise: number;
  monthSpentPaise: number; // is mahine paid + open debits
  hasOpenDebit: boolean; // notice/debit chal raha hai — doosra nahi
  hasContact: boolean;
}): AutoRechargeDecision {
  if (!input.enabled) return { trigger: false, reason: "disabled" };
  if (input.mandateStatus !== "active")
    return { trigger: false, reason: "mandate_not_active" };
  if (!isAutoRechargePack(input.amountPaise))
    return { trigger: false, reason: "invalid_pack" };
  if (input.balancePaise >= input.thresholdPaise)
    return { trigger: false, reason: "balance_ok" };
  if (input.hasOpenDebit) return { trigger: false, reason: "debit_in_flight" };
  if (!input.hasContact) return { trigger: false, reason: "contact_missing" };
  if (input.monthSpentPaise + input.amountPaise > input.monthlyCapPaise)
    return { trigger: false, reason: "monthly_cap" };
  return { trigger: true };
}

export function mandateExpireAt(now: Date = new Date()): number {
  return Math.floor(now.getTime() / 1000) +
    AUTO_RECHARGE_MANDATE_YEARS * 365 * 24 * 60 * 60;
}
