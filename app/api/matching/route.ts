import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { getUser } from "@/auth";
import { db } from "@/index";
import { users } from "@/schema";
import { calculateVedicMatching } from "@/lib/vedic-matching";
import { TOOL_PRICE_PAISE, TOOL_PRICE_RUPEES } from "@/lib/tool-pricing";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const FREE_MATCHING_LIMIT = 2;
const COST_PER_MATCHING_PAISE = TOOL_PRICE_PAISE.matching; // ₹2, unchanged — see lib/tool-pricing.ts

type LangKey = "hi" | "hinglish" | "en" | "te" | "ta" | "kn" | "bn" | "mr" | "gu" | "ml";
const LANG_KEYS: string[] = ["hi", "hinglish", "en", "te", "ta", "kn", "bn", "mr", "gu", "ml"];

interface GeneralMessages {
  soulSummary: string;
  strengths: string[];
  attentionAreas: string[];
  practicalAdvice: string[];
  nextMuhurat: string;
  nextDasha: string;
  nextChat: string;
  nextPdf: string;
  disclaimer: string;
}

const ERR: Record<string, Record<string, string>> = {
  hi: {
    login: "कृपया पहले लॉगिन करें।",
    invalid: "कृपया दोनों का नाम, जन्म तिथि, जन्म समय और जन्म स्थान सही भरें।",
    future: "जन्म तिथि भविष्य की नहीं हो सकती। कृपया सही जन्म तिथि डालें।",
    balance: "आपके फ्री मिलान खत्म हो गए हैं। जारी रखने के लिए वॉलेट रिचार्ज करें।",
    calc: "कुंडली की गणना में समस्या आई। कृपया दोबारा कोशिश करें।",
  },
  hinglish: {
    login: "Kripya pehle login karein.",
    invalid: "Kripya dono ka naam, janm tithi, janm samay aur janm sthan sahi bharein.",
    future: "Janm tithi bhavishya ki nahi ho sakti. Kripya sahi janm tithi daalein.",
    balance: "Aapke free milan khatam ho gaye hain. Jaari rakhne ke liye wallet recharge karein.",
    calc: "Kundli ki ganana mein problem aayi. Kripya dobara try karein.",
  },
  en: {
    login: "Please login first.",
    invalid: "Please fill both names, birth dates, birth times and birth places correctly.",
    future: "Birth date cannot be in the future. Please enter a valid birth date.",
    balance: "Your free matchings are over. Please recharge your wallet to continue.",
    calc: "There was a problem calculating the Kundli. Please try again.",
  },
};

function errText(lang: string, key: string): string {
  const d = ERR[lang] || ERR.en;
  return d[key] || ERR.en[key];
}

const DOSHA_TXT: Record<string, Record<string, string>> = {
  hi: { manglik: "मंगल दोष", nadi: "नाड़ी दोष", bhakoot: "भकूट दोष", present: "उपस्थित", cancelled: "निवारित (दोष भंग)", absent: "कोई दोष नहीं" },
  hinglish: { manglik: "Manglik Dosh", nadi: "Nadi Dosh", bhakoot: "Bhakoot Dosh", present: "Upasthit", cancelled: "Nivarit", absent: "Koi dosh nahi" },
  en: { manglik: "Manglik Dosha", nadi: "Nadi Dosha", bhakoot: "Bhakoot Dosha", present: "Present", cancelled: "Cancelled", absent: "No dosha" },
};

function buildDoshaNotes(lang: string, doshas: any): string[] {
  const t = DOSHA_TXT[lang] || DOSHA_TXT.en;
  return ["manglik", "nadi", "bhakoot"].map(function (k) {
    const d = doshas[k];
    const status = !d.present ? t.absent : d.cancelled ? t.cancelled : t.present;
    let line = t[k] + ": " + status;
    if (lang === "hi" && d.present && d.reason) line += " — " + d.reason;
    return line;
  });
}

