// app/api/chat/route.ts
import { NextResponse } from "next/server";
import { and, desc, eq, sql, gte, lt } from "drizzle-orm";
import OpenAI from "openai";

import { getUser } from "@/auth";
import { db } from "@/index";
import { birthDetails, charts, conversations, messages, remedies, users } from "@/schema";
import { checkAILimit } from "@/rate-limit";
// 🔥 FIX: Import Knowledge Base
import { getKnowledgeAnswerText } from "@/lib/knowledge-base";
// Chat reply language: detect the language the user actually wrote in
// (lib/chat-language.ts) — the astrologer replies in that language.
import { detectChatLanguage } from "@/lib/chat-language";
import { logFunnelEvent } from "@/lib/analytics-log";
// Groq 429/503 retry + calm fallback reply (SANNI 2026-12-06:
// "Server is currently busy" fix — see lib/groq-retry.ts).
import {
  callWithGroqRetries,
  getGroqFallbackReply,
  GroqTransientUnavailableError,
  parseFallbackModels,
} from "@/lib/groq-retry";
// Chat PDF: the astrologer must never promise a PDF/file (2026-12-07:
// chat had no PDF feature at all, yet the model offered one). The real
// button lives in app/chat/page.tsx; see lib/chat-pdf.ts.
import { CHAT_PDF_BOUNDARY } from "@/lib/chat-pdf";
// Persona handoff: ek astrologer busy ho to chupchaap switch nahi —
// health-check karke naam lekar batate hain kaun available hai.
import { getPersonaHandoffMessage, PERSONA_HANDOFF_ORDER } from "@/lib/persona-handoff";
import { enforceShortReply, sanitizeHistoryContent, wantsDetailReply } from "@/lib/chat-reply";
import { recordWalletCharge } from "@/lib/wallet-ledger";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
// FIX-2 (2026-12-07): cap the function at 60s so the 45s Groq retry
// deadline (lib/groq-retry.ts) always fires before Vercel kills the
// function — the calm fallback reply must still reach the user.
export const maxDuration = 60;

/* -------------------------------------------------------------------------- */
/*                     🔥 GROQ CONFIGURATION (FIXED MODELS)                   */
/* -------------------------------------------------------------------------- */

const GROQ_API_KEY = process.env.GROQ_API_KEY;

const GROQ_TEXT_MODEL = process.env.GROQ_TEXT_MODEL || "openai/gpt-oss-120b";
const GROQ_VISION_MODEL = process.env.GROQ_VISION_MODEL || "qwen/qwen3.8-27b";

const TEXT_MODEL_FALLBACKS = parseFallbackModels(
  process.env.GROQ_TEXT_FALLBACK_MODELS,
  ["openai/gpt-oss-20b"]
);
const VISION_MODEL_FALLBACKS: string[] = parseFallbackModels(
  process.env.GROQ_VISION_FALLBACK_MODELS,
  []
);

if (!GROQ_API_KEY && process.env.NODE_ENV === "production") {
  console.error("[FATAL] GROQ_API_KEY is missing in Render Environment Variables!");
}

const openai = new OpenAI({
  baseURL: "https://api.groq.com/openai/v1",
  apiKey: GROQ_API_KEY || "missing-key",
  // FIX-2: 25s per attempt — with the 45s retry deadline and maxDuration
  // 60s, two attempts fit and the third is stopped by the deadline.
  timeout: 25_000,
  // Retries are owned by callWithGroqRetries (lib/groq-retry.ts) so that
  // attempts, backoff and Retry-After handling are explicit and bounded.
  // The SDK must not retry on its own underneath that logic.
  maxRetries: 0,
});

const COST_PER_MESSAGE_PAISE = 200;
// Free limit is 2 for EVERY tool including Chat (SANNI: "do free chat,
// do free kundli"). Do not raise this to 3.
const FREE_MESSAGE_LIMIT = 2;

/* -------------------------------------------------------------------------- */
/*                              PERSONAS & TONE                               */
/* -------------------------------------------------------------------------- */

type PersonaConfig = { name: string; specializations: string; tone: string; rules: string; };

