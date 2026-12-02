import { test } from "node:test";
import assert from "node:assert/strict";
import {
  KUNDLI_LANGS,
  RASHI_EN,
  RASHI_NAMES,
  PLANET_EN,
  PLANET_NAMES,
  NAKSHATRA_EN,
  NAKSHATRA_NAMES,
  KOOTA_EN,
  KOOTA_NAMES,
  localizeRashi,
  localizePlanet,
  localizeNakshatra,
  localizeDashaLord,
  localizeKoota,
  displayTerm,
  displayRashi,
  displayPlanet,
  displayNakshatra,
  displayKoota,
  resolveKundliLang,
} from "./kundli-i18n";
import { RASHIS, NAKSHATRAS } from "../vedic";

test("tables: 10 languages, complete counts, English tables match vedic.ts order", () => {
  assert.deepEqual(KUNDLI_LANGS, [
    "hi", "hinglish", "en", "te", "ta", "kn", "bn", "mr", "gu", "ml",
  ]);
  assert.deepEqual([...RASHI_EN], [...RASHIS]);
  assert.deepEqual([...NAKSHATRA_EN], [...NAKSHATRAS]);
  for (const lang of KUNDLI_LANGS) {
    assert.equal(RASHI_NAMES[lang].length, 12, `rashi/${lang}`);
    assert.equal(Object.keys(PLANET_NAMES[lang]).length, 9, `planet/${lang}`);
    assert.equal(NAKSHATRA_NAMES[lang].length, 27, `nakshatra/${lang}`);
    assert.equal(KOOTA_NAMES[lang].length, 8, `koota/${lang}`);
    for (const name of RASHI_NAMES[lang]) assert.ok(name.trim().length > 0, `rashi/${lang}`);
    for (const name of Object.values(PLANET_NAMES[lang])) assert.ok(name.trim().length > 0, `planet/${lang}`);
    for (const name of NAKSHATRA_NAMES[lang]) assert.ok(name.trim().length > 0, `nakshatra/${lang}`);
    for (const name of KOOTA_NAMES[lang]) assert.ok(name.trim().length > 0, `koota/${lang}`);
  }
});

test("no English fallback: every supported language localizes Jupiter / Gemini / Purva Ashadha", () => {
  for (const lang of KUNDLI_LANGS) {
    if (lang === "en") continue;
    // The localized term must differ from the English term — it is never
    // left as-is for any of the 10 languages.
    assert.notEqual(localizePlanet("Jupiter", lang), "Jupiter", `planet/${lang}`);
    assert.notEqual(localizeRashi("Gemini", lang), "Gemini", `rashi/${lang}`);
    assert.notEqual(localizeNakshatra("Purva Ashadha", lang), "Purva Ashadha", `nakshatra/${lang}`);
  }
  // Spot checks in the user's language.
  assert.equal(localizePlanet("Jupiter", "hi"), "गुरु");
  assert.equal(localizeRashi("Gemini", "hi"), "मिथुन");
  assert.equal(localizeRashi("Aries", "hi"), "मेष");
  assert.equal(localizeNakshatra("Purva Ashadha", "hi"), "पूर्वाषाढ़ा");
  assert.equal(localizePlanet("Jupiter", "te"), "గురువు");
  assert.equal(localizeRashi("Gemini", "te"), "మిథునం");
  assert.equal(localizeNakshatra("Purva Ashadha", "te"), "పూర్వాషాఢ");
  assert.equal(localizePlanet("Jupiter", "ta"), "குரு");
  assert.equal(localizeRashi("Aries", "ta"), "மேஷம்");
  assert.equal(localizeNakshatra("Purva Ashadha", "ta"), "பூராடம்");
  assert.equal(localizePlanet("Saturn", "ml"), "ശനി");
  assert.equal(localizeRashi("Pisces", "ml"), "മീനം");
  assert.equal(localizeNakshatra("Revati", "ml"), "രേവതി");
  assert.equal(localizePlanet("Jupiter", "hinglish"), "Guru");
  assert.equal(localizeRashi("Gemini", "hinglish"), "Mithun");
  assert.equal(localizeRashi("Aries", "en"), "Aries");
  assert.equal(localizePlanet("Jupiter", "en"), "Jupiter");
  // Dasha lords are planet names — same table.
  assert.equal(localizeDashaLord("Saturn", "hi"), "शनि");
  assert.equal(localizeDashaLord("Rahu", "bn"), "রাহু");
});

