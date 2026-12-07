import { NextResponse } from "next/server";
import { sql, eq, and, lt, gte } from "drizzle-orm";

import { db } from "@/index";
import { aiResponseCache, users } from "@/schema";
import { TOOL_PRICE_PAISE } from "@/lib/tool-pricing";
import { findIndianCity } from "@/lib/indian-cities";
import {
  displayNakshatra,
  displayPlanet,
  displayRashi,
  resolveKundliLang,
  type KundliLang,
} from "@/lib/kundli-i18n";
import { RASHIS_HI, chartSummary, type KundliChart } from "@/vedic";
import {
  GEMINI_MAX_ATTEMPTS,
  geminiBackoffMs,
  isRetryableGeminiStatus,
  parseRetryAfterSeconds,
} from "@/lib/gemini-retry";

const REQUEST_TIMEOUT_MS = 18_000;
// Same default as the shared Gemini helper (lib/gemini.ts): the Kundli
// path used to pin the oldest default while the rest of the app moved
// on, so its generateContent call could fail outright while chat
// worked. GEMINI_MODEL still overrides everywhere.
const DEFAULT_MODEL = "gemini-3.8-flash";
const FREE_KUNDLI_LIMIT = 2;
const COST_PER_KUNDLI_PAISE = TOOL_PRICE_PAISE.kundli; // ₹2, unchanged — see lib/tool-pricing.ts

// Prompt badalne par isko bump karo, taaki purane cached jawab na aayein
const PROMPT_VERSION = "v2";

export type PlaceHit = {
  lat: number;
  lng: number;
  timeZone: string;
};

export type InterpretationStatus =
  | "ready"
  | "quota"
  | "unavailable"
  | "not_configured"
  | "empty";

export const SUPPORTED_LANGUAGES = [
  "hi",
  "hinglish",
  "en",
  "te",
  "ta",
  "kn",
  "bn",
  "mr",
  "gu",
  "ml",
] as const;

export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

// ---------- JSON error ----------
export function jsonError(message: string, status: number) {
  return NextResponse.json(
    { error: message },
    {
      status,
      headers: { "Cache-Control": "no-store" },
    }
  );
}

// ---------- Validation ----------
export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function validDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const [y, m, d] = value.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));

  return (
    y >= 1900 &&
    date.getUTCFullYear() === y &&
    date.getUTCMonth() === m - 1 &&
    date.getUTCDate() === d
  );
}

export function validTime(value: string): boolean {
  if (!/^\d{2}:\d{2}$/.test(value)) return false;

  const [h, m] = value.split(":").map(Number);

  return h >= 0 && h <= 23 && m >= 0 && m <= 59;
}

// ---------- Public chart ----------
export function publicChart(chart: KundliChart) {
  return {
    lagna: {
      rashiName: chart.lagna.rashiName,
      rashiNameHi: RASHIS_HI[chart.lagna.rashi],
      degreeInSign: chart.lagna.degreeInSign,
    },

    moonSign: {
      rashiName: chart.moonSign.rashiName,
      rashiNameHi: RASHIS_HI[chart.moonSign.rashi],
    },

    nakshatra: {
      name: chart.nakshatra.name,
      pada: chart.nakshatra.pada,
    },

    currentDasha: chart.currentDasha
      ? {
          maha: chart.currentDasha.maha.lord,
          mahaUntil: chart.currentDasha.maha.end.slice(0, 10),
          antar: chart.currentDasha.antar.lord,
          antarUntil: chart.currentDasha.antar.end.slice(0, 10),
        }
      : null,
        planets: chart.planets.map((planet) => ({
      planet: planet.planet,
      longitude: planet.longitude,       // जोड़ें
      rashi: planet.rashi,               // जोड़ें
      rashiName: planet.rashiName,
      degreeInSign: planet.degreeInSign, // जोड़ें (डिग्री दिखाने के लिए जरूरी)
      house: planet.house,
      nakshatra: planet.nakshatra,       // जोड़ें (नक्षत्र दिखाने के लिए जरूरी)
      retrograde: planet.retrograde,
    })),
      };
}
   
