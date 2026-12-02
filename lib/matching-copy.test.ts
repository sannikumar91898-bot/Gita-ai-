import { test } from "node:test";
import assert from "node:assert/strict";
import {
  WORRY_IDS,
  emptyFormError,
  isMatchingWorryId,
  kootaPlain,
  loginWarning,
  matchingFaq,
  matchingHook,
  nextStepFor,
  reassuranceForScore,
  resolveMatchingLang,
  scoreBand,
  scoreNote,
  worryLabel,
  worryQuestion,
} from "./matching-copy";

test("resolveMatchingLang: hi/hinglish/en pass through, other 7 langs fall back to en", () => {
  assert.equal(resolveMatchingLang("hi"), "hi");
  assert.equal(resolveMatchingLang("hinglish"), "hinglish");
  assert.equal(resolveMatchingLang("en"), "en");
  assert.equal(resolveMatchingLang("te"), "en");
  assert.equal(resolveMatchingLang("ta"), "en");
  assert.equal(resolveMatchingLang("ml"), "en");
  assert.equal(resolveMatchingLang(null), "en");
  assert.equal(resolveMatchingLang(undefined), "en");
  assert.equal(resolveMatchingLang(""), "en");
});

test("worry picker: exactly 4 options, all have a label in all 3 langs", () => {
  assert.deepEqual(WORRY_IDS, ["delay", "family", "love-arranged", "manglik"]);
  for (const id of WORRY_IDS) {
    assert.ok(worryLabel(id, "hi").length > 0);
    assert.ok(worryLabel(id, "hinglish").length > 0);
    assert.ok(worryLabel(id, "en").length > 0);
  }
  assert.equal(worryLabel("delay", "hi"), "शादी में देरी");
  assert.equal(worryLabel("manglik", "hinglish"), "Manglik dosh?");
  assert.equal(worryLabel("family", "en"), "Will the family agree?");
});

test("isMatchingWorryId: only the 4 ids pass, junk/sessionStorage garbage fails", () => {
  assert.equal(isMatchingWorryId("delay"), true);
  assert.equal(isMatchingWorryId("love-arranged"), true);
  assert.equal(isMatchingWorryId("shaadi"), false);
  assert.equal(isMatchingWorryId(""), false);
  assert.equal(isMatchingWorryId(null), false);
  assert.equal(isMatchingWorryId(undefined), false);
  assert.equal(isMatchingWorryId(42), false);
});

test("worryQuestion: exact question in hi/hinglish/en", () => {
  assert.equal(worryQuestion("hi"), "आपको सबसे ज़्यादा किस बात की चिंता है?");
  assert.equal(worryQuestion("hinglish"), "Aapko sabse zyada kis baat ki chinta hai?");
  assert.equal(worryQuestion("en"), "What worries you the most?");
  assert.equal(worryQuestion("te"), "What worries you the most?");
});

test("matchingHook: SANNI's hook wording, trust line says guide not verdict", () => {
  const h = matchingHook("hinglish");
  assert.ok(h.title.includes("Shaadi ka faisla lene se pehle"));
  assert.ok(h.sub.includes("36 gun Milan"));
  assert.ok(h.sub.includes("Koi darr nahi"));
  assert.ok(h.trust.includes("Score ek guide hai, faisla nahi"));
  const en = matchingHook("en");
  assert.ok(en.trust.includes("guide, not a verdict"));
});

test("scoreBand matches API getLabel thresholds: 32/25/18/12", () => {
  assert.equal(scoreBand(36, "en"), "Excellent");
  assert.equal(scoreBand(32, "en"), "Excellent");
  assert.equal(scoreBand(31, "en"), "Very Good");
  assert.equal(scoreBand(27, "en"), "Very Good");
  assert.equal(scoreBand(25, "en"), "Very Good");
  assert.equal(scoreBand(24, "en"), "Good");
  assert.equal(scoreBand(18, "en"), "Good");
  assert.equal(scoreBand(17, "en"), "Average");
  assert.equal(scoreBand(12, "en"), "Average");
  assert.equal(scoreBand(11, "en"), "Needs Improvement");
  assert.equal(scoreBand(27, "hinglish"), "Bahut Achha");
  assert.equal(scoreBand(27, "hi"), "बहुत अच्छा");
});

test("scoreNote: 18+ acceptable, never demands 36", () => {
  assert.ok(scoreNote("hinglish").includes("18 se upar acceptable"));
  assert.ok(scoreNote("en").includes("18 and above is considered acceptable"));
  assert.ok(!scoreNote("en").includes("must"));
});

