import { test } from "node:test";
import assert from "node:assert/strict";
import { langFromPath, dateLocaleFor, isLang } from "./locale-path";

test("langFromPath: locale URL se bhasha, warna null", () => {
  assert.equal(langFromPath("/mr/daily"), "mr");
  assert.equal(langFromPath("/mr/kundli"), "mr");
  assert.equal(langFromPath("/te/daily/aries"), "te");
  assert.equal(langFromPath("/en/daily"), "en");
  assert.equal(langFromPath("/hi/daily"), "hi");
  assert.equal(langFromPath("/hinglish/daily"), "hinglish");
  assert.equal(langFromPath("/mr/"), "mr");
  assert.equal(langFromPath("/daily"), null);
  assert.equal(langFromPath("/wallet"), null);
  assert.equal(langFromPath("/"), null);
  assert.equal(langFromPath(null), null);
  assert.equal(langFromPath("/pa/daily"), null);
  assert.equal(langFromPath("/xx/kundli"), null);
});

test("isLang: sirf 10 supported locale", () => {
  assert.equal(isLang("mr"), true);
  assert.equal(isLang("ml"), true);
  assert.equal(isLang("pa"), false);
  assert.equal(isLang("or"), false);
  assert.equal(isLang(""), false);
  assert.equal(isLang(undefined), false);
});

test("dateLocaleFor: har bhasha ki apni date, unknown => en-IN", () => {
  assert.equal(dateLocaleFor("mr"), "mr-IN");
  assert.equal(dateLocaleFor("hi"), "hi-IN");
  assert.equal(dateLocaleFor("te"), "te-IN");
  assert.equal(dateLocaleFor("ta"), "ta-IN");
  assert.equal(dateLocaleFor("kn"), "kn-IN");
  assert.equal(dateLocaleFor("bn"), "bn-IN");
  assert.equal(dateLocaleFor("gu"), "gu-IN");
  assert.equal(dateLocaleFor("ml"), "ml-IN");
  assert.equal(dateLocaleFor("en"), "en-IN");
  assert.equal(dateLocaleFor("hinglish"), "en-IN");
  assert.equal(dateLocaleFor("pa"), "en-IN");
  assert.equal(dateLocaleFor(undefined), "en-IN");
  assert.equal(dateLocaleFor(null), "en-IN");
});

import { preferredLocale } from "./locale-path";

test("preferredLocale: chuni bhasha cookie sabse upar, phir browser, warna en", () => {
  assert.equal(preferredLocale("hi", "en-US,en;q=0.9"), "hi");
  assert.equal(preferredLocale("ta", "hi-IN"), "ta");
  assert.equal(preferredLocale("hinglish", null), "hinglish");
  assert.equal(preferredLocale(null, "hi-IN,hi;q=0.9,en;q=0.8"), "hi");
  assert.equal(preferredLocale("xx", "mr-IN,mr;q=0.9"), "mr");
  assert.equal(preferredLocale(null, "fr-FR,fr;q=0.9"), "en");
  assert.equal(preferredLocale(null, null), "en");
  assert.equal(preferredLocale(undefined, ""), "en");
});