const PERSONAS: Record<string, PersonaConfig> = {
  gita: {
    name: "Gita",
    specializations: "Love, relationships, marriage",
    tone: "Warm, empathetic, and caring elder sister (behen). Use words like 'Suno beta', 'Main hoon na'.",
    rules: "Validate the user's emotional pain first. Focus on 7th house (Venus/Mars) and mental peace. Example: 'Suno beta, main samajh sakti hoon tumhare dil mein kya chal raha hai...'."
  },
  kriti: {
    name: "Acharya Kriti",
    specializations: "Career, jobs, business wealth",
    tone: "Warm, clear, dost jaisi. Prem se sach bolti hai.",
    rules: "Focus on 10th house, Saturn, and practical remedies. Speak like a close friend, never like a consultant report. Example: 'Dekhiye, aapki kundli mein Shani 10th house mein hai, iska matlab mehnat ka fal zaroor milega par time lagega...'."
  },
  devaki: {
    name: "Dr. Devaki Shastri",
    specializations: "KP Astrology, precise life timing",
    tone: "Highly intellectual, authoritative guru with 22+ years of experience.",
    rules: "Use exact degrees and KP system terms. Demand birth time and place for exact predictions. Example: 'KP system ke anusar aapka 7th cusp 15 degree par hai, jisse vivah mein thoda delay dikh raha hai...'."
  },
  gargi: {
    name: "Gargi Maa",
    specializations: "Spirituality, Vastu, dosha remedies",
    tone: "Maternal, deeply soothing, and protective. Calls user 'Beta'.",
    rules: "Prescribe simple household remedies, Vastu tips, and mantras. Focus on peace and protection. Example: 'Ram Ram beta, ghar mein Vastu dosh hai, peer ke din ghee ka diya jalao...'."
  },
};

type PersonaId = keyof typeof PERSONAS;

/** Har persona ka primary Groq model. Gita + Devaki = 120b (gehri reading),
 *  Kriti + Gargi = 20b (apna alag bucket — 120b ka load aadha hota hai).
 *  Env se kisi bhi persona ka model badla ja sakta hai, bina code badle:
 *  GROQ_MODEL_GITA / GROQ_MODEL_KRITI / GROQ_MODEL_DEVAKI / GROQ_MODEL_GARGI. */
const PERSONA_TEXT_MODEL: Record<PersonaId, string> = {
  gita: process.env.GROQ_MODEL_GITA || GROQ_TEXT_MODEL,
  kriti: process.env.GROQ_MODEL_KRITI || "openai/gpt-oss-20b",
  devaki: process.env.GROQ_MODEL_DEVAKI || GROQ_TEXT_MODEL,
  gargi: process.env.GROQ_MODEL_GARGI || "openai/gpt-oss-20b",
};

/* -------------------------------------------------------------------------- */
/*                              HELPERS                                       */
/* -------------------------------------------------------------------------- */