test("reassuranceForScore: warm in every band, low score never says no marriage", () => {
  assert.ok(reassuranceForScore(30, "en").includes("very good match"));
  assert.ok(reassuranceForScore(20, "en").includes("workable"));
  const low = reassuranceForScore(8, "en");
  assert.ok(low.includes("does not mean marriage cannot happen"));
  assert.ok(!/fail|reject|never|impossible/i.test(low));
  const lowHi = reassuranceForScore(8, "hi");
  assert.ok(lowHi.includes("शादी नहीं हो सकती"));
  assert.ok(lowHi.includes("नहीं"));
});

test("kootaPlain: every koota has a real-life line, unknown name falls back to the name", () => {
  const names = ["Varna", "Vashya", "Tara", "Yoni", "Graha Maitri", "Gana", "Bhakoot", "Nadi"];
  for (const n of names) {
    assert.ok(kootaPlain(n, "en").length > n.length, n);
    assert.ok(kootaPlain(n, "hi").length > 0, n);
  }
  assert.equal(kootaPlain("UnknownKoota", "en"), "UnknownKoota");
});

test("nextStepFor: worry wins over weakest koota, exactly one step, manglik first", () => {
  assert.ok(nextStepFor("manglik", "Gana", "hinglish").includes("Manglik cancellation"));
  assert.ok(nextStepFor("family", "Gana", "en").includes("both families"));
  assert.ok(nextStepFor("delay", null, "en").includes("timeline"));
  assert.ok(nextStepFor("love-arranged", null, "en").includes("expectations"));
  assert.ok(nextStepFor(null, "Gana", "en").includes("Gana"));
  const fallback = nextStepFor(null, null, "en");
  assert.ok(fallback.includes("Gita ji"));
  assert.ok(fallback.includes("FREE"));
});

test("loginWarning: warm, states 2 free + ₹2 from 3rd, Google 1-click", () => {
  const w = loginWarning("hinglish");
  assert.ok(w.includes("2 free generation"));
  assert.ok(w.includes("₹2"));
  assert.ok(w.includes("Google se 1 click"));
  const en = loginWarning("en");
  assert.ok(en.includes("2 free generations"));
  assert.ok(en.includes("only ₹2 from the 3rd"));
});

test("emptyFormError: clear on-page message, no blame", () => {
  const e = emptyFormError("hinglish");
  assert.ok(e.includes("naam, janm tithi"));
  assert.ok(!/galat|wrong|fail/i.test(e));
});

test("matchingFaq: intro names all 8 kootas, both FAQs present, footer + copyright", () => {
  for (const lang of ["hi", "hinglish", "en"] as const) {
    const f = matchingFaq(lang);
    assert.equal(f.introTitle, "Free Kundli Matching for Marriage");
    const kootas = lang === "hi"
      ? ["वर्ण", "वश्य", "तारा", "योनि", "ग्रह मैत्री", "गण", "भकूट", "नाड़ी"]
      : ["Varna", "Vashya", "Tara", "Yoni", "Graha Maitri", "Gana", "Bhakoot", "Nadi"];
    for (const k of kootas) {
      assert.ok(f.introBody.includes(k), lang + " intro missing " + k);
    }
    assert.equal(f.faqs.length, 2);
    assert.ok(f.faqs[0].q.toLowerCase().includes("gun") || f.faqs[0].q.includes("गुण"), lang);
    assert.ok(f.faqs[0].a.includes("18"), lang);
    assert.ok(f.faqs[1].a.toLowerCase().includes("manglik") || f.faqs[1].a.includes("मांगलिक"), lang);
    assert.ok(f.copyright.includes("© 2026 GitaTalk"));
    assert.ok(f.disclaimer.includes("guidance purposes only"));
  }
  // Other langs fall back to English FAQ
  assert.equal(matchingFaq("te").introTitle, "Free Kundli Matching for Marriage");
});

test("no fear / no FAIL-REJECT / no 100% guarantee anywhere in copy", () => {
  const all = [
    matchingHook("hi").title, matchingHook("hinglish").title, matchingHook("en").title,
    reassuranceForScore(5, "hi"), reassuranceForScore(5, "hinglish"), reassuranceForScore(5, "en"),
    reassuranceForScore(36, "en"),
    nextStepFor("manglik", null, "en"), nextStepFor(null, "Nadi", "en"),
    loginWarning("en"), emptyFormError("en"),
    ...matchingFaq("en").faqs.map((f) => f.q + " " + f.a),
    ...matchingFaq("hi").faqs.map((f) => f.q + " " + f.a),
  ].join(" ");
  assert.ok(!/fail|reject|100% guarantee|100% गारंटी/i.test(all));
});
