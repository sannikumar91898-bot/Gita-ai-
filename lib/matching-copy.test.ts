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
  matchingPdfCredit,
  nextStepFor,
  placeNotFoundError,
  reassuranceForScore,
  resolveMatchingLang,
  scoreBand,
  scoreNote,
  worryLabel,
  worryQuestion,
} from "./matching-copy";

test("resolveMatchingLang: all 10 langs pass through, unknown falls back to en", () => {
  assert.equal(resolveMatchingLang("hi"), "hi");
  assert.equal(resolveMatchingLang("hinglish"), "hinglish");
  assert.equal(resolveMatchingLang("en"), "en");
  assert.equal(resolveMatchingLang("te"), "te");
  assert.equal(resolveMatchingLang("ta"), "ta");
  assert.equal(resolveMatchingLang("kn"), "kn");
  assert.equal(resolveMatchingLang("bn"), "bn");
  assert.equal(resolveMatchingLang("mr"), "mr");
  assert.equal(resolveMatchingLang("gu"), "gu");
  assert.equal(resolveMatchingLang("ml"), "ml");
  assert.equal(resolveMatchingLang(null), "en");
  assert.equal(resolveMatchingLang(undefined), "en");
  assert.equal(resolveMatchingLang(""), "en");
  assert.equal(resolveMatchingLang("pa"), "en");
});

test("matchingPdfCredit: branding line in all 10 langs, GitaTalk + gitatalk.in", () => {
  const langs = ["hi", "hinglish", "en", "te", "ta", "kn", "bn", "mr", "gu", "ml"];
  for (const l of langs) {
    const s = matchingPdfCredit(l);
    assert.ok(s.length > 0, l);
    assert.ok(s.includes("GitaTalk"), l);
    assert.ok(s.includes("gitatalk.in"), l);
  }
  assert.equal(matchingPdfCredit("hi"), "Ye Milan GitaTalk dwara taiyar kiya gaya hai — gitatalk.in");
  assert.equal(matchingPdfCredit("en"), "This Match was prepared by GitaTalk — gitatalk.in");
  assert.equal(matchingPdfCredit(null), matchingPdfCredit("en"));
});