// ---------- Calculated report ----------
// SANNI's rule (2026-12-05): the calculated Kundli summary must be in the
// language the user chose — it used to be hardcoded Hindi ("Ram ki ganana
// ki gayi Kundli") on every locale. Terms use the same display rule as the
// client (chosen language first, light English aid in parentheses); the
// language itself never falls back to Hindi — unknown codes fall back
// to English via resolveKundliLang.
type CalcLabels = {
  title: string; // contains "{name}"
  lagna: string;
  moon: string;
  nakshatra: string;
  pada: string;
  dasha: string;
  antar: string;
  until: string;
  planets: string;
  house: string;
  retro: string;
  closing: string;
};

const CALC_LABELS: Record<KundliLang, CalcLabels> = {
  hi: {
    title: "{name} की गणना की गई कुंडली",
    lagna: "लग्न",
    moon: "चंद्र राशि",
    nakshatra: "जन्म नक्षत्र",
    pada: "पद",
    dasha: "वर्तमान महादशा",
    antar: "अंतरदशा",
    until: "तक",
    planets: "ग्रह स्थिति",
    house: "भाव",
    retro: "(वक्री)",
    closing: "✨ ये कुंडली आपके जन्म के ग्रहों की स्थिति पर आधारित है।",
  },
  hinglish: {
    title: "{name} ki ganana ki gayi Kundli",
    lagna: "Lagna",
    moon: "Chandra Rashi",
    nakshatra: "Janm Nakshatra",
    pada: "Pada",
    dasha: "Current Mahadasha",
    antar: "Antardasha",
    until: "tak",
    planets: "Planet Positions",
    house: "House",
    retro: "(Vakri)",
    closing: "✨ Ye Kundli aapke janm ke grahon ki sthiti par based hai.",
  },
  en: {
    title: "{name}'s calculated Kundli",
    lagna: "Lagna",
    moon: "Moon Sign",
    nakshatra: "Birth Nakshatra",
    pada: "Pada",
    dasha: "Current Mahadasha",
    antar: "Antardasha",
    until: "until",
    planets: "Planet Positions",
    house: "House",
    retro: "(retrograde)",
    closing: "✨ This Kundli is based on the positions of the planets at your birth.",
  },
  te: {
    title: "{name} గారి లెక్కించిన Kundli",
    lagna: "Lagna",
    moon: "Moon Sign",
    nakshatra: "Birth Nakshatra",
    pada: "Pada",
    dasha: "Current Mahadasha",
    antar: "Antardasha",
    until: "వరకు",
    planets: "Planet Positions",
    house: "భావం",
    retro: "(retrograde)",
    closing: "ఈ Kundli మీ పుట్టిన సమయంలో planets యొక్క స్థానాలపై ఆధారపడి ఉంది.",
  },
  ta: {
    title: "{name}-இன் கணக்கிடப்பட்ட Kundli",
    lagna: "Lagna",
    moon: "Moon Sign",
    nakshatra: "Birth Nakshatra",
    pada: "Pada",
    dasha: "Current Mahadasha",
    antar: "Antardasha",
    until: "வரை",
    planets: "Planet Positions",
    house: "பாவம்",
    retro: "(retrograde)",
    closing: "இந்த Kundli உங்கள் பிறப்பின்போது planets இருந்த நிலைகளை அடிப்படையாகக் கொண்டது.",
  },
  kn: {
    title: "{name} ಅವರ ಲೆಕ್ಕ ಹಾಕಿದ Kundli",
    lagna: "Lagna",
    moon: "Moon Sign",
    nakshatra: "Birth Nakshatra",
    pada: "Pada",
    dasha: "Current Mahadasha",
    antar: "Antardasha",
    until: "ವರೆಗೆ",
    planets: "Planet Positions",
    house: "ಭಾವ",
    retro: "(retrograde)",
    closing: "ಈ Kundli ನಿಮ್ಮ ಜನನದ ಸಮಯದಲ್ಲಿ planets ಇದ್ದ ಸ್ಥಾನಗಳನ್ನು ಆಧರಿಸಿದೆ.",
  },
  bn: {
    title: "{name}-এর হিসাব করা Kundli",
    lagna: "Lagna",
    moon: "Moon Sign",
    nakshatra: "Birth Nakshatra",
    pada: "Pada",
    dasha: "Current Mahadasha",
    antar: "Antardasha",
    until: "পর্যন্ত",
    planets: "Planet Positions",
    house: "ভাব",
    retro: "(retrograde)",
    closing: "এই Kundli আপনার জন্মের সময় planets-এর অবস্থানের উপর ভিত্তি করে তৈরি।",
  },
  mr: {
    title: "{name} ची मोजलेली Kundli",
    lagna: "Lagna",
    moon: "Moon Sign",
    nakshatra: "Birth Nakshatra",
    pada: "Pada",
    dasha: "Current Mahadasha",
    antar: "Antardasha",
    until: "पर्यंत",
    planets: "Planet Positions",
    house: "भाव",
    retro: "(retrograde)",
    closing: "ही Kundli तुमच्या जन्माच्या वेळी planets च्या स्थानांवर आधारित आहे.",
  },
  gu: {
    title: "{name} ની ગણતરી કરેલી Kundli",
    lagna: "Lagna",
    moon: "Moon Sign",
    nakshatra: "Birth Nakshatra",
    pada: "Pada",
    dasha: "Current Mahadasha",
    antar: "Antardasha",
    until: "સુધી",
    planets: "Planet Positions",
    house: "ભાવ",
    retro: "(retrograde)",
    closing: "આ Kundli તમારા જન્મ સમયે planets ની સ્થિતિ પર આધારિત છે.",
  },
  ml: {
    title: "{name} ന്റെ കണക്കുകൂട്ടിയ Kundli",
    lagna: "Lagna",
    moon: "Moon Sign",
    nakshatra: "Birth Nakshatra",
    pada: "Pada",
    dasha: "Current Mahadasha",
    antar: "Antardasha",
    until: "വരെ",
    planets: "Planet Positions",
    house: "ഭാവം",
    retro: "(retrograde)",
    closing: "ഈ Kundli നിങ്ങളുടെ ജനന സമയത്ത് planets ന്റെ സ്ഥാനങ്ങളെ അടിസ്ഥാനമാക്കിയുള്ളതാണ്.",
  },
};

