import { test } from "node:test";
import assert from "node:assert/strict";
import { PAIR_SECTION_LOCALES, pairSection } from "./matching-pair-sections";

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
