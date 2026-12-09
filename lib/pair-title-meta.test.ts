// lib/pair-title-meta.test.ts — Matching pair title/meta (78 pairs x 10 locales = 780).
// Templates: workspace/gita-ai-seo-templates-2026-12-08/matching-templates.md.
// Run: npm run test:pair-title-meta
import test from "node:test";
import assert from "node:assert/strict";
import { matchingPairMeta, pairClass, withoutBrandSuffix } from "./pair-title-meta";
import { PAIR_SLUGS, pairSignSlugs } from "./matching-pairs";

const LOCALES = ["en", "hi", "hinglish", "te", "ta", "kn", "bn", "mr", "gu", "ml"];
const BANNED = ["guarantee", "100%", "₹", "डर", "दोष", "भय", "FAIL", "REJECT"];

function countOccurrences(haystack: string, needle: string): number {
  return haystack.split(needle).length - 1;
}

test("780 combos: title/desc khaali nahi, placeholder nahi, ₹ nahi, banned nahi", () => {
  for (const slug of PAIR_SLUGS) {
    const [a, b] = pairSignSlugs(slug)!;
    for (const loc of LOCALES) {
      const { title, description } = matchingPairMeta(a, b, loc);
      assert.ok(title.length > 10, `${slug}/${loc}: title khaali`);
      assert.ok(description.length > 40, `${slug}/${loc}: description khaali`);
      assert.ok(!title.includes("{") && !description.includes("{"), `${slug}/${loc}: placeholder bacha`);
      assert.ok(!title.includes("}") && !description.includes("}"), `${slug}/${loc}: placeholder bacha`);
      for (const bad of BANNED) {
        assert.ok(!title.includes(bad), `${slug}/${loc}: title me banned "${bad}"`);
        assert.ok(!description.includes(bad), `${slug}/${loc}: description me banned "${bad}"`);
      }
    }
  }
});

test("final title (layout template ke baad) me '| GitaTalk' exactly ek baar", () => {
  for (const slug of PAIR_SLUGS) {
    const [a, b] = pairSignSlugs(slug)!;
    for (const loc of LOCALES) {
      const { title } = matchingPairMeta(a, b, loc);
      // Helper khud brand suffix nahi deta; layout "%s | GitaTalk" ek baar jodta hai.
      assert.equal(countOccurrences(title, "GitaTalk"), 0, `${slug}/${loc}: title me brand suffix bacha`);
      const rendered = `${title} | GitaTalk`;
      assert.equal(countOccurrences(rendered, "GitaTalk"), 1, `${slug}/${loc}: rendered title me brand ${countOccurrences(rendered, "GitaTalk")} baar`);
      assert.equal(countOccurrences(rendered, "| GitaTalk"), 1, `${slug}/${loc}: rendered title me "| GitaTalk" double`);
    }
  }
});

test("withoutBrandSuffix: template title se ek brand hatata hai", () => {
  assert.equal(withoutBrandSuffix("Aries & Leo Kundli Matching Free | GitaTalk"), "Aries & Leo Kundli Matching Free");
  assert.equal(withoutBrandSuffix("मेष और सिंह कुंडली मिलान FREE | GitaTalk"), "मेष और सिंह कुंडली मिलान FREE");
});

test("description me '..' ya '।।' nahi (md examples ka double-punctuation bug fix hai)", () => {
  for (const slug of PAIR_SLUGS) {
    const [a, b] = pairSignSlugs(slug)!;
    for (const loc of LOCALES) {
      const { description } = matchingPairMeta(a, b, loc);
      assert.ok(!description.includes(".."), `${slug}/${loc}: description me ".."`);
      assert.ok(!description.includes("।।"), `${slug}/${loc}: description me "।।"`);
    }
  }
});

test("har locale me 78 alag title + 78 alag description", () => {
  for (const loc of LOCALES) {
    const titles = new Set<string>();
    const descs = new Set<string>();
    for (const slug of PAIR_SLUGS) {
      const [a, b] = pairSignSlugs(slug)!;
      const { title, description } = matchingPairMeta(a, b, loc);
      titles.add(title);
      descs.add(description);
    }
    assert.equal(titles.size, 78, `${loc}: title duplicate`);
    assert.equal(descs.size, 78, `${loc}: description duplicate`);
  }
});

