// app/api/panchang/route.ts
// Free, no login. Computes the real Panchang for a date (default: today
// in India time) from astronomy — the same Lahiri ayanamsa the Kundli
// calculator uses. Previously the Panchang page showed hardcoded values
// every day ("Shukla Paksha" as a Tithi, fixed 12:00 PM Rahu Kaal);
// this route is the single source of truth for the page now.
import { NextResponse } from "next/server";
import { computePanchang } from "@/lib/panchang-calc";

function todayIST(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export async function GET(request: Request) {
  const dateParam = new URL(request.url).searchParams.get("date") || todayIST();

  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateParam)) {
    return NextResponse.json({ error: "Invalid date. Use YYYY-MM-DD." }, { status: 400 });
  }

  const [y, m, d] = dateParam.split("-").map(Number);
  const check = new Date(Date.UTC(y, m - 1, d));
  if (
    y < 1900 ||
    y > 2100 ||
    check.getUTCFullYear() !== y ||
    check.getUTCMonth() !== m - 1 ||
    check.getUTCDate() !== d
  ) {
    return NextResponse.json({ error: "Invalid date." }, { status: 400 });
  }

  try {
    const p = computePanchang({ date: dateParam });
    return NextResponse.json(
      {
        date: p.date,
        city: "Delhi",
        vaar: p.vaar,
        vaarHi: p.vaarHi,
        tithi: p.tithi,
        tithiNumber: p.tithiNumber,
        paksha: p.paksha,
        pakshaHi: p.pakshaHi,
        nakshatra: p.nakshatra,
        yoga: p.yoga,
        karan: p.karan,
        sunrise: p.sunrise,
        sunset: p.sunset,
        rahuKaal: p.rahuKaal,
        abhijit: p.abhijitMuhurat,
        note: "Values are at sunrise (Delhi). A tithi can change mid-day.",
      },
      { headers: { "Cache-Control": "public, max-age=3600" } },
    );
  } catch (error) {
    console.error("Panchang calculation error:", error);
    return NextResponse.json({ error: "Panchang could not be calculated." }, { status: 500 });
  }
}
