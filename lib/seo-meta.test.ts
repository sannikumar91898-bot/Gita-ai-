import { test } from "node:test";
import assert from "node:assert/strict";
// RUN: npm run test:seo-meta
// (Plain `node --test` is file ko seedha nahi chala sakta — Node ESM ko
// extensionless import "./seo-meta" nahi milta; isliye script pehle
// tsc se CommonJS me compile karke phir node --test chalata hai.)
import {
  SEO_LOCALES,
  hreflangAlternates,
  hreflangForPath,
  localizedMeta,
} from "./seo-meta";
import type { Metadata } from "next";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

function robotsOf(meta: Metadata): { index?: boolean; follow?: boolean } {
  const r = meta.robots;
  return typeof r === "object" && r !== null ? r : {};
}

// SANNI rules (2026-12-03): Google ko 10 bhasha malum honi chahiye — har
// page ka title/description user ki bhasha me; "First Chat FREE" rahe;
// price (₹2) kabhi display nahi; private pages noindex.

const PAGES = [
  "home", "daily", "horoscope", "chat", "kundli", "matching", "panchang",
  "palmistry", "face-reading", "remedies", "help", "contact", "about", "support",
  "refund", "career", "compatibility", "family", "health", "premium",
  "terms", "privacy", "login", "orders", "profile", "profile-edit",
  "settings", "wallet", "weekly", "monthly", "love", "finance",
] as const;

test("har page ke har locale me title + description hai (10/10)", () => {
  for (const page of PAGES) {
    for (const lang of SEO_LOCALES) {
      const meta = localizedMeta(lang, page);
      assert.ok(
        typeof meta.title === "string" && meta.title.length > 3,
        `${page}/${lang}: title`,
      );
      assert.ok(
        typeof meta.description === "string" && meta.description.length > 10,
        `${page}/${lang}: description`,
      );
    }
  }
});

test("kisi bhi locale ka title/description English duplicate nahi — mr/te/ta alag hain", () => {
  for (const page of ["kundli", "daily", "matching", "chat", "panchang", "weekly", "monthly", "love", "finance"] as const) {
    const en = localizedMeta("en", page);
    const mr = localizedMeta("mr", page);
    const te = localizedMeta("te", page);
    assert.notEqual(mr.title, en.title, `${page}/mr title English jaisa hai`);
    assert.notEqual(te.title, en.title, `${page}/te title English jaisa hai`);
  }
});

test("price kabhi display nahi — kisi meta me ₹ nahi", () => {
  for (const page of PAGES) {
    for (const lang of SEO_LOCALES) {
      const meta = localizedMeta(lang, page);
      assert.ok(!String(meta.title).includes("₹"), `${page}/${lang} title me ₹`);
      assert.ok(!String(meta.description).includes("₹"), `${page}/${lang} description me ₹`);
    }
  }
});

test("chat title me har locale me FREE hai", () => {
  for (const lang of SEO_LOCALES) {
    const meta = localizedMeta(lang, "chat");
    assert.ok(String(meta.title).includes("FREE"), `chat/${lang} me FREE nahi`);
  }
});

test("chat meta click-worthy hai — 'Talk to Astrologer' + AI Gita + ek FREE line (Issue #3)", () => {
  const en = localizedMeta("en", "chat");
  assert.ok(
    String(en.title).startsWith("Talk to Astrologer"),
    `chat/en title search intent jaisa hona chahiye: ${en.title}`,
  );
  // AI astrologer — human "expert astrologers" jaisa daava nahi.
  assert.ok(
    String(en.description).includes("AI astrologer"),
    "chat/en description me AI astrologer hona chahiye",
  );
  assert.ok(
    !/expert astrologers/i.test(String(en.description)),
    "chat description me 'expert astrologers' nahi hona chahiye",
  );
  // Ek clean FREE line — description me "free" sirf ek baar.
  const freeCount = (String(en.description).match(/free/gi) ?? []).length;
  assert.equal(freeCount, 1, "chat/en description me FREE sirf ek baar");
  assert.ok(
    String(en.description).includes("First chat free"),
    "chat/en description me 'First chat free' hona chahiye",
  );
});