function getLabel(score: number): string {
  if (score >= 32) return "excellent";
  if (score >= 25) return "very-good";
  if (score >= 18) return "good";
  if (score >= 12) return "average";
  return "needs-improvement";
}

interface PersonInput {
  name: string;
  dob: string;
  time: string;
  lat: number;
  lon: number;
  tz?: string;
}

function readPerson(raw: any): PersonInput | null {
  if (!raw || typeof raw !== "object") return null;
  const name = String(raw.name || "").replace(/[<>]/g, "").trim().slice(0, 40);
  const dob = String(raw.dob || "");
  const time = String(raw.time || "").slice(0, 5);
  const lat = Number(raw.lat);
  const lon = Number(raw.lon);
  if (!name) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dob)) return null;
  if (!/^\d{2}:\d{2}$/.test(time)) return null;
  if (!isFinite(lat) || !isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) return null;
  const tz = typeof raw.tz === "string" ? raw.tz : undefined;
  return { name: name, dob: dob, time: time, lat: lat, lon: lon, tz: tz };
}

function getOffsetMinutes(p: PersonInput, guessMs: number): number {
  if (p.tz) {
    try {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: p.tz,
        hourCycle: "h23",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      }).formatToParts(new Date(guessMs));
      const v: Record<string, number> = {};
      parts.forEach(function (x) {
        if (x.type !== "literal") v[x.type] = Number(x.value);
      });
      const asUtc = Date.UTC(v.year, v.month - 1, v.day, v.hour, v.minute);
      return Math.round((asUtc - guessMs) / 60000);
    } catch (e) {
      // neeche fallback chalega
    }
  }
  if (p.lat >= 6 && p.lat <= 38 && p.lon >= 68 && p.lon <= 98) return 330;
  return Math.round(p.lon / 15) * 60;
}

function toUtcDate(p: PersonInput): Date | null {
  const y = Number(p.dob.slice(0, 4));
  const mo = Number(p.dob.slice(5, 7));
  const d = Number(p.dob.slice(8, 10));
  const hh = Number(p.time.slice(0, 2));
  const mm = Number(p.time.slice(3, 5));
  if (y < 1900 || mo < 1 || mo > 12 || d < 1 || d > 31 || hh > 23 || mm > 59) return null;
  const guess = Date.UTC(y, mo - 1, d, hh, mm);
  const chk = new Date(guess);
  if (chk.getUTCMonth() !== mo - 1 || chk.getUTCDate() !== d) return null;
  const offset = getOffsetMinutes(p, guess);
  return new Date(guess - offset * 60000);
}

// Free count ya wallet se ek matching ka charge. Race-safe (compare-and-set).
async function chargeOnce(userId: string): Promise<"free" | "paid" | "none"> {
  for (let i = 0; i < 3; i++) {
    const rows = await db.select().from(users).where(eq(users.id, userId)).limit(1);
    const row = rows[0];
    if (!row) return "none";
    const used = row.matchingCount || 0;
    const wallet = row.walletBalancePaise || 0;
    if (used < FREE_MATCHING_LIMIT) {
      const upd = await db
        .update(users)
        .set({ matchingCount: used + 1 })
        .where(and(eq(users.id, userId), eq(users.matchingCount, used)))
        .returning({ id: users.id });
      if (upd.length > 0) return "free";
    } else if (wallet >= COST_PER_MATCHING_PAISE) {
      const upd = await db
        .update(users)
        .set({ walletBalancePaise: wallet - COST_PER_MATCHING_PAISE })
        .where(and(eq(users.id, userId), eq(users.walletBalancePaise, wallet)))
        .returning({ id: users.id });
      if (upd.length > 0) return "paid";
    } else {
      return "none";
    }
  }
  return "none";
}

