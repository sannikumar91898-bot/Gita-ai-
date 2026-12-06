// lib/analytics-events.ts
// Private funnel analytics (2026-12-06, SANNI): SIRF anonymous counts —
// kaun sa tool kitno ne dekha / start kiya / poora kiya / chhoda.
// Is file me koi personal data nahi: naam, phone, email, DOB, birth
// details, chat text, photo — kuch bhi yahan se log nahi hota.
// Event + tool dono allowlist se validate hote hain; bahar ki value
// API par reject hoti hai, DB me kabhi nahi jaati.

// 8 tools — dashboard par har tool HAMESHA dikhta hai, zero use wala
// tool bhi 0 ke saath dikhta hai, chhupta nahi (SANNI, 2026-12-06).
export const ANALYTICS_TOOLS = [
  "kundli",
  "matching",
  "chat",
  "rashifal",
  "panchang",
  "remedies",
  "palmistry",
  "face-reading",
] as const;

export type AnalyticsTool = (typeof ANALYTICS_TOOLS)[number];

export const TOOL_LABELS: Record<AnalyticsTool, string> = {
  kundli: "Kundli",
  matching: "Kundli Matching",
  chat: "Free Chat",
  rashifal: "Daily Rashifal",
  panchang: "Panchang",
  remedies: "Remedies",
  palmistry: "Palmistry",
  "face-reading": "Face Reading",
};

// Padhne wale tools (koi form nahi): kholna hi start + poora hona hai.
export const READONLY_TOOLS: readonly AnalyticsTool[] = [
  "rashifal",
  "panchang",
  "remedies",
];

export const ANALYTICS_EVENTS = [
  "page_view", // tool ka page khula (aaye)
  "tool_start", // tool ka form/API start hua
  "tool_complete", // tool ka kaam poora hua
  "wallet_view", // wallet page khula
  "recharge_click", // recharge pack/button daba
  "premium_click", // "Start Premium AutoPay" daba (click = intent, mandate nahi)
  "payment_success", // Razorpay payment safal (server se)
  "payment_failed", // Razorpay payment fail (server se)
] as const;

export type AnalyticsEvent = (typeof ANALYTICS_EVENTS)[number];

export function isAnalyticsTool(value: unknown): value is AnalyticsTool {
  return (
    typeof value === "string" &&
    (ANALYTICS_TOOLS as readonly string[]).includes(value)
  );
}

export function isAnalyticsEvent(value: unknown): value is AnalyticsEvent {
  return (
    typeof value === "string" &&
    (ANALYTICS_EVENTS as readonly string[]).includes(value)
  );
}

// URL path se tool nikalo — page_view ko tool se jodne ke liye.
// Locale prefix (/en, /hi ...) aur bare path (/wallet) dono chalte hain.
// Koi match nahi to null — aisi view tool-funnel me nahi gini jaati.
export function toolFromPath(
  pathname: string | null | undefined
): AnalyticsTool | "wallet" | "home" | null {
  if (!pathname) return null;
  const parts = pathname.split("/").filter(Boolean);
  const first = parts[0] ?? "";
  const locales = [
    "en",
    "hi",
    "hinglish",
    "te",
    "ta",
    "kn",
    "bn",
    "mr",
    "gu",
    "ml",
  ];
  const seg = locales.includes(first) ? parts[1] ?? "" : first;
  if (seg === "") return "home";
  if (seg === "kundli") return "kundli";
  if (seg === "matching" || seg === "compatibility") return "matching";
  if (seg === "chat") return "chat";
  if (seg === "daily" || seg === "horoscope") return "rashifal";
  if (seg === "panchang") return "panchang";
  if (seg === "remedies") return "remedies";
  if (seg === "palmistry" || seg === "palm" || seg === "palm-reading")
    return "palmistry";
  if (seg === "face-reading") return "face-reading";
  if (seg === "wallet") return "wallet";
  return null;
}