export function calculatedReport(
  name: string,
  chart: KundliChart,
  lang: string | null | undefined = "en",
): string {
  const l = resolveKundliLang(lang);
  const t = CALC_LABELS[l];
  const view = publicChart(chart);

  const lines = [
    t.title.replace("{name}", name),
    `${t.lagna}: ${displayRashi(view.lagna.rashiName, l)} ${view.lagna.degreeInSign}°`,
    `${t.moon}: ${displayRashi(view.moonSign.rashiName, l)}`,
    `${t.nakshatra}: ${displayNakshatra(view.nakshatra.name, l)}, ${t.pada} ${view.nakshatra.pada}`,
  ];

  if (view.currentDasha) {
    lines.push(
      `${t.dasha}: ${displayPlanet(view.currentDasha.maha, l)} (${view.currentDasha.mahaUntil} ${t.until}), ${t.antar}: ${displayPlanet(view.currentDasha.antar, l)}`,
    );
  }

  lines.push(`${t.planets}:`);

  for (const planet of view.planets) {
    lines.push(
      `${displayPlanet(planet.planet, l)} — ${displayRashi(planet.rashiName, l)}, ${t.house} ${planet.house}` +
        (planet.retrograde ? ` ${t.retro}` : ""),
    );
  }

  // Disclaimer yahan nahi. Legal line app footer / Terms mein ek baar rakho.
  lines.push(t.closing);

  return lines.join("\n");
}

