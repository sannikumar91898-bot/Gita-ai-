import { test } from "node:test";
import assert from "node:assert/strict";
// RUN: npm run test:daily-dated
// Dated Daily Rashifal (31 din: 8 Dec 2026 – 7 Jan 2027): har sign ke 31
// din ka focus / guidance / remedy genuinely distinct hon (en + hi), tithi
// / nakshatra / Moon phase real computation se aaye, bina darr/dosh/
// guarantee/price bhasha ke.
import {
  DAYS,
  MOON_PHASE_KEYS,
  DAILY_DATED_FREE_LINE,
  getDay,
  getDailyDatedContent,
  moonPhaseForDate,
  panchangFactsFor,
  prevDay,
  nextDay,
  dailyDatedMetaDescription,
  dailyDatedMetaTitle,
  dailyDatedIndexMetaTitle,
  dailyDatedIndexMetaDescription,
} from "./daily-dated";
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

const TITHI_NAMES = [
  "Pratipada", "Dwitiya", "Tritiya", "Chaturthi", "Panchami",
  "Shashthi", "Saptami", "Ashtami", "Navami", "Dashami",
  "Ekadashi", "Dwadashi", "Trayodashi", "Chaturdashi", "Purnima",
  "Amavasya",
];
const NAKSHATRA_NAMES = [
  "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra",
  "Punarvasu", "Pushya", "Ashlesha", "Magha", "Purva Phalguni", "Uttara Phalguni",
  "Hasta", "Chitra", "Swati", "Vishakha", "Anuradha", "Jyeshtha",
  "Mula", "Purva Ashadha", "Uttara Ashadha", "Shravana", "Dhanishta",
  "Shatabhisha", "Purva Bhadrapada", "Uttara Bhadrapada", "Revati",
];

test("31/31 din hain — 2026-12-08 se 2027-01-07 tak, lagatar", () => {
  assert.equal(DAYS.length, 31, "31 din nahi");
  assert.equal(DAYS[0].slug, "2026-12-08", "pehla din");
  assert.equal(DAYS[30].slug, "2027-01-07", "aakhri din");
  assert.equal(DAYS[0].labelEn, "Tuesday, 8 December 2026", "pehla labelEn");
  assert.equal(DAYS[0].labelHi, "मंगलवार, 8 दिसंबर 2026", "pehla labelHi");
  assert.equal(DAYS[30].labelEn, "Thursday, 7 January 2027", "aakhri labelEn");
  for (let i = 0; i < 31; i++) {
    const d = DAYS[i];
    assert.equal(d.dayIndex, i, `${d.slug}: index`);
    assert.equal(d.slug, d.dateStr, `${d.slug}: slug = date`);
    if (i > 0) {
      const gap = Date.parse(`${d.dateStr}T00:00:00Z`) - Date.parse(`${DAYS[i - 1].dateStr}T00:00:00Z`);
      assert.equal(gap, 86_400_000, `${d.slug}: pichhle din se juda nahi`);
    }
  }
  assert.equal(prevDay(DAYS[0]), undefined, "pehle din ka prev nahi");
  assert.equal(nextDay(DAYS[30]), undefined, "aakhri din ka next nahi");
  assert.equal(nextDay(DAYS[0])!.slug, "2026-12-09", "pehle din ka next");
  assert.equal(prevDay(DAYS[30])!.slug, "2027-01-06", "aakhri din ka prev");
  assert.equal(getDay("2026-12-07"), undefined, "7 Dec nahi hona chahiye");
  assert.equal(getDay("2027-01-08"), undefined, "8 Jan nahi hona chahiye");
  assert.equal(getDay("2026-13-01"), undefined, "galat mahina");
});

