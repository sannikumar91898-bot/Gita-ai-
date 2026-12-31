// lib/priority-pages.ts — GitaTalk ke sabse mazboot ~250 evergreen page.
// Google ko pehle yehi page index karne ka signal dena hai (sitemap-priority.xml
// + homepage 'Popular Guides & Tools' section dono yahi list use karte hain,
// taaki dono kabhi out-of-sync na hon).
// Niyam: koi page delete/noindex nahi — baaki 15,050 wala sitemap waise ka
// waisa hai, ye sirf priority ka ishara hai.

export const PRIORITY_BASE_URL = "https://www.gitatalk.in";

// Step 3 (2026-12-30): lastmod asli content-update date hai, roz auto
// aaj ki date NAHI — warna Google lastmod ignore kar deta hai.
// Jab priority page ka content sach me badle, ye date haath se badhao.
// Daily rashifal page roz badalta hai, isliye unka lastmod aaj ka hai.
export const PRIORITY_CONTENT_UPDATED = "2026-12-30";

const SIGNS = [
  "aries", "taurus", "gemini", "cancer", "leo", "virgo",
  "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces",
] as const;

// Core tools + chat personas — hi/en/hinglish teeno me.
// About yahan NAHI hai: app/sitemap.ts me About sirf 9 real bhashaon me hai,
// /hinglish/about jaan-bujhkar sitemap se bahar hai (English fallback khulta
// hai) — isliye About neeche sirf hi/en me joda gaya hai.
const CORE_PATHS = [
  "", // homepage
  "/kundli",
  "/matching",
  "/palmistry",
  "/face-reading",
  "/panchang",
  "/remedies",
  "/daily",
  "/blog",
  "/chat/gita",
  "/chat/kriti",
  "/chat/devaki",
  "/chat/gargi",
  "/astrologers/gita",
  "/astrologers/acharya-kriti",
] as const;

// Khaas articles (en + hi dono me maujood) — shaadi/matching/kundli par zor.
const PRIORITY_BLOG_SLUGS = [
  "naam-rashi",
  "free-ai-kundli-online",
  "talk-to-astrologer-for-free",
  "how-to-read-your-kundli",
  "kundli-matching-guna-milan-explained",
  "kundli-matching-guide",
  "manglik-dosh-upay",
  "mangal-dosh",
  "when-will-i-get-married",
  "marriage-yog-right-timing",
  "love-marriage-yog",
  "love-compatibility",
  "shani-sade-sati",
  "rahu-mahadasha",
  "shani-mahadasha",
  "government-job-yog-in-kundli",
  "when-will-i-get-a-job",
  "job-change",
  "business-me-safalta",
  "kaal-sarp-dosha",
  "pitra-dosh",
  "vivah-muhurat-2026",
  "grahan-2027",
  "ekadashi",
  "palmistry-lines-explained",
  "face-reading-explained",
] as const;

// Top matching pairs (same-sign + mashhoor jodiyan) — hi + en.
const PRIORITY_PAIRS = [
  "aries-aries", "taurus-taurus", "gemini-gemini", "cancer-cancer",
  "leo-leo", "virgo-virgo", "libra-libra", "scorpio-scorpio",
  "sagittarius-sagittarius", "capricorn-capricorn", "aquarius-aquarius",
  "pisces-pisces",
  "aries-leo", "aries-sagittarius", "taurus-virgo", "taurus-capricorn",
  "gemini-libra", "gemini-aquarius", "cancer-scorpio", "cancer-pisces",
  "leo-sagittarius", "virgo-capricorn", "libra-aquarius", "scorpio-pisces",
  "aries-libra", "taurus-scorpio", "gemini-sagittarius", "cancer-capricorn",
  "leo-aquarius", "virgo-pisces",
] as const;

/** Priority page ke poore URL (bina duplicate ke). */
export function priorityPageUrls(): string[] {
  const urls = new Set<string>();

  for (const locale of ["hi", "en", "hinglish"] as const) {
    for (const path of CORE_PATHS) urls.add(`${PRIORITY_BASE_URL}/${locale}${path}`);
    // Yearly 2027 — 12 rashi + index
    urls.add(`${PRIORITY_BASE_URL}/${locale}/yearly-2027`);
    for (const sign of SIGNS) urls.add(`${PRIORITY_BASE_URL}/${locale}/yearly-2027/${sign}`);
  }

  for (const locale of ["hi", "en"] as const) {
    // About — sirf asli bhashaon me, hinglish nahi (upar CORE_PATHS note dekho)
    urls.add(`${PRIORITY_BASE_URL}/${locale}/about`);
    for (const slug of PRIORITY_BLOG_SLUGS) urls.add(`${PRIORITY_BASE_URL}/${locale}/blog/${slug}`);
    for (const pair of PRIORITY_PAIRS) urls.add(`${PRIORITY_BASE_URL}/${locale}/matching/${pair}`);
    for (const sign of SIGNS) {
      urls.add(`${PRIORITY_BASE_URL}/${locale}/daily/${sign}`);
      urls.add(`${PRIORITY_BASE_URL}/${locale}/gemstone/${sign}`);
    }
  }

  // Hinglish long-tail article #1
  urls.add(`${PRIORITY_BASE_URL}/hinglish/blog/28-guna-milan-shadi-kar-sakte-hain`);
  // Hinglish long-tail article #3
  urls.add(`${PRIORITY_BASE_URL}/hinglish/blog/kundli-mein-sarkari-naukri-ke-yog`);
  // Hinglish long-tail article #2
  urls.add(`${PRIORITY_BASE_URL}/hinglish/blog/manglik-dosh-kitne-saal-baad-khatam-hota-hai`);

  // Hinglish long-tail article #4
  urls.add(`${PRIORITY_BASE_URL}/hinglish/blog/love-marriage-yog-by-dob`);

  // Hinglish long-tail article #5
  urls.add(`${PRIORITY_BASE_URL}/hinglish/blog/18-guna-se-kam-nadi-dosh-shaadi`);

  // Hinglish long-tail article #6
  urls.add(`${PRIORITY_BASE_URL}/hinglish/blog/shadi-mein-deri-kyun-hoti-hai`);

  // Regional daily index — ta/kn position peeche thi, baaki regional bhi
  // priority me (hi/en/hinglish CORE_PATHS se pehle se hain).
  for (const locale of ["te", "ta", "kn", "bn", "mr", "gu", "ml"] as const) {
    urls.add(`${PRIORITY_BASE_URL}/${locale}/daily`);
  }

  // Makar Sankranti 2027 festival page — hi/hinglish/en
  for (const locale of ["hi", "hinglish", "en"] as const) {
    urls.add(`${PRIORITY_BASE_URL}/${locale}/makar-sankranti-2027`);
  }

  return [...urls];
}

/** Priority URL + uski asli lastmod date (sitemap-priority.xml ke liye). */
export function priorityPageEntries(today: string): { url: string; lastmod: string }[] {
  return priorityPageUrls().map((url) => ({
    url,
    // Daily page ka content roz naya hota hai — wahan aaj ki date sach hai.
    lastmod: url.includes("/daily") ? today : PRIORITY_CONTENT_UPDATED,
  }));
}