// ---------- Place lookup ----------
// Order: Open-Meteo (GeoNames, towns/cities) -> Nominatim (OpenStreetMap,
// villages/suburbs/localities — the source that knows "Lajpat Nagar" or
// "Bahua") -> bundled major-city list. A manually typed place is never
// rejected here just because the first source missed it.
export async function resolvePlace(place: string): Promise<PlaceHit | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(
      "https://geocoding-api.open-meteo.com/v1/search?count=5&format=json&name=" +
        encodeURIComponent(place),
      {
        cache: "no-store",
        signal: controller.signal,
      }
    );

    if (response.ok) {
      const data: unknown = await response.json();

      if (isRecord(data) && Array.isArray(data.results)) {
        for (const item of data.results) {
          if (!isRecord(item)) continue;

          if (
            typeof item.latitude === "number" &&
            typeof item.longitude === "number" &&
            typeof item.timezone === "string" &&
            item.timezone
          ) {
            return {
              lat: item.latitude,
              lng: item.longitude,
              timeZone: item.timezone,
            };
          }
        }
      }
    }

    const nominatim = await nominatimPlace(place);
    if (nominatim) return nominatim;
    return fallbackPlace(place);
  } catch {
    const nominatim = await nominatimPlace(place).catch(() => null);
    if (nominatim) return nominatim;
    return fallbackPlace(place);
  } finally {
    clearTimeout(timeout);
  }
}

