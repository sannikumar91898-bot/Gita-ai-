import { test } from "node:test";
import assert from "node:assert/strict";
// RUN: npm run test:weekly-dated
// Dated Weekly Rashifal 2026: 52 hafte x 12 rashiyan — har sign ke 52
// focus / guidance / remedy genuinely distinct hon (en + hi), Moon phase
// real computation se aaye, bina darr/dosh/guarantee/price bhasha ke.
import {
  WEEKS,
  MOON_PHASE_KEYS,
  WEEKLY_DATED_FREE_LINE,
  getWeek,
  getWeeklyDatedContent,
  moonPhaseForDate,
  moonPhaseForWeek,
  prevWeek,
  nextWeek,
  weeklyDatedMetaDescription,
  weeklyDatedMetaTitle,
  weeklyDatedIndexMetaTitle,
  weeklyDatedIndexMetaDescription,
  currentWeek,
} from "./weekly-dated";
// ZODIAC_SIGNS (lib/seo-index-data.ts) — test me slug list local hai, taaki
// standalone tsc compile (@/ alias ke bina) chale.
const ZODIAC_SLUGS = [
  "aries", "taurus", "gemini", "cancer", "leo", "virgo",
  "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces",
];
const HINDI_NAMES: Record<string, string> = {
  aries: "मेष", taurus: "वृषभ", gemini: "मिथुन", cancer: "कर्क",
  leo: "सिंह", virgo: "कन्या", libra: "तुला", scorpio: "वृश्चिक",
  sagittarius: "धनु", capricorn: "मकर", aquarius: "कुंभ", pisces: "मीन",
};

const BANNED = [
  "₹", "guarantee", "गारंटी", "dosh", "dosha", "दोष", "kala jadu",
  "fear", "भय", "danger", "hidden enem", "शत्रु", "नुकसान", "loss",
  "will die", "मर जाओ", "मौत",
];

test("104 hafte hain (2026+2027) — slug 2026-w01..w52, Somvaar-start, lagatar", () => {
  assert.equal(WEEKS.length, 104, "104 weeks nahi");
  for (let n = 1; n <= 52; n++) {
    const w = getWeek(`2026-w${String(n).padStart(2, "0")}`);
    assert.ok(w, `week ${n} nahi`);
    assert.equal(w!.weekNumber, n, `week ${n}: number`);
    // Somvaar = getUTCDay 1; hafte lagatar hain (7 din ka gap).
    assert.equal(new Date(`${w!.startDate}T00:00:00Z`).getUTCDay(), 1, `${w!.slug}: Monday nahi`);
    const gap = Date.parse(`${w!.endDate}T00:00:00Z`) - Date.parse(`${w!.startDate}T00:00:00Z`);
    assert.equal(gap, 6 * 86_400_000, `${w!.slug}: Mon–Sun 6 din nahi`);
    assert.ok(w!.labelEn.length > 10, `${w!.slug}: labelEn`);
    assert.ok(w!.labelHi.length > 10, `${w!.slug}: labelHi`);
    if (n > 1) {
      const prev = getWeek(`2026-w${String(n - 1).padStart(2, "0")}`)!;
      assert.equal(
        Date.parse(`${w!.startDate}T00:00:00Z`) - Date.parse(`${prev.endDate}T00:00:00Z`),
        86_400_000,
        `${w!.slug}: pichhle hafte se juda nahi`,
      );
    }
  }
  // Boundary: W01 = 29 Dec 2025 – 4 Jan 2026, W52 = 21 – 27 Dec 2026.
  assert.equal(WEEKS[0].startDate, "2025-12-29", "W01 start");
  assert.equal(WEEKS[0].endDate, "2026-01-04", "W01 end");
  assert.equal(WEEKS[0].labelEn, "29 December 2025 – 4 January 2026", "W01 labelEn");
  assert.equal(WEEKS[0].labelHi, "29 दिसंबर 2025 – 4 जनवरी 2026", "W01 labelHi");
  assert.equal(WEEKS[51].startDate, "2026-12-21", "W52 start");
  assert.equal(WEEKS[51].endDate, "2026-12-27", "W52 end");
  assert.equal(WEEKS[51].labelEn, "21 – 27 December 2026", "W52 labelEn");
  assert.equal(prevWeek(WEEKS[0]), undefined, "W01 ka prev nahi");
  assert.equal(nextWeek(WEEKS[51])!.slug, "2027-w01", "2026 W52 ke baad 2027 W01");
  assert.equal(WEEKS[52].startDate, "2026-12-28", "2027 W01 start");
  assert.equal(WEEKS[52].endDate, "2027-01-03", "2027 W01 end");
  assert.equal(WEEKS[52].labelEn, "28 December 2026 – 3 January 2027", "2027 W01 label");
  assert.equal(currentWeek(new Date("2026-12-29T12:00:00Z"))!.slug, "2027-w01", "29 Dec current week");
  assert.equal(nextWeek(WEEKS[103]), undefined, "aakhri hafte ka next nahi");
  assert.equal(nextWeek(WEEKS[0])!.slug, "2026-w02", "W01 next");
  assert.equal(prevWeek(WEEKS[51])!.slug, "2026-w51", "W52 prev");
  assert.equal(getWeek("2026-w53"), undefined, "w53 nahi hona chahiye");
  assert.equal(getWeek("2026-w00"), undefined, "w00 nahi hona chahiye");
});

