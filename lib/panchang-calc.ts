/**
 * Real Panchang calculation — no hardcoded values.
 *
 * WHY THIS FILE EXISTS (2026-12-03 tools fix):
 * app/[lang]/panchang/PanchangClient.tsx showed the SAME fake values every
 * day — Tithi displayed as "Shukla Paksha" (a paksha, not a tithi), Rahu
 * Kaal "12:00 PM - 1:30 PM", Shubh Muhurat "10:15 AM - 11:45 AM" and
 * sunset "06:15 PM", with no date, no Nakshatra, no Yoga, no Karan.
 * This module computes all five angas (Tithi, Vaar, Nakshatra, Yoga,
 * Karan) from the astronomy-engine ephemeris, using the same Lahiri
 * ayanamsa as vedic.ts (computeChart), plus sunrise/sunset for Delhi
 * (default) so Rahu Kaal is derived from the real day length.
 *
 * Method (standard Vedic definitions, sidereal longitudes):
 * - Tithi: (Moon - Sun) elongation / 12°. 0-14 Shukla, 15-29 Krishna.
 * - Nakshatra: sidereal Moon longitude / 13°20'.
 * - Yoga: (sidereal Sun + sidereal Moon) / 13°20'.
 * - Karan: elongation / 6°; 0 Kimstughna, 1-56 the 7 chara karanas
 *   repeating, 57 Shakuni, 58 Chatushpada, 59 Naga.
 * - Rahu Kaal: the day (sunrise→sunset) split into 8 equal parts;
 *   the segment depends on the weekday (Sun 8, Mon 2, Tue 7, Wed 5,
 *   Thu 6, Fri 4, Sat 3).
 * - Abhijit Muhurat: ~48 minutes centred on local solar noon
 *   (midpoint of sunrise/sunset), labelled approximate.
 * Values are computed at sunrise of the requested date and labelled
 * as such on the page — a Tithi can change mid-day, so the page says
 * so plainly instead of pretending one value covers the whole day.
 */

import * as Astronomy from "astronomy-engine";
import { lahiriAyanamsa, NAKSHATRAS } from "../vedic";

const norm = (d: number) => ((d % 360) + 360) % 360;

export const TITHI_NAMES = [
  "Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami",
  "Shashthi", "Saptami", "Ashtami", "Navami", "Dashami",
  "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi", "Purnima",
  "Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami",
  "Shashthi", "Saptami", "Ashtami", "Navami", "Dashami",
  "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi", "Amavasya",
] as const;

export const YOGA_NAMES = [
  "Vishkambha", "Priti", "Ayushman", "Saubhagya", "Shobhana",
  "Atiganda", "Sukarma", "Dhriti", "Shula", "Ganda",
  "Vriddhi", "Dhruva", "Vyaghata", "Harshana", "Vajra",
  "Siddhi", "Vyatipata", "Variyana", "Parigha", "Shiva",
  "Siddha", "Sadhya", "Shubha", "Shukla", "Brahma",
  "Indra", "Vaidhriti",
] as const;

const CHARA_KARANAS = [
  "Bava", "Balava", "Kaulava", "Taitila", "Garaja", "Vanija", "Vishti",
] as const;

export function karanName(karanIndex: number): string {
  if (karanIndex === 0) return "Kimstughna";
  if (karanIndex === 57) return "Shakuni";
  if (karanIndex === 58) return "Chatushpada";
  if (karanIndex === 59) return "Naga";
  return CHARA_KARANAS[(karanIndex - 1) % 7];
}

export const WEEKDAY_NAMES_EN = [
  "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday",
] as const;

export const WEEKDAY_NAMES_HI = [
  "रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार",
] as const;

/** Rahu Kaal segment (1-8) of the day, by weekday (0 = Sunday). */
export const RAHU_KAAL_SEGMENT: Record<number, number> = {
  0: 8, // Sunday
  1: 2, // Monday
  2: 7, // Tuesday
  3: 5, // Wednesday
  4: 6, // Thursday
  5: 4, // Friday
  6: 3, // Saturday
};

export type PanchangResult = {
  /** "YYYY-MM-DD" as requested. */
  date: string;
  /** Weekday index 0 (Sunday) - 6 (Saturday), in the requested timezone. */
  weekday: number;
  vaar: string;
  vaarHi: string;
  /** e.g. "Dashami" — the tithi NAME (Pratipada..Purnima/Amavasya). */
  tithi: string;
  /** 1-15 within the paksha. */
  tithiNumber: number;
  paksha: "Shukla" | "Krishna";
  pakshaHi: string;
  nakshatra: string;
  yoga: string;
  karan: string;
  /** Local "HH:MM" (24h) in the requested timezone, or null if polar day/night. */
  sunrise: string | null;
  sunset: string | null;
  /** Local "HH:MM – HH:MM", or null when sunrise/sunset are unknown. */
  rahuKaal: string | null;
  /** Local "HH:MM – HH:MM" around solar noon, or null. Labelled approximate on the page. */
  abhijitMuhurat: string | null;
  /** The instant the angas were evaluated at (sunrise, ISO UTC). */
  computedAt: string;
};

