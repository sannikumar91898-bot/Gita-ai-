import { test } from "node:test";
import assert from "node:assert/strict";
// RUN: npm run test:monthly-dated
// Dated Monthly Rashifal (Jan 2026 – Dec 2027): har mahina x har rashi ka
// content genuinely distinct ho (focus, guidance, remedy), en + hi me,
// bina darr/dosh/guarantee/price bhasha ke; backdrop values valid hon.
import {
  MONTHS,
  MONTH_SLUGS,
  MONTHLY_DATED_FREE_LINE,
  getDatedMonth,
  getMonthlyDatedContent,
  monthlyBackdropLine,
  monthlyDatedIntro,
  monthlyDatedMetaDescription,
  monthlyDatedMetaTitle,
  monthLabelFor,
  neighbourMonths,
  datedMonthlyLinks,
} from "./monthly-dated";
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

test("24/24 mahine present hain — Jan 2026 se Dec 2027, slug + label sahi", () => {
  assert.equal(MONTHS.length, 24, "24 months nahi");
  assert.equal(new Set(MONTH_SLUGS).size, 24, "month slug duplicate");
  assert.equal(MONTHS[0].slug, "2026-01", "pehla mahina 2026-01 nahi");
  assert.equal(MONTHS[23].slug, "2027-12", "aakhri mahina 2027-12 nahi");
  for (const m of MONTHS) {
    assert.match(m.slug, /^\d{4}-(0[1-9]|1[0-2])$/, `${m.slug}: slug format`);
    assert.ok(m.labelEn.length > 5, `${m.slug}: labelEn`);
    assert.ok(m.labelHi.length > 3, `${m.slug}: labelHi`);
    assert.equal(getDatedMonth(m.slug), m, `${m.slug}: getDatedMonth`);
    assert.equal(monthLabelFor(m, "en"), m.labelEn, `${m.slug}: label en`);
    assert.equal(monthLabelFor(m, "hi"), m.labelHi, `${m.slug}: label hi`);
  }
  // Mahine calendar order me hain.
  for (let i = 1; i < MONTHS.length; i++) {
    const prev = MONTHS[i - 1];
    const cur = MONTHS[i];
    assert.ok(
      cur.year * 12 + cur.month === prev.year * 12 + prev.month + 1,
      `${prev.slug} -> ${cur.slug}: order toota`,
    );
  }
  assert.equal(getDatedMonth("2025-12"), undefined, "unknown month undefined nahi");
  assert.equal(getDatedMonth("2028-01"), undefined, "unknown month undefined nahi");
});

test("backdrop values valid hain — Full Moon cycle, Jupiter, Saturn", () => {
  const fullMoonCycle: Record<number, string> = {
    1: "cancer", 2: "leo", 3: "virgo", 4: "libra", 5: "scorpio", 6: "sagittarius",
    7: "capricorn", 8: "aquarius", 9: "pisces", 10: "aries", 11: "taurus", 12: "gemini",
  };
  for (const m of MONTHS) {
    assert.equal(m.fullMoonSign, fullMoonCycle[m.month], `${m.slug}: Full Moon cycle`);
    assert.ok(ZODIAC_SLUGS.includes(m.fullMoonSign), `${m.slug}: fullMoonSign invalid`);
    assert.ok(["gemini", "cancer", "leo"].includes(m.jupiterSign), `${m.slug}: jupiter invalid`);
    assert.ok(["pisces", "aries"].includes(m.saturnSign), `${m.slug}: saturn invalid`);
    for (const lang of ["en", "hi"]) {
      const line = monthlyBackdropLine(m, lang);
      assert.ok(line.length > 30, `${m.slug}/${lang}: backdrop line khaali`);
    }
  }
  // Jupiter transitions: Jun 2026 tak Gemini, Jun 2026–Oct 2027 Cancer, phir Leo.
  assert.equal(getDatedMonth("2026-05")!.jupiterSign, "gemini", "May 2026 Jupiter Gemini nahi");
  assert.equal(getDatedMonth("2026-06")!.jupiterSign, "cancer", "Jun 2026 Jupiter Cancer nahi");
  assert.equal(getDatedMonth("2027-09")!.jupiterSign, "cancer", "Sep 2027 Jupiter Cancer nahi");
  assert.equal(getDatedMonth("2027-10")!.jupiterSign, "leo", "Oct 2027 Jupiter Leo nahi");
  // Saturn transitions: Apr 2027 tak Pisces, uske baad Aries.
  assert.equal(getDatedMonth("2027-03")!.saturnSign, "pisces", "Mar 2027 Saturn Pisces nahi");
  assert.equal(getDatedMonth("2027-04")!.saturnSign, "aries", "Apr 2027 Saturn Aries nahi");
});

