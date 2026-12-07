import { NextResponse } from "next/server";
import { eq, desc } from "drizzle-orm";

import { getUser } from "@/auth";
import { db } from "@/index";
import { birthDetails, charts } from "@/schema";
import { computeChart, type KundliChart } from "@/vedic";
import {
  FREE_GENERATIONS_PER_TOOL,
  TOOL_PRICE_PAISE,
  TOOL_PRICE_RUPEES,
  freeGenerationsLeft,
  isPremiumActive,
} from "@/lib/tool-pricing";

import { getKundliError } from "./messages";
import { recordWalletCharge } from "@/lib/wallet-ledger";
import {
  SUPPORTED_LANGUAGES,
  type ChargeKind,
  type InterpretationStatus,
  type SupportedLanguage,
  calculatedReport,
  chargeForKundli,
  getCachedInterpretation,
  isRecord,
  jsonError,
  publicChart,
  refundKundli,
  resolvePlace,
  validDate,
  validTime,
  writeInterpretation,
} from "./helpers";
import { logFunnelEvent } from "@/lib/analytics-log";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// ---------- GET: Existing Kundli ----------
export async function GET(request: Request) {
  const userRow = await getUser();

  if (!userRow || userRow.isGuest) {
    // Guests have used nothing — freeLeft null hides the badge instead
    // of showing a wrong "0/2" (they get 2 free after login).
    return NextResponse.json(
      { birth: null, chart: null, freeLeft: null, priceRupees: TOOL_PRICE_RUPEES.kundli },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  const isPremium = isPremiumActive(userRow.premiumUntil);
  const freeLeft = isPremium
    ? "unlimited"
    : freeGenerationsLeft(userRow.freeKundliUsed);

  const [birthRows, chartRows] = await Promise.all([
    db
      .select()
      .from(birthDetails)
      .where(eq(birthDetails.userId, userRow.id))
      .limit(1),

    db
      .select()
      .from(charts)
      .where(eq(charts.userId, userRow.id))
      .orderBy(desc(charts.createdAt))
      .limit(1),
  ]);

  const birth = birthRows[0]
    ? {
        name: birthRows[0].name,
        dob: birthRows[0].dob,
        birthTime: birthRows[0].birthTime,
        birthPlace: birthRows[0].birthPlace,
        gender: birthRows[0].gender,
        isBirthTimeUnknown: birthRows[0].isBirthTimeUnknown,
      }
    : null;

  const stored =
    birthRows[0] && chartRows[0] ? (chartRows[0].data as KundliChart) : null;

  // Returning users used to lose their AI interpretation on reload —
  // GET never returned it. Read it back from the same cache POST uses,
  // in the language the client asks for. Unknown/missing language
  // falls back to English, never Hindi (SANNI rule, 2026-12-05).
  const langParam = new URL(request.url).searchParams.get("lang") || "en";
  const language: SupportedLanguage = SUPPORTED_LANGUAGES.includes(
    langParam as SupportedLanguage,
  )
    ? (langParam as SupportedLanguage)
    : "en";
  let interpretation =
    stored && stored.lagna && birthRows[0]
      ? await getCachedInterpretation({
          dateOfBirth: birthRows[0].dob,
          timeOfBirth: birthRows[0].birthTime,
          placeOfBirth: birthRows[0].birthPlace,
          language,
        })
      : null;

  // And if the cache is empty, the generation-time call must have
  // failed once (quota / overload): regenerate from the saved chart
  // instead of showing "not available" forever. No new Kundli, no
  // charge — writeInterpretation never bills. The client retry button
  // re-calls this GET for the same recovery without a reload.
  let interpretationStatus: InterpretationStatus = interpretation
    ? "ready"
    : "empty";

  if (!interpretation && stored && stored.lagna && birthRows[0]) {
    const regenerated = await writeInterpretation({
      name: birthRows[0].name,
      dateOfBirth: birthRows[0].dob,
      timeOfBirth: birthRows[0].birthTime,
      placeOfBirth: birthRows[0].birthPlace,
      chart: stored,
      language,
    });
    interpretation = regenerated.text;
    interpretationStatus = regenerated.status;
  }

  return NextResponse.json(
    {
      birth,
      chart: stored && stored.lagna ? publicChart(stored) : null,
      calculatedReport:
        stored && stored.lagna
          ? calculatedReport(birth?.name || "", stored, language)
          : null,
      interpretation,
      interpretationStatus,
      freeLeft,
      freeTotal: FREE_GENERATIONS_PER_TOOL,
      pricePaise: TOOL_PRICE_PAISE.kundli,
      priceRupees: TOOL_PRICE_RUPEES.kundli,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

// ---------- POST: Generate Kundli ----------
export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return jsonError(getKundliError("en", "invalid_req"), 400);
  }

  if (!isRecord(body)) {
    return jsonError(getKundliError("en", "invalid_req"), 400);
  }

  const requestedLanguage =
    typeof body.language === "string" ? body.language : "en";

  const language: SupportedLanguage = SUPPORTED_LANGUAGES.includes(
    requestedLanguage as SupportedLanguage
  )
    ? (requestedLanguage as SupportedLanguage)
    : "en";

  const consent = body.consent === true;
  // Chat onboarding (step 6) only needs to SAVE the birth details so
  // the user can proceed — it never generates a Kundli here.
  const saveOnly = body.saveOnly === true;
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const dateOfBirth =
    typeof body.dateOfBirth === "string" ? body.dateOfBirth : "";
  const isBirthTimeUnknown = body.isBirthTimeUnknown === true;
  // "Birth time unknown": an empty/missing time means noon (12:00) is
  // assumed, per the FAQ — never a validation failure for these users.
  // A missing time WITHOUT the flag is still rejected below (bad_details).
  const timeOfBirth =
    typeof body.timeOfBirth === "string" && body.timeOfBirth
      ? body.timeOfBirth
      : isBirthTimeUnknown
        ? "12:00"
        : "";
  const placeOfBirth =
    typeof body.placeOfBirth === "string" ? body.placeOfBirth.trim() : "";
  const gender = typeof body.gender === "string" ? body.gender : "other";

  if (!consent) {
    return jsonError(getKundliError(language, "consent"), 400);
  }

  if (!name || !dateOfBirth || !placeOfBirth) {
    return jsonError(getKundliError(language, "missing_fields"), 400);
  }

  if (!validDate(dateOfBirth) || !validTime(timeOfBirth)) {
    return jsonError(getKundliError(language, "bad_details"), 400);
  }

  // "Today" in India time, not UTC — late at night IST, the UTC date is
  // already tomorrow, and a legitimate today-IST DOB was wrongly
  // rejected as a future date.
  const todayStr = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  if (dateOfBirth > todayStr) {
    return jsonError(getKundliError(language, "future_date"), 400);
  }

  let userRow;

  try {
    userRow = await getUser();
  } catch (error) {
    console.error("Kundli authentication error:", error);
    return jsonError(getKundliError(language, "calc_failed"), 500);
  }

  // 🔥 YEH 3 LINES ADD KI GAYI HAIN (Null Guard Fix)
  // Login required to GENERATE a Kundli: guests must log in first
  // (the UI also redirects to /login, but the API must enforce it —
  // never trust the client). Saving birth details only (saveOnly,
  // used by chat onboarding step 6) is allowed for guests: it
  // generates no chart, consumes no free generation and charges
  // nothing — the guest still cannot generate a Kundli or chat
  // until they log in, so the funnel is unchanged.
  if (!userRow) {
    return jsonError(getKundliError(language, "guest_blocked"), 401);
  }
  if (userRow.isGuest && !saveOnly) {
    return jsonError(getKundliError(language, "guest_blocked"), 401);
  }

  // Save-only path (chat onboarding): resolve the place, store the
  // birth details, return. No chart, no charge, no free count used.
  if (saveOnly) {
    const savePlace = await resolvePlace(placeOfBirth);

    if (!savePlace) {
      return jsonError(getKundliError(language, "place_not_found"), 400);
    }

    try {
      await db
        .insert(birthDetails)
        .values({
          userId: userRow.id,
          name,
          gender,
          isBirthTimeUnknown,
          dob: dateOfBirth,
          birthTime: timeOfBirth,
          birthPlace: placeOfBirth,
          lat: savePlace.lat,
          lng: savePlace.lng,
          timeZone: savePlace.timeZone,
          consent: true,
        })
        .onConflictDoUpdate({
          target: birthDetails.userId,
          set: {
            name,
            gender,
            isBirthTimeUnknown,
            dob: dateOfBirth,
            birthTime: timeOfBirth,
            birthPlace: placeOfBirth,
            lat: savePlace.lat,
            lng: savePlace.lng,
            timeZone: savePlace.timeZone,
            consent: true,
            updatedAt: new Date(),
          },
        });
    } catch (error) {
      console.error("Kundli save error:", error);
      return jsonError(getKundliError(language, "calc_failed"), 500);
    }

    return NextResponse.json(
      {
        saved: true,
        birth: {
          name,
          dob: dateOfBirth,
          birthTime: timeOfBirth,
          birthPlace: placeOfBirth,
          gender,
          isBirthTimeUnknown,
        },
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  const isPremium = isPremiumActive(userRow.premiumUntil);
  const freeLeftBefore = isPremium
    ? "unlimited"
    : freeGenerationsLeft(userRow.freeKundliUsed);

  // Early paywall check (Matching pattern): a 3rd+ generation with an
  // empty wallet is told to recharge BEFORE we burn a geocode + a full
  // chart calculation. The atomic chargeForKundli below stays the
  // authority — this is only the fast path, never the decision.
  if (
    !isPremium &&
    freeLeftBefore === 0 &&
    (userRow.walletBalancePaise ?? 0) < TOOL_PRICE_PAISE.kundli
  ) {
    return NextResponse.json(
      {
        error: getKundliError(language, "wallet_recharge"),
        code: "WALLET_RECHARGE_REQUIRED",
        freeLeft: 0,
        pricePaise: TOOL_PRICE_PAISE.kundli,
        priceRupees: TOOL_PRICE_RUPEES.kundli,
      },
      { status: 402, headers: { "Cache-Control": "no-store" } },
    );
  }

  await logFunnelEvent("tool_start", "kundli");

  const place = await resolvePlace(placeOfBirth);

  if (!place) {
    return jsonError(getKundliError(language, "place_not_found"), 400);
  }

  let chart: KundliChart;

  try {
    chart = computeChart({
      dob: dateOfBirth,
      time: timeOfBirth,
      lat: place.lat,
      lng: place.lng,
      timeZone: place.timeZone,
    });
  } catch (error) {
    console.error("Kundli calculation error:", error);
    return jsonError(getKundliError(language, "calc_failed"), 500);
  }

  if (!chart || !chart.lagna) {
    return jsonError(getKundliError(language, "calc_failed"), 500);
  }

  // Build the interpretation BEFORE charging (Matching rule: calculate →
  // build → charge → return). Previously the user was charged first and
  // only then did the AI call run — a quota/outage left them paid with
  // a chart and no interpretation, silently. Now the client sees
  // interpretationStatus and says so honestly when it is not "ready".
  const interpretation = await writeInterpretation({
    name,
    dateOfBirth,
    timeOfBirth,
    placeOfBirth,
    chart,
    language,
  });

  // Premium bypasses the per-generation paywall (unlimited Kundli),
  // exactly like matching / palm / face-reading already do.
  let charged: ChargeKind | "premium";

  if (isPremium) {
    charged = "premium";
  } else {
    try {
      charged = await chargeForKundli(userRow.id);
    } catch (error) {
      console.error("Kundli billing error:", error);
      return jsonError(getKundliError(language, "calc_failed"), 500);
    }
  }

  if (charged === "none") {
    // 3rd+ generation with an empty wallet: paywall. The client
    // redirects to /wallet on 402 (see KundliClient).
    return NextResponse.json(
      {
        error: getKundliError(language, "wallet_recharge"),
        code: "WALLET_RECHARGE_REQUIRED",
        freeLeft: 0,
        pricePaise: TOOL_PRICE_PAISE.kundli,
        priceRupees: TOOL_PRICE_RUPEES.kundli,
      },
      { status: 402, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    await db
      .insert(birthDetails)
      .values({
        userId: userRow.id,
        name,
        gender,
        isBirthTimeUnknown,
        dob: dateOfBirth,
        birthTime: timeOfBirth,
        birthPlace: placeOfBirth,
        lat: place.lat,
        lng: place.lng,
        timeZone: place.timeZone,
        consent: true,
      })
      .onConflictDoUpdate({
        target: birthDetails.userId,
        set: {
          name,
          gender,
          isBirthTimeUnknown,
          dob: dateOfBirth,
          birthTime: timeOfBirth,
          birthPlace: placeOfBirth,
          lat: place.lat,
          lng: place.lng,
          timeZone: place.timeZone,
          consent: true,
          updatedAt: new Date(),
        },
      });

    await db.insert(charts).values({
      userId: userRow.id,
      data: chart,
    });
  } catch (error) {
    console.error("Kundli save error:", error);
    if (charged !== "premium") await refundKundli(userRow.id, charged);
    return jsonError(getKundliError(language, "calc_failed"), 500);
  }

  // Paid generation succeeded and will NOT be refunded from here on:
  // record the ₹2 deduction in the wallet ledger (for /wallet history).
  // Never throws — a ledger failure must not lose the user's result.
  if (charged === "paid") {
    await recordWalletCharge(userRow.id, "kundli", TOOL_PRICE_PAISE.kundli);
  }

  await logFunnelEvent("tool_complete", "kundli");

  return NextResponse.json(
    {
      chart: publicChart(chart),
      calculatedReport: calculatedReport(name, chart, language),
      interpretation: interpretation.text,
      interpretationStatus: interpretation.status,
      charged,
      freeLeft:
        charged === "premium"
          ? "unlimited"
          : charged === "free"
            ? Math.max(0, (freeLeftBefore as number) - 1)
            : 0,
      pricePaise: TOOL_PRICE_PAISE.kundli,
      priceRupees: TOOL_PRICE_RUPEES.kundli,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}