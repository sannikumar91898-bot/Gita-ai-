// lib/locale-path.ts — URL se bhasha + date locale.
// Pure module (koi React/Next import nahi) taaki node:test se seedha test ho sake.
// Providers.tsx (pehla paint/server render) aur date dikhane wale pages yahi use karte hain.
// Niyam: jo bhasha URL me hai (/mr/daily => mr), wahi bhasha page ki hai.
import type { Lang } from "../i18n";

export const SUPPORTED_LANGUAGES = ["en", "hi", "hinglish", "te", "ta", "kn", "bn", "mr", "gu", "ml"] as const;

export function isLang(value: unknown): value is Lang {
  return typeof value === "string" && (SUPPORTED_LANGUAGES as readonly string[]).includes(value);
}

// SEO: URL ki pehli segment se bhasha nikaalein — /hi/daily => "hi".
// URL hi source of truth hai: /hi/daily aur /en/daily ek jaise nahi dikhne chahiye,
// warna Google Hindi page ko duplicate samajhta hai.
export function langFromPath(pathname: string | null): Lang | null {
  if (!pathname) return null;
  const first = pathname.split("/").filter(Boolean)[0];
  return isLang(first) ? (first as Lang) : null;
}

// Date usi bhasha ke locale me dikhe — /mr/daily par "6 December 2026" nahi,
// Marathi tarikh dikhe. Hinglish Latin script hai, isliye uski date en-IN.
const DATE_LOCALE: Record<Lang, string> = {
  en: "en-IN",
  hi: "hi-IN",
  hinglish: "en-IN",
  te: "te-IN",
  ta: "ta-IN",
  kn: "kn-IN",
  bn: "bn-IN",
  mr: "mr-IN",
  gu: "gu-IN",
  ml: "ml-IN",
};

export function dateLocaleFor(lang: string | null | undefined): string {
  return (lang && isLang(lang) ? DATE_LOCALE[lang] : DATE_LOCALE.en) || "en-IN";
}

// Bina-locale URL (/wallet, /kundli) kis bhasha par jaye — middleware
// yahi use karta hai. Kram: user ki chuni bhasha (gita_lang cookie)
// sabse upar, phir browser ki Accept-Language, warna English.
// Pehle middleware hamesha /en/... bhejta tha, isliye Hindi chunne ke
// baad bhi /wallet jaisa bare link English khol deta tha aur Providers
// usi English ko saved pasand bana deta tha (SANNI report 2026-12-30).
export function preferredLocale(
  cookieValue: string | null | undefined,
  acceptLanguage: string | null | undefined,
): Lang {
  if (isLang(cookieValue)) return cookieValue;
  if (acceptLanguage) {
    for (const part of acceptLanguage.split(",")) {
      const code = part.split(";")[0].trim().split("-")[0].toLowerCase();
      if (isLang(code)) return code;
    }
  }
  return "en";
}

// Profile/Settings private pasand wale page hain (SEO page nahi): waha
// selector me user ki chuni bhasha hi dikhni chahiye. Pehle /hinglish/
// profile khulne par selector "Hinglish" dikhata tha jabki chuni pasand
// English saved thi (SANNI screenshot 2026-12-31) — do jagah do bhasha.
// Aise page par URL ko chuni bhasha par sudhar do; SEO/tool page par
// URL-wali bhasha ka niyam waisa hi rahega.
const PREFERENCE_ROUTES = ["/profile", "/settings"];

export function correctedPreferencePath(
  pathname: string | null,
  saved: Lang | null,
): string | null {
  if (!pathname || !saved) return null;
  const urlLang = langFromPath(pathname);
  if (!urlLang || urlLang === saved) return null;
  const rest = pathname.slice(urlLang.length + 1) || "/";
  const isPreference = PREFERENCE_ROUTES.some(
    (route) => rest === route || rest.startsWith(route + "/"),
  );
  return isPreference ? "/" + saved + rest : null;
}

// Bhasha badalne par URL ka locale hissa bhi badlo, warna selector
// badal jata tha lekin reload par purani URL-bhasha wapas aa jati thi.
export function replaceLangInPath(
  pathname: string | null,
  language: Lang,
): string | null {
  if (!pathname) return null;
  const urlLang = langFromPath(pathname);
  if (!urlLang || urlLang === language) return null;
  return "/" + language + pathname.slice(urlLang.length + 1);
}
