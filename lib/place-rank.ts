// lib/place-rank.ts
// Birth-place suggestion ranking — sahi sheher pehle, galat naam-wale
// neeche. SANNI (30 Dec 2026, /hi/matching screenshot): "Patna" likhne
// par list me Patna (Bihar) ke saath Patna (Uttar Pradesh), Patna
// (Chhattisgarh), Patnos (Türkiye), Patna (Scotland) bhi aate hain —
// user galti se galat Patna chun sakta hai, kundli galat ho jayegi.
//
// RANK RULES (score zyada = upar):
//   1. Exact naam (100) > prefix (50) > beech me naam (20)
//   2. India wala (+40) — videshi same-naam hamesha neeche
//   3. Bada sheher pehle: city (+30) > town (+20) > suburb (+10)
//      > area/pincode (+5) > village (0)
// Isse "Patna" par Patna, Bihar, India (city) sabse upar rehta hai,
// chhote gaon-wale Patna aur videshi Patna/Patnos neeche chale jate
// hain. Koi result hataya nahi jata — sirf order sahi hota hai.

export type RankablePlace = {
  name: string;
  display: string;
  kind: string;
};

function norm(s: string): string {
  return s.trim().toLowerCase().replace(/\s+/g, " ");
}

const KIND_SCORE: Record<string, number> = {
  city: 30,
  town: 20,
  suburb: 10,
  area: 5,
  pincode: 5,
  village: 0,
};

export function placeScore(place: RankablePlace, query: string): number {
  const qn = norm(query);
  const rn = norm(place.name);
  let score = 0;
  if (rn === qn) score += 100;
  else if (rn.startsWith(qn)) score += 50;
  else if (rn.includes(qn)) score += 20;
  if (/(^|,\s*)india$/i.test(place.display.trim())) score += 40;
  score += KIND_SCORE[place.kind] ?? 0;
  return score;
}

/** Score ke hisaab se sort (stable — barabar score par purana order). */
export function rankPlaces<T extends RankablePlace>(
  places: T[],
  query: string
): T[] {
  return places
    .map((place, index) => ({ place, index, score: placeScore(place, query) }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((s) => s.place);
}
