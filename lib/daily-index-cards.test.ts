import { test } from "node:test";
import assert from "node:assert/strict";
// Step 2 (2026-12-30) — /[lang]/daily SSR sign cards.
// Har bhasha me 12 card, naam usi bhasha me, summary khaali nahi,
// link /{lang}/daily/{slug} par. ta/kn khaaskar check (position peeche thi).
import {
  DAILY_INDEX_HEADING,
  DAILY_INDEX_SLUGS,
  dailyIndexCards,
  dailyIndexHeading,
  firstLineSummary,
} from "./daily-index-cards";
import { SUPPORTED_LANGUAGES } from "./daily-reading";

const FIXED_DATE = new Date("2026-12-30T06:30:00+05:30");

test("har 10 bhasha me 12 card, slug order aur href sahi", () => {
  for (const lang of SUPPORTED_LANGUAGES) {
    const cards = dailyIndexCards(lang, FIXED_DATE);
    assert.equal(cards.length, 12, `${lang}: 12 card nahi`);
    cards.forEach((card, i) => {
      assert.equal(card.slug, DAILY_INDEX_SLUGS[i], `${lang}: slug order`);
      assert.equal(card.href, `/${lang}/daily/${card.slug}`, `${lang}: href`);
      assert.ok(card.name.trim().length > 0, `${lang}/${card.slug}: naam khaali`);
      assert.ok(card.summary.trim().length > 10, `${lang}/${card.slug}: summary khaali/chhoti`);
    });
    assert.equal(new Set(cards.map((c) => c.summary)).size, 12, `${lang}: summary duplicate`);
  }
});

test("ta/kn naam apni lipi me hain, English fallback nahi", () => {
  const ta = dailyIndexCards("ta", FIXED_DATE);
  assert.equal(ta[0].name, "மேஷம்");
  assert.match(ta[0].summary, /[\u0B80-\u0BFF]/, "ta summary Tamil lipi me nahi");
  const kn = dailyIndexCards("kn", FIXED_DATE);
  assert.equal(kn[0].name, "ಮೇಷ");
  assert.match(kn[0].summary, /[\u0C80-\u0CFF]/, "kn summary Kannada lipi me nahi");
});

test("heading har bhasha me hai", () => {
  for (const lang of SUPPORTED_LANGUAGES) {
    assert.ok(DAILY_INDEX_HEADING[lang], `${lang}: heading gayab`);
    assert.equal(dailyIndexHeading(lang), DAILY_INDEX_HEADING[lang]);
  }
});

test("firstLineSummary pehla vakya deta hai", () => {
  assert.equal(firstLineSummary("Pehli line hai. Dusri line hai."), "Pehli line hai.");
  assert.equal(firstLineSummary("पहली पंक्ति है। दूसरी पंक्ति है।"), "पहली पंक्ति है।");
  assert.equal(firstLineSummary("Bina viram wali line"), "Bina viram wali line");
});

test("summary me daam/darr/pakka vaada nahi", () => {
  for (const lang of SUPPORTED_LANGUAGES) {
    for (const card of dailyIndexCards(lang, FIXED_DATE)) {
      assert.ok(!card.summary.includes("₹"), `${lang}/${card.slug}: daam aa gaya`);
      assert.ok(!/guarantee|गारंटी/i.test(card.summary), `${lang}/${card.slug}: guarantee`);
    }
  }
});