// Nominatim (OpenStreetMap) — villages, suburbs, localities, postcodes.
// India-only search; the whole country is one timezone (Asia/Kolkata).
async function nominatimPlace(place: string): Promise<PlaceHit | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);
  try {
    const response = await fetch(
      "https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=3&countrycodes=in&q=" +
        encodeURIComponent(place.split(",")[0].trim()),
      {
        cache: "no-store",
        signal: controller.signal,
        headers: {
          "User-Agent": "GitaTalk/1.0 (https://www.gitatalk.in)",
          "Accept-Language": "en",
        },
      }
    );
    if (!response.ok) return null;
    const data: unknown = await response.json();
    if (!Array.isArray(data) || data.length === 0) return null;
    const item = data[0];
    if (!isRecord(item)) return null;
    const lat = parseFloat(String(item.lat ?? ""));
    const lon = parseFloat(String(item.lon ?? ""));
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
    return { lat, lng: lon, timeZone: "Asia/Kolkata" };
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

// Fallback when Open-Meteo is unreachable or finds nothing: major
// Indian cities resolve from a local list (lib/indian-cities.ts), so
// typing "Delhi" or "Mumbai" in onboarding can never dead-end on a
// place lookup. Returns null for places outside the list, exactly
// like the old behaviour.
function fallbackPlace(place: string): PlaceHit | null {
  const city = findIndianCity(place);
  if (!city) return null;
  return { lat: city.lat, lng: city.lng, timeZone: city.timeZone };
}

// ---------- Gemini helpers ----------
function extractText(data: unknown): string {
  if (!isRecord(data) || !Array.isArray(data.candidates)) {
    return "";
  }

  const candidate = data.candidates[0];

  if (!isRecord(candidate) || !isRecord(candidate.content)) {
    return "";
  }

  const parts = candidate.content.parts;

  if (!Array.isArray(parts)) return "";

  return parts
    .filter(
      (part): part is Record<string, unknown> =>
        isRecord(part) && typeof part.text === "string" && part.thought !== true
    )
    .map((part) => part.text as string)
    .join("")
    .trim();
}

function getLangInstruction(lang: string): string {
  const map: Record<string, string> = {
    hi: "Write strictly in Hindi using Devanagari script.",
    hinglish:
      "Write strictly in Hinglish (Roman Hindi mixed naturally with English).",
    en: "Write strictly in English.",
    te: "Write strictly in Telugu script.",
    ta: "Write strictly in Tamil script.",
    kn: "Write strictly in Kannada script.",
    bn: "Write strictly in Bengali script.",
    mr: "Write strictly in Marathi using Devanagari script.",
    gu: "Write strictly in Gujarati script.",
    ml: "Write strictly in Malayalam script.",
  };

  // Unknown language: fall back to English, never Hindi — the page must
  // stay in the language the user chose (SANNI rule, 2026-12-05).
  return map[lang] || map.en;
}

// Cache key for a Kundli interpretation — shared by write + read so a
// returning user gets their saved interpretation back on reload
// (GET), instead of it silently disappearing.
export function kundliCacheKey(params: {
  dateOfBirth: string;
  timeOfBirth: string;
  placeOfBirth: string;
  language: string;
}): string {
  return [
    "kundli",
    PROMPT_VERSION,
    params.dateOfBirth,
    params.timeOfBirth,
    params.placeOfBirth.toLowerCase().replace(/\s+/g, ""),
    params.language,
  ].join("_");
}

/** The saved interpretation for these exact birth details, if one was cached. */
export async function getCachedInterpretation(params: {
  dateOfBirth: string;
  timeOfBirth: string;
  placeOfBirth: string;
  language: string;
}): Promise<string | null> {
  try {
    const cached = await db
      .select()
      .from(aiResponseCache)
      .where(eq(aiResponseCache.questionKey, kundliCacheKey(params)))
      .limit(1);
    const text = cached[0]?.aiAnswer?.trim();
    return text || null;
  } catch {
    return null;
  }
}
export async function writeInterpretation(params: {
  name: string;
  dateOfBirth: string;
  timeOfBirth: string;
  placeOfBirth: string;
  chart: KundliChart;
  language: string;
}): Promise<{ text: string | null; status: InterpretationStatus }> {
  const cacheKey = kundliCacheKey({
    dateOfBirth: params.dateOfBirth,
    timeOfBirth: params.timeOfBirth,
    placeOfBirth: params.placeOfBirth,
    language: params.language,
  });

  try {
    const cached = await db
      .select()
      .from(aiResponseCache)
      .where(eq(aiResponseCache.questionKey, cacheKey))
      .limit(1);

    if (cached[0]?.aiAnswer?.trim()) {
      return { text: cached[0].aiAnswer, status: "ready" };
    }
  } catch {
    // Cache errors are non-fatal
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  const model = process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;

  if (!apiKey) {
    // Nothing else logs this: without the key EVERY reading fails
    // silently and the user only sees "not available". Log it so the
    // Vercel logs answer "why is the AI reading missing?" next time.
    console.error("Kundli interpretation: GEMINI_API_KEY is not configured.");
    return { text: null, status: "not_configured" };
  }

  // One failure used to mean "no AI reading, forever": POST returned the
  // chart with interpretation null, the cache stayed empty, GET never
  // retried, and the client offered no retry — so the PDF (window.print
  // of the result) showed only the "not available" note. Retry
  // transient failures (429 / 5xx / timeout / network) up to 3 attempts
  // with backoff; a 4xx other than 429 is never retried.
  let lastStatus: InterpretationStatus = "unavailable";

  for (let attempt = 0; attempt < GEMINI_MAX_ATTEMPTS; attempt++) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/" +
          encodeURIComponent(model) +
          ":generateContent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          cache: "no-store",
          signal: controller.signal,

          body: JSON.stringify({
            systemInstruction: {
              parts: [
                {
                  text:
                    `You are Acharya, a warm, wise, confident Vedic astrologer with 30 years of experience. ` +
                    `${getLangInstruction(params.language)} ` +
                    `Speak like a trusted family astrologer: personal, calm, and specific. ` +
                    `Listen first: open with one gentle line acknowledging what this person may be feeling right now, before any chart talk. ` +
                    `Use simple everyday words, no heavy Sanskrit jargon. ` +
                    `Use ONLY the calculated chart facts supplied; never invent placements. ` +
                    `Open with 2 specific, relatable observations drawn from Lagna, Moon sign and Nakshatra, so the person feels seen. ` +
                    `Then give short sections: Swabhav (Nature), Career, Rishte (Relationships), and Current Phase (using the running Mahadasha/Antardasha, with a sense of timing). ` +
                    `Phrase insights with the confidence of a Vedic astrologer: state what the book/rule says for this chart — "aisa hua to aisa hi hoga" — in simple words, using only the calculated chart facts. Give timing from the running Mahadasha/Antardasha. ` +
                    `Do not use the word "guarantee" at all — neither to promise one nor to deny one; just say what the chart says. ` +
                    `NEVER create fear, mention death, serious illness, or say a dosha will cause harm. ` +
                    `Only mention a dosha if it is supported by the calculated chart facts. ` +
                    `Frame any challenge as "ek cheez par dhyan dein" with one simple, practical upay (habit, mindset, or a light ritual). ` +
                    `Do not pressure the user to pay or return. ` +
                    `End with one warm, curious line inviting them to ask about a specific area (career, marriage, upcoming dasha), ` +
                    `and mention one thing in the chart worth exploring next.`,
                },
              ],
            },

            contents: [
              {
                role: "user",
                parts: [
                  {
                    text:
                      `Write the reflection in the requested language. Keep it under 250 words, easy to read on a phone.\n\n` +
                      `${chartSummary(params.chart, params.name)}\n` +
                      `Place: ${params.placeOfBirth}`,
                  },
                ],
              },
            ],

            generationConfig: {
              maxOutputTokens: 900,
              temperature: 0.7,
            },
          }),
        },
      );

      if (response.status === 429) {
        console.error("Kundli interpretation: Gemini quota hit (HTTP 429).");
        lastStatus = "quota";
        if (attempt < GEMINI_MAX_ATTEMPTS - 1) {
          await sleep(
            geminiBackoffMs(
              attempt,
              parseRetryAfterSeconds(response.headers.get("retry-after")),
            ),
          );
          continue;
        }
        return { text: null, status: "quota" };
      }

      if (!response.ok) {
        // 4xx other than 429 (e.g. model not found) can never succeed
        // on retry; 5xx is transient.
        console.error("Kundli interpretation: Gemini unavailable, HTTP", response.status);
        if (!isRetryableGeminiStatus(response.status)) {
          return { text: null, status: "unavailable" };
        }
        lastStatus = "unavailable";
        if (attempt < GEMINI_MAX_ATTEMPTS - 1) {
          await sleep(
            geminiBackoffMs(
              attempt,
              parseRetryAfterSeconds(response.headers.get("retry-after")),
            ),
          );
          continue;
        }
        return { text: null, status: "unavailable" };
      }

      const text = extractText(await response.json());

      if (!text) {
        // The model answered but with no usable text — retrying the
        // same prompt will not help.
        console.error("Kundli interpretation: Gemini returned empty text.");
        return { text: null, status: "empty" };
      }

      try {
        await db
          .insert(aiResponseCache)
          .values({
            questionKey: cacheKey,
            originalQuestion: "Kundli interpretation for " + params.name,
            aiAnswer: text,
          })
          .onConflictDoNothing();
      } catch {
        // Cache saving is non-fatal
      }

      return { text, status: "ready" };
    } catch (error) {
      // Timeout / network failure: transient, retry unless exhausted.
      console.error("Gemini interpretation error:", error);
      lastStatus = "unavailable";
      if (attempt < GEMINI_MAX_ATTEMPTS - 1) {
        await sleep(geminiBackoffMs(attempt));
        continue;
      }
      return { text: null, status: "unavailable" };
    } finally {
      clearTimeout(timeout);
    }
  }

  return { text: null, status: lastStatus };
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
// ---------- Billing ----------
export type ChargeKind = "free" | "paid" | "none";

