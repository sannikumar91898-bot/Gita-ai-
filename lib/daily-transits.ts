/**
 * Daily planetary transits — REAL positions, computed, never invented.
 *
 * Used by the Daily Rashifal pages ("Aaj ki Grah Sthiti" section) so the
 * page content changes every day (freshness for SEO) instead of showing
 * the same static template.
 *
 * Method — same engine as the Kundli chart (vedic.ts) and the Panchang
 * (lib/panchang-calc.ts):
 * - astronomy-engine ephemeris (real astronomical positions)
 * - Lahiri ayanamsa (same linear model as vedic.ts) → sidereal longitudes
 * - Positions evaluated at 12:00 IST (06:30 UTC) of the requested date,
 *   so one value represents "today".
 * - Retrograde: same next-day-delta method as computeChart in vedic.ts.
 * - Rahu/Ketu: mean node, same formula as vedic.ts.
 * - Tithi / Nakshatra: reused from computePanchang (evaluated at sunrise).
 *
 * If any of this cannot be computed, the caller must show nothing rather
 * than a guessed value — this module throws instead of returning fakes.
 */

import * as Astronomy from "astronomy-engine";
import { lahiriAyanamsa, RASHIS, NAKSHATRAS } from "../vedic";
import { computePanchang } from "./panchang-calc";

const norm = (d: number) => ((d % 360) + 360) % 360;

function daysSinceJ2000(date: Date): number {
  return (date.getTime() - Date.UTC(2000, 0, 1, 12)) / 86400000;
}

function tropicalLongitude(body: Astronomy.Body, date: Date): number {
  const vec = Astronomy.GeoVector(body, date, true);
  return norm(Astronomy.Ecliptic(vec).elon);
}

/** Mean north node longitude (tropical), same formula as vedic.ts. */
function meanNorthNode(date: Date): number {
  const d = daysSinceJ2000(date);
  return norm(125.0445479 - 0.05295377 * d);
}

/** "YYYY-MM-DD" of an instant in Asia/Kolkata. */
export function istDateString(at: Date): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(at);
  const get = (t: string) => parts.find((p) => p.type === t)!.value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}

export type TransitPlanet = {
  planet: string;
  /** 0-11, Aries = 0. */
  rashi: number;
  rashiName: string;
  /** Degrees inside the sign, 0-30. */
  degreeInSign: number;
  nakshatra: string;
  retrograde: boolean;
};

export type DailyTransits = {
  /** "YYYY-MM-DD" in Asia/Kolkata. */
  date: string;
  /** Weekday index 0 (Sunday) - 6 (Saturday). */
  weekday: number;
  /** Tithi at sunrise (from computePanchang). */
  tithi: string;
  tithiNumber: number;
  paksha: "Shukla" | "Krishna";
  /** Moon's nakshatra at sunrise (from computePanchang). */
  nakshatra: string;
  planets: TransitPlanet[];
  /** ISO instant the positions were evaluated at. */
  computedAt: string;
};

const BODIES: { name: string; body: Astronomy.Body }[] = [
  { name: "Sun", body: Astronomy.Body.Sun },
  { name: "Moon", body: Astronomy.Body.Moon },
  { name: "Mercury", body: Astronomy.Body.Mercury },
  { name: "Venus", body: Astronomy.Body.Venus },
  { name: "Mars", body: Astronomy.Body.Mars },
  { name: "Jupiter", body: Astronomy.Body.Jupiter },
  { name: "Saturn", body: Astronomy.Body.Saturn },
];

/**
 * Compute today's transits. `now` defaults to the current instant;
 * the positions are evaluated at 12:00 IST of that date.
 */
export function computeDailyTransits(now: Date = new Date()): DailyTransits {
  const date = istDateString(now);
  const [y, m, d] = date.split("-").map(Number);
  // 12:00 IST = 06:30 UTC.
  const at = new Date(Date.UTC(y, m - 1, d, 6, 30, 0));
  const nextDay = new Date(at.getTime() + 86400000);
  const ay = lahiriAyanamsa(at);

  const toTransit = (
    planet: string,
    lon: number,
    lonNext: number,
  ): TransitPlanet => {
    const rashi = Math.floor(lon / 30);
    let delta = lonNext - lon;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    return {
      planet,
      rashi,
      rashiName: RASHIS[rashi],
      degreeInSign: Math.round((lon % 30) * 100) / 100,
      nakshatra: NAKSHATRAS[Math.floor(lon / (360 / 27))],
      retrograde:
        planet === "Rahu" || planet === "Ketu"
          ? true
          : planet !== "Sun" && planet !== "Moon" && delta < 0,
    };
  };

  const planets: TransitPlanet[] = BODIES.map(({ name, body }) => {
    const lon = norm(tropicalLongitude(body, at) - ay);
    const lonNext = norm(tropicalLongitude(body, nextDay) - ay);
    return toTransit(name, lon, lonNext);
  });

  // Rahu/Ketu — mean node, always retrograde (same as vedic.ts).
  const rahuLon = norm(meanNorthNode(at) - ay);
  const rahuLonNext = norm(meanNorthNode(nextDay) - ay);
  planets.push(toTransit("Rahu", rahuLon, rahuLonNext));
  planets.push(toTransit("Ketu", norm(rahuLon + 180), norm(rahuLonNext + 180)));

  const panchang = computePanchang({ date });

  return {
    date,
    weekday: panchang.weekday,
    tithi: panchang.tithi,
    tithiNumber: panchang.tithiNumber,
    paksha: panchang.paksha,
    nakshatra: panchang.nakshatra,
    planets,
    computedAt: at.toISOString(),
  };
}