test("hreflang: 10 locale tags + x-default; hinglish = hi-Latn, 'hinglish' key nahi", () => {
  const alt = hreflangForPath("/kundli");
  assert.equal(alt["x-default"], "https://www.gitatalk.in/en/kundli");
  assert.equal(alt["hi-Latn"], "https://www.gitatalk.in/hinglish/kundli");
  assert.ok(!("hinglish" in alt), "hreflang me 'hinglish' key nahi honi chahiye");
  for (const l of ["en", "hi", "te", "ta", "kn", "bn", "mr", "gu", "ml"]) {
    assert.ok(alt[l]?.endsWith(`/${l}/kundli`), `hreflang ${l}`);
  }
});

// About Us (PR #85, SANNI FINAL 2026-12-05): Hinglish ke liye About page
// nahi hai — about ki hreflang sirf 9 real languages + x-default.
test("about hreflang: sirf 9 real languages; hinglish (hi-Latn) nahi", () => {
  const alt = hreflangAlternates("en", "about");
  assert.equal(alt["x-default"], "https://www.gitatalk.in/en/about");
  assert.ok(!("hi-Latn" in alt), "about hreflang me hi-Latn nahi hona chahiye");
  assert.ok(!("hinglish" in alt), "about hreflang me 'hinglish' key nahi honi chahiye");
  for (const l of ["en", "hi", "te", "ta", "kn", "bn", "mr", "gu", "ml"]) {
    assert.ok(alt[l]?.endsWith(`/${l}/about`), `about hreflang ${l}`);
  }
  const meta = localizedMeta("en", "about");
  assert.ok(!("hi-Latn" in (meta.alternates?.languages ?? {})),
    "localizedMeta about me hi-Latn nahi hona chahiye");
});

test("canonical har locale ka apna hai; privacy canonical /privacy-policy hai (redirect URL nahi)", () => {
  const mr = localizedMeta("mr", "kundli");
  assert.equal(mr.alternates?.canonical, "https://www.gitatalk.in/mr/kundli");
  const priv = localizedMeta("mr", "privacy");
  assert.equal(priv.alternates?.canonical, "https://www.gitatalk.in/mr/privacy-policy");
});

test("private pages noindex hote hain (login/wallet/profile/settings/orders)", () => {
  for (const page of ["login", "wallet", "profile", "settings", "orders"] as const) {
    const meta = localizedMeta("en", page, { noindex: true, nofollow: true });
    assert.equal(robotsOf(meta).index, false, `${page} index false hona chahiye`);
    assert.equal(robotsOf(meta).follow, false, `${page} follow false hona chahiye`);
  }
  const chat = localizedMeta("en", "chat", { noindex: true });
  assert.equal(robotsOf(chat).index, false, "chat noindex");
});

test("unknown locale English par girta hai, crash nahi", () => {
  const meta = localizedMeta("xx", "kundli");
  assert.equal(meta.alternates?.canonical, "https://www.gitatalk.in/en/kundli");
});

// Founder — SANNI FINAL (2026-12-03 12:37 IST): ek hi naam "Sanni Thakur"
// (S-A-N-N-I, double N), SIRF Google-only Organization schema me.
// Website UI par naam kabhi nahi; purane naam (Sanni Kumar / Sandeep /
// "Sani" single N) kahin nahi. Ye test app/layout.tsx ko padhta hai,
// isliye `npm run test:seo-meta` ko repo root se chalana hai.
test("founder schema: sirf 'Sanni Thakur', purane naam kahin nahi, UI me nahi", () => {
  const layoutPath = join(process.cwd(), "app", "layout.tsx");
  assert.ok(existsSync(layoutPath), "app/layout.tsx milna chahiye");
  const src = readFileSync(layoutPath, "utf8");
  assert.ok(
    src.includes('founder: { "@type": "Person", name: "Sanni Thakur" }'),
    "Organization schema me founder: Sanni Thakur hona chahiye",
  );
  assert.ok(
    src.includes('"https://www.instagram.com/gitatalk.in/"'),
    "sameAs me public Instagram @gitatalk.in hona chahiye",
  );
  for (const wrong of ["Sanni Kumar", "Sandeep", "Sani Thakur"]) {
    assert.ok(!src.includes(wrong), `layout.tsx me galat naam nahi hona chahiye: ${wrong}`);
  }
  // Naam dikhne wale JSX me nahi — sirf schema + comment me.
  const withoutComments = src
    .split("\n")
    .filter((l) => !l.trim().startsWith("//"))
    .join("\n");
  const jsxPart = withoutComments.split("return (")[1] ?? "";
  assert.ok(!jsxPart.includes("Sanni Thakur"), "founder naam visible JSX me nahi hona chahiye");
});
