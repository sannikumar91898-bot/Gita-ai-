// app/api/face-reading/route.ts
import { NextResponse } from "next/server";
import OpenAI from "openai";
import { eq, sql, and, lt, gte } from "drizzle-orm";
import { getUser } from "@/auth";
import { db } from "@/index";
import { users } from "@/schema";
import { TOOL_PRICE_PAISE, TOOL_PRICE_RUPEES } from "@/lib/tool-pricing";
import { recordWalletCharge } from "@/lib/wallet-ledger";
import { logFunnelEvent } from "@/lib/analytics-log";
import { rateLimit, getClientIp } from "@/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const modalApiKey = process.env.MODAL_API_KEY;
const modalUrl = process.env.MODAL_API_URL;
const modalModel = process.env.MODAL_VISION_MODEL || "Qwen/Qwen2.5-VL-7B-Instruct";

const modalClient = modalUrl && modalApiKey ? new OpenAI({ baseURL: modalUrl, apiKey: modalApiKey, timeout: 15_000, maxRetries: 0 }) : null;

const groqApiKey = process.env.GROQ_API_KEY;
const groqVisionModel = process.env.GROQ_VISION_MODEL || "qwen/qwen3.8-27b"; 
const groqClient = groqApiKey ? new OpenAI({ baseURL: "https://api.groq.com/openai/v1", apiKey: groqApiKey, timeout: 15_000, maxRetries: 0 }) : null;

const FREE_FACE_SCAN_LIMIT = 2;
const COST_PER_FACE_SCAN_PAISE = TOOL_PRICE_PAISE["face-reading"]; // ₹2, unchanged — see lib/tool-pricing.ts

function getLanguageInstruction(lang: string): string {
  const map: Record<string, string> = {
    hi: "Reply strictly in pure Hindi (Devanagari script).",
    hinglish: "Reply strictly in Hinglish (Roman Hindi mixed with English).",
    en: "Reply strictly in English.",
    te: "Reply strictly in Telugu (తెలుగు).",
    ta: "Reply strictly in Tamil (தமிழ்).",
    kn: "Reply strictly in Kannada (ಕನ್ನಡ).",
    bn: "Reply strictly in Bengali (বাংলা).",
    mr: "Reply strictly in Marathi (मराठी).",
    gu: "Reply strictly in Gujarati (ગુજરાતી).",
    ml: "Reply strictly in Malayalam (മലയാളം).",
  };
  return map[lang] || map["hinglish"];
}

function getRejectionMessage(lang: string): string {
  const map: Record<string, string> = {
    hi: "कृपया अपने चेहरे की साफ़ और सीधी फोटो अपलोड करें। चेहरा अच्छी रोशनी में स्पष्ट दिखना चाहिए।",
    hinglish: "Kripya apne chehre ki saaf aur seedhi photo upload karein. Chehra acchi roshni mein clear dikhna chahiye.",
    en: "Please upload a clear, front-facing photo of your face. Your face should be clearly visible in good light.",
  };
  return map[lang] || map["en"];
}
function getPsychologicalUnauthorizedMessage(lang: string): string {
  const map: Record<string, string> = {
    hi: "आपके चेहरे के राज अभी अनकहे हैं। सटीक फेस रीडिंग और अपने भविष्य की सच्चाई जानने के लिए कृपया लॉगिन या रजिस्टर करें।",
    hinglish: "Aapke chehre ke raaz abhi ankahe hain. Sahi face reading aur apne bhavishya ki sachai jaanne ke liye kripya login ya register karein.",
    en: "The secrets of your face are still untold. Please login or register for an accurate face reading and to uncover the truth about your future.",
  };
  return map[lang] || map["en"];
}
function getAIFailureMessage(lang: string): string {
  const map: Record<string, string> = {
    hi: "एआई सर्वर अभी व्यस्त है। कृपया 1 मिनट बाद पुनः प्रयास करें।",
    hinglish: "AI server thoda busy hai. Kripya 1 minute baad try karein.",
    en: "AI server is busy. Please try again in 1 minute.",
  };
  return map[lang] || map["en"];
}
function safeParseJSON(text: string): any {
  try {
    const cleaned = text.replace(/```json/g, "").replace(/```/g, "").trim();
    const start = cleaned.indexOf('{'); const end = cleaned.lastIndexOf('}');
    if (start !== -1 && end !== -1 && end > start) return JSON.parse(cleaned.substring(start, end + 1));
    return JSON.parse(cleaned);
  } catch (err) { return null; }
}