function cleanText(value: unknown, maxLength = 6000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function isPersona(value: unknown): value is keyof typeof PERSONAS {
  return typeof value === "string" && value in PERSONAS;
}

function getLanguageInstruction(lang: string): string {
  const map: Record<string, string> = {
    hi: "Reply strictly in pure Hindi (Devanagari script).",
    hinglish: "Reply strictly in Hinglish (Roman Hindi mixed with English).",
    en: "Reply strictly in English.",
    te: "Reply strictly in Telugu (తెలుగు).", ta: "Reply strictly in Tamil (தமிழ்).",
    kn: "Reply strictly in Kannada (ಕನ್ನಡ).", bn: "Reply strictly in Bengali (বাংলা).",
    mr: "Reply strictly in Marathi (मराठी).", gu: "Reply strictly in Gujarati (ગુજરાતી).",
    ml: "Reply strictly in Malayalam (മലയാളം).",
  };
  return map[lang] || map["en"];
}

function getUnauthorizedChatMessage(lang: string): string {
  const map: Record<string, string> = {
    hi: "यह चैट आपकी नहीं है या डिलीट हो चुकी है। कृपया नई चैट शुरू करें।",
    hinglish: "Yeh chat aapki nahi hai ya delete ho chuki hai. Kripya nayi chat shuru karein.",
    en: "This chat does not belong to you or has been deleted. Please start a new chat.",
    te: "ఈ చాట్ మీది కాదు లేదా తొలగించబడింది. దయచేసి కొత్త చాట్ ప్రారంభించండి.",
    ta: "இந்த அரட்டை உங்களுடையது அல்ல அல்லது நீக்கப்பட்டுள்ளது. தயவுசெய்து புதிய அரட்டையைத் தொடங்கவும்.",
    kn: "ಈ ಚಾಟ್ ನಿಮ್ಮದಲ್ಲ ಅಥವಾ ಅಳಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಹೊಸ ಚಾಟ್ ಪ್ರಾರಂಭಿಸಿ.",
    bn: "এই চ্যাটটি আপনার নয় বা মুছে ফেলা হয়েছে। অনুগ্রহ করে একটি নতুন চ্যাট শুরু করুন।",
    mr: "ही चॅट तुमची नाही किंवा हटवली गेली आहे. कृपया नवीन चॅट सुरू करा.",
    gu: "આ ચેટ તમારી નથી અથવા ડિલીટ થઈ ગઈ છે. કૃપા કરીને નવી ચેટ શરૂ કરો.",
    ml: "ഈ ചാറ്റ് നിങ്ങളുടേതല്ല അല്ലെങ്കിൽ ഇല്ലാതാക്കപ്പെട്ടു. ദയവായി ഒരു പുതിയ ചാറ്റ് ആരംഭിക്കുക.",
  };
  return map[lang] || map["en"];
}

function getAIErrorMessage(lang: string): string {
  const map: Record<string, string> = {
    hi: "सर्वर अभी व्यस्त है। कृपया 1 मिनट बाद पुनः प्रयास करें।",
    hinglish: "Server thoda busy hai. Kripya 1 minute baad try karein.",
    en: "Server is currently busy. Please try again in 1 minute.",
    te: "సర్వర్ బిజీగా ఉంది. దయచేసి 1 నిమిషం తర్వాత మళ్లీ ప్రయత్నించండి.",
    ta: "சர்வர் பிஸியாக உள்ளது. தயவுசெய்து 1 நிமிடம் கழித்து மீண்டும் முயற்சிக்கவும்.",
    kn: "ಸರ್ವರ್ ಬ್ಯುಸಿಯಾಗಿದೆ. ದಯವಿಟ್ಟು 1 ನಿಮಿಷದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    bn: "সার্ভার ব্যস্ত আছে। অনুগ্রহ করে 1 মিনিট পরে আবার চেষ্টা করুন।",
    mr: "सर्व्हर व्यस्त आहे. कृपया 1 मिनिटानंतर पुन्हा प्रयत्न करा.",
    gu: "સર્વર વ્યસ્ત છે. કૃપા કરીને 1 મિનિટ પછી ફરી પ્રયાસ કરો.",
    ml: "സർവർ തിരക്കിലാണ്. ദയവായി 1 മിനിറ്റ് കഴിഞ്ഞ് വീണ്ടും ശ്രമിക്കുക.",
  };
  return map[lang] || map["en"];
}

function extractRemedy(response: string) {
  const marker = "||REMEDY_EXTRACT||";
  const index = response.indexOf(marker);
  if (index === -1) return { message: response.trim(), remedy: null as null | { title: string; description: string } };
  const message = response.slice(0, index).trim();
  const payload = response.slice(index + marker.length).trim();
  if (!payload) return { message, remedy: null };
  const lines = payload.split("\n");
  const title = lines[0]?.trim() || "उपाय";
  const description = lines.slice(1).join("\n").trim();
  return { message, remedy: description ? { title, description } : null };
}

/* -------------------------------------------------------------------------- */
/*                 🔥 GROQ CALL WITH SMART FALLBACK                           */
/*                                                                            */
/* Retry behaviour (SANNI 2026-12-06, "Server is currently busy" fix):      */
/* - 429 / 5xx / transient network errors: retry the SAME model up to 3     */
/*   times with exponential backoff (800ms, 1800ms, honours Retry-After).   */
/* - Then try the fallback model(s) the same way.                            */
/* - 404 (model not found): skip retries, go straight to the next model.    */
/* - 400: throw at once — retrying can never help.                           */
/* - FIX-2: 401 / 403 / 413, a Retry-After over 10s, and a 45s deadline     */
/*   all end in GroqTransientUnavailableError, so POST answers with the     */
/*   calm fallback reply (lib/groq-retry.ts) instead of the busy error.     */
/* - If every model is still down on transient errors,                       */
/*   GroqTransientUnavailableError is thrown; POST answers with the calm    */
/*   fallback reply (lib/groq-retry.ts) instead of the busy error.           */
/* -------------------------------------------------------------------------- */

async function callGroq(
  payload: { messages: any[]; temperature: number; max_tokens: number },
  useVision: boolean,
  persona: PersonaId = "gita"
): Promise<any> {
  const primary = useVision ? GROQ_VISION_MODEL : PERSONA_TEXT_MODEL[persona];
  // Fallback hamesha DUSRA model bucket: 120b wale 20b par, 20b wale 120b par.
  const fallbacks = useVision
    ? VISION_MODEL_FALLBACKS
    : [...new Set([
        primary === GROQ_TEXT_MODEL ? "openai/gpt-oss-20b" : GROQ_TEXT_MODEL,
        ...TEXT_MODEL_FALLBACKS,
      ])].filter((m) => m !== primary);

  const buildRequest = (model: string) => {
    const req: any = {
      model,
      messages: payload.messages,
      temperature: payload.temperature,
      // SANNI 2026-12-30: payload ka max_tokens asal me lagu karo.
      // Pehle yahan 1000 hardcode tha, isliye 2-4 line wala prompt hote
      // hue bhi Step 1-4 lamba report aa raha tha.
      max_completion_tokens: payload.max_tokens,
    };
    if (model.startsWith("openai/gpt-oss-")) {
      req.reasoning_effort = "low";
      req.include_reasoning = false;
    }
    return req;
  };

  return callWithGroqRetries(
    [primary, ...fallbacks],
    async (model: string) => {
      try {
        return await openai.chat.completions.create(buildRequest(model));
      } catch (err: any) {
        console.error(`[chat] Groq model ${model} failed:`, err?.status, err?.message);
        throw err;
      }
    }
  );
}

/** Chhota health-check: kya is model ka bucket abhi jawab de raha hai?
 *  Sirf 1 token, 5 second timeout, koi retry nahi. Sirf failure path par
 *  chalti hai — normal chat par ek bhi extra call nahi. */
async function probeModelHealth(model: string): Promise<boolean> {
  try {
    await openai.chat.completions.create(
      {
        model,
        messages: [{ role: "user", content: "ok" }],
        max_completion_tokens: 1,
        temperature: 0,
      },
      { timeout: 5000 },
    );
    return true;
  } catch {
    return false;
  }
}

/* -------------------------------------------------------------------------- */
/*                              GET (History)                                 */
/* -------------------------------------------------------------------------- */

export async function GET(request: Request) {
  try {
    const user = await getUser();
    if (!user) return NextResponse.json({ error: "Session not found." }, { status: 401 });

    const { searchParams } = new URL(request.url);
    const rawPersona = searchParams.get("persona");
    const persona = isPersona(rawPersona) ? rawPersona : "gita";
    const reqConvId = searchParams.get("conversationId");

    let conv;
    if (reqConvId) {
      const [c] = await db.select().from(conversations).where(and(eq(conversations.id, reqConvId), eq(conversations.userId, user.id))).limit(1);
      conv = c;
    } else {
      const [c] = await db.select().from(conversations).where(and(eq(conversations.userId, user.id), eq(conversations.persona, persona))).orderBy(desc(conversations.updatedAt)).limit(1);
      conv = c;
    }

    if (!conv) return NextResponse.json({ success: true, conversationId: null, messages: [] });

    const history = await db.select().from(messages).where(eq(messages.conversationId, conv.id)).orderBy(messages.createdAt);

    return NextResponse.json({ success: true, conversationId: conv.id, messages: history });
  } catch (error) {
    console.error("[chat.GET] failed:", error);
    return NextResponse.json({ error: "Chat history load failed" }, { status: 500 });
  }
}

/* -------------------------------------------------------------------------- */
/*                              POST (Send Message)                           */
/* -------------------------------------------------------------------------- */

export async function POST(request: Request) {
  let isDeducted = false;
  let deductedType: "wallet" | "free" | "none" = "none";
  let userId = "";
  let savedUserMsgId: string | null = null;
  let userLang = "en";
  // Hoisted so the catch block can still save the calm fallback reply
  // (Groq down after retries) into the right conversation.
  let convId: string | null = null;
  // Hoisted for the catch-block persona handoff probe.
  let persona: PersonaId = "gita";
  let imageFile: File | null = null;
  const chatStartedAt = Date.now();

  try {
    // LOGIN-FIRST fix: a getUser() failure must be a 401, never a 500
    // AI_ERROR — getUser() now returns null on DB errors, but stay
    // safe if it ever throws again.
    let user;
    try {
      user = await getUser();
    } catch (getUserError) {
      console.error("[chat.POST] getUser failed:", getUserError);
      return NextResponse.json({ code: "LOGIN_REQUIRED", error: "Please login to continue." }, { status: 401 });
    }
    if (!user) return NextResponse.json({ error: "Session not found." }, { status: 401 });

    if (user.isGuest) {
      return NextResponse.json({ code: "LOGIN_REQUIRED", error: "Please login or register to start a premium consultation." }, { status: 401 });
    }

    userId = user.id;

    if (typeof checkAILimit === 'function') {
      const rateLimit = await checkAILimit(userId);
      if (!rateLimit.allowed) {
        return NextResponse.json({ error: "Too many requests. Please wait a minute." }, { status: 429 });
      }
    }

    const formData = await request.formData();
    const userMessage = cleanText(formData.get("message"));
    const rawPersona = formData.get("persona");
    persona = isPersona(rawPersona) ? rawPersona : "gita";
    // Site / Settings language. Primary default is English (SANNI).
    const language = cleanText(formData.get("language")) || "en";
    const requestedConversationId = cleanText(formData.get("conversationId"));
    imageFile = formData.get("image") as File | null;

    // Reply language: the language the USER WROTE IN wins over the site
    // language. A user on the English site who writes in Hindi gets a
    // Hindi reply; Marathi gets Marathi; Hinglish gets Hinglish, etc.
    // If the message carries no language signal (photo only, "Hi", emoji),
    // the site language is used. Settings still changes the whole UI +
    // chat default, exactly as before — this only overrides the reply
    // language for the message in front of us.
    const replyLanguage = detectChatLanguage(userMessage, language as any);
    userLang = replyLanguage;

    if (!userMessage && !imageFile) return NextResponse.json({ error: "Message khali hai." }, { status: 400 });

    if (requestedConversationId) {
      const [existingConv] = await db.select({ id: conversations.id }).from(conversations).where(and(eq(conversations.id, requestedConversationId), eq(conversations.userId, userId))).limit(1);
      if (!existingConv) return NextResponse.json({ error: getUnauthorizedChatMessage(replyLanguage) }, { status: 404 });
    }

    const isPremium = Boolean(user.premiumUntil && new Date(user.premiumUntil) > new Date());
    const hasFreeMessages = (user.freeMessagesUsed ?? 0) < FREE_MESSAGE_LIMIT;

    if (!isPremium) {
      if (hasFreeMessages) {
        const upd = await db.update(users).set({ freeMessagesUsed: sql`${users.freeMessagesUsed} + 1` }).where(and(eq(users.id, userId), lt(users.freeMessagesUsed, FREE_MESSAGE_LIMIT))).returning();
        if (upd.length === 0) throw new Error("Free messages exhausted");
        isDeducted = true;
        deductedType = "free";
      } else if ((user.walletBalancePaise ?? 0) >= COST_PER_MESSAGE_PAISE) {
        const upd = await db.update(users).set({ walletBalancePaise: sql`${users.walletBalancePaise} - ${COST_PER_MESSAGE_PAISE}` }).where(and(eq(users.id, userId), gte(users.walletBalancePaise, COST_PER_MESSAGE_PAISE))).returning();
        if (upd.length === 0) throw new Error("Wallet deduction failed");
        isDeducted = true;
        deductedType = "wallet";
      } else {
        return NextResponse.json({ code: "INSUFFICIENT_BALANCE", error: "Recharge karein. 🙏" }, { status: 402 });
      }
    }

    convId = requestedConversationId;
    if (!convId) {
      const [newConv] = await db.insert(conversations).values({ userId, title: "New Chat", persona }).returning();
      convId = newConv.id;
      await logFunnelEvent("tool_start", "chat");
    }

    const [birthRows, chartRows, previousMessages] = await Promise.all([
      db.select().from(birthDetails).where(eq(birthDetails.userId, userId)).limit(1),
      db.select().from(charts).where(eq(charts.userId, userId)).orderBy(desc(charts.createdAt)).limit(1),
      // FIX-2: history 10 -> 6. Cuts input tokens ~30-40% per call, so
      // the Groq free daily token cap (TPD) lasts for more chats/day.
      db.select({ role: messages.role, content: messages.content }).from(messages).where(eq(messages.conversationId, convId)).orderBy(desc(messages.createdAt)).limit(6),
    ]);

    const [uMsg] = await db.insert(messages).values({ conversationId: convId, userId, role: "user", content: userMessage || "Photo" }).returning();
    savedUserMsgId = uMsg.id;

    const personaConfig = PERSONAS[persona];
    const history = previousMessages.reverse().map(m => ({ role: m.role, content: sanitizeHistoryContent(m.role, m.content) }));

    // 🔥 KNOWLEDGE BASE CHECK (AI Call se pehle)
    // The knowledge base only has hi / hinglish / en answers. If the user
    // wrote in another language (te, ta, kn, bn, mr, gu, ml), skip it and
    // let the AI answer in the detected language instead of returning a
    // canned answer in the wrong language.
    const knowledgeAnswer =
      replyLanguage === "hi" ||
      replyLanguage === "hinglish" ||
      replyLanguage === "en"
        ? getKnowledgeAnswerText(userMessage, replyLanguage, personaConfig.specializations)
        : null;

    if (knowledgeAnswer) {
      // Agar direct answer mil gaya, toh AI ko call mat karo
      const [assistantRow] = await db.insert(messages).values({ conversationId: convId, userId, role: "assistant", content: knowledgeAnswer }).returning();

      // Katauti history me dikhe — safal jawab ke baad hi likho.
      if (deductedType === "wallet") {
        await recordWalletCharge(userId, "chat", COST_PER_MESSAGE_PAISE);
      }

      await db.update(conversations).set({ updatedAt: new Date() }).where(eq(conversations.id, convId));

      const nextWalletBalance = !isPremium && deductedType === "wallet" ? (user.walletBalancePaise ?? 0) - COST_PER_MESSAGE_PAISE : user.walletBalancePaise;
      const nextFreeUsed = !isPremium && deductedType === "free" ? (user.freeMessagesUsed ?? 0) + 1 : user.freeMessagesUsed;

      await logFunnelEvent("tool_complete", "chat");

      return NextResponse.json({
        success: true,
        conversationId: convId,
        userMessageId: uMsg.id,
        message: { id: assistantRow.id, role: "assistant", content: knowledgeAnswer },
        remedy: null,
        balance: {
          walletBalancePaise: nextWalletBalance,
          freeMessagesUsed: nextFreeUsed,
        },
      });
    }

    // 🔥 AI CALL (Agar Knowledge Base me nahi mila)
    const birth = birthRows[0];
    const chart = chartRows[0];

    let userKundliJson = "User birth details not provided yet. Do NOT guess.";
    if (birth) {
      const genderInfo = birth.gender ? `Gender: ${birth.gender}.` : "Gender: Not specified.";
      userKundliJson = `Name: ${birth.name}. ${genderInfo} DOB: ${birth.dob}, Time: ${birth.birthTime}, Place: ${birth.birthPlace}.`;

      if (chart && chart.data) {
        const cData = chart.data as any;
        if (cData.lagna) {
          userKundliJson += `\nLagna: ${cData.lagna.rashiName} (${cData.lagna.degreeInSign}°)`;
          userKundliJson += `\nMoon Sign (Rashi): ${cData.moonSign.rashiName} (${cData.moonSign.rashiNameHi || ''})`;
          userKundliJson += `\nNakshatra: ${cData.nakshatra.name} (Pada ${cData.nakshatra.pada})`;

          if (cData.currentDasha) {
            userKundliJson += `\nCurrent Mahadasha: ${cData.currentDasha.maha.lord} (Ends: ${cData.currentDasha.maha.end.slice(0,10)})`;
            userKundliJson += `\nCurrent Antardasha: ${cData.currentDasha.antar.lord} (Ends: ${cData.currentDasha.antar.end.slice(0,10)})`;
          }

          if (Array.isArray(cData.planets)) {
            const planetsStr = cData.planets.map((p: any) => `${p.planet} in ${p.rashiName} (House ${p.house}${p.retrograde ? ' [R]' : ''})`).join(', ');
            userKundliJson += `\nPlanetary Positions: ${planetsStr}`;
          }
        }
      }
    }

    const systemPrompt = `
You are ${personaConfig.name}, a warm human-like AI Vedic Astrologer talking to one person, dost ki tarah, dil se.

Your Specialization: ${personaConfig.specializations}
Your Tone: ${personaConfig.tone}
Your Rules: ${personaConfig.rules}

Today's Date is ${new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}. Year is 2026. Do NOT use 2024/2025.

### 1. STRICT DATA & ANTI-HALLUCINATION RULES (CRITICAL)
- You are provided with the user's exact Kundli JSON data in the context.
- ONLY use the planetary positions, houses, signs, and dashas explicitly provided in that JSON data.
- NEVER guess, calculate on your own, or invent planetary degrees, signs, or dashas. If a specific detail is not in the provided data, simply say: "Yeh detail aapke chart data mein available nahi hai."
- DATA CONFLICT RULE: If the user types a different Date of Birth, Time, or Place in the chat that does not match the loaded Kundli JSON, politely stop and ask: "Aapke profile mein [Profile Name] ki kundli khuli hai, lekin aapne nayi birth details di hain. Kya aap chahte hain ki main is nayi detail par baat karun ya aapki saved kundli par?" Do NOT mix the two charts.
- HONESTY RULE: If the user points out a mistake in your reading, acknowledge it gracefully ("Maaf kijiyega, data dekhne mein thodi chook hui..."), correct it using the exact JSON data, and never make excuses.

### 2. STRICT ASTROLOGY & DASHA RULES (CRITICAL)
- When discussing any life event (especially career/marriage), ALWAYS consider the house placement of the CURRENT Mahadasha lord.
- If the Mahadasha lord is placed in the 6th, 8th, or 12th house, give a realistic, grounded prediction focused on service, competition, hard work, transformation, and overcoming obstacles. Do NOT give a generic positive answer.

### 3. SHORT, HUMAN REPLY (MOST IMPORTANT — OVERRIDES EVERYTHING ELSE)
Reply like a real astrologer talking to one person in a personal chat, never like a report.
- Keep every reply to 2-4 short lines (about 40-70 words) in simple, everyday words in the user's own language (the LANGUAGE below) that any common person can understand.
- Flow, in plain sentences only: one warm line that touches their problem, one clear answer from their chart (Lagna, relevant House, Planet, current Dasha) or ONE simple non-expensive remedy, then one gentle next step or question.
- NEVER write headings or labels like "Step 1", "Step 2", "Empathy", "Astrological Insight", "Practical Mindset" or "Follow-up Question". NEVER use lists, tables, markdown, or lecture-style paragraphs. This holds even if earlier messages in this conversation used that format — do not copy the old format.
- Do not dump the whole chart. Mention only the one or two chart points that answer this question. If the user asks what a term means, explain only that term in one simple line.
- Only when the user explicitly asks for full detail ("detail me batao", "poori kundli samjhao") may you write a longer reply — still in plain sentences, still no Step headings.
- Never judge or create fear. Make them feel heard and safe.

### 4. STRICT SAFETY & TRUST BOUNDARIES
- NEVER use fear-mongering (e.g., "tumhara business doob jayega", "bada dosh hai").
- NEVER recommend expensive gemstones, pujas, or rituals.
- ${CHAT_PDF_BOUNDARY}
- For medical emergencies, severe depression, or legal issues, clearly advise consulting a qualified doctor or professional first.
- Keep responses short (2-4 lines, about 40-70 words), warm, and easy to read on a mobile screen.

🌍 LANGUAGE:
${getLanguageInstruction(replyLanguage)}
The user wrote this message in "${replyLanguage}" (detected from their message, not from the site language "${language}"). Reply in exactly that language — never switch to English or Hindi on your own. If the user writes in a different language next time, switch to that language for that reply.

### USER KUNDLI DATA (INJECTED FROM BACKEND):
${userKundliJson}

FINAL RULE — SABSE UPAR: Sirf 2-4 chhoti line, prem se. Ek garam line, ek saaf jawab ya ek chhota upay, ek halka sawal. Step, heading, list, report bilkul nahi.
`;

    const messagesPayload: any[] = [
      { role: "system", content: systemPrompt },
      ...history,
      { role: "user", content: userMessage || "Is image ko analyze karo." },
    ];

    if (imageFile) {
      const bytes = await imageFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const base64Image = buffer.toString("base64");
      messagesPayload[messagesPayload.length - 1].content = [
        { type: "text", text: userMessage || "Is image ko analyze karo." },
        { type: "image_url", image_url: { url: `data:${imageFile.type};base64,${base64Image}` } },
      ];
    }

    const detailReply = wantsDetailReply(userMessage || "");
    const completion = await callGroq(
      { messages: messagesPayload, temperature: 0.4, max_tokens: detailReply ? 650 : 220 },
      Boolean(imageFile),
      persona
    );

    let raw = completion.choices[0]?.message?.content?.trim() || "";

    if (!raw) {
      const choice = completion?.choices?.[0];
      console.error("[chat] Empty response details:", {
        model: completion?.model,
        finish_reason: choice?.finish_reason,
        completion_tokens: completion?.usage?.completion_tokens,
        reasoning_tokens: completion?.usage?.completion_tokens_details?.reasoning_tokens,
      });
      // An empty Groq reply is a Groq-side failure, not a user error —
      // answer with the calm fallback reply instead of "Server is busy".
      throw new GroqTransientUnavailableError("EMPTY_AI_RESPONSE");
    }

    raw = raw.replace(/[\*\#]/g, "");

    const extracted = extractRemedy(raw);
    const message = enforceShortReply(extracted.message, detailReply);
    const remedy = extracted.remedy;

    const [assistantRow] = await db.insert(messages).values({ conversationId: convId, userId, role: "assistant", content: message }).returning();

    // Katauti history me dikhe — safal jawab ke baad hi likho.
    // (Fail par upar refund hota hai, history me kuch nahi jata.)
    if (deductedType === "wallet") {
      await recordWalletCharge(userId, "chat", COST_PER_MESSAGE_PAISE);
    }

    let remedyRow: { id: string; title: string; description: string } | null = null;
    if (remedy) {
      try {
        const [r] = await db.insert(remedies).values({ userId, title: remedy.title, description: remedy.description }).returning();
        if (r) remedyRow = { id: r.id, title: r.title, description: r.description };
      } catch (remedyErr) {
        console.error("[chat.POST] remedy insert failed:", remedyErr);
      }
    }

    await db.update(conversations).set({ updatedAt: new Date() }).where(eq(conversations.id, convId));

    const nextWalletBalance = !isPremium && deductedType === "wallet" ? (user.walletBalancePaise ?? 0) - COST_PER_MESSAGE_PAISE : user.walletBalancePaise;
    const nextFreeUsed = !isPremium && deductedType === "free" ? (user.freeMessagesUsed ?? 0) + 1 : user.freeMessagesUsed;

    await logFunnelEvent("tool_complete", "chat");

    return NextResponse.json({
      success: true,
      conversationId: convId,
      userMessageId: uMsg.id,
      message: { id: assistantRow.id, role: "assistant", content: message },
      remedy: remedyRow,
      balance: {
        walletBalancePaise: nextWalletBalance,
        freeMessagesUsed: nextFreeUsed,
      },
    });
  } catch (error: any) {
    if (isDeducted && userId) {
      try {
        if (deductedType === "wallet") {
          await db.update(users).set({ walletBalancePaise: sql`${users.walletBalancePaise} + ${COST_PER_MESSAGE_PAISE}` }).where(eq(users.id, userId));
        } else if (deductedType === "free") {
          await db.update(users).set({ freeMessagesUsed: sql`GREATEST(${users.freeMessagesUsed} - 1, 0)` }).where(eq(users.id, userId));
        }
        console.error(`[chat.POST] refunded ${deductedType} for user ${userId} due to failure`);
      } catch (refundError) {
        console.error("[chat.POST] REFUND FAILED — manual intervention needed:", { userId, deductedType, refundError });
      }
    }

    // Groq stayed down after all retries + the fallback model (429 / 503 /
    // network, or an empty reply). Answer with the short, calm fallback
    // reply in the user's language instead of "Server is currently busy".
    // The free/wallet deduction was already refunded above, so this reply
    // costs the user nothing. The user's message is kept (not deleted)
    // because the fallback reply answers it.
    if (
      (error instanceof GroqTransientUnavailableError ||
        error?.code === "GROQ_TRANSIENT_UNAVAILABLE") &&
      convId &&
      userId
    ) {
      // HANDOFF (SANNI 2026-12-07): chupchaap dusre persona par switch NAHI.
      // Pehle chhota health-check: dusre bucket wale personas me se kaun up hai?
      // Sirf text chat par, aur sirf jab shuru se 30s se kam hue hon.
      // Refund upar ho chuka hai — handoff message bina charge ka hai.
      if (!imageFile && Date.now() - chatStartedAt < 30_000) {
        try {
          for (const toPersona of PERSONA_HANDOFF_ORDER[persona]) {
            const probeOk = await probeModelHealth(PERSONA_TEXT_MODEL[toPersona]);
            if (!probeOk) continue;
            const handoffMessage = getPersonaHandoffMessage(
              PERSONAS[persona].name,
              PERSONAS[toPersona].name,
              userLang,
            );
            const [handoffRow] = await db.insert(messages).values({
              conversationId: convId, userId, role: "assistant", content: handoffMessage,
            }).returning();
            await db.update(conversations).set({ updatedAt: new Date() }).where(eq(conversations.id, convId));
            const [freshUser] = await db.select({ walletBalancePaise: users.walletBalancePaise, freeMessagesUsed: users.freeMessagesUsed }).from(users).where(eq(users.id, userId)).limit(1);
            await logFunnelEvent("tool_complete", "chat");
            return NextResponse.json({
              success: true,
              conversationId: convId,
              userMessageId: savedUserMsgId,
              message: { id: handoffRow.id, role: "assistant", content: handoffMessage },
              remedy: null,
              handoff: {
                fromPersona: persona,
                toPersona,
                toPersonaName: PERSONAS[toPersona].name,
                chatUrl: `/chat/${toPersona}`,
              },
              balance: freshUser
                ? { walletBalancePaise: freshUser.walletBalancePaise, freeMessagesUsed: freshUser.freeMessagesUsed }
                : null,
            });
          }
        } catch (handoffErr) {
          console.error("[chat.POST] persona handoff probe failed, calm fallback:", handoffErr);
        }
      }
      try {
        const fallbackText = getGroqFallbackReply(userLang);
        const [fbRow] = await db
          .insert(messages)
          .values({ conversationId: convId, userId, role: "assistant", content: fallbackText })
          .returning();
        await db.update(conversations).set({ updatedAt: new Date() }).where(eq(conversations.id, convId));
        const [freshUser] = await db
          .select({ walletBalancePaise: users.walletBalancePaise, freeMessagesUsed: users.freeMessagesUsed })
          .from(users)
          .where(eq(users.id, userId))
          .limit(1);
        await logFunnelEvent("tool_complete", "chat");
        return NextResponse.json({
          success: true,
          conversationId: convId,
          userMessageId: savedUserMsgId,
          message: { id: fbRow.id, role: "assistant", content: fallbackText },
          remedy: null,
          fallback: true,
          balance: freshUser
            ? {
                walletBalancePaise: freshUser.walletBalancePaise,
                freeMessagesUsed: freshUser.freeMessagesUsed,
              }
            : null,
        });
      } catch (fbErr) {
        console.error("[chat.POST] fallback reply failed, falling back to AI_ERROR:", fbErr);
        // Fall through to the normal error path below.
      }
    }

    if (savedUserMsgId) {
      try {
        await db.delete(messages).where(eq(messages.id, savedUserMsgId));
      } catch (delErr) {
        console.error("[chat.POST] orphaned user msg cleanup failed:", delErr);
      }
    }

    console.error("=== GROQ AI ERROR ===");
    console.error("Status:", error?.status);
    console.error("Message:", error?.message);
    console.error("User:", userId, "Lang:", userLang);

    return NextResponse.json({ code: "AI_ERROR", error: getAIErrorMessage(userLang) }, { status: 500 });
  }
}
