import { NextResponse } from "next/server";
import { and, eq } from "drizzle-orm";
import { getUser } from "@/auth";
import { db } from "@/index";
import { users } from "@/schema";
import { calculateVedicMatching } from "@/lib/vedic-matching";
import { TOOL_PRICE_PAISE, TOOL_PRICE_RUPEES } from "@/lib/tool-pricing";
import { recordWalletCharge } from "@/lib/wallet-ledger";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const FREE_MATCHING_LIMIT = 2;
const COST_PER_MATCHING_PAISE = TOOL_PRICE_PAISE.matching; // ₹2, unchanged — see lib/tool-pricing.ts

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
  te: { manglik: "కుజ దోషం", nadi: "నాడి దోషం", bhakoot: "భకూట దోషం", present: "ఉంది", cancelled: "నివారణ అయ్యింది", absent: "దోషం లేదు" },
  ta: { manglik: "செவ்வாய் தோஷம்", nadi: "நாடி தோஷம்", bhakoot: "பகூட தோஷம்", present: "உள்ளது", cancelled: "நீங்கியது", absent: "தோஷம் இல்லை" },
  kn: { manglik: "ಮಂಗಳ ದೋಷ", nadi: "ನಾಡಿ ದೋಷ", bhakoot: "ಭಕೂಟ ದೋಷ", present: "ಇದೆ", cancelled: "ನಿವಾರಣೆಯಾಗಿದೆ", absent: "ದೋಷ ಇಲ್ಲ" },
  bn: { manglik: "মঙ্গল দোষ", nadi: "নাড়ী দোষ", bhakoot: "ভকূট দোষ", present: "আছে", cancelled: "নিবারিত", absent: "কোনো দোষ নেই" },
  mr: { manglik: "मंगळ दोष", nadi: "नाडी दोष", bhakoot: "भकूट दोष", present: "आहे", cancelled: "निवारण झाले", absent: "कोणताही दोष नाही" },
  gu: { manglik: "મંગળ દોષ", nadi: "નાડી દોષ", bhakoot: "ભકૂટ દોષ", present: "છે", cancelled: "નિવારણ થયું", absent: "કોઈ દોષ નથી" },
  ml: { manglik: "ചൊവ്വാ ദോഷം", nadi: "നാടി ദോഷം", bhakoot: "ഭകൂട ദോഷം", present: "ഉണ്ട്", cancelled: "പരിഹരിച്ചു", absent: "ദോഷമില്ല" },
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

// Har koota ka seedha, real-life matlab — hi / hinglish / en.
// Baaki 7 bhashaon me English fallback (note: poora 10-language copy abhi nahi hai).
const KOOTA_PLAIN: Record<string, Record<string, string>> = {
  hi: {
    Varna: "सामाजिक तालमेल — आप दोनों एक-दूसरे के साथ सहज रहते हैं",
    Vashya: "एक-दूसरे को समझना और साथ चलना",
    Tara: "भाग्य का साथ — अच्छे समय में एक-दूसरे का सहारा",
    Yoni: "आपसी आकर्षण और रोज़ की लय",
    "Graha Maitri": "सोच और मन का मेल — mental compatibility",
    Gana: "स्वभाव का तालमेल — आदतें एक-दूसरे से मिलती हैं",
    Bhakoot: "भावनात्मक स्थिरता — मुश्किल समय में साथ खड़े रहना",
    Nadi: "स्वास्थ्य और संतान सुख का संकेत",
  },
  hinglish: {
    Varna: "Social taal-mel — aap dono ek-doosre ke saath sahaj rehte hain",
    Vashya: "Ek-doosre ko samajhna aur saath chalna",
    Tara: "Bhagya ka saath — achhe samay me ek-doosre ka sahara",
    Yoni: "Aapsi aakarshan aur roz ki lay",
    "Graha Maitri": "Soch aur mann ka mel — mental compatibility",
    Gana: "Swabhav ka taal-mel — aadatein ek-doosre se milti hain",
    Bhakoot: "Bhavnatmak sthirta — mushkil samay me saath khade rehna",
    Nadi: "Swasthya aur santan sukh ka sanket",
  },
  en: {
    Varna: "Social harmony — you both feel at ease with each other",
    Vashya: "Understanding each other and moving together",
    Tara: "Fortune's support — standing by each other in good times",
    Yoni: "Mutual attraction and everyday rhythm",
    "Graha Maitri": "Meeting of minds — mental compatibility",
    Gana: "Matching temperaments — habits that go together",
    Bhakoot: "Emotional stability — standing together in hard times",
    Nadi: "A sign of health and happiness with children",
  },
};