test("Moon phase real computation se hai — known 2026 dates + valid set", () => {
  // 3 Jan 2026 full moon ke aas-paas (Waxing Gibbous / Full bucket),
  // 18 Jan 2026 new moon ke aas-paas (New / Waning Crescent bucket).
  const jan3 = moonPhaseForDate("2026-01-03");
  assert.ok(["waxing-gibbous", "full"].includes(jan3.key), `3 Jan 2026: ${jan3.key}`);
  const jan18 = moonPhaseForDate("2026-01-18");
  assert.ok(["new", "waning-crescent"].includes(jan18.key), `18 Jan 2026: ${jan18.key}`);
  for (const w of WEEKS) {
    const p = moonPhaseForWeek(w);
    assert.ok((MOON_PHASE_KEYS as readonly string[]).includes(p.key), `${w.slug}: phase ${p.key}`);
    assert.ok(p.en.length > 2, `${w.slug}: phase en`);
    assert.ok(p.hi.length > 2, `${w.slug}: phase hi`);
  }
  // Saal bhar me kam se kam 6 alag phases aani chahiye (ek hi phase nahi).
  const seen = new Set(WEEKS.map((w) => moonPhaseForWeek(w).key));
  assert.ok(seen.size >= 6, `sirf ${seen.size} phases dikhi`);
});

test("har sign ke 52 hafte ka content hai (en + hi, khaali nahi)", () => {
  for (const slug of ZODIAC_SLUGS) {
    for (const w of WEEKS) {
      const c = getWeeklyDatedContent(w.slug, slug);
      assert.ok(c, `${w.slug}/${slug}: content nahi`);
      for (const lang of ["en", "hi", "hinglish"] as const) {
        assert.ok(c![lang].focus.length > 10, `${w.slug}/${slug}/${lang}: focus`);
        assert.ok(c![lang].guidance.length > 40, `${w.slug}/${slug}/${lang}: guidance`);
        assert.ok(c![lang].remedy.length > 10, `${w.slug}/${slug}/${lang}: remedy`);
      }
    }
  }
  assert.equal(getWeeklyDatedContent("2026-w01", "unknown-sign"), undefined, "galat sign");
  assert.equal(getWeeklyDatedContent("2026-w99", "aries"), undefined, "galat week");
});

