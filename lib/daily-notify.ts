// lib/daily-notify.ts
// Daily Rashifal notification ka text banata hai — user ki bhasha + rashi me.
// Content ka source wahi hai jo website dikhati hai: /api/daily (static
// table, 12 rashi × 10 bhasha). Isliye notification ka text hamesha wahi
// hota hai jo user Daily page par padhta — koi alag AI call, koi cost nahi.
import { RASHI_NAMES, type KundliLang } from "@/lib/kundli-i18n";

export const DAILY_SIGN_KEYS = [
  "Mesh", "Vrishabh", "Mithun", "Karka", "Simha", "Kanya",
  "Tula", "Vrishchik", "Dhanu", "Makar", "Kumbh", "Meen",
] as const;
export type DailySignKey = (typeof DAILY_SIGN_KEYS)[number];

// vedic.ts RASHIS order (Aries=1 ... Pisces=12) → /api/daily sign key.
export const RASHI_INDEX_TO_KEY: Record<number, DailySignKey> = {
  1: "Mesh", 2: "Vrishabh", 3: "Mithun", 4: "Karka", 5: "Simha", 6: "Kanya",
  7: "Tula", 8: "Vrishchik", 9: "Dhanu", 10: "Makar", 11: "Kumbh", 12: "Meen",
};

export function isDailySignKey(value: unknown): value is DailySignKey {
  return typeof value === "string" && (DAILY_SIGN_KEYS as readonly string[]).includes(value);
}

/** Kundli chart JSON (charts.data) se user ki rashi nikaalein.
 *  Chart ka shape badal bhi sakta hai, isliye kai shapes try karte hain.
 *  Kuch na mile to null — tab user ki Settings me chuni hui rashi use hoti hai. */
export function rashiFromChart(chartData: unknown): DailySignKey | null {
  if (!chartData || typeof chartData !== "object") return null;
  const d = chartData as Record<string, any>;
  const moon = d.moonSign ?? d.moon ?? d.chandra ?? null;
  if (moon && typeof moon === "object") {
    if (typeof moon.rashi === "number" && RASHI_INDEX_TO_KEY[moon.rashi]) {
      return RASHI_INDEX_TO_KEY[moon.rashi];
    }
    if (typeof moon.rashiName === "string") {
      const idx = (RASHI_NAMES.en as readonly string[]).findIndex(
        (n) => n.toLowerCase() === moon.rashiName.toLowerCase()
      );
      if (idx >= 0) return RASHI_INDEX_TO_KEY[idx + 1];
    }
  }
  if (typeof d.rashi === "number" && RASHI_INDEX_TO_KEY[d.rashi]) return RASHI_INDEX_TO_KEY[d.rashi];
  if (typeof d.moonSign === "string") {
    const idx = (RASHI_NAMES.en as readonly string[]).findIndex(
      (n) => n.toLowerCase() === d.moonSign.toLowerCase()
    );
    if (idx >= 0) return RASHI_INDEX_TO_KEY[idx + 1];
  }
  return null;
}

export type DailyReading = {
  focus: string;
  luckyColour: { name: string; hex: string };
  luckyNumber: number;
  affirmation: string;
  moonSign?: string;
};

/** /api/daily se aaj ki reading laayein (server-side fetch, no-store). */
export async function getDailyReading(
  baseUrl: string,
  sign: DailySignKey,
  lang: string
): Promise<DailyReading | null> {
  try {
    const res = await fetch(
      `${baseUrl}/api/daily?sign=${encodeURIComponent(sign)}&lang=${encodeURIComponent(lang)}`,
      { cache: "no-store" }
    );
    if (!res.ok) return null;
    const json = await res.json();
    return (json?.reading as DailyReading) ?? null;
  } catch {
    return null;
  }
}

// ─── Notification title / body — 10 bhasha ─────────────────────────────
const TITLES: Record<string, string> = {
  hi: "🌞 {rashi} राशिफल — आज का दिन",
  hinglish: "🌞 {rashi} Rashifal — Aaj Ka Din",
  en: "🌞 {rashi} Horoscope — Today",
  te: "🌞 {rashi} జాతకం — ఈరోజు",
  ta: "🌞 {rashi} ராசிபலன் — இன்று",
  kn: "🌞 {rashi} ರಾಶಿಫಲ — ಇಂದು",
  bn: "🌞 {rashi} রাশিফল — আজ",
  mr: "🌞 {rashi} राशीभविष्य — आज",
  gu: "🌞 {rashi} રાશિફળ — આજે",
  ml: "🌞 {rashi} രാശിഫലം — ഇന്ന്",
};

const LUCKY_LINE: Record<string, string> = {
  hi: "🍀 शुभ रंग: {colour} • शुभ अंक: {number}",
  hinglish: "🍀 Lucky Colour: {colour} • Lucky Number: {number}",
  en: "🍀 Lucky colour: {colour} • Lucky number: {number}",
  te: "🍀 అదృష్ట రంగు: {colour} • అదృష్ట సంఖ్య: {number}",
  ta: "🍀 அதிர்ஷ்ட நிறம்: {colour} • அதிர்ஷ்ட எண்: {number}",
  kn: "🍀 ಅದೃಷ್ಟದ ಬಣ್ಣ: {colour} • ಅದೃಷ್ಟದ ಸಂಖ್ಯೆ: {number}",
  bn: "🍀 শুভ রঙ: {colour} • শুভ সংখ্যা: {number}",
  mr: "🍀 शुभ रंग: {colour} • शुभ अंक: {number}",
  gu: "🍀 શુભ રંગ: {colour} • શુભ અંક: {number}",
  ml: "🍀 ഭാഗ്യ നിറം: {colour} • ഭാഗ്യ നമ്പർ: {number}",
};

function truncateAtWord(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 40 ? cut.slice(0, lastSpace) : cut).trimEnd() + "…";
}

export type BuiltNotification = { title: string; body: string; url: string };

export function buildDailyNotification(
  sign: DailySignKey,
  lang: string,
  reading: DailyReading
): BuiltNotification {
  const safeLang = (TITLES[lang] ? lang : "en") as KundliLang;
  const rashiName =
    RASHI_NAMES[safeLang]?.[DAILY_SIGN_KEYS.indexOf(sign)] ?? sign;
  const title = (TITLES[safeLang] ?? TITLES.en).replace("{rashi}", rashiName);
  const lucky = (LUCKY_LINE[safeLang] ?? LUCKY_LINE.en)
    .replace("{colour}", reading.luckyColour?.name ?? "")
    .replace("{number}", String(reading.luckyNumber ?? ""));
  const body = `${truncateAtWord(reading.focus, 110)}\n${lucky}`;
  return { title, body, url: `/${safeLang}/daily?sign=${encodeURIComponent(sign)}` };
}

/** Lucky number ka seed formula — wahi jo /api/daily use karta hai.
 *  Local (Phase 1) notification ke liye, taaki phone khud kal ka sahi
 *  shubh ank nikaal sake. */
export function luckyNumberFor(dateStr: string, sign: DailySignKey): number {
  let seed = 0;
  for (const ch of `${dateStr}:${sign}`) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  return (seed % 9) + 1;
}

/** Aaj ki date, Asia/Kolkata, YYYY-MM-DD. */
export function todayIST(date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}