const BAND_WORD: Record<string, Record<string, string>> = {
  hi: { excellent: "बहुत ही अच्छा", "very-good": "बहुत अच्छा", good: "अच्छा", average: "ठीक-ठाक", "needs-improvement": "ध्यान देने लायक" },
  hinglish: { excellent: "bahut hi achha", "very-good": "bahut achha", good: "achha", average: "theek-thaak", "needs-improvement": "dhyaan dene layak" },
  en: { excellent: "excellent", "very-good": "very good", good: "good", average: "average", "needs-improvement": "needs some care" },
};

const MSG_TXT: Record<string, Record<string, string>> = {
  hi: {
    soulPrefix: "{boy} और {girl} का मिलान",
    soulSuffix: "है। हर रिश्ते में कुछ बातें अच्छी होती हैं, कुछ पर थोड़ा ध्यान देना होता है — नीचे दोनों साफ-साफ बताई गई हैं।",
    attentionPrefix: "ध्यान देने वाली बात: ",
    noAttention: "कोई खास चिंता की बात नहीं दिख रही — सब कुछ संतुलित है।",
    adviceDosha: "मांगलिक दोष के बारे में शांति से समझने के लिए गीता जी से एक बार बात करें — पहली चैट FREE है।",
    adviceCare: "जिन बातों पर ध्यान देना है, उन पर रोज़ थोड़ी बातचीत और एक-दूसरे को सुनना ही सबसे अच्छा उपाय है।",
    adviceGood: "परिणाम को साथ बैठकर देखें, और आगे की बात परिवार से आराम से करें।",
    nextMuhurat: "शुभ मुहूर्त के लिए गीता जी से चैट करें — कुंडली देखकर बताएँगी।",
    nextDasha: "दशा की detail के लिए गीता जी से बात करें।",
    nextChat: "ज्योतिषी से बात करें — पहली चैट FREE",
    nextPdf: "PDF डाउनलोड करें",
    disclaimer: "यह मिलान एक मार्गदर्शक है, अंतिम फैसला नहीं।",
  },
  hinglish: {
    soulPrefix: "{boy} aur {girl} ka milan",
    soulSuffix: "hai. Har rishte me kuch baatein achhi hoti hain, kuch par thoda dhyaan dena hota hai — neeche dono saaf-saaf batayi gayi hain.",
    attentionPrefix: "Dhyaan dene wali baat: ",
    noAttention: "Koi khaas chinta ki baat nahi dikh rahi — sab kuch santulit hai.",
    adviceDosha: "Manglik dosh ke baare me shaanti se samajhne ke liye Gita ji se ek baar baat karein — pehli chat FREE hai.",
    adviceCare: "Jin baaton par dhyaan dena hai, un par roz thodi baat-cheet aur ek-doosre ko sunna hi sabse achha upaay hai.",
    adviceGood: "Result ko saath baith kar dekhein, aur aage ki baat parivaar se aaram se karein.",
    nextMuhurat: "Shubh muhurat ke liye Gita ji se chat karein — kundli dekh kar batayengi.",
    nextDasha: "Dasha ki detail ke liye Gita ji se baat karein.",
    nextChat: "Jyotishi se baat karein — First Chat FREE",
    nextPdf: "Download PDF",
    disclaimer: "Ye milan ek guide hai, final faisla nahi.",
  },
  en: {
    soulPrefix: "The match of {boy} and {girl}",
    soulSuffix: "is. Every relationship has some strong points and some things that need a little care — both are listed clearly below.",
    attentionPrefix: "Something to be mindful of: ",
    noAttention: "Nothing worrying stands out — everything looks balanced.",
    adviceDosha: "To understand the Manglik dosha calmly, talk to Gita ji once — the first chat is FREE.",
    adviceCare: "For the points that need care, a little daily conversation and listening to each other is the best remedy.",
    adviceGood: "Go through the result together, and discuss the next steps with the family calmly.",
    nextMuhurat: "For an auspicious muhurat, chat with Gita ji — she will check the Kundli and tell you.",
    nextDasha: "For dasha details, talk to Gita ji.",
    nextChat: "Talk to the astrologer — First Chat FREE",
    nextPdf: "Download PDF",
    disclaimer: "This match is a guide, not a final decision.",
  },
};

