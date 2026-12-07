import { test } from "node:test";
import assert from "node:assert/strict";
// RUN: npm run test:matching-pairs
// Kundli Matching sign-pair pages: 78 pairs (66 cross-sign i<j + 12
// same-sign i=j) ka content genuinely distinct ho (strengths, watchOut,
// guidance), en + hi me, bina darr/dosh/guarantee/price bhasha ke.
// Note: 12 rashiyon ke strict i<j unordered pairs 66 hote hain; 78 ka
// target 12 same-sign pairs ke saath poora hota hai.
import {
  PAIR_SLUGS,
  PAIR_CONTENT,
  PAIR_FREE_LINE,
  PAIR_DISCLAIMER,
  getPairContent,
  pairSignSlugs,
  neighbourPairs,
  pairMetaTitle,
  pairMetaDescription,
} from "./matching-pairs";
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

test("78/78 pairs ka content hai (en + hi, khaali nahi) aur score 1–5 me hai", () => {
  assert.equal(PAIR_SLUGS.length, 78, "78 pair slugs nahi");
  assert.equal(Object.keys(PAIR_CONTENT).length, 78, "78 pair content nahi");
  for (const slug of PAIR_SLUGS) {
    const c = getPairContent(slug);
    assert.ok(c, `${slug}: content nahi`);
    for (const lang of ["en", "hi"] as const) {
      assert.ok(c![lang].strengths.length > 40, `${slug}/${lang}: strengths`);
      assert.ok(c![lang].watchOut.length > 40, `${slug}/${lang}: watchOut`);
      assert.ok(c![lang].guidance.length > 40, `${slug}/${lang}: guidance`);
      assert.ok(Number.isInteger(c![lang].score), `${slug}/${lang}: score integer nahi`);
      assert.ok(c![lang].score >= 1 && c![lang].score <= 5, `${slug}/${lang}: score range bahar`);
    }
    assert.equal(c!.en.score, c!.hi.score, `${slug}: en/hi score alag`);
  }
});

test("pair slugs: 66 cross-sign + 12 same-sign, koi duplicate/ulta pair nahi", () => {
  assert.equal(new Set(PAIR_SLUGS).size, 78, "duplicate slug");
  let cross = 0;
  let same = 0;
  for (const slug of PAIR_SLUGS) {
    const parts = pairSignSlugs(slug);
    assert.ok(parts, `${slug}: pairSignSlugs ne reject kiya`);
    const [a, b] = parts!;
    assert.ok(ZODIAC_SLUGS.includes(a) && ZODIAC_SLUGS.includes(b), `${slug}: galat sign`);
    assert.ok(
      ZODIAC_SLUGS.indexOf(a) <= ZODIAC_SLUGS.indexOf(b),
      `${slug}: order galat (ulta pair)`,
    );
    if (a === b) same++;
    else cross++;
  }
  assert.equal(cross, 66, "cross-sign pairs 66 nahi");
  assert.equal(same, 12, "same-sign pairs 12 nahi");
  // Ulte pair reject hone chahiye.
  assert.equal(pairSignSlugs("taurus-aries"), undefined, "ulta pair accept hua");
  assert.equal(pairSignSlugs("pisces-aries"), undefined, "ulta pair accept hua");
  assert.equal(pairSignSlugs("aries-unknown"), undefined, "galat sign accept hua");
  assert.equal(pairSignSlugs("aries"), undefined, "adhura slug accept hua");
  assert.equal(getPairContent("taurus-aries"), undefined, "ulte pair ka content mila");
});

test("78/78 strengths, watchOut aur guidance alag hain — en + hi", () => {
  for (const lang of ["en", "hi"] as const) {
    const rows = PAIR_SLUGS.map((s) => getPairContent(s)![lang]);
    assert.equal(new Set(rows.map((r) => r.strengths)).size, 78, `${lang}: strengths duplicate`);
    assert.equal(new Set(rows.map((r) => r.watchOut)).size, 78, `${lang}: watchOut duplicate`);
    assert.equal(new Set(rows.map((r) => r.guidance)).size, 78, `${lang}: guidance duplicate`);
  }
});

test("koi darr/dosh/guarantee/price bhasha nahi — 78 pairs x en/hi", () => {
  for (const slug of PAIR_SLUGS) {
    const c = getPairContent(slug)!;
    for (const lang of ["en", "hi"] as const) {
      const text = `${c[lang].strengths} ${c[lang].watchOut} ${c[lang].guidance}`.toLowerCase();
      for (const bad of BANNED) {
        assert.ok(!text.includes(bad.toLowerCase()), `${slug}/${lang}: banned "${bad}"`);
      }
    }
  }
  for (const lang of ["en", "hi"] as const) {
    const free = PAIR_FREE_LINE[lang].toLowerCase();
    const disc = PAIR_DISCLAIMER[lang].toLowerCase();
    for (const bad of BANNED) {
      assert.ok(!free.includes(bad.toLowerCase()), `FREE line: banned "${bad}"`);
      assert.ok(!disc.includes(bad.toLowerCase()), `disclaimer: banned "${bad}"`);
    }
    assert.ok(PAIR_FREE_LINE[lang].length > 10, `FREE line ${lang} khaali`);
    assert.ok(PAIR_DISCLAIMER[lang].length > 40, `disclaimer ${lang} khaali`);
  }
});

test("meta title/description har pair ke liye alag hain (en + hi)", () => {
  for (const lang of ["en", "hi"]) {
    const pairs = PAIR_SLUGS.map((s) => {
      const [a, b] = pairSignSlugs(s)!;
      return { a: { slug: a, hindiName: HINDI_NAMES[a] }, b: { slug: b, hindiName: HINDI_NAMES[b] } };
    });
    const titles = pairs.map((p) => pairMetaTitle(p, lang));
    assert.equal(new Set(titles).size, 78, `${lang}: title duplicate`);
    const descs = PAIR_SLUGS.map((s) => pairMetaDescription(s, lang));
    assert.equal(new Set(descs).size, 78, `${lang}: description duplicate`);
    for (const d of descs) {
      assert.ok(d.length > 40, `${lang}: description khaali`);
      assert.ok(!d.includes("₹"), `${lang}: description me ₹`);
    }
  }
});

test("neighbourPairs circular hain aur PAIR_SLUGS order me chalte hain", () => {
  const first = PAIR_SLUGS[0];
  const last = PAIR_SLUGS[PAIR_SLUGS.length - 1];
  assert.equal(neighbourPairs(first).prev, last, "pehle pair ka prev aakhri nahi");
  assert.equal(neighbourPairs(last).next, first, "aakhri pair ka next pehla nahi");
  assert.equal(neighbourPairs(first).next, PAIR_SLUGS[1], "pehle pair ka next galat");
  assert.equal(neighbourPairs(last).prev, PAIR_SLUGS[PAIR_SLUGS.length - 2], "aakhri pair ka prev galat");
  for (const slug of PAIR_SLUGS) {
    const { prev, next } = neighbourPairs(slug);
    assert.ok(PAIR_SLUGS.includes(prev), `${slug}: prev slug list me nahi`);
    assert.ok(PAIR_SLUGS.includes(next), `${slug}: next slug list me nahi`);
    assert.notEqual(prev, slug, `${slug}: prev khud hai`);
    assert.notEqual(next, slug, `${slug}: next khud hai`);
  }
});