// Pehle free quota (2), warna wallet se ₹2. Dono atomic hain.
// Premium users never reach this function — the route skips charging
// for them (see app/api/kundli/route.ts), like matching/palm/face do.
export async function chargeForKundli(userId: string): Promise<ChargeKind> {
  const free = await db
    .update(users)
    .set({ freeKundliUsed: sql`${users.freeKundliUsed} + 1` })
    .where(
      and(eq(users.id, userId), lt(users.freeKundliUsed, FREE_KUNDLI_LIMIT))
    )
    .returning({ id: users.id });

  if (free.length > 0) return "free";

  const paid = await db
    .update(users)
    .set({
      walletBalancePaise: sql`${users.walletBalancePaise} - ${COST_PER_KUNDLI_PAISE}`,
    })
    .where(
      and(
        eq(users.id, userId),
        gte(users.walletBalancePaise, COST_PER_KUNDLI_PAISE)
      )
    )
    .returning({ id: users.id });

  return paid.length > 0 ? "paid" : "none";
}

export async function refundKundli(userId: string, kind: ChargeKind) {
  try {
    if (kind === "free") {
      await db
        .update(users)
        .set({ freeKundliUsed: sql`GREATEST(${users.freeKundliUsed} - 1, 0)` })
        .where(eq(users.id, userId));
    } else if (kind === "paid") {
      await db
        .update(users)
        .set({
          walletBalancePaise: sql`${users.walletBalancePaise} + ${COST_PER_KUNDLI_PAISE}`,
        })
        .where(eq(users.id, userId));
    }
  } catch (error) {
    console.error("Kundli refund error:", error);
  }
}
