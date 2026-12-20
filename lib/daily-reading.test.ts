import { test } from "node:test";
import assert from "node:assert/strict";
// RUN: npm run test:daily-reading
// Issue #6 — har rashi ki daily reading genuinely distinct honi chahiye:
// focus, lucky colour aur affirmation — teeno per-sign. Live (2026-12-06)
// Mesh vs Karka me tail sentence, lucky colour aur affirmation (dusri rashi
// ka) ek jaise milte the; ye test us regression ko pakadta hai.
import {
  DAILY_SIGN_ORDER,
  FALLBACK_DATA,
  SUPPORTED_LANGUAGES,
  buildDailyReading,
} from "./daily-reading";

const FIXED_DATE = new Date("2026-12-06T06:30:00+05:30"); // 6 Dec 2026, IST
const NEXT_DAY = new Date("2026-12-07T06:30:00+05:30");

// Darr / dosh panic / guarantee / price / exact-date promise — kabhi nahi.
const BANNED = [
  "₹", "guarantee", "गारंटी", "dosh", "dosha", "दोष", "kala jadu",
  "fear", "भय", "danger", "hidden enem", "शत्रु", "नुकसान", "loss",
  "will die", "mar jaoge", "मौत",
];

function readingsFor(lang: string, date: Date) {
  return DAILY_SIGN_ORDER.map((sign) => {
    const r = buildDailyReading({ sign, lang, date, moonSign: "Libra" });
    assert.ok(r, `${sign}/${lang}: reading bani hi nahi`);
    return r!;
  });
}

test("usi din 12/12 rashiyon ka focus alag hai — har language me", () => {
  for (const lang of SUPPORTED_LANGUAGES) {
    const readings = readingsFor(lang, FIXED_DATE);
    assert.equal(new Set(readings.map((r) => r.focus)).size, 12, `${lang}: focus duplicate`);
  }
});

test("lucky colour (hex) aur affirmation har rashi ke apne hain — 12/12 alag", () => {
  for (const lang of SUPPORTED_LANGUAGES) {
    const readings = readingsFor(lang, FIXED_DATE);
    assert.equal(new Set(readings.map((r) => r.luckyColour.hex)).size, 12, `${lang}: colour hex duplicate`);
    assert.equal(new Set(readings.map((r) => r.affirmation)).size, 12, `${lang}: affirmation duplicate`);
    // Colour/affirmation base wale hi hain — shared palette/pool se nahi.
    for (const r of readings) {
      const base = FALLBACK_DATA[r.signName][lang] || FALLBACK_DATA[r.signName].en;
      assert.equal(r.luckyColour.hex, base.luckyColour.hex, `${r.signName}/${lang}: colour base jaisa nahi`);
      assert.equal(r.affirmation, base.affirmation, `${r.signName}/${lang}: affirmation base jaisa nahi`);
    }
  }
});

test("reading roz badalti hai (tail rotate) par colour/affirmation sign ke rehte hain", () => {
  for (const sign of DAILY_SIGN_ORDER) {
    const a = buildDailyReading({ sign, lang: "en", date: FIXED_DATE, moonSign: "Libra" })!;
    const b = buildDailyReading({ sign, lang: "en", date: NEXT_DAY, moonSign: "Libra" })!;
    assert.notEqual(a.focus, b.focus, `${sign}: agle din focus ek jaisa`);
    assert.equal(a.luckyColour.hex, b.luckyColour.hex, `${sign}: colour roz badal gaya`);
    assert.equal(a.affirmation, b.affirmation, `${sign}: affirmation roz badal gaya`);
  }
});

test("koi darr/dosh/guarantee/price bhasha nahi — 12 signs x 10 langs", () => {
  for (const lang of SUPPORTED_LANGUAGES) {
    for (const r of readingsFor(lang, FIXED_DATE)) {
      const text = `${r.focus} ${r.affirmation}`.toLowerCase();
      for (const bad of BANNED) {
        assert.ok(!text.includes(bad.toLowerCase()), `${r.signName}/${lang}: banned "${bad}" in: ${text.slice(0, 80)}`);
      }
    }
  }
});

test("lucky number 1-9, same sign+date par stable, alag sign par seed alag", () => {
  const a = buildDailyReading({ sign: "Mesh", lang: "en", date: FIXED_DATE })!;
  const b = buildDailyReading({ sign: "Mesh", lang: "en", date: FIXED_DATE })!;
  assert.equal(a.luckyNumber, b.luckyNumber);
  assert.ok(a.luckyNumber >= 1 && a.luckyNumber <= 9);
  const nums = new Set(readingsFor("en", FIXED_DATE).map((r) => r.luckyNumber));
  assert.ok(nums.size > 1, "sab rashiyon ka lucky number ek jaisa");
});

test("unknown sign -> null; unknown lang -> hinglish reading", () => {
  assert.equal(buildDailyReading({ sign: "NotASign", lang: "en", date: FIXED_DATE }), null);
  assert.equal(buildDailyReading({ sign: "", lang: "en", date: FIXED_DATE }), null);
  const r = buildDailyReading({ sign: "Mesh", lang: "xx", date: FIXED_DATE })!;
  assert.ok(r.focus.length > 10, "unknown lang par bhi reading");
  assert.equal(r.affirmation, FALLBACK_DATA.Mesh.hinglish.affirmation);
});

test("focus me din-swami + rashi-swami/tatva vakya hai (hi/en/hinglish), roz badalta hai", () => {
  const MONDAY = new Date("2026-12-21T06:30:00+05:30"); // Somvar, swami Chandra
  const meshHi = buildDailyReading({ sign: "Mesh", lang: "hi", date: MONDAY })!;
  assert.ok(meshHi.focus.includes("चंद्रमा"), "Mesh hi: din swami Chandra nahi");
  assert.ok(meshHi.focus.includes("मंगल"), "Mesh hi: rashi swami Mangal nahi");
  assert.ok(meshHi.focus.includes("अग्नि"), "Mesh hi: tatva Agni nahi");
  const karkaHi = buildDailyReading({ sign: "Karka", lang: "hi", date: MONDAY })!;
  assert.ok(karkaHi.focus.includes("राशि के भी स्वामी"), "Karka hi: Somvar uska apna din hai");
  const meshEn = buildDailyReading({ sign: "Mesh", lang: "en", date: MONDAY })!;
  assert.ok(meshEn.focus.includes("the Moon") && meshEn.focus.includes("Mars"), "Mesh en lord sentence");
  // Agle din (Mangalvar) din-swami badal jata hai — vakya bhi.
  const meshTue = buildDailyReading({ sign: "Mesh", lang: "hi", date: new Date("2026-12-22T06:30:00+05:30") })!;
  assert.ok(meshTue.focus.includes("राशि के भी स्वामी"), "Mesh Mangalvar: apna din");
  assert.notEqual(meshHi.focus, meshTue.focus);
});