test("Moon phase real computation se hai — known dates + valid set", () => {
  // 3 Jan 2027 full moon ke aas-paas (Waxing Gibbous / Full bucket),
  // 18 Jan 2027 new moon ke aas-paas (New / Waning Crescent bucket).
  const jan3 = moonPhaseForDate("2027-01-03");
  assert.ok(["waxing-gibbous", "full"].includes(jan3.key), `3 Jan 2027: ${jan3.key}`);
  const jan18 = moonPhaseForDate("2027-01-18");
  assert.ok(["new", "waning-crescent"].includes(jan18.key), `18 Jan 2027: ${jan18.key}`);
  for (const d of DAYS) {
    const p = moonPhaseForDate(d.dateStr);
    assert.ok((MOON_PHASE_KEYS as readonly string[]).includes(p.key), `${d.slug}: phase ${p.key}`);
    assert.ok(p.en.length > 2, `${d.slug}: phase en`);
    assert.ok(p.hi.length > 2, `${d.slug}: phase hi`);
  }
  const seen = new Set(DAYS.map((d) => moonPhaseForDate(d.dateStr).key));
  assert.ok(seen.size >= 3, `sirf ${seen.size} phases dikhi`);
});

test("tithi / nakshatra real panchang computation se hain — valid naam, din-badin badalte", () => {
  const tithis = new Set<string>();
  const nakshatras = new Set<string>();
  for (const d of DAYS) {
    const f = panchangFactsFor(d.dateStr);
    assert.ok(TITHI_NAMES.includes(f.tithi), `${d.slug}: tithi ${f.tithi}`);
    assert.ok(NAKSHATRA_NAMES.includes(f.nakshatra), `${d.slug}: nakshatra ${f.nakshatra}`);
    assert.ok(["Shukla", "Krishna"].includes(f.paksha), `${d.slug}: paksha ${f.paksha}`);
    assert.ok(f.tithiHi.length > 1, `${d.slug}: tithiHi`);
    assert.ok(f.nakshatraHi.length > 1, `${d.slug}: nakshatraHi`);
    assert.ok(f.yoga.length > 2, `${d.slug}: yoga`);
    tithis.add(f.tithi);
    nakshatras.add(f.nakshatra);
  }
  // 31 dinon me tithi aur nakshatra badalne chahiye — ek hi value nahi.
  assert.ok(tithis.size >= 10, `sirf ${tithis.size} tithis dikhi`);
  assert.ok(nakshatras.size >= 10, `sirf ${nakshatras.size} nakshatras dikhe`);
});

test("har sign ke 31 din ka content hai (en + hi, khaali nahi)", () => {
  for (const slug of ZODIAC_SLUGS) {
    for (const d of DAYS) {
      const c = getDailyDatedContent(d.slug, slug);
      assert.ok(c, `${d.slug}/${slug}: content nahi`);
      for (const lang of ["en", "hi"] as const) {
        assert.ok(c![lang].focus.length > 10, `${d.slug}/${slug}/${lang}: focus`);
        assert.ok(c![lang].guidance.length > 40, `${d.slug}/${slug}/${lang}: guidance`);
        assert.ok(c![lang].remedy.length > 10, `${d.slug}/${slug}/${lang}: remedy`);
      }
    }
  }
  assert.equal(getDailyDatedContent("2026-12-08", "unknown-sign"), undefined, "galat sign");
  assert.equal(getDailyDatedContent("2026-12-07", "aries"), undefined, "range se pehle ka din");
  assert.equal(getDailyDatedContent("2027-01-08", "aries"), undefined, "range ke baad ka din");
});

test("har sign ke 31 focus, guidance aur remedy alag hain — en + hi", () => {
  for (const slug of ZODIAC_SLUGS) {
    for (const lang of ["en", "hi"] as const) {
      const rows = DAYS.map((d) => getDailyDatedContent(d.slug, slug)![lang]);
      assert.equal(new Set(rows.map((r) => r.focus)).size, 31, `${slug}/${lang}: focus duplicate`);
      assert.equal(new Set(rows.map((r) => r.guidance)).size, 31, `${slug}/${lang}: guidance duplicate`);
      assert.equal(new Set(rows.map((r) => r.remedy)).size, 31, `${slug}/${lang}: remedy duplicate`);
    }
  }
});

