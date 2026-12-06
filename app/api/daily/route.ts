// app/api/daily/route.ts
// HTTP wrapper — asli reading logic lib/daily-reading.ts me hai (Issue #6:
// har rashi ki reading genuinely distinct ho — focus tail per-sign rotate,
// lucky colour aur affirmation sign ke apne).
import { NextResponse } from "next/server";
import { currentMoonSign } from "@/vedic";
import { buildDailyReading, normalizeSignName } from "@/lib/daily-reading";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const signParam = searchParams.get("sign");
  const lang = searchParams.get("lang") || "hinglish";

  // No "General" sign: a reading is always for one of the 12 real signs.
  // Unknown/missing sign is a 400, never a silently wrong reading.
  if (!signParam) {
    return NextResponse.json({ error: "Missing sign." }, { status: 400 });
  }

  const formattedSign = normalizeSignName(signParam);
  const moon = currentMoonSign(new Date());

  try {
    // "Daily" ko actually daily banayein: lucky number har din badalta
    // hai (date + sign se seeded, 1-9), aur aaj ka Chandra sign real
    // transit se aata hai — focus text per-sign general guidance hai,
    // isliye use "accurate"/"sahi" nahi kaha jata.
    const reading = buildDailyReading({
      sign: formattedSign,
      lang,
      date: new Date(),
      moonSign: moon.rashiName,
    });
    if (!reading) {
      return NextResponse.json({ error: "Unknown sign." }, { status: 400 });
    }
    return NextResponse.json({ reading, source: "daily" });
  } catch (error) {
    console.error("Daily API Error:", error);
    // No silent fallback reading: a failed calculation must surface as
    // an error (the page shows its on-page retry state), not as a
    // generic reading for the wrong sign.
    return NextResponse.json({ error: "Horoscope unavailable." }, { status: 500 });
  }
}
