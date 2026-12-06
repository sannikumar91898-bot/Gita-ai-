import { test } from "node:test";
import assert from "node:assert/strict";
// RUN: npm run test:rashifal-periods
// Issue #7 — Weekly / Monthly / Love / Finance: har period x har rashi ka
// content genuinely distinct ho (focus, guidance, remedy), en + hi me,
// bina darr/dosh/guarantee/price bhasha ke.
import {
  RASHIFAL_PERIODS,
  RASHIFAL_PERIOD_CONTENT,
  getPeriodContent,
  periodMetaDescription,
  periodMetaTitle,
  periodRangeLabel,
} from "./rashifal-periods";
// ZODIAC_SIGNS (lib/seo-index-data.ts) — test me slug list local hai, taaki
// standalone tsc compile (@/ alias ke bina) chale.
const ZODIAC_SLUGS = [
  "aries", "taurus", "gemini", "cancer", "leo", "virgo",
  "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces",
];

const BANNED = [
  "₹", "guarantee", "गारंटी", "dosh", "dosha", "दोष", "kala jadu",
  "fear", "भय", "danger", "hidden enem", "शत्रु", "नुकसान", "loss",
  "will die", "मर जाओ", "मौत",
];

test("har period me 12/12 rashiyon ka content hai (en + hi, khaali nahi)", () => {
  for (const period of RASHIFAL_PERIODS) {
    for (const slug of ZODIAC_SLUGS) {
      const c = getPeriodContent(period, slug);
      assert.ok(c, `${period}/${slug}: content nahi`);
      for (const lang of ["en", "hi"] as const) {
        assert.ok(c![lang].focus.length > 10, `${period}/${slug}/${lang}: focus`);
        assert.ok(c![lang].guidance.length > 40, `${period}/${slug}/${lang}: guidance`);
        assert.ok(c![lang].remedy.length > 10, `${period}/${slug}/${lang}: remedy`);
      }
    }
    assert.equal(Object.keys(RASHIFAL_PERIOD_CONTENT[period]).length, 12, `${period}: 12 signs nahi`);
  }
});

test("har period me 12/12 focus, guidance aur remedy alag hain — en + hi", () => {
  for (const period of RASHIFAL_PERIODS) {
    for (const lang of ["en", "hi"] as const) {
      const rows = ZODIAC_SLUGS.map((s) => getPeriodContent(period, s)![lang]);
      assert.equal(new Set(rows.map((r) => r.focus)).size, 12, `${period}/${lang}: focus duplicate`);
      assert.equal(new Set(rows.map((r) => r.guidance)).size, 12, `${period}/${lang}: guidance duplicate`);
      assert.equal(new Set(rows.map((r) => r.remedy)).size, 12, `${period}/${lang}: remedy duplicate`);
    }
  }
});

test("koi darr/dosh/guarantee/price bhasha nahi — 4 periods x 12 signs x en/hi", () => {
  for (const period of RASHIFAL_PERIODS) {
    for (const slug of ZODIAC_SLUGS) {
      const c = getPeriodContent(period, slug)!;
      for (const lang of ["en", "hi"] as const) {
        const text = `${c[lang].focus} ${c[lang].guidance} ${c[lang].remedy}`.toLowerCase();
        for (const bad of BANNED) {
          assert.ok(!text.includes(bad.toLowerCase()), `${period}/${slug}/${lang}: banned "${bad}"`);
        }
      }
    }
  }
});

test("meta title/description har sign ke liye alag hain (en + hi)", () => {
  for (const period of RASHIFAL_PERIODS) {
    for (const lang of ["en", "hi"]) {
      const titles = ZODIAC_SLUGS.map((s) => periodMetaTitle(period, { slug: s, hindiName: s }, lang));
      assert.equal(new Set(titles).size, 12, `${period}/${lang}: title duplicate`);
      const descs = ZODIAC_SLUGS.map((s) => periodMetaDescription(period, s, lang));
      assert.equal(new Set(descs).size, 12, `${period}/${lang}: description duplicate`);
      for (const d of descs) assert.ok(!d.includes("₹"), `${period}/${lang}: description me ₹`);
    }
  }
});

test("date-range labels: weekly Somvaar–Ravivaar, monthly mahina + saal", () => {
  // 2026-12-06 Ravivaar hai — us hafte ka Somvaar 2026-11-30 hai.
  const sunday = new Date("2026-12-06T06:30:00+05:30");
  assert.equal(periodRangeLabel("weekly", "en", sunday), "30 November – 6 December 2026");
  assert.equal(periodRangeLabel("weekly", "hi", sunday), "30 नवंबर – 6 दिसंबर 2026");
  assert.equal(periodRangeLabel("monthly", "en", sunday), "December 2026");
  assert.equal(periodRangeLabel("monthly", "hi", sunday), "दिसंबर 2026");
  assert.equal(periodRangeLabel("love", "en", sunday), null);
  assert.equal(periodRangeLabel("finance", "en", sunday), null);
});
