import { test } from "node:test";
import assert from "node:assert/strict";
// Weekly/Monthly dated rashifal: te/ta/kn/bn/mr/gu/ml me poora content
// usi bhasha aur lipi me ho — English fallback nahi.
import { LOCAL, LOCAL_LANGS, isLocalLang } from "./weekly-monthly-local";
import {
  WEEKS,
  WEEKLY_DATED_FREE_LINE,
  WEEKLY_DATED_NAME,
  getWeeklyDatedContent,
  moonPhaseNameFor,
  weekRangeLabel,
  weeklyDatedMetaTitle,
  weeklyDatedMetaDescription,
  weeklyDatedIndexMetaTitle,
} from "./weekly-dated";
import {
  MONTHS,
  MONTHLY_DATED_FREE_LINE,
  getMonthlyDatedContent,
  monthLabelFor,
  monthlyBackdropLine,
  monthlyDatedIntro,
  monthlyDatedMetaTitle,
  monthlyDatedMetaDescription,
} from "./monthly-dated";
import { monthlyDatedSections } from "./monthly-sections";

const SCRIPTS: Record<string, RegExp> = {
  te: /[ఀ-౿]/, ta: /[஀-௿]/, kn: /[ಀ-೿]/, bn: /[ঀ-৿]/,
  mr: /[ऀ-ॿ]/, gu: /[઀-૿]/, ml: /[ഀ-ൿ]/,
};
const SIGNS = ["aries","taurus","gemini","cancer","leo","virgo","libra","scorpio","sagittarius","capricorn","aquarius","pisces"];

test("7 bhashaon ka data poora hai — counts aur lipi", () => {
  assert.equal(LOCAL_LANGS.length, 7);
  for (const lang of LOCAL_LANGS) {
    assert.ok(isLocalLang(lang));
    const d = LOCAL[lang];
    assert.equal(d.monthNames.length, 12, `${lang} monthNames`);
    assert.equal(d.signNames.length, 12, `${lang} signNames`);
    assert.equal(d.moonNames.length, 8, `${lang} moonNames`);
    assert.equal(d.trait.length, 12, `${lang} trait`);
    assert.equal(d.themes.length, 4, `${lang} themes`);
    assert.equal(d.intentions.length, 13, `${lang} intentions`);
    assert.equal(d.moonGuide.length, 8, `${lang} moonGuide`);
    assert.equal(Object.keys(d.planetRemedy).length, 7, `${lang} planetRemedy`);
    assert.equal(d.signProfiles.length, 12, `${lang} signProfiles`);
    assert.equal(d.monthBlocks.length, 12, `${lang} monthBlocks`);
    assert.equal(d.fullMoon.length, 12, `${lang} fullMoon`);
    assert.equal(d.sectionHeadings.length, 5, `${lang} sectionHeadings`);
    assert.equal(d.sectionBodies.length, 5, `${lang} sectionBodies`);
    const vals: string[] = [];
    (function walk(o: unknown): void {
      if (typeof o === "string") vals.push(o);
      else if (o && typeof o === "object") Object.values(o).forEach(walk);
    })(d);
    const all = vals.join(" ");
    assert.ok(SCRIPTS[lang].test(all), `${lang}: apni lipi nahi`);
    // FREE/GitaTalk/{sign}/{month} ke alawa Latin shabd nahi — English fallback nahi.
    const latin = (all.match(/[A-Za-z]{3,}/g) || []).filter(
      (w) => !["FREE", "GitaTalk", "sign", "month", "jup", "sat"].includes(w),
    );
    assert.deepEqual([...new Set(latin)], [], `${lang}: English shabd bacha ${latin.slice(0, 5)}`);
    assert.ok(!all.includes("₹"), `${lang}: keemat nahi`);
  }
});

test("weekly content har bhasha me — focus/guidance/remedy usi lipi me, hafte alag", () => {
  for (const lang of LOCAL_LANGS) {
    const focuses = new Set<string>();
    for (const w of WEEKS.slice(0, 52)) {
      const c = getWeeklyDatedContent(w.slug, "gemini")![lang];
      assert.ok(c.focus.length > 10 && c.guidance.length > 60 && c.remedy.length > 20, `${lang}/${w.slug} content chhota`);
      assert.ok(SCRIPTS[lang].test(c.guidance), `${lang}/${w.slug} guidance lipi`);
      focuses.add(c.focus);
    }
    assert.equal(focuses.size, 52, `${lang}: 52 hafte ke focus alag nahi`);
    assert.ok(SCRIPTS[lang].test(WEEKLY_DATED_FREE_LINE[lang]), `${lang} FREE line`);
    assert.ok(SCRIPTS[lang].test(WEEKLY_DATED_NAME[lang]), `${lang} naam`);
    assert.ok(SCRIPTS[lang].test(moonPhaseNameFor("full", lang)), `${lang} moon naam`);
    assert.ok(SCRIPTS[lang].test(weekRangeLabel(WEEKS[52], lang)), `${lang} range label`);
    const title = weeklyDatedMetaTitle(WEEKS[52], { slug: "gemini", hindiName: "मिथुन" }, lang);
    assert.ok(SCRIPTS[lang].test(title), `${lang} meta title`);
    assert.ok(SCRIPTS[lang].test(weeklyDatedMetaDescription(WEEKS[52], "gemini", lang)), `${lang} meta desc`);
    assert.ok(SCRIPTS[lang].test(weeklyDatedIndexMetaTitle(lang)), `${lang} index title`);
  }
});

test("monthly content har bhasha me — focus/guidance/remedy, backdrop, sections, meta", () => {
  for (const lang of LOCAL_LANGS) {
    for (const slug of SIGNS) {
      const c = getMonthlyDatedContent("2027-01", slug)![lang];
      assert.ok(c.focus.length > 10 && c.guidance.length > 80 && c.remedy.length > 20, `${lang}/${slug} content chhota`);
      assert.ok(SCRIPTS[lang].test(c.guidance), `${lang}/${slug} guidance lipi`);
    }
    const jan = MONTHS.find((m) => m.slug === "2027-01")!;
    assert.ok(SCRIPTS[lang].test(monthLabelFor(jan, lang)), `${lang} month label`);
    assert.ok(SCRIPTS[lang].test(monthlyBackdropLine(jan, lang)), `${lang} backdrop`);
    assert.ok(SCRIPTS[lang].test(monthlyDatedIntro(jan, { slug: "leo", hindiName: "सिंह" }, lang)), `${lang} intro`);
    assert.ok(SCRIPTS[lang].test(monthlyDatedMetaTitle(jan, { slug: "leo", hindiName: "सिंह" }, lang)), `${lang} meta title`);
    assert.ok(SCRIPTS[lang].test(monthlyDatedMetaDescription(jan, "leo", lang)), `${lang} meta desc`);
    assert.ok(SCRIPTS[lang].test(MONTHLY_DATED_FREE_LINE[lang]), `${lang} FREE line`);
    const sections = monthlyDatedSections(lang, LOCAL[lang].signNames[4], monthLabelFor(jan, lang));
    assert.equal(sections.length, 5, `${lang} 5 section`);
    for (const s of sections) {
      assert.ok(SCRIPTS[lang].test(s.heading) && SCRIPTS[lang].test(s.body), `${lang} section lipi: ${s.heading}`);
      assert.ok(s.body.length > 80, `${lang} section body chhota`);
    }
  }
});
