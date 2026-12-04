import { test } from "node:test";
import assert from "node:assert/strict";
import { computeDailyTransits, istDateString } from "./daily-transits";
import { computePanchang } from "./panchang-calc";
import { currentMoonSign, NAKSHATRAS } from "../vedic";

test("istDateString: formats in Asia/Kolkata", () => {
  // 2026-12-04 01:00 UTC is 06:30 IST on 2026-12-04.
  assert.equal(istDateString(new Date(Date.UTC(2026, 11, 4, 1, 0, 0))), "2026-12-04");
  // 2026-12-04 20:00 UTC is 01:30 IST on 2026-12-05.
  assert.equal(istDateString(new Date(Date.UTC(2026, 11, 4, 20, 0, 0))), "2026-12-05");
});

test("computeDailyTransits: 9 planets, valid signs/degrees/nakshatras", () => {
  const t = computeDailyTransits(new Date(Date.UTC(2026, 11, 4, 6, 30, 0)));
  assert.equal(t.date, "2026-12-04");
  assert.equal(t.planets.length, 9);
  const names = t.planets.map((p) => p.planet);
  for (const n of ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Rahu", "Ketu"]) {
    assert.ok(names.includes(n), `missing ${n}`);
  }
  for (const p of t.planets) {
    assert.ok(p.rashi >= 0 && p.rashi <= 11, `${p.planet} rashi ${p.rashi}`);
    assert.ok(p.degreeInSign >= 0 && p.degreeInSign < 30, `${p.planet} degree ${p.degreeInSign}`);
    assert.ok((NAKSHATRAS as readonly string[]).includes(p.nakshatra), `${p.planet} nakshatra ${p.nakshatra}`);
  }
  // Sun and Moon are never retrograde; nodes always are.
  assert.equal(t.planets.find((p) => p.planet === "Sun")!.retrograde, false);
  assert.equal(t.planets.find((p) => p.planet === "Moon")!.retrograde, false);
  assert.equal(t.planets.find((p) => p.planet === "Rahu")!.retrograde, true);
  assert.equal(t.planets.find((p) => p.planet === "Ketu")!.retrograde, true);
  // Ketu is always 180° from Rahu.
  const rahu = t.planets.find((p) => p.planet === "Rahu")!;
  const ketu = t.planets.find((p) => p.planet === "Ketu")!;
  assert.equal((ketu.rashi - rahu.rashi + 12) % 12, 6);
});

test("computeDailyTransits: Moon sign matches currentMoonSign at the same instant", () => {
  const at = new Date(Date.UTC(2026, 11, 4, 6, 30, 0));
  const t = computeDailyTransits(at);
  const moon = currentMoonSign(at);
  assert.equal(t.planets.find((p) => p.planet === "Moon")!.rashi, moon.rashi);
  assert.equal(t.planets.find((p) => p.planet === "Moon")!.rashiName, moon.rashiName);
});

test("computeDailyTransits: tithi/nakshatra match computePanchang for the same date", () => {
  const t = computeDailyTransits(new Date(Date.UTC(2026, 11, 3, 6, 30, 0)));
  const p = computePanchang({ date: "2026-12-03" });
  assert.equal(t.tithi, p.tithi);
  assert.equal(t.tithiNumber, p.tithiNumber);
  assert.equal(t.paksha, p.paksha);
  assert.equal(t.nakshatra, p.nakshatra);
  // Known values from panchang-calc.test.ts (2026-12-03 Delhi).
  assert.equal(t.tithi, "Dashami");
  assert.equal(t.nakshatra, "Uttara Phalguni");
});

test("computeDailyTransits: positions change from day to day (freshness)", () => {
  const a = computeDailyTransits(new Date(Date.UTC(2026, 11, 4, 6, 30, 0)));
  const b = computeDailyTransits(new Date(Date.UTC(2026, 11, 5, 6, 30, 0)));
  assert.notEqual(a.date, b.date);
  // The Moon moves ~13°/day, so its degree-in-sign must differ.
  const moonA = a.planets.find((p) => p.planet === "Moon")!;
  const moonB = b.planets.find((p) => p.planet === "Moon")!;
  assert.notEqual(moonA.degreeInSign, moonB.degreeInSign);
});