async function callVisionModel(prompt: string, imageBase64: string, imageMime: string): Promise<{ text: string; used: "modal" | "groq" }> {
  const messagesPayload: any[] = [{ role: "user", content: [{ type: "text", text: prompt }, { type: "image_url", image_url: { url: `data:${imageMime};base64,${imageBase64}` } }] }];
  if (modalClient) {
    try {
      const completion = await modalClient.chat.completions.create({ model: modalModel, messages: messagesPayload, temperature: 0.4, response_format: { type: "json_object" } });
      if (completion.choices[0]?.message?.content) return { text: completion.choices[0].message.content, used: "modal" };
    } catch (err: any) { console.error(`[face] Modal failed:`, err?.message); }
  }
  if (groqClient) {
    try {
      const completion = await groqClient.chat.completions.create({ model: groqVisionModel, messages: messagesPayload, temperature: 0.4, response_format: { type: "json_object" } });
      if (completion.choices[0]?.message?.content) return { text: completion.choices[0].message.content, used: "groq" };
    } catch (err: any) { console.error(`[face] Groq failed:`, err?.message); }
  }
  throw new Error("ALL_AI_PROVIDERS_FAILED");
}

export async function POST(request: Request) {
  let language = "hinglish";
  try {
    const user = await getUser();
    const formData = await request.formData();
    language = (formData.get("language") as string) || "hinglish";

    if (!user || user.isGuest) return NextResponse.json({ code: "LOGIN_REQUIRED", error: "Unauthorized" }, { status: 401 });

    // SECURITY: AI kharch ki raksha — ek user/IP baar-baar scan karke
    // API bill na badha sake (invalid photo par bhi AI call hota hai).
    if (
      !rateLimit(`face:user:${user.id}`, 6, 60_000) ||
      !rateLimit(`face:user:${user.id}:hr`, 30, 3_600_000) ||
      !rateLimit(`face:ip:${getClientIp(request)}`, 20, 60_000)
    ) {
      return NextResponse.json(
        { code: "RATE_LIMITED", error: "Too many scans. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    await logFunnelEvent("tool_start", "face-reading");

    const [userRow] = await db.select().from(users).where(eq(users.id, user.id)).limit(1);
    if (!userRow) return NextResponse.json({ error: "User not found" }, { status: 404 });

    const isPremium = Boolean(userRow.premiumUntil && new Date(userRow.premiumUntil) > new Date());
    
    // 🔥 अब यह एरर नहीं देगा क्योंकि schema में कॉलम आ गया है
    const freeScansUsed = userRow.freeFaceScansUsed || 0; 
    const walletBalance = userRow.walletBalancePaise || 0;
    const freeScansLeft = Math.max(0, FREE_FACE_SCAN_LIMIT - freeScansUsed);

    if (!isPremium && freeScansLeft === 0 && walletBalance < COST_PER_FACE_SCAN_PAISE) {
      return NextResponse.json({ code: "WALLET_RECHARGE_REQUIRED", error: "Free scans exhausted.", freeLeft: 0, pricePaise: COST_PER_FACE_SCAN_PAISE, priceRupees: TOOL_PRICE_RUPEES["face-reading"] }, { status: 402 }); 
    }

    const imageFile = formData.get("image") as File | null;
    if (!imageFile || imageFile.size === 0) return NextResponse.json({ error: "INVALID_IMAGE" }, { status: 400 });
    if (imageFile.size > 10 * 1024 * 1024) return NextResponse.json({ error: "INVALID_IMAGE" }, { status: 400 });

    const bytes = await imageFile.arrayBuffer();
    const base64Image = Buffer.from(bytes).toString("base64");
    const prompt = `You are a warm, empathetic Vedic Face Reader who listens first. Begin in your mind by acknowledging what this person may be feeling right now, then share the reading confidently, as per the face-reading rules for what you see — "aisa hua to aisa hi hota hai" — in simple everyday words, no heavy jargon, no scary predictions, no fear. Do not use the word "guarantee". Never mention death, serious illness, or say a feature will cause harm. If something looks difficult, frame it softly as "ek cheez par dhyan dein" with one simple, free, practical step. ${getLanguageInstruction(language)}

IMAGE VALIDATION (CRITICAL):
If the image is NOT a clear, front-facing human face (e.g., a wall, a dog, a hand, a document, a blurry photo, or anything with no clearly visible face), return EXACTLY:
{"isFace": false, "rejectionMessage": "${getRejectionMessage(language)}"}

If the image IS a clear face, return ONLY a valid JSON object with isFace: true, title, insight, hook, suggestedChatPrompt.`;

    let aiText: string;
    try {
      const out = await callVisionModel(prompt, base64Image, imageFile.type);
      aiText = out.text;
    } catch (err: any) {
      return NextResponse.json({ error: "AI_ERROR", message: getAIFailureMessage(language) }, { status: 500 });
    }

    const result = safeParseJSON(aiText);
    if (!result) return NextResponse.json({ error: "AI_ERROR" }, { status: 500 });
    if (result.error === "INVALID_IMAGE") return NextResponse.json(result, { status: 422 });

    // No face in the photo → 422, NO charge (same gate Palmistry has
    // with isHand). A wall or a dog must never get a fabricated
    // reading, and must never be charged for one.
    if (result.isFace === false) {
      return NextResponse.json(
        {
          error: "INVALID_IMAGE",
          message: result.rejectionMessage || getRejectionMessage(language),
        },
        { status: 422 },
      );
    }

    // Empty/garbage output is NOT a success: 500 without charging.
    // (Previously the "..." fallbacks below charged the user for
    // empty model output.)
    const title = typeof result.title === "string" ? result.title.trim() : "";
    const insight = typeof result.insight === "string" ? result.insight.trim() : "";
    const hook = typeof result.hook === "string" ? result.hook.trim() : "";
    if (!title || !insight || !hook) {
      console.error("[face] Empty model output:", aiText.slice(0, 200));
      return NextResponse.json({ error: "AI_ERROR", message: getAIFailureMessage(language) }, { status: 500 });
    }

    // Charge only on success. The free update is guarded AND checked:
    // if a concurrent request took the last free scan, fall through to
    // the paid deduction instead of giving this scan away.
    let charged: "free" | "paid" | "none" = "none";
    if (!isPremium) {
      // Guarded updates (like Kundli): a concurrent request cannot
      // spend the same free scan or wallet balance twice.
      if (freeScansLeft > 0) {
        // 🔥 अब सीधा sql कमांड चलेगा
        const free = await db.update(users).set({ freeFaceScansUsed: sql`${users.freeFaceScansUsed} + 1` }).where(and(eq(users.id, user.id), lt(users.freeFaceScansUsed, FREE_FACE_SCAN_LIMIT))).returning({ id: users.id });
        if (free.length > 0) charged = "free";
      }
      if (charged === "none" && walletBalance >= COST_PER_FACE_SCAN_PAISE) {
        const paid = await db.update(users).set({ walletBalancePaise: sql`${users.walletBalancePaise} - ${COST_PER_FACE_SCAN_PAISE}` }).where(and(eq(users.id, user.id), gte(users.walletBalancePaise, COST_PER_FACE_SCAN_PAISE))).returning({ id: users.id });
        // Only record when the guarded update really deducted.
        // Never throws — a ledger failure must not lose the result.
        if (paid.length > 0) {
          charged = "paid";
          await recordWalletCharge(user.id, "face-reading", COST_PER_FACE_SCAN_PAISE);
        }
      }
    }

    // SECURITY (P0): Agar NE free scan bacha NE wallet se kata — jaise
    // do requests ne ek saath aakar aakhri free scan ke liye race ki —
    // to result FREE mein mat do. 402 bhejo; client user ko /wallet par
    // bhej deta hai (reason=face_limit). Bina charge ke result dena hi
    // double-click free-result bug tha.
    if (!isPremium && charged === "none") {
      return NextResponse.json(
        {
          code: "INSUFFICIENT_BALANCE",
          error: "INSUFFICIENT_BALANCE",
          freeLeft: 0,
          pricePaise: COST_PER_FACE_SCAN_PAISE,
          priceRupees: TOOL_PRICE_RUPEES["face-reading"],
        },
        { status: 402 }
      );
    }

    await logFunnelEvent("tool_complete", "face-reading");

    return NextResponse.json({
      success: true,
      result: { title, insight, hook, suggestedChatPrompt: typeof result.suggestedChatPrompt === "string" ? result.suggestedChatPrompt : "" },
      scansLeft: isPremium ? "Unlimited" : charged === "free" ? Math.max(0, freeScansLeft - 1) : 0,
      pricePaise: COST_PER_FACE_SCAN_PAISE,
      priceRupees: TOOL_PRICE_RUPEES["face-reading"],
    });
  } catch (error: any) {
    return NextResponse.json({ error: "AI_ERROR" }, { status: 500 });
  }
}