function formatLocalTime(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

function formatRange(start: Date, end: Date, timeZone: string): string {
  return `${formatLocalTime(start, timeZone)} – ${formatLocalTime(end, timeZone)}`;
}

function tropicalLongitude(body: Astronomy.Body, date: Date): number {
  const vec = Astronomy.GeoVector(body, date, true);
  return norm(Astronomy.Ecliptic(vec).elon);
}

export function computePanchang(params: {
  /** "YYYY-MM-DD" in the requested timezone. */
  date: string;
  lat?: number;
  lng?: number;
  timeZone?: string;
}): PanchangResult {
  const lat = params.lat ?? 28.6139; // New Delhi
  const lng = params.lng ?? 77.209;
  const timeZone = params.timeZone ?? "Asia/Kolkata";
  const [y, m, d] = params.date.split("-").map(Number);
  const dayStartUtc = new Date(Date.UTC(y, m - 1, d, 0, 0, 0));

  // Weekday of the requested calendar date (0 = Sunday). The date is
  // given in the requested timezone, so its weekday is the weekday of
  // that calendar date.
  const weekdayIndex = new Date(Date.UTC(y, m - 1, d)).getUTCDay();

  const observer = new Astronomy.Observer(lat, lng, 0);
  const rise = Astronomy.SearchRiseSet(
    Astronomy.Body.Sun,
    observer,
    +1,
    dayStartUtc,
    1,
  );
  const set = Astronomy.SearchRiseSet(
    Astronomy.Body.Sun,
    observer,
    -1,
    dayStartUtc,
    1,
  );

  // Evaluate the angas at sunrise (the traditional start of the day);
  // fall back to local noon when the Sun never rises/sets.
  const at = rise
    ? rise.date
    : new Date(Date.UTC(y, m - 1, d, 6, 30, 0));

  const ay = lahiriAyanamsa(at);
  const sunSid = norm(tropicalLongitude(Astronomy.Body.Sun, at) - ay);
  const moonSid = norm(tropicalLongitude(Astronomy.Body.Moon, at) - ay);
  const elongation = norm(moonSid - sunSid);

  const tithiIndex = Math.floor(elongation / 12); // 0-29
  const paksha: "Shukla" | "Krishna" =
    tithiIndex < 15 ? "Shukla" : "Krishna";
  const nakshatraIndex = Math.floor(moonSid / (360 / 27));
  const yogaIndex = Math.floor(norm(sunSid + moonSid) / (360 / 27));
  const karanIndex = Math.floor(elongation / 6); // 0-59

  let rahuKaal: string | null = null;
  let abhijitMuhurat: string | null = null;
  if (rise && set) {
    const dayMs = set.date.getTime() - rise.date.getTime();
    if (dayMs > 0) {
      const segmentMs = dayMs / 8;
      const seg = RAHU_KAAL_SEGMENT[weekdayIndex];
      rahuKaal = formatRange(
        new Date(rise.date.getTime() + (seg - 1) * segmentMs),
        new Date(rise.date.getTime() + seg * segmentMs),
        timeZone,
      );
      const noon = new Date(rise.date.getTime() + dayMs / 2);
      abhijitMuhurat = formatRange(
        new Date(noon.getTime() - 24 * 60 * 1000),
        new Date(noon.getTime() + 24 * 60 * 1000),
        timeZone,
      );
    }
  }

  return {
    date: params.date,
    weekday: weekdayIndex,
    vaar: WEEKDAY_NAMES_EN[weekdayIndex],
    vaarHi: WEEKDAY_NAMES_HI[weekdayIndex],
    tithi: TITHI_NAMES[tithiIndex],
    tithiNumber: (tithiIndex % 15) + 1,
    paksha,
    pakshaHi: paksha === "Shukla" ? "शुक्ल पक्ष" : "कृष्ण पक्ष",
    nakshatra: NAKSHATRAS[nakshatraIndex],
    yoga: YOGA_NAMES[yogaIndex],
    karan: karanName(karanIndex),
    sunrise: rise ? formatLocalTime(rise.date, timeZone) : null,
    sunset: set ? formatLocalTime(set.date, timeZone) : null,
    rahuKaal,
    abhijitMuhurat,
    computedAt: at.toISOString(),
  };
}