test("md ke 3 examples exact (en + hi) — title bina brand, description single punctuation", () => {
  const cases: Array<{
    s1: string; s2: string;
    enTitle: string; enDesc: string; hiTitle: string; hiDesc: string;
  }> = [
    {
      s1: "aries", s2: "taurus",
      enTitle: "Aries & Taurus Kundli Matching Free",
      enDesc: "Free Aries & Taurus kundli matching — Different pace — patience makes it strong. Gun milan, strengths & growth areas, calmly. First matching free.",
      hiTitle: "मेष और वृषभ कुंडली मिलान FREE",
      hiDesc: "मेष और वृषभ का मुफ्त कुंडली मिलान — गति अलग, बंधन स्थिर — धैर्य इसे और मज़बूत बनाता है। गुण मिलान, खूबियाँ और साथ में क्या बेहतर करना है, शांति से जानें। पहली मिलान फ्री है।",
    },
    {
      s1: "gemini", s2: "sagittarius",
      enTitle: "Gemini & Sagittarius Kundli Matching Free",
      enDesc: "Free Gemini & Sagittarius kundli matching — Air and Fire balance each other. Gun milan, strengths & growth areas, calmly. First matching free.",
      hiTitle: "मिथुन और धनु कुंडली मिलान FREE",
      hiDesc: "मिथुन और धनु का मुफ्त कुंडली मिलान — वायु और अग्नि एक-दूसरे को संतुलन देते हैं। गुण मिलान, खूबियाँ और साथ में क्या बेहतर करना है, शांति से जानें। पहली मिलान फ्री है।",
    },
    {
      s1: "scorpio", s2: "pisces",
      enTitle: "Scorpio & Pisces Kundli Matching Free",
      enDesc: "Free Scorpio & Pisces kundli matching — Two Water signs — easy understanding. Gun milan, strengths & growth areas, calmly. First matching free.",
      hiTitle: "वृश्चिक और मीन कुंडली मिलान FREE",
      hiDesc: "वृश्चिक और मीन का मुफ्त कुंडली मिलान — दोनों जल तत्व — एक-दूसरे को आसानी से समझते हैं। गुण मिलान, खूबियाँ और साथ में क्या बेहतर करना है, शांति से जानें। पहली मिलान फ्री है।",
    },
  ];
  for (const c of cases) {
    assert.equal(matchingPairMeta(c.s1, c.s2, "en").title, c.enTitle, `${c.s1}-${c.s2}: en title`);
    assert.equal(matchingPairMeta(c.s1, c.s2, "en").description, c.enDesc, `${c.s1}-${c.s2}: en desc`);
    assert.equal(matchingPairMeta(c.s1, c.s2, "hi").title, c.hiTitle, `${c.s1}-${c.s2}: hi title`);
    assert.equal(matchingPairMeta(c.s1, c.s2, "hi").description, c.hiDesc, `${c.s1}-${c.s2}: hi desc`);
    // md title + layout brand = final title
    assert.equal(`${matchingPairMeta(c.s1, c.s2, "en").title} | GitaTalk`, `${c.enTitle} | GitaTalk`);
  }
});

test("pair class sahi hai — natural/complementary/steady/passionate", () => {
  assert.equal(pairClass("aries", "leo"), "natural");
  assert.equal(pairClass("aries", "taurus"), "steady");
  assert.equal(pairClass("gemini", "sagittarius"), "complementary");
  assert.equal(pairClass("aries", "cancer"), "passionate");
  assert.equal(pairClass("taurus", "cancer"), "complementary");
  const counts: Record<string, number> = { natural: 0, complementary: 0, steady: 0, passionate: 0 };
  for (const slug of PAIR_SLUGS) {
    const [a, b] = pairSignSlugs(slug)!;
    counts[pairClass(a, b)]++;
  }
  assert.deepEqual(counts, { natural: 24, complementary: 18, steady: 27, passionate: 9 });
});

test("title me 'kundli matching' / 'FREE' jaisi click-worthy baat hai", () => {
  for (const slug of PAIR_SLUGS) {
    const [a, b] = pairSignSlugs(slug)!;
    assert.ok(matchingPairMeta(a, b, "en").title.includes("Kundli Matching"), `${slug}: en title me Kundli Matching nahi`);
    assert.ok(matchingPairMeta(a, b, "hi").title.includes("कुंडली मिलान"), `${slug}: hi title me कुंडली मिलान nahi`);
    assert.ok(matchingPairMeta(a, b, "en").description.includes("First matching free"), `${slug}: en desc me FREE line nahi`);
  }
});
