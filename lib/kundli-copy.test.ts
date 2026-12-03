import { test } from "node:test";
import assert from "node:assert/strict";
import {
  KUNDLI_WORRY_IDS,
  isKundliWorryId,
  kundliConsentError,
  kundliEmptyFormError,
  kundliFaq,
  kundliHook,
  kundliLoginWarning,
  kundliNextStepFor,
  kundliReassurance,
  kundliTermGloss,
  kundliWorryLabel,
  kundliWorryQuestion,
  resolveKundliCopyLang,
} from "./kundli-copy";

test("worry ids: 4 worries, all valid", () => {
  assert.deepEqual(KUNDLI_WORRY_IDS, ["marriage", "career", "money", "health"]);
  for (const id of KUNDLI_WORRY_IDS) assert.equal(isKundliWorryId(id), true);
  assert.equal(isKundliWorryId("manglik"), false);
  assert.equal(isKundliWorryId(null), false);
});

test("language: hi/hinglish/en full, others fall back to en", () => {
  assert.equal(resolveKundliCopyLang("hi"), "hi");
  assert.equal(resolveKundliCopyLang("te"), "en");
  assert.equal(resolveKundliCopyLang(undefined), "en");
  assert.equal(kundliWorryLabel("marriage", "te"), "Marriage");
  assert.equal(kundliWorryLabel("marriage", "hi"), "शादी");
  assert.equal(kundliWorryLabel("career", "hinglish"), "Career / Naukri");
});

test("hook, question, reassurance: no fear, no guarantee, no verdict", () => {
  for (const lang of ["hi", "hinglish", "en"]) {
    const hook = kundliHook(lang);
    assert.ok(hook.title.length > 10);
    assert.ok(!/100%/.test(hook.title + hook.sub + hook.trust));
    assert.ok(kundliWorryQuestion(lang).length > 5);
    assert.ok(kundliReassurance(lang).includes("guide") || kundliReassurance(lang).length > 20);
  }
});

test("next step: one step per worry, default when no worry", () => {
  assert.match(kundliNextStepFor("marriage", "en"), /7th house/);
  assert.match(kundliNextStepFor("career", "en"), /10th house/);
  assert.match(kundliNextStepFor("money", "en"), /2nd\/11th house/);
  assert.match(kundliNextStepFor("health", "en"), /6th house/);
  assert.match(kundliNextStepFor(null, "en"), /first chat is FREE/);
  assert.ok(!/100%/.test(kundliNextStepFor("marriage", "hi")));
});

test("login warning mentions Google 1-click and 2 free, never shows the price", () => {
  for (const lang of ["hi", "hinglish", "en"]) {
    const w = kundliLoginWarning(lang);
    assert.ok(/Google/.test(w));
    assert.ok(/2 free/.test(w));
    assert.ok(!/₹2/.test(w));
  }
});

test("errors are on-page sentences, not the consent text itself", () => {
  assert.notEqual(kundliConsentError("en"), "consentText");
  assert.match(kundliConsentError("en"), /consent box/);
  assert.match(kundliEmptyFormError("en"), /birth date/);
});

test("term glosses explain hard terms in one line", () => {
  assert.match(kundliTermGloss("lagna", "en"), /rising in the east/);
  assert.match(kundliTermGloss("dasha", "hinglish"), /kis grah ka samay/);
});

test("faq: intro + 3 faqs, no guarantee wording, confident per-book answer", () => {
  for (const lang of ["hi", "hinglish", "en"]) {
    const f = kundliFaq(lang);
    assert.equal(f.faqs.length, 3);
    // SANNI's rule (2026-12-03): never use the word "guarantee" at all —
    // neither to promise one nor to deny one. Answer confidently per the book.
    assert.ok(!/guarantee|गारंटी|100%|pakki nahi|not certain/i.test(f.faqs[1].a));
    assert.ok(/hisab|हिसाब|As per astrology/.test(f.faqs[1].a));
  }
});
