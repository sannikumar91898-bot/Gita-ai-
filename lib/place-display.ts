// lib/place-display.ts
// Global dedupe for birth-place display names.
//
// PROBLEM (SANNI, screenshot 10 Dec 2026, /en/matching):
// "Patna" type karne par dropdown me "Patna, Patna Rural, Patna, Bihar,
// India" dikhta hai — "Patna" 3 baar. "Delhi" par "Delhi Delhi Delhi
// Rural Delhi" jaisa. Har field me yahi haal hai, sirf Patna ka nahi.
//
// ROOT CAUSE:
// Nominatim (OpenStreetMap) apna display_name poori admin hierarchy se
// banata hai: place + county/subdistrict + district + state + country.
// India me county ka naam aksar sheher ka naam + "Rural" hota hai
// ("Patna Rural" block), aur district ka naam bhi wahi sheher hota
// hai — isliye ek hi naam 3-4 baar repeat hota hai. /api/places
// (app/api/places/route.ts) ye display_name verbatim `display` me
// daalta hai, aur mergeResults() sirf name+region se dedupe karta hai
// — display ko kabhi saaf nahi karta. Nominatim pehle merge hota hai,
// isliye uska ajeeb display jeet jata hai aur Open-Meteo wala saaf
// "Patna, Bihar, India" same-name/same-region duplicate keh kar
// hata diya jata hai. CitySearchInput phir `place.display` verbatim
// dikhata hai aur wahi form value me save bhi hota hai.
//
// FIX: display ko yahin ek jagah saaf karo — ek hi naam/word ek option
// me ek se zyada baar nahi aayega. Hierarchy POORI rehti hai (City ->
// District -> Village/Town): sirf duplicate naam hatte hain, koi level
// nahi hatta. Alag naam wala district/gaaon/mohalla (Vaishali,
// Lajpat Nagar, South Delhi) bilkul waisa ka waisa rehta hai.
//
// RULES:
//  1. Comma se tode hue parts me exact duplicate (case-insensitive)
//     hatao: "Patna, Patna" -> "Patna".
//  2. "<naam> Rural / Urban / District / Zilla / Sadar" wala part
//     hatao jab <naam> pehle se aa chuka ho: "Patna Rural" jab
//     "Patna" pehle se hai. Ye OSM county ka naam hai, koi alag jagah
//     nahi — isliye "Patna, Patna Rural, Patna, Bihar, India" ->
//     "Patna, Bihar, India".
//  3. "New Delhi" vs "Delhi" jaise alag naam kabhi nahi hatte:
//     "New Delhi" ka base "new delhi" hai, "Delhi" se alag.
//  4. Pincode, state, country, aur alag district/gaaon ke naam
//     untouched rehte hain: "Hajipur, Vaishali, Bihar, 844101, India"
//     bilkul waisa ka waisa.

const NOISE_SUFFIXES = ["rural", "urban", "district", "zilla", "sadar"];

function normPart(part: string): string {
  return part.trim().toLowerCase().replace(/\s+/g, " ");
}

// Trailing noise suffix hatao: "Patna Rural" -> "patna",
// "Patna District" -> "patna". Suffix na ho to naam waisa ka waisa.
function baseName(part: string): string {
  const n = normPart(part);
  for (const suf of NOISE_SUFFIXES) {
    if (n.endsWith(" " + suf)) return n.slice(0, -(suf.length + 1)).trim();
  }
  return n;
}

/** Display name se duplicate naam-hatana — hierarchy poori rehti hai. */
export function cleanPlaceDisplay(display: string): string {
  if (!display || typeof display !== "string") return display;
  const parts = display
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);
  const kept: string[] = [];
  const keptBase = new Set<string>();
  for (const part of parts) {
    const base = baseName(part);
    if (!base) continue;
    // Akela "Rural" / "District" jaisa shabd — koi naam hi nahi, hatao.
    if (base === normPart(part) && NOISE_SUFFIXES.includes(base)) continue;
    // Ye base pehle se aa chuka — duplicate naam, hatao.
    if (keptBase.has(base)) continue;
    keptBase.add(base);
    kept.push(part);
  }
  return kept.join(", ");
}