test("worry picker: exactly 4 options, all have a label in all 10 langs", () => {
  assert.deepEqual(WORRY_IDS, ["delay", "family", "love-arranged", "manglik"]);
  const langs = ["hi", "hinglish", "en", "te", "ta", "kn", "bn", "mr", "gu", "ml"];
  for (const id of WORRY_IDS) {
    for (const l of langs) {
      assert.ok(worryLabel(id, l).length > 0, id + " " + l);
    }
  }
  assert.equal(worryLabel("delay", "hi"), "शादी में देरी");
  assert.equal(worryLabel("manglik", "hinglish"), "Manglik dosh?");
  assert.equal(worryLabel("family", "en"), "Will the family agree?");
  assert.equal(worryLabel("delay", "te"), "వివాహంలో ఆలస్యం");
  assert.equal(worryLabel("manglik", "mr"), "Manglik dosha आहे का?");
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

test("worryQuestion: exact question in hi/hinglish/en, localized in the other 7", () => {
  assert.equal(worryQuestion("hi"), "आपको सबसे ज़्यादा किस बात की चिंता है?");
  assert.equal(worryQuestion("hinglish"), "Aapko sabse zyada kis baat ki chinta hai?");
  assert.equal(worryQuestion("en"), "What worries you the most?");
  assert.equal(worryQuestion("te"), "మీకు అన్నిటికంటే ఎక్కువగా చింత కలిగించేది ఏమిటి?");
  assert.equal(worryQuestion("mr"), "तुम्हाला सगळ्यात जास्त कशाची चिंता वाटते?");
  assert.equal(worryQuestion("xx"), "What worries you the most?");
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
  assert.equal(scoreBand(27, "te"), "చాలా మంచిది");
  assert.equal(scoreBand(27, "mr"), "खूप चांगले");
  assert.equal(scoreBand(8, "ml"), "കുറച്ച് ശ്രദ്ധ വേണം");
});

test("scoreNote: 18+ acceptable, never demands 36", () => {
  assert.ok(scoreNote("hinglish").includes("18 se upar acceptable"));
  assert.ok(scoreNote("en").includes("18 and above is considered acceptable"));
  assert.ok(!scoreNote("en").includes("must"));
  assert.ok(scoreNote("te").includes("18 మరియు"));
  assert.ok(scoreNote("bn").includes("18 বা তার বেশি"));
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
  const lowTe = reassuranceForScore(8, "te");
  assert.ok(lowTe.includes("వివాహం జరగదని దాని అర్థం కాదు"));
  assert.ok(reassuranceForScore(30, "mr").includes("खूप चांगली जोडी"));
});

test("kootaPlain: every koota has a real-life line in all 10 langs, unknown name falls back to the name", () => {
  const names = ["Varna", "Vashya", "Tara", "Yoni", "Graha Maitri", "Gana", "Bhakoot", "Nadi"];
  const langs = ["hi", "hinglish", "en", "te", "ta", "kn", "bn", "mr", "gu", "ml"];
  for (const n of names) {
    for (const l of langs) {
      assert.ok(kootaPlain(n, l).length > n.length, n + " " + l);
    }
  }
  assert.equal(kootaPlain("UnknownKoota", "en"), "UnknownKoota");
  assert.equal(kootaPlain("Varna", "te"), "Varna — అహం, జీవన విధానం కలవడం");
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
  assert.ok(nextStepFor(null, "Gana", "te").includes("Gana"));
  assert.ok(nextStepFor("manglik", null, "ta").includes("Manglik"));
  assert.ok(nextStepFor(null, null, "ml").includes("FREE"));
});

test("loginWarning: warm, states 2 free, Google 1-click, never shows the price", () => {
  const w = loginWarning("hinglish");
  assert.ok(w.includes("2 free generation"));
  assert.ok(!w.includes("₹2"));
  assert.ok(w.includes("Google se 1 click"));
  const en = loginWarning("en");
  assert.ok(en.includes("2 free generations"));
  assert.ok(!en.includes("₹2"));
  const te = loginWarning("te");
  assert.ok(te.includes("2 free generations"));
  assert.ok(!te.includes("₹2"));
});

test("emptyFormError: clear on-page message, no blame", () => {
  const e = emptyFormError("hinglish");
  assert.ok(e.includes("naam, janm tithi"));
  assert.ok(!/galat|wrong|fail/i.test(e));
});

test("matchingFaq: intro names all 8 kootas, both FAQs present, footer + copyright", () => {
  for (const lang of ["hi", "hinglish", "en", "te", "ta", "kn", "bn", "mr", "gu", "ml"] as const) {
    const f = matchingFaq(lang);
    const kootas = lang === "hi"
      ? ["वर्ण", "वश्य", "तारा", "योनि", "ग्रह मैत्री", "गण", "भकूट", "नाड़ी"]
      : ["Varna", "Vashya", "Tara", "Yoni", "Graha Maitri", "Gana", "Bhakoot", "Nadi"];
    for (const k of kootas) {
      assert.ok(f.introBody.includes(k), lang + " intro missing " + k);
    }
    assert.equal(f.faqs.length, 2);
    assert.ok(f.faqs[0].q.toLowerCase().includes("gun") || f.faqs[0].q.includes("गुण") || f.faqs[0].q.includes("గుణ") || f.faqs[0].q.includes("குண") || f.faqs[0].q.includes("ಗುಣ") || f.faqs[0].q.includes("গুণ") || f.faqs[0].q.includes("गुण") || f.faqs[0].q.includes("ગુણ") || f.faqs[0].q.includes("ഗുണ"), lang);
    assert.ok(f.faqs[0].a.includes("18"), lang);
    assert.ok(f.faqs[1].a.toLowerCase().includes("manglik") || f.faqs[1].a.includes("मांगलिक"), lang);
    assert.ok(f.copyright.includes("© 2026 GitaTalk"));
    assert.ok(f.disclaimer.includes("guidance purposes only"));
  }
  assert.equal(matchingFaq("hi").introTitle, "Free Kundli Matching for Marriage");
  assert.equal(matchingFaq("te").introTitle, "వివాహం కోసం ఉచిత Kundli Matching");
  assert.equal(matchingFaq("mr").introTitle, "लग्नासाठी मोफत Kundli Matching");
  // Unknown lang falls back to English FAQ
  assert.equal(matchingFaq("xx").introTitle, "Free Kundli Matching for Marriage");
});

test("no Hindi (Devanagari) leak in te/ta/kn/bn/gu/ml copy — Marathi uses Devanagari, so it is excluded", () => {
  // Devanagari block, EXCLUDING U+0964/U+0965 (danda) — Bengali also
  // ends sentences with "।", so the danda alone is not a Hindi leak.
  const devanagari = /[\u0900-\u0963\u0966-\u097F]/;
  const langs = ["te", "ta", "kn", "bn", "gu", "ml"];
  for (const l of langs) {
    const bits = [
      worryLabel("delay", l),
      worryLabel("manglik", l),
      worryQuestion(l),
      matchingHook(l).title + " " + matchingHook(l).sub + " " + matchingHook(l).trust,
      reassuranceForScore(30, l),
      reassuranceForScore(8, l),
      scoreBand(27, l),
      scoreNote(l),
      kootaPlain("Bhakoot", l),
      nextStepFor("manglik", null, l),
      nextStepFor(null, "Gana", l),
      loginWarning(l),
      emptyFormError(l),
      placeNotFoundError(l),
      matchingFaq(l).introTitle,
      matchingFaq(l).introBody,
      ...matchingFaq(l).faqs.map((f) => f.q + " " + f.a),
    ];
    for (const b of bits) {
      assert.ok(!devanagari.test(b), l + " has Devanagari leak: " + b);
    }
  }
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