test("har mahina x har rashi ka content hai (en + hi, khaali nahi)", () => {
  for (const m of MONTHS) {
    for (const slug of ZODIAC_SLUGS) {
      const c = getMonthlyDatedContent(m.slug, slug);
      assert.ok(c, `${m.slug}/${slug}: content nahi`);
      for (const lang of ["en", "hi"] as const) {
        assert.ok(c![lang].focus.length > 10, `${m.slug}/${slug}/${lang}: focus`);
        assert.ok(c![lang].guidance.length > 60, `${m.slug}/${slug}/${lang}: guidance`);
        assert.ok(c![lang].remedy.length > 10, `${m.slug}/${slug}/${lang}: remedy`);
      }
    }
  }
  assert.equal(getMonthlyDatedContent("2026-01", "unknown"), undefined, "unknown sign undefined nahi");
  assert.equal(getMonthlyDatedContent("2025-01", "aries"), undefined, "unknown month undefined nahi");
});

test("har rashi ke 24 focus, guidance aur remedy alag hain — en + hi", () => {
  for (const slug of ZODIAC_SLUGS) {
    for (const lang of ["en", "hi"] as const) {
      const rows = MONTHS.map((m) => getMonthlyDatedContent(m.slug, slug)![lang]);
      assert.equal(new Set(rows.map((r) => r.focus)).size, 24, `${slug}/${lang}: focus duplicate`);
      assert.equal(new Set(rows.map((r) => r.guidance)).size, 24, `${slug}/${lang}: guidance duplicate`);
      assert.equal(new Set(rows.map((r) => r.remedy)).size, 24, `${slug}/${lang}: remedy duplicate`);
    }
  }
});

test("har mahine ke 12 focus, guidance aur remedy alag hain — en + hi", () => {
  for (const m of MONTHS) {
    for (const lang of ["en", "hi"] as const) {
      const rows = ZODIAC_SLUGS.map((s) => getMonthlyDatedContent(m.slug, s)![lang]);
      assert.equal(new Set(rows.map((r) => r.focus)).size, 12, `${m.slug}/${lang}: focus duplicate`);
      assert.equal(new Set(rows.map((r) => r.guidance)).size, 12, `${m.slug}/${lang}: guidance duplicate`);
      assert.equal(new Set(rows.map((r) => r.remedy)).size, 12, `${m.slug}/${lang}: remedy duplicate`);
    }
  }
});

test("koi darr/dosh/guarantee/price bhasha nahi — 24 months x 12 signs x en/hi", () => {
  for (const m of MONTHS) {
    for (const slug of ZODIAC_SLUGS) {
      const c = getMonthlyDatedContent(m.slug, slug)!;
      for (const lang of ["en", "hi"] as const) {
        const text = `${c[lang].focus} ${c[lang].guidance} ${c[lang].remedy}`.toLowerCase();
        for (const bad of BANNED) {
          assert.ok(!text.includes(bad.toLowerCase()), `${m.slug}/${slug}/${lang}: banned "${bad}"`);
        }
      }
    }
  }
  const free = `${MONTHLY_DATED_FREE_LINE.en} ${MONTHLY_DATED_FREE_LINE.hi}`.toLowerCase();
  for (const bad of BANNED) {
    assert.ok(!free.includes(bad.toLowerCase()), `FREE line: banned "${bad}"`);
  }
  assert.ok(!MONTHLY_DATED_FREE_LINE.en.includes("₹"), "FREE line en me ₹");
  assert.ok(!MONTHLY_DATED_FREE_LINE.hi.includes("₹"), "FREE line hi me ₹");
});

test("meta title/description har mahina+sign ke liye alag hain (en + hi)", () => {
  for (const lang of ["en", "hi"]) {
    const titles: string[] = [];
    const descs: string[] = [];
    for (const m of MONTHS) {
      for (const slug of ZODIAC_SLUGS) {
        titles.push(monthlyDatedMetaTitle(m, { slug, hindiName: HINDI_NAMES[slug] }, lang));
        descs.push(monthlyDatedMetaDescription(m, slug, lang));
      }
    }
    assert.equal(new Set(titles).size, 288, `${lang}: title duplicate`);
    assert.equal(new Set(descs).size, 288, `${lang}: description duplicate`);
    for (const d of descs) assert.ok(!d.includes("₹"), `${lang}: description me ₹`);
    for (const t of titles) assert.ok(!t.includes("| GitaTalk"), `${lang}: title me dohra GitaTalk suffix (layout template jodta hai)`);
  }
});

