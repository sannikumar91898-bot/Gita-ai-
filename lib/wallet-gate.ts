/**
 * Wallet-first gate — SANNI rule (2026-12-03, Face Reading screenshot):
 * koi bhi free-limit / recharge prompt dikhane se PEHLE wallet check karo.
 *
 * Order: Click → wallet balance check → balance hai to chupchaap aage
 * badho → free bhi 0 AUR balance charge se kam ho, tabhi Wallet.
 *
 * Price kabhi display mat karo — sirf TOOL_PRICE_PAISE (central constant,
 * lib/tool-pricing.ts) se compare karo. Server (402) hi aakhri faisla hai:
 * ye helper sirf client ko bewajah Wallet bhejne se rokta hai.
 *
 * Fail-open: agar balance pata na chale to API call hone do — server 402
 * dega aur Wallet bhej dega. Button kabhi dead / silent-fail nahi hoga.
 */

import {
  TOOL_PRICE_PAISE,
  isPremiumActive,
  type PaidToolId,
} from "./tool-pricing";

export type WalletGateTool = PaidToolId | "chat";

/**
 * Chat ka per-message charge — server jaisa (app/api/chat/route.ts,
 * COST_PER_MESSAGE_PAISE = 200). Chat TOOL_PRICE_PAISE me nahi hai
 * (PaidToolId sirf 4 tools ka hai), isliye yahan ek jagah rakha hai.
 * Display ke liye kabhi use mat karo — sirf compare ke liye.
 */
export const CHAT_PRICE_PAISE = 200;

export function pricePaiseFor(tool: WalletGateTool): number {
  return tool === "chat" ? CHAT_PRICE_PAISE : TOOL_PRICE_PAISE[tool];
}

/**
 * /api/me ka freeLeft camelCase deta hai — sirf faceReading,
 * "face-reading" (kebab) nahi. Isliye seedha u.freeLeft?.[tool]
 * padhne se Face Reading par hamesha undefined milta tha aur gate
 * hamesha aage badhne deta tha. Map se sahi key padho, kebab-case
 * fallback bhi rakho taaki purana data/mock bhi chale.
 */
export const FREE_LEFT_KEY: Record<WalletGateTool, string> = {
  "face-reading": "faceReading",
  kundli: "kundli",
  matching: "matching",
  palmistry: "palmistry",
  chat: "chat",
};

export function freeLeftForTool(
  freeLeft: Record<string, unknown> | null | undefined,
  tool: WalletGateTool,
): number | string | null | undefined {
  if (!freeLeft) return undefined;
  const key = FREE_LEFT_KEY[tool];
  const value = freeLeft[key] ?? freeLeft[tool];
  return value as number | string | null | undefined;
}

/**
 * Pure decision: kya user ko Wallet bhejna chahiye?
 * true = free 0 AUR balance charge se kam (aur premium nahi).
 * false = aage badho (free bacha hai, ya balance kaafi hai, ya premium,
 * ya balance abhi pata nahi — server 402 se faisla karega).
 */
export function needsWalletRedirect(
  freeLeft: number | string | null | undefined,
  walletBalancePaise: number | null | undefined,
  tool: WalletGateTool,
  premiumUntil?: string | null,
): boolean {
  if (isPremiumActive(premiumUntil)) return false;
  if (freeLeft === "unlimited") return false;
  if (typeof freeLeft === "number" && freeLeft > 0) return false;
  // freeLeft abhi load nahi hua / pata nahi — rokna mat, server batayega.
  if (freeLeft === null || freeLeft === undefined) return false;
  // "unlimited" ke alawa koi string — fail-open, block mat karo.
  if (typeof freeLeft === "string") return false;
  return (walletBalancePaise ?? 0) < pricePaiseFor(tool);
}

/**
 * Click-time gate — /api/me se FRESH balance + freeLeft lekar faisla.
 * Sirf tabhi call karo jab freeLeft === 0 dikh raha ho (warna bekar call).
 * Fail-open: /api/me fail ho ya user na mile to true (aage badho) —
 * server 402 se Wallet bhej dega, button kabhi dead nahi hoga.
 */
export async function walletAllowsPaidUse(
  tool: WalletGateTool,
): Promise<boolean> {
  try {
    const res = await fetch("/api/me", { cache: "no-store" });
    if (!res.ok) return true;
    const data = await res.json();
    const u = data?.user;
    if (!u) return true;
    const freeLeft =
      tool === "chat"
        ? Math.max(0, 2 - (u.freeMessagesUsed ?? 0))
        : freeLeftForTool(u.freeLeft, tool);
    return !needsWalletRedirect(
      freeLeft,
      u.walletBalancePaise,
      tool,
      u.premiumUntil,
    );
  } catch {
    return true;
  }
}