export async function POST(request: Request) {
  let lang = "en";
  try {
    const user = await getUser();

    let body: any = null;
    try {
      body = await request.json();
    } catch (e) {
      body = null;
    }
    const rawLang = body && typeof body.language === "string" ? body.language : "en";
    lang = LANG_KEYS.indexOf(rawLang) >= 0 ? rawLang : "en";

    if (!user || user.isGuest) {
      return NextResponse.json({ code: "LOGIN_REQUIRED", error: errText(lang, "login") }, { status: 401 });
    }

    const boy = readPerson(body ? body.boy : null);
    const girl = readPerson(body ? body.girl : null);
    if (!boy || !girl) {
      return NextResponse.json({ code: "INVALID_INPUT", error: errText(lang, "invalid") }, { status: 400 });
    }

    const boyDate = toUtcDate(boy);
    const girlDate = toUtcDate(girl);
    if (!boyDate || !girlDate) {
      return NextResponse.json({ code: "INVALID_INPUT", error: errText(lang, "invalid") }, { status: 400 });
    }
    if (boyDate.getTime() > Date.now() || girlDate.getTime() > Date.now()) {
      return NextResponse.json({ code: "FUTURE_DATE", error: errText(lang, "future") }, { status: 400 });
    }

    const rows = await db.select().from(users).where(eq(users.id, user.id)).limit(1);
    const row = rows[0];
    if (!row) {
      return NextResponse.json({ code: "LOGIN_REQUIRED", error: errText(lang, "login") }, { status: 401 });
    }
    const isPremium = Boolean(row.premiumUntil && new Date(row.premiumUntil) > new Date());
    const used = row.matchingCount || 0;
    const wallet = row.walletBalancePaise || 0;
    const freeLeft = Math.max(0, FREE_MATCHING_LIMIT - used);

    if (!isPremium && freeLeft === 0 && wallet < COST_PER_MATCHING_PAISE) {
      return NextResponse.json({ code: "INSUFFICIENT_BALANCE", error: errText(lang, "balance"), pricePaise: COST_PER_MATCHING_PAISE, priceRupees: TOOL_PRICE_RUPEES.matching, freeLeft: 0 }, { status: 402 });
    }

    let result: any;
    try {
      result = calculateVedicMatching(
        boyDate,
        girlDate,
        { latitude: boy.lat, longitude: boy.lon },
        { latitude: girl.lat, longitude: girl.lon },
      );
    } catch (calcError: any) {
      console.error("Matching calculation failed:", calcError && calcError.message);
      return NextResponse.json({ code: "CALC_ERROR", error: errText(lang, "calc") }, { status: 500 });
    }

    let charged: string = "premium";
    if (!isPremium) {
      charged = await chargeOnce(user.id);
      if (charged === "none") {
        return NextResponse.json({ code: "INSUFFICIENT_BALANCE", error: errText(lang, "balance"), pricePaise: COST_PER_MATCHING_PAISE, priceRupees: TOOL_PRICE_RUPEES.matching, freeLeft: 0 }, { status: 402 });
      }
    }

    const g = getGeneral(lang as LangKey);
    const soul = g.soulSummary.replace("{boy}", boy.name).replace("{girl}", girl.name);

    return NextResponse.json({
      success: true,
      totalScore: result.totalScore,
      label: getLabel(result.totalScore),
      details: result.details,
      doshas: result.doshas,
      boy: result.boy,
      girl: result.girl,
      messages: {
        soulSummary: soul,
        strengths: g.strengths,
        attentionAreas: g.attentionAreas,
        practicalAdvice: g.practicalAdvice,
        nextMuhurat: g.nextMuhurat,
        nextDasha: g.nextDasha,
        nextChat: g.nextChat,
        nextPdf: g.nextPdf,
        disclaimer: g.disclaimer,
        doshaNotes: buildDoshaNotes(lang, result.doshas),
      },
      charged: charged,
      freeLeft: isPremium ? "unlimited" : charged === "free" ? Math.max(0, freeLeft - 1) : 0,
    });
  } catch (error: any) {
    console.error("Matching API error:", error);
    return NextResponse.json({ code: "SERVER_ERROR", error: errText(lang, "calc") }, { status: 500 });
  }
}