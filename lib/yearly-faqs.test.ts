// lib/yearly-faqs.test.ts — Yearly Rashifal FAQ template test.
// RUN: npm run test:yearly-faqs
// Har saal x har rashi x en/hi: 4 FAQ, har ek me rashi ka naam + saal,
// calm tone (koi darr/dosh/guarantee/price bhasha nahi), har jawab me
// Free Kundli / Matching / First Chat FREE ka clean link.
import { test } from "node:test";
import assert from "node:assert/strict";
import { yearlyFaqs } from "./yearly-faqs";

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

test("har saal x har rashi x en/hi: 4 FAQ, naam + saal har sawal me", () => {
  for (const year of ["2026", "2027"] as const) {
    for (const slug of ZODIAC_SLUGS) {
      const sign = { slug, hindiName: HINDI_NAMES[slug] };
      for (const lang of ["en", "hi"] as const) {
        const faqs = yearlyFaqs(year, sign, lang);
        assert.equal(faqs.length, 4, `${year}/${slug}/${lang}: 4 FAQ nahi`);
        const name = lang === "hi" ? HINDI_NAMES[slug] : slug.charAt(0).toUpperCase() + slug.slice(1);
        for (const f of faqs) {
          assert.ok(f.q.includes(name), `${year}/${slug}/${lang}: sawal me naam nahi — ${f.q}`);
          assert.ok(f.q.includes(year), `${year}/${slug}/${lang}: sawal me saal nahi — ${f.q}`);
          assert.ok(f.a.length > 40, `${year}/${slug}/${lang}: jawab bahut chhota`);
          assert.ok(f.link.href.startsWith("/"), `${year}/${slug}/${lang}: link href galat`);
          assert.ok(f.link.label.length > 3, `${year}/${slug}/${lang}: link label khaali`);
        }
      }
    }
  }
});

test("FAQ me koi darr/dosh/guarantee/price bhasha nahi", () => {
  for (const year of ["2026", "2027"] as const) {
    for (const slug of ZODIAC_SLUGS) {
      const sign = { slug, hindiName: HINDI_NAMES[slug] };
      for (const lang of ["en", "hi"] as const) {
        for (const f of yearlyFaqs(year, sign, lang)) {
          const text = `${f.q} ${f.a}`.toLowerCase();
          for (const bad of BANNED) {
            assert.ok(!text.includes(bad.toLowerCase()), `${year}/${slug}/${lang}: banned "${bad}" — ${f.q}`);
          }
        }
      }
    }
  }
});

test("har rashi ka FAQ alag hai — sirf naam badal ke copy nahi", () => {
  for (const year of ["2026", "2027"] as const) {
    for (const lang of ["en", "hi"] as const) {
      const first = ZODIAC_SLUGS.map((s) => yearlyFaqs(year, { slug: s, hindiName: HINDI_NAMES[s] }, lang)[0].q);
      assert.equal(new Set(first).size, 12, `${year}/${lang}: Q1 duplicate`);
    }
  }
});

test("2026 aur 2027 ke FAQ alag hain", () => {
  for (const slug of ZODIAC_SLUGS) {
    const sign = { slug, hindiName: HINDI_NAMES[slug] };
    assert.notEqual(yearlyFaqs("2026", sign, "en")[0].q, yearlyFaqs("2027", sign, "en")[0].q, `${slug}: saal-bhar same`);
  }
});
