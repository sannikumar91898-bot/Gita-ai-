import { test } from "node:test";
import assert from "node:assert/strict";
// RUN: npm run test:gemstone-signs
// Gemstone per-rashi pages: har rashi ka content genuinely distinct ho
// (stone, benefits, howToWear, caution), en + hi me, bina darr/dosh/
// guarantee/price bhasha ke, aur bina kisi medical/cure claim ke.
import {
  GEMSTONE_CONTENT,
  GEMSTONE_FREE_LINE,
  getGemstoneContent,
  gemstoneMetaDescription,
  gemstoneMetaTitle,
} from "./gemstone-signs";
// ZODIAC_SIGNS (lib/seo-index-data.ts) — test me slug list local hai, taaki
// standalone tsc compile (@/ alias ke bina) chale.
const ZODIAC_SLUGS = [
  "aries", "taurus", "gemini", "cancer", "leo", "virgo",
  "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces",
];

const BANNED = [
  "₹", "guarantee", "गारंटी", "dosh", "dosha", "दोष", "kala jadu",
  "fear", "भय", "danger", "cure", "इलाज", "disease", "बीमारी",
  "loss", "नुकसान", "will die", "मौत",
];

test("12/12 rashiyon ka gemstone content hai (en + hi, khaali nahi)", () => {
  for (const slug of ZODIAC_SLUGS) {
    const c = getGemstoneContent(slug);
    assert.ok(c, `${slug}: content nahi`);
    for (const lang of ["en", "hi"] as const) {
      assert.ok(c![lang].stone.length > 2, `${slug}/${lang}: stone`);
      assert.ok(c![lang].planet.length > 2, `${slug}/${lang}: planet`);
      assert.ok(c![lang].benefits.length > 40, `${slug}/${lang}: benefits`);
      assert.ok(c![lang].howToWear.length > 40, `${slug}/${lang}: howToWear`);
      assert.ok(c![lang].caution.length > 40, `${slug}/${lang}: caution`);
    }
  }
  assert.equal(Object.keys(GEMSTONE_CONTENT).length, 12, "12 signs nahi");
});

test("12/12 stone, benefits, howToWear aur caution alag hain — en + hi", () => {
  for (const lang of ["en", "hi"] as const) {
    const rows = ZODIAC_SLUGS.map((s) => getGemstoneContent(s)![lang]);
    assert.equal(new Set(rows.map((r) => r.stone)).size, 12, `${lang}: stone duplicate`);
    assert.equal(new Set(rows.map((r) => r.benefits)).size, 12, `${lang}: benefits duplicate`);
    assert.equal(new Set(rows.map((r) => r.howToWear)).size, 12, `${lang}: howToWear duplicate`);
    assert.equal(new Set(rows.map((r) => r.caution)).size, 12, `${lang}: caution duplicate`);
  }
});

test("koi darr/dosh/guarantee/price/cure bhasha nahi — 12 signs x en/hi", () => {
  for (const slug of ZODIAC_SLUGS) {
    const c = getGemstoneContent(slug)!;
    for (const lang of ["en", "hi"] as const) {
      const text = `${c[lang].stone} ${c[lang].planet} ${c[lang].benefits} ${c[lang].howToWear} ${c[lang].caution}`.toLowerCase();
      for (const bad of BANNED) {
        assert.ok(!text.includes(bad.toLowerCase()), `${slug}/${lang}: banned "${bad}"`);
      }
    }
  }
});

test("har caution me kundli-check wali salah hai (en + hi)", () => {
  for (const slug of ZODIAC_SLUGS) {
    const c = getGemstoneContent(slug)!;
    assert.ok(
      c.en.caution.toLowerCase().includes("kundli checked by a good astrologer"),
      `${slug}/en: caution me kundli check nahi`,
    );
    assert.ok(
      c.hi.caution.includes("कुंडली ज़रूर जाँचवाएँ"),
      `${slug}/hi: caution me kundli check nahi`,
    );
  }
});

test("meta title/description har sign ke liye alag hain (en + hi)", () => {
  for (const lang of ["en", "hi"]) {
    const titles = ZODIAC_SLUGS.map((s) => gemstoneMetaTitle({ slug: s, hindiName: s }, lang));
    assert.equal(new Set(titles).size, 12, `${lang}: title duplicate`);
    for (const t of titles) assert.ok(t.length > 10, `${lang}: title khaali`);
    const descs = ZODIAC_SLUGS.map((s) => gemstoneMetaDescription(s, lang));
    assert.equal(new Set(descs).size, 12, `${lang}: description duplicate`);
    for (const d of descs) {
      assert.ok(d.length > 40, `${lang}: description chhoti`);
      assert.ok(!d.includes("₹"), `${lang}: description me ₹`);
    }
  }
});

test("FREE line en + hi me hai, bina price bhasha ke", () => {
  for (const lang of ["en", "hi"] as const) {
    const line = GEMSTONE_FREE_LINE[lang];
    assert.ok(line.length > 20, `${lang}: FREE line chhoti`);
    assert.ok(line.toLowerCase().includes("free"), `${lang}: FREE line me FREE nahi`);
    assert.ok(!line.includes("₹"), `${lang}: FREE line me ₹`);
  }
});