test("har sign ke 52 focus, guidance aur remedy alag hain — en + hi", () => {
  for (const slug of ZODIAC_SLUGS) {
    for (const lang of ["en", "hi", "hinglish"] as const) {
      for (const yearWeeks of [WEEKS.slice(0, 52), WEEKS.slice(52)]) {
        const rows = yearWeeks.map((w) => getWeeklyDatedContent(w.slug, slug)![lang]);
        assert.equal(new Set(rows.map((r) => r.focus)).size, 52, `${slug}/${lang}: focus duplicate`);
        assert.equal(new Set(rows.map((r) => r.guidance)).size, 52, `${slug}/${lang}: guidance duplicate`);
        assert.equal(new Set(rows.map((r) => r.remedy)).size, 52, `${slug}/${lang}: remedy duplicate`);
      }
    }
  }
});

test("koi darr/dosh/guarantee/price bhasha nahi — 52 weeks x 12 signs x en/hi", () => {
  for (const w of WEEKS) {
    for (const slug of ZODIAC_SLUGS) {
      const c = getWeeklyDatedContent(w.slug, slug)!;
      for (const lang of ["en", "hi", "hinglish"] as const) {
        const text = `${c[lang].focus} ${c[lang].guidance} ${c[lang].remedy}`.toLowerCase();
        for (const bad of BANNED) {
          assert.ok(!text.includes(bad.toLowerCase()), `${w.slug}/${slug}/${lang}: banned "${bad}"`);
        }
      }
    }
  }
  for (const lang of ["en", "hi", "hinglish"] as const) {
    for (const bad of BANNED) {
      assert.ok(!WEEKLY_DATED_FREE_LINE[lang].toLowerCase().includes(bad.toLowerCase()), `FREE line ${lang}: banned "${bad}"`);
    }
  }
});

test("meta title/description har week+sign ke liye alag hain (en + hi)", () => {
  for (const lang of ["en", "hi", "hinglish"]) {
    const titles = new Set<string>();
    const descs = new Set<string>();
    for (const w of WEEKS) {
      for (const slug of ZODIAC_SLUGS) {
        const sign = { slug, hindiName: HINDI_NAMES[slug] };
        titles.add(weeklyDatedMetaTitle(w, sign, lang));
        const d = weeklyDatedMetaDescription(w, slug, lang);
        assert.ok(!d.includes("₹"), `${w.slug}/${slug}/${lang}: description me ₹`);
        descs.add(d);
      }
    }
    assert.equal(titles.size, 1248, `${lang}: title duplicate (${titles.size}/1248)`);
    assert.equal(descs.size, 1248, `${lang}: description duplicate (${descs.size}/1248)`);
  }
  // Index meta alag hai aur sign meta se takrata nahi.
  assert.notEqual(weeklyDatedIndexMetaTitle("en"), weeklyDatedIndexMetaTitle("hi"), "index title en/hi");
  assert.ok(weeklyDatedIndexMetaDescription("en").length > 40, "index desc en");
  assert.ok(weeklyDatedIndexMetaDescription("hi").length > 40, "index desc hi");
  assert.ok(!weeklyDatedIndexMetaDescription("en").includes("₹"), "index desc en me ₹");
});

test("meta title me week label + sign naam hai", () => {
  const w = getWeek("2026-w01")!;
  const t = weeklyDatedMetaTitle(w, { slug: "aries", hindiName: "मेष" }, "en");
  assert.ok(t.includes("Aries"), "title me Aries");
  assert.ok(t.includes("29 December 2025"), "title me week label");
  const th = weeklyDatedMetaTitle(w, { slug: "aries", hindiName: "मेष" }, "hi");
  assert.ok(th.includes("मेष"), "hi title me मेष");
  assert.ok(th.includes("29 दिसंबर 2025"), "hi title me week label");
  const tg = weeklyDatedMetaTitle(w, { slug: "capricorn", hindiName: "मकर" }, "hinglish");
  assert.ok(tg.startsWith("Makar Rashi Weekly Rashifal"), "hinglish title me Makar Rashi");
  assert.ok(tg.includes("29 December 2025"), "hinglish title me week label");
});