// getGeneral: computed result se messages banao — koi date/dasha/muhurat invent NAHI karte.
// Pehle yeh function thi hi nahi (undefined call -> 500, charge ke BAAD), isliye user
// paise dekar bhi result nahi paata tha. Ab yeh charge se PEHLE chalta hai.
function getGeneral(lang: string, result: any): GeneralMessages {
  const plain = KOOTA_PLAIN[lang] || KOOTA_PLAIN.en;
  const txt = MSG_TXT[lang] || MSG_TXT.en;
  const band = BAND_WORD[lang] || BAND_WORD.en;
  const label = getLabel(result.totalScore);
  const bandWord = band[label] || band.good;

  const details = Array.isArray(result.details) ? result.details : [];
  const byFractionDesc = [...details].sort(function (a, b) {
    return b.score / b.max - a.score / a.max;
  });
  const byFractionAsc = [...details].sort(function (a, b) {
    return a.score / a.max - b.score / b.max;
  });

  // GOOD: sabse strong 2-3 koota (score > 0 wale)
  const strengths = byFractionDesc
    .filter(function (d) { return d.score > 0; })
    .slice(0, 3)
    .map(function (d) { return d.name + " — " + (plain[d.name] || d.meaning || ""); });
  if (strengths.length === 0) {
    strengths.push(txt.noAttention);
  }

  // CARE: sabse kamzor 1-2 koota (full score nahi mila), narmi se
  let attentionAreas = byFractionAsc
    .filter(function (d) { return d.score < d.max; })
    .slice(0, 2)
    .map(function (d) { return txt.attentionPrefix + d.name + " — " + (plain[d.name] || d.meaning || ""); });
  if (attentionAreas.length === 0) {
    attentionAreas = [txt.noAttention];
  }

  // Sirf EK clear next step — dosha ho to usi par, warna kamzor koota par, warna aage ki baat par
  const manglikOpen = result.doshas && result.doshas.manglik && result.doshas.manglik.present && !result.doshas.manglik.cancelled;
  const practicalAdvice = [manglikOpen ? txt.adviceDosha : attentionAreas.length > 0 && byFractionAsc[0] && byFractionAsc[0].score < byFractionAsc[0].max ? txt.adviceCare : txt.adviceGood];

  const soulSummary = txt.soulPrefix + " " + result.totalScore + "/36 (" + bandWord + ") " + txt.soulSuffix;

  return {
    soulSummary: soulSummary,
    strengths: strengths,
    attentionAreas: attentionAreas,
    practicalAdvice: practicalAdvice,
    nextMuhurat: txt.nextMuhurat,
    nextDasha: txt.nextDasha,
    nextChat: txt.nextChat,
    nextPdf: txt.nextPdf,
    disclaimer: txt.disclaimer,
  };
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

    // Pehle saare messages banao — agar yahan kuch gadbad ho to charge NAHI hoga.
    // (Pehle charge pehle hota tha, phir undefined getGeneral() 500 deta tha — user paise dekar bhi result nahi paata tha.)
    let g: GeneralMessages;
    try {
      g = getGeneral(lang, result);
    } catch (msgError: any) {
      console.error("Matching messages failed:", msgError && msgError.message);
      return NextResponse.json({ code: "CALC_ERROR", error: errText(lang, "calc") }, { status: 500 });
    }

    let charged: string = "premium";
    if (!isPremium) {
      charged = await chargeOnce(user.id);
      if (charged === "none") {
        return NextResponse.json({ code: "INSUFFICIENT_BALANCE", error: errText(lang, "balance"), pricePaise: COST_PER_MATCHING_PAISE, priceRupees: TOOL_PRICE_RUPEES.matching, freeLeft: 0 }, { status: 402 });
      }
      // Paid generation succeeded: record the ₹2 deduction in the
      // wallet ledger (for /wallet history). Never throws.
      if (charged === "paid") {
        await recordWalletCharge(user.id, "matching", COST_PER_MATCHING_PAISE);
      }
    }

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