test("display form: chosen language first, simple English only as a light aid in ()", () => {
  assert.equal(displayTerm("गुरु", "Jupiter", "hi"), "गुरु (Jupiter)");
  assert.equal(displayTerm("मिथुन", "Gemini", "hi"), "मिथुन (Gemini)");
  assert.equal(displayTerm("మిథునం", "Gemini", "te"), "మిథునం (Gemini)");
  assert.equal(displayTerm("Guru", "Jupiter", "hinglish"), "Guru (Jupiter)");
  // English needs no aid; identical terms need none either.
  assert.equal(displayTerm("Jupiter", "Jupiter", "en"), "Jupiter");
  assert.equal(displayTerm("Rahu", "Rahu", "hinglish"), "Rahu");
  assert.equal(displayRashi("Aries", "hi"), "मेष (Aries)");
  assert.equal(displayPlanet("Jupiter", "hi"), "गुरु (Jupiter)");
  assert.equal(displayNakshatra("Purva Ashadha", "hi"), "पूर्वाषाढ़ा (Purva Ashadha)");
  assert.equal(displayRashi("Aries", "en"), "Aries");
  assert.equal(displayPlanet("Jupiter", "en"), "Jupiter");
});

test("kootas: localized in all languages", () => {
  assert.equal(localizeKoota("Varna", "hi"), "वर्ण");
  assert.equal(localizeKoota("Nadi", "hi"), "नाड़ी");
  assert.equal(localizeKoota("Graha Maitri", "ta"), "கிரக மைத்ரி");
  assert.equal(displayKoota("Varna", "hi"), "वर्ण (Varna)");
  assert.equal(displayKoota("Varna", "hinglish"), "Varna");
  for (const lang of KUNDLI_LANGS) {
    for (const koota of KOOTA_EN) {
      assert.ok(localizeKoota(koota, lang).trim().length > 0, `${koota}/${lang}`);
    }
  }
});

test("unknown names pass through (never guessed), empty input stays empty", () => {
  assert.equal(localizePlanet("Pluto", "hi"), "Pluto");
  assert.equal(localizeRashi("Foo", "te"), "Foo");
  assert.equal(localizeNakshatra("Unknown", "ta"), "Unknown");
  assert.equal(localizeKoota("Unknown", "hi"), "Unknown");
  assert.equal(localizePlanet("", "hi"), "");
  assert.equal(localizeRashi(null, "hi"), "");
  assert.equal(localizeNakshatra(undefined, "hi"), "");
  assert.equal(displayRashi("", "hi"), "");
  assert.equal(displayPlanet(null, "hi"), "");
  // Case-insensitive lookup.
  assert.equal(localizePlanet("jupiter", "hi"), "गुरु");
  assert.equal(localizeRashi("GEMINI", "hi"), "मिथुन");
  assert.equal(localizeNakshatra("purva ashadha", "hi"), "पूर्वाषाढ़ा");
});

test("resolveKundliLang: all 10 codes pass through, unknown codes use the app default", () => {
  for (const lang of KUNDLI_LANGS) assert.equal(resolveKundliLang(lang), lang);
  assert.equal(resolveKundliLang("xx"), "en");
  assert.equal(resolveKundliLang(""), "en");
  assert.equal(resolveKundliLang(null), "en");
  assert.equal(resolveKundliLang(undefined), "en");
});