test("hinglish meta title me Roman rashi naam hai (Makar/Kumbh search match)", () => {
  const jan27 = getDatedMonth("2027-01")!;
  assert.equal(
    monthlyDatedMetaTitle(jan27, { slug: "capricorn", hindiName: "मकर" }, "hinglish"),
    "Makar Rashi January 2027 Rashifal — Monthly Horoscope Free",
  );
  assert.ok(
    monthlyDatedMetaTitle(jan27, { slug: "aquarius", hindiName: "कुंभ" }, "hinglish").startsWith("Kumbh Rashi January 2027"),
    "hinglish title me Kumbh",
  );
});

test("neighbourMonths: range ke kinaron par null, beech me dono taraf", () => {
  assert.deepEqual(neighbourMonths("2026-01"), { prev: null, next: getDatedMonth("2026-02") });
  assert.deepEqual(neighbourMonths("2027-12"), { prev: getDatedMonth("2027-11"), next: null });
  assert.deepEqual(neighbourMonths("2026-06"), {
    prev: getDatedMonth("2026-05"),
    next: getDatedMonth("2026-07"),
  });
  assert.deepEqual(neighbourMonths("2025-01"), { prev: null, next: null });
});

test("content refresh: title me Free Rashifal, pehle paragraph me search shabd", () => {
  const jan27 = getDatedMonth("2027-01")!;
  assert.equal(
    monthlyDatedMetaTitle(jan27, { slug: "leo", hindiName: "सिंह" }, "en"),
    "Leo Monthly Horoscope January 2027 — Free Rashifal",
  );
  assert.ok(
    monthlyDatedMetaTitle(jan27, { slug: "capricorn", hindiName: "मकर" }, "hi").endsWith("मुफ्त"),
    "hi title me muft",
  );
  const introEn = monthlyDatedIntro(jan27, { slug: "leo", hindiName: "सिंह" }, "en");
  for (const w of ["Leo monthly horoscope", "January 2027", "career and money", "love and marriage", "health"]) {
    assert.ok(introEn.includes(w), `intro en me ${w}`);
  }
  const introHi = monthlyDatedIntro(jan27, { slug: "capricorn", hindiName: "मकर" }, "hi");
  for (const w of ["मकर मासिक राशिफल", "जनवरी 2027", "नौकरी", "प्रेम और शादी", "सेहत"]) {
    assert.ok(introHi.includes(w), `intro hi me ${w}`);
  }
  const introHinglish = monthlyDatedIntro(jan27, { slug: "capricorn", hindiName: "मकर" }, "hinglish");
  assert.ok(introHinglish.startsWith("Makar Rashi January 2027 Rashifal"), "intro hinglish shuruaat");
  for (const intro of [introEn, introHi, introHinglish]) {
    assert.ok(!intro.includes("₹"), "intro me keemat");
    for (const bad of BANNED) assert.ok(!intro.toLowerCase().includes(bad.toLowerCase()), `intro banned ${bad}`);
  }
});

test("datedMonthlyLinks: Dec 2026 me Dec+Jan link, sab rashi, anchor search shabd", () => {
  const now = new Date("2026-12-29T10:00:00Z");
  for (const slug of ZODIAC_SLUGS) {
    const links = datedMonthlyLinks(slug, "hinglish", now);
    assert.deepEqual(links.map((l) => l.href), [
      `/hinglish/monthly-dated/2026-12/${slug}`,
      `/hinglish/monthly-dated/2027-01/${slug}`,
    ]);
  }
  assert.equal(datedMonthlyLinks("leo", "en", now)[1].label, "Leo January 2027 Rashifal");
  assert.equal(datedMonthlyLinks("leo", "hi", now)[1].label, "जनवरी 2027 सिंह राशिफल");
  assert.equal(datedMonthlyLinks("leo", "hinglish", now)[1].label, "Singh Rashi January 2027 Rashifal");
  // Range ke aakhir me sirf ek, bahar koi nahi
  assert.equal(datedMonthlyLinks("leo", "en", new Date("2027-12-15T10:00:00Z")).length, 1);
  assert.equal(datedMonthlyLinks("leo", "en", new Date("2028-01-15T10:00:00Z")).length, 0);
});
