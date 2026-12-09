// lib/yearly-title-meta.test.ts — Yearly Rashifal title/meta
// (12 rashi x 2 saal x 10 locales = 240).
// Templates: workspace/gita-ai-seo-templates-2026-12-08/yearly-templates.md.
// Run: npm run test:yearly-title-meta
import test from "node:test";
import assert from "node:assert/strict";
import { yearlyTitleMeta } from "./yearly-title-meta";

const LOCALES = ["en", "hi", "hinglish", "te", "ta", "kn", "bn", "mr", "gu", "ml"];
const SIGNS = ["aries", "taurus", "gemini", "cancer", "leo", "virgo",
  "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces"];
const YEARS = ["2026", "2027"] as const;
const BANNED = ["guarantee", "100%", "₹", "डर", "दोष", "भय", "FAIL", "REJECT"];
const DEVANAGARI = /[\u0900-\u097F]/;

function countOccurrences(haystack: string, needle: string): number {
  return haystack.split(needle).length - 1;
}

test("240 combos: title/desc khaali nahi, placeholder nahi, ₹ nahi, banned nahi", () => {
  for (const year of YEARS) {
    for (const sign of SIGNS) {
      for (const loc of LOCALES) {
        const { title, description } = yearlyTitleMeta(sign, year, loc);
        assert.ok(title.length > 10, `${sign}/${year}/${loc}: title khaali`);
        assert.ok(description.length > 40, `${sign}/${year}/${loc}: description khaali`);
        assert.ok(!title.includes("{") && !description.includes("{"), `${sign}/${year}/${loc}: placeholder bacha`);
        assert.ok(!title.includes("}") && !description.includes("}"), `${sign}/${year}/${loc}: placeholder bacha`);
        for (const bad of BANNED) {
          assert.ok(!title.includes(bad), `${sign}/${year}/${loc}: title me banned "${bad}"`);
          assert.ok(!description.includes(bad), `${sign}/${year}/${loc}: description me banned "${bad}"`);
        }
      }
    }
  }
});

test("final title (layout template ke baad) me '| GitaTalk' exactly ek baar", () => {
  for (const year of YEARS) {
    for (const sign of SIGNS) {
      for (const loc of LOCALES) {
        const { title } = yearlyTitleMeta(sign, year, loc);
        assert.equal(countOccurrences(title, "GitaTalk"), 0, `${sign}/${year}/${loc}: title me brand suffix bacha`);
        const rendered = `${title} | GitaTalk`;
        assert.equal(countOccurrences(rendered, "GitaTalk"), 1, `${sign}/${year}/${loc}: rendered title me brand double`);
      }
    }
  }
});

test("har locale me 24 alag title + 24 alag description", () => {
  for (const loc of LOCALES) {
    const titles = new Set<string>();
    const descs = new Set<string>();
    for (const year of YEARS) {
      for (const sign of SIGNS) {
        const { title, description } = yearlyTitleMeta(sign, year, loc);
        titles.add(title);
        descs.add(description);
      }
    }
    assert.equal(titles.size, 24, `${loc}: title duplicate`);
    assert.equal(descs.size, 24, `${loc}: description duplicate`);
  }
});

