// lib/daily-index-cards.ts — /[lang]/daily index page ke SSR sign cards.
// Daily index pehle sirf client component tha: Google ko pehle HTML me
// 12 rashiyon ke naam, aaj ki summary aur sign page links nahi milte the
// (khaaskar ta/kn daily position peeche thi). Ye pure helper server par
// 12 cards banata hai — naam usi bhasha me, summary buildDailyReading ke
// focus ki pehli line, link /{lang}/daily/{slug} par. Koi naya content
// nahi, wahi reading jo sign page par server HTML me jaati hai.
import { buildDailyReading, DAILY_SIGN_ORDER } from "./daily-reading";
import { RASHI_NAMES, resolveKundliLang } from "./kundli-i18n";

// DAILY_SIGN_ORDER (Mesh..Meen) ke saath ek-ek karke mile hue English slug.
export const DAILY_INDEX_SLUGS = [
  "aries", "taurus", "gemini", "cancer", "leo", "virgo",
  "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces",
] as const;

export const DAILY_INDEX_HEADING: Record<string, string> = {
  en: "Today's Horoscope for All 12 Signs",
  hi: "सभी 12 राशियों का आज का राशिफल",
  hinglish: "Sabhi 12 Rashiyon Ka Aaj Ka Rashifal",
  te: "12 రాశుల నేటి జాతకం",
  ta: "12 ராசிகளின் இன்றைய ராசிபலன்",
  kn: "12 ರಾಶಿಗಳ ಇಂದಿನ ರಾಶಿಫಲ",
  bn: "12 রাশির আজকের রাশিফল",
  mr: "सर्व 12 राशींचे आजचे राशीभविष्य",
  gu: "તમામ 12 રાશિઓનું આજનું રાશિફળ",
  ml: "12 രാശികളുടെയും ഇന്നത്തെ രാശിഫലം",
};

export type DailyIndexCard = {
  slug: string;
  name: string;
  summary: string;
  href: string;
};

/** Focus ki pehli line (pehla vakya) — card par ek-line summary. */
export function firstLineSummary(focus: string): string {
  const match = focus.match(/^[^।.!?]+[।.!?]/);
  return (match ? match[0] : focus).trim();
}

/**
 * Ek bhasha ke 12 sign cards. Unknown lang par English naam/heading,
 * lekin href me wahi lang rehta hai jo URL me aaya (redirect middleware
 * ka kaam hai, yahan chup-chaap bhasha nahi badalte).
 */
export function dailyIndexCards(lang: string, date: Date = new Date()): DailyIndexCard[] {
  const safeLang = resolveKundliLang(lang);
  return DAILY_SIGN_ORDER.map((apiName, i) => {
    const slug = DAILY_INDEX_SLUGS[i];
    const reading = buildDailyReading({ sign: apiName, lang: safeLang, date });
    return {
      slug,
      name: RASHI_NAMES[safeLang][i],
      summary: reading ? firstLineSummary(reading.focus) : "",
      href: `/${lang}/daily/${slug}`,
    };
  });
}

export function dailyIndexHeading(lang: string): string {
  return DAILY_INDEX_HEADING[resolveKundliLang(lang)] ?? DAILY_INDEX_HEADING.en;
}
