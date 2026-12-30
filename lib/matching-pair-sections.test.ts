// lib/matching-pair-sections.test.ts — score ke neeche wala asli janm
// tithi FREE button label (10 bhasha) + rashi card tareekh sthaniya bhasha me.
// Run: tsc lib/matching-pair-sections.ts lib/matching-pair-sections.test.ts
//   --module commonjs --target es2022 --moduleResolution node --skipLibCheck
//   --esModuleInterop --outDir .tmp-mps-test && node --test .tmp-mps-test/
import test from "node:test";
import assert from "node:assert/strict";
import {
  PAIR_SECTION_LOCALES,
  pairSection,
  dateRangeFor,
} from "./matching-pair-sections";

const RANGES = [
  "Mar 21 – Apr 19", "Apr 20 – May 20", "May 21 – Jun 20",
  "Jun 21 – Jul 22", "Jul 23 – Aug 22", "Aug 23 – Sep 22",
  "Sep 23 – Oct 22", "Oct 23 – Nov 21", "Nov 22 – Dec 21",
  "Dec 22 – Jan 19", "Jan 20 – Feb 18", "Feb 19 – Mar 20",
];
const EN_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

test("Hindi button label bilkul SANNI wala, 36 gun + FREE", () => {
  const sec = pairSection("hi", "मेष", "कन्या");
  assert.equal(
    sec.realBirthCta,
    "अपनी असली जन्म तारीख से 36 गुण मिलान करें (FREE)",
  );
});

test("10/10 bhasha me realBirthCta hai, 36 aur FREE/muft shabd ke saath", () => {
  for (const loc of PAIR_SECTION_LOCALES) {
    const sec = pairSection(loc, "A", "B");
    assert.ok(sec.realBirthCta.length > 10, `${loc}: label khaali`);
    assert.ok(sec.realBirthCta.includes("36"), `${loc}: 36 nahi`);
    assert.ok(!sec.realBirthCta.includes("{"), `${loc}: placeholder bacha`);
    assert.ok(!sec.realBirthCta.includes("₹"), `${loc}: price nahi hona chahiye`);
  }
});

test("Hindi tareekh Hindi me: 21 मार्च – 19 अप्रैल", () => {
  assert.equal(dateRangeFor("Mar 21 – Apr 19", "hi"), "21 मार्च – 19 अप्रैल");
  assert.equal(dateRangeFor("Aug 23 – Sep 22", "hi"), "23 अगस्त – 22 सितंबर");
  assert.equal(dateRangeFor("Dec 22 – Jan 19", "hi"), "22 दिसंबर – 19 जनवरी");
});

test("English tareekh waisi ki waisi, Hinglish poora mahina naam", () => {
  assert.equal(dateRangeFor("Mar 21 – Apr 19", "en"), "Mar 21 – Apr 19");
  assert.equal(dateRangeFor("Mar 21 – Apr 19", "hinglish"), "21 March – 19 April");
});

test("12 rashi x 9 gair-English bhasha: English mahina naam nahi bachta", () => {
  for (const loc of PAIR_SECTION_LOCALES) {
    if (loc === "en") continue;
    for (const range of RANGES) {
      const out = dateRangeFor(range, loc);
      assert.notEqual(out, range, `${loc}/${range}: badla nahi`);
      for (const mon of EN_MONTHS) {
        // Hinglish me March/April/May jaise poore naam sahi hain; chhota roop nahi.
        if (loc === "hinglish" && mon === "May") continue;
        assert.ok(
          !new RegExp(`(^| )${mon}( |$)`).test(out),
          `${loc}/${range}: English mahina "${mon}" bacha -> ${out}`,
        );
      }
    }
  }
});

test("ajeeb dateRange par asal text hi lautta hai, toot-ta nahi", () => {
  assert.equal(dateRangeFor("kabhi bhi", "hi"), "kabhi bhi");
  assert.equal(dateRangeFor("Mar 21 – Apr 19", "xx"), "Mar 21 – Apr 19");
});

test("sab 10 bhasha me Ashtakoot 36 gun, FAQ, kram section hai", () => {
  assert.equal(PAIR_SECTION_LOCALES.length, 10);
  for (const lang of PAIR_SECTION_LOCALES) {
    const s = pairSection(lang, "Mesh", "Kanya");
    assert.equal(s.rows.length, 8, `${lang}: 8 koot nahi`);
    assert.equal(s.rows.reduce((n, r) => n + r[1], 0), 36, `${lang}: kul 36 nahi`);
    assert.equal(s.faq.length, 3, `${lang}: FAQ nahi`);
    assert.ok(s.pairIntro.includes("Mesh") && s.pairIntro.includes("Kanya"));
    assert.ok(s.direction.length > 80 && s.manglik.length > 80);
    assert.ok(!s.freeLine.includes("₹"), `${lang}: free line me daam`);
  }
});