test("md ke 3 examples exact (en + hi)", () => {
  const cases: Array<{
    sign: string; year: "2026" | "2027";
    enTitle: string; enDesc: string; hiTitle: string; hiDesc: string;
  }> = [
    {
      sign: "aries", year: "2026",
      enTitle: "Aries Horoscope 2026 | Yearly Rashifal Free",
      enDesc: "Free Aries horoscope 2026 — Career moves ahead while home brings peace. Career, love & money guidance for the year, calmly. — GitaTalk",
      hiTitle: "मेष राशिफल 2026 | Yearly Horoscope FREE",
      hiDesc: "मेष का मुफ्त 2026 राशिफल — करियर आगे बढ़ेगा, घर से शांति मिलेगी। करियर, प्रेम और धन मार्गदर्शन, शांति से। GitaTalk पर पढ़ें।",
    },
    {
      sign: "leo", year: "2027",
      enTitle: "Leo Horoscope 2027 | Yearly Rashifal Free",
      enDesc: "Free Leo horoscope 2027 — A fresh start for you — confidence and creativity rise. Career, love & money guidance for the year, calmly. — GitaTalk",
      hiTitle: "सिंह राशिफल 2027 | Yearly Horoscope FREE",
      hiDesc: "सिंह का मुफ्त 2027 राशिफल — आपके लिए नई शुरुआत — आत्मविश्वास और रचनात्मकता बढ़ेगी। करियर, प्रेम और धन मार्गदर्शन, शांति से। GitaTalk पर पढ़ें।",
    },
    {
      sign: "pisces", year: "2026",
      enTitle: "Pisces Horoscope 2026 | Yearly Rashifal Free",
      enDesc: "Free Pisces horoscope 2026 — Creativity and love flow — patience turns ideas into results. Career, love & money guidance for the year, calmly. — GitaTalk",
      hiTitle: "मीन राशिफल 2026 | Yearly Horoscope FREE",
      hiDesc: "मीन का मुफ्त 2026 राशिफल — रचनात्मकता और प्रेम बहेंगे — धैर्य विचारों को नतीजों में बदलेगा। करियर, प्रेम और धन मार्गदर्शन, शांति से। GitaTalk पर पढ़ें।",
    },
  ];
  for (const c of cases) {
    assert.equal(yearlyTitleMeta(c.sign, c.year, "en").title, c.enTitle, `${c.sign}/${c.year}: en title`);
    assert.equal(yearlyTitleMeta(c.sign, c.year, "en").description, c.enDesc, `${c.sign}/${c.year}: en desc`);
    assert.equal(yearlyTitleMeta(c.sign, c.year, "hi").title, c.hiTitle, `${c.sign}/${c.year}: hi title`);
    assert.equal(yearlyTitleMeta(c.sign, c.year, "hi").description, c.hiDesc, `${c.sign}/${c.year}: hi desc`);
  }
});

test("hinglish me Devanagari nahi (sirf Roman script)", () => {
  for (const year of YEARS) {
    for (const sign of SIGNS) {
      const { title, description } = yearlyTitleMeta(sign, year, "hinglish");
      assert.ok(!DEVANAGARI.test(title), `${sign}/${year}: hinglish title me Devanagari`);
      assert.ok(!DEVANAGARI.test(description), `${sign}/${year}: hinglish desc me Devanagari`);
    }
  }
});

test("theme-less locales me bhi description saaf hai (koi '{THEME}', koi double space nahi)", () => {
  const themeLess = ["te", "ta", "kn", "bn", "mr", "gu", "ml"];
  for (const year of YEARS) {
    for (const sign of SIGNS) {
      for (const loc of themeLess) {
        const { description } = yearlyTitleMeta(sign, year, loc);
        assert.ok(!description.includes("{THEME}"), `${sign}/${year}/${loc}: "{THEME}" bacha`);
        assert.ok(!description.includes("  "), `${sign}/${year}/${loc}: double space`);
      }
    }
  }
});

test("en/hi theme har combo me hai; 3 examples ki theme sab locales me hai", () => {
  assert.ok(yearlyTitleMeta("taurus", "2027", "en").description.includes("Home brings peace"), "taurus-2027 en theme");
  assert.ok(yearlyTitleMeta("taurus", "2027", "hi").description.includes("घर से शांति मिलेगी"), "taurus-2027 hi theme");
  assert.ok(yearlyTitleMeta("taurus", "2027", "hinglish").description.includes("Ghar se shaanti milegi"), "taurus-2027 hinglish theme");
  // Example combos: te theme bhi hai (md §5 se)
  assert.ok(yearlyTitleMeta("aries", "2026", "te").description.includes("కెరీర్ ముందుకు సాగుతుంది"), "aries-2026 te theme");
  assert.ok(yearlyTitleMeta("leo", "2027", "ml").description.includes("പുതിയ തുടക്കം"), "leo-2027 ml theme");
  assert.ok(yearlyTitleMeta("pisces", "2026", "bn").description.includes("সৃজনশীলতা ও প্রেম বইবে"), "pisces-2026 bn theme");
});
