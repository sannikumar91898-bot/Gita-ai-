// lib/html-lang.ts — URL locale -> sahi BCP-47 html lang value.
// "hinglish" koi valid lang code nahi hai; uska sahi code "hi-Latn" hai
// (sitemap hreflang me bhi yahi use hota hai). Baaki 9 locale apne
// ISO code hi hain. Unknown locale par "en" (site ka default).
export const HTML_LANG_BY_LOCALE: Record<string, string> = {
  en: "en",
  hi: "hi",
  hinglish: "hi-Latn",
  te: "te",
  ta: "ta",
  kn: "kn",
  bn: "bn",
  mr: "mr",
  gu: "gu",
  ml: "ml",
};

export function htmlLangFor(locale: string): string {
  return HTML_LANG_BY_LOCALE[locale] ?? "en";
}