test("usi din 12 rashiyon ka focus, guidance aur remedy alag hain — en + hi", () => {
  // Issue #143 follow-up: theme/intention sirf dayIndex se chunte the,
  // isliye us din sab rashiyon ki guidance lagbhag ek jaisi thi.
  for (const d of DAYS) {
    for (const lang of ["en", "hi"] as const) {
      const rows = ZODIAC_SLUGS.map((slug) => getDailyDatedContent(d.slug, slug)![lang]);
      assert.equal(new Set(rows.map((r) => r.focus)).size, 12, `${d.slug}/${lang}: focus duplicate`);
      assert.equal(new Set(rows.map((r) => r.guidance)).size, 12, `${d.slug}/${lang}: guidance duplicate`);
      assert.equal(new Set(rows.map((r) => r.remedy)).size, 12, `${d.slug}/${lang}: remedy duplicate`);
    }
  }
});

test("koi darr/dosh/guarantee/price bhasha nahi — 31 din x 12 signs x en/hi", () => {
  for (const d of DAYS) {
    for (const slug of ZODIAC_SLUGS) {
      const c = getDailyDatedContent(d.slug, slug)!;
      for (const lang of ["en", "hi"] as const) {
        const text = `${c[lang].focus} ${c[lang].guidance} ${c[lang].remedy}`.toLowerCase();
        for (const bad of BANNED) {
          assert.ok(!text.includes(bad.toLowerCase()), `${d.slug}/${slug}/${lang}: banned "${bad}"`);
        }
      }
    }
  }
  for (const lang of ["en", "hi"] as const) {
    for (const bad of BANNED) {
      assert.ok(!DAILY_DATED_FREE_LINE[lang].toLowerCase().includes(bad.toLowerCase()), `FREE line ${lang}: banned "${bad}"`);
    }
  }
});

test("meta title/description har din+sign ke liye alag hain (en + hi)", () => {
  for (const lang of ["en", "hi"]) {
    const titles = new Set<string>();
    const descs = new Set<string>();
    for (const d of DAYS) {
      for (const slug of ZODIAC_SLUGS) {
        const sign = { slug, hindiName: HINDI_NAMES[slug] };
        titles.add(dailyDatedMetaTitle(d, sign, lang));
        const desc = dailyDatedMetaDescription(d, slug, lang);
        assert.ok(!desc.includes("₹"), `${d.slug}/${slug}/${lang}: description me ₹`);
        descs.add(desc);
      }
    }
    assert.equal(titles.size, 372, `${lang}: title duplicate (${titles.size}/372)`);
    assert.equal(descs.size, 372, `${lang}: description duplicate (${descs.size}/372)`);
  }
  assert.notEqual(dailyDatedIndexMetaTitle("en"), dailyDatedIndexMetaTitle("hi"), "index title en/hi");
  assert.ok(dailyDatedIndexMetaDescription("en").length > 40, "index desc en");
  assert.ok(dailyDatedIndexMetaDescription("hi").length > 40, "index desc hi");
  assert.ok(!dailyDatedIndexMetaDescription("en").includes("₹"), "index desc en me ₹");
});

test("meta title me din ka label + sign naam hai", () => {
  const d = getDay("2026-12-08")!;
  const t = dailyDatedMetaTitle(d, { slug: "aries", hindiName: "मेष" }, "en");
  assert.ok(t.includes("Aries"), "title me Aries");
  assert.ok(t.includes("8 December 2026"), "title me din ka label");
  const th = dailyDatedMetaTitle(d, { slug: "aries", hindiName: "मेष" }, "hi");
  assert.ok(th.includes("मेष"), "hi title me मेष");
  assert.ok(th.includes("8 दिसंबर 2026"), "hi title me din ka label");
});
