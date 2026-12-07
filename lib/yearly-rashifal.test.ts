import { test } from "node:test";
import assert from "node:assert/strict";
// RUN: npm run test:yearly-rashifal
// Yearly Rashifal 2026 + 2027: har saal x har rashi ka content genuinely
// distinct ho (focus, guidance, remedy), en + hi me, bina darr/dosh/
// guarantee/price bhasha ke — aur dono saal ek-dusre se bhi alag hon.
import {
  YEARLY_YEARS,
  YEARLY_CONTENT,
  YEARLY_FREE_LINE,
  getYearlyContent,
  yearlyMetaDescription,
  yearlyMetaTitle,
  yearlyIndexMetaTitle,
  yearlyIndexMetaDescription,
} from "./yearly-rashifal";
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

test("har saal me 12/12 rashiyon ka content hai (en + hi, khaali nahi)", () => {
  assert.deepEqual(YEARLY_YEARS, ["2026", "2027"]);
  for (const year of YEARLY_YEARS) {
    for (const slug of ZODIAC_SLUGS) {
      const c = getYearlyContent(year, slug);
      assert.ok(c, `${year}/${slug}: content nahi`);
      for (const lang of ["en", "hi"] as const) {
        assert.ok(c![lang].focus.length > 10, `${year}/${slug}/${lang}: focus`);
        assert.ok(c![lang].guidance.length > 40, `${year}/${slug}/${lang}: guidance`);
        assert.ok(c![lang].remedy.length > 10, `${year}/${slug}/${lang}: remedy`);
      }
    }
    assert.equal(Object.keys(YEARLY_CONTENT[year]).length, 12, `${year}: 12 signs nahi`);
  }
});

test("har saal me 12/12 focus, guidance aur remedy alag hain — en + hi", () => {
  for (const year of YEARLY_YEARS) {
    for (const lang of ["en", "hi"] as const) {
      const rows = ZODIAC_SLUGS.map((s) => getYearlyContent(year, s)![lang]);
      assert.equal(new Set(rows.map((r) => r.focus)).size, 12, `${year}/${lang}: focus duplicate`);
      assert.equal(new Set(rows.map((r) => r.guidance)).size, 12, `${year}/${lang}: guidance duplicate`);
      assert.equal(new Set(rows.map((r) => r.remedy)).size, 12, `${year}/${lang}: remedy duplicate`);
    }
  }
});

test("2026 aur 2027 ka content ek-dusre se alag hai — har sign, en + hi", () => {
  for (const slug of ZODIAC_SLUGS) {
    for (const lang of ["en", "hi"] as const) {
      const a = getYearlyContent("2026", slug)![lang];
      const b = getYearlyContent("2027", slug)![lang];
      assert.notEqual(a.focus, b.focus, `${slug}/${lang}: focus saal-bhar same`);
      assert.notEqual(a.guidance, b.guidance, `${slug}/${lang}: guidance saal-bhar same`);
      assert.notEqual(a.remedy, b.remedy, `${slug}/${lang}: remedy saal-bhar same`);
    }
  }
});

test("koi darr/dosh/guarantee/price bhasha nahi — 2 saal x 12 signs x en/hi", () => {
  for (const year of YEARLY_YEARS) {
    for (const slug of ZODIAC_SLUGS) {
      const c = getYearlyContent(year, slug)!;
      for (const lang of ["en", "hi"] as const) {
        const text = `${c[lang].focus} ${c[lang].guidance} ${c[lang].remedy}`.toLowerCase();
        for (const bad of BANNED) {
          assert.ok(!text.includes(bad.toLowerCase()), `${year}/${slug}/${lang}: banned "${bad}"`);
        }
      }
    }
  }
  // FREE lines me bhi koi price nahi.
  for (const year of YEARLY_YEARS) {
    for (const lang of ["en", "hi"] as const) {
      assert.ok(!YEARLY_FREE_LINE[year][lang].includes("₹"), `${year}/${lang}: FREE line me ₹`);
    }
  }
});

test("meta title/description har sign + har saal ke liye alag hain (en + hi)", () => {
  for (const lang of ["en", "hi"]) {
    const titles: string[] = [];
    const descs: string[] = [];
    for (const year of YEARLY_YEARS) {
      for (const slug of ZODIAC_SLUGS) {
        titles.push(yearlyMetaTitle(year, { slug, hindiName: slug }, lang));
        descs.push(yearlyMetaDescription(year, slug, lang));
      }
    }
    assert.equal(new Set(titles).size, 24, `${lang}: title duplicate (24 expected)`);
    assert.equal(new Set(descs).size, 24, `${lang}: description duplicate (24 expected)`);
    for (const d of descs) assert.ok(!d.includes("₹"), `${lang}: description me ₹`);
    for (const t of titles) assert.ok(t.length > 10, `${lang}: title khaali`);
  }
});

test("index meta: dono saal alag title/description, khaali nahi", () => {
  for (const lang of ["en", "hi"]) {
    const t26 = yearlyIndexMetaTitle("2026", lang);
    const t27 = yearlyIndexMetaTitle("2027", lang);
    assert.notEqual(t26, t27, `${lang}: index title same`);
    assert.ok(t26.includes("2026") && t27.includes("2027"), `${lang}: index title me saal nahi`);
    const d26 = yearlyIndexMetaDescription("2026", lang);
    const d27 = yearlyIndexMetaDescription("2027", lang);
    assert.notEqual(d26, d27, `${lang}: index description same`);
    assert.ok(d26.length > 20 && d27.length > 20, `${lang}: index description khaali`);
    assert.ok(!d26.includes("₹") && !d27.includes("₹"), `${lang}: index description me ₹`);
  }
});
