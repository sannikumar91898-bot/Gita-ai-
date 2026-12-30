// lib/naam-rashi.ts — Naam Rashi akshar table + finder.
// Naam ke pehle akshar/dhwani se rashi: paramparik nakshatra-pada
// aksharon ki poori list — har rashi ke 9 akshar (12 x 9 = 108 pada),
// 2026-12-30 ko adhoori table poori ki gayi (Singh/Tula/Dhanu/Meen samet).
// Finder Devanagari aur Roman dono naam leta hai, sabse lamba
// milta-julta akshar pehle check karta hai (jaise "Kha" pehle, "Ka" baad me).

export type NaamRashiRow = {
  slug: string;
  nameHi: string;
  nameEn: string;
  /** Roman akshar (chhote aksharon me). */
  syllables: string[];
  /** Devanagari akshar, dikhane ke liye. */
  syllablesHi: string[];
  natureHi: string;
  natureEn: string;
};

export const NAAM_RASHI_ROWS: NaamRashiRow[] = [
  { slug: "aries", nameHi: "मेष", nameEn: "Aries", syllables: ["chu", "che", "cho", "la", "li", "lu", "le", "lo", "a"], syllablesHi: ["चू", "चे", "चो", "ला", "ली", "लू", "ले", "लो", "अ"], natureHi: "साहसी, तेज़ और आगे बढ़कर काम करने वाले", natureEn: "Brave, quick and ready to lead" },
  { slug: "taurus", nameHi: "वृषभ", nameEn: "Taurus", syllables: ["i", "u", "e", "o", "va", "vi", "vu", "ve", "vo"], syllablesHi: ["इ", "उ", "ए", "ओ", "वा", "वी", "वू", "वे", "वो"], natureHi: "धैर्यवान, स्थिर और सुकून पसंद करने वाले", natureEn: "Patient, steady and comfort-loving" },
  { slug: "gemini", nameHi: "मिथुन", nameEn: "Gemini", syllables: ["ka", "ki", "ku", "gha", "nga", "chha", "ke", "ko", "ha"], syllablesHi: ["का", "की", "कू", "घ", "ङ", "छ", "के", "को", "हा"], natureHi: "जिज्ञासु, बातचीत में तेज़ और सीखने के शौकीन", natureEn: "Curious, talkative and quick to learn" },
  { slug: "cancer", nameHi: "कर्क", nameEn: "Cancer", syllables: ["hi", "hu", "he", "ho", "da", "di", "du", "de", "do"], syllablesHi: ["हि", "हू", "हे", "हो", "डा", "डी", "डू", "डे", "डो"], natureHi: "भावुक, परिवार से जुड़े और देखभाल करने वाले", natureEn: "Emotional, family-minded and caring" },
  { slug: "leo", nameHi: "सिंह", nameEn: "Leo", syllables: ["ma", "mi", "mu", "me", "mo", "ta", "ti", "tu", "te"], syllablesHi: ["मा", "मी", "मू", "मे", "मो", "टा", "टी", "टू", "टे"], natureHi: "आत्मविश्वासी, उदार और नेतृत्व करने वाले", natureEn: "Confident, generous and natural leaders" },
  { slug: "virgo", nameHi: "कन्या", nameEn: "Virgo", syllables: ["to", "pa", "pi", "pu", "sha", "na", "tha", "pe", "po"], syllablesHi: ["टो", "पा", "पी", "पू", "षा", "णा", "ठा", "पे", "पो"], natureHi: "व्यवस्थित, बारीकी पर ध्यान देने वाले और मददगार", natureEn: "Organised, detail-minded and helpful" },
  { slug: "libra", nameHi: "तुला", nameEn: "Libra", syllables: ["ra", "ri", "ru", "re", "ro", "ta", "ti", "tu", "te"], syllablesHi: ["रा", "री", "रू", "रे", "रो", "ता", "ती", "तू", "ते"], natureHi: "संतुलित, न्यायप्रिय और सबको साथ लेकर चलने वाले", natureEn: "Balanced, fair and people-friendly" },
  { slug: "scorpio", nameHi: "वृश्चिक", nameEn: "Scorpio", syllables: ["to", "na", "ni", "nu", "ne", "no", "ya", "yi", "yu"], syllablesHi: ["तो", "ना", "नी", "नू", "ने", "नो", "या", "यी", "यू"], natureHi: "गहरे सोचने वाले, दृढ़ और रहस्यमय स्वभाव के", natureEn: "Deep-thinking, determined and private" },
  { slug: "sagittarius", nameHi: "धनु", nameEn: "Sagittarius", syllables: ["ye", "yo", "bha", "bhi", "bhu", "dha", "pha", "ddha", "bhe"], syllablesHi: ["ये", "यो", "भा", "भी", "भू", "धा", "फा", "ढा", "भे"], natureHi: "उम्मीद भरे, खुले मन के और यात्रा पसंद करने वाले", natureEn: "Hopeful, open-minded and travel-loving" },
  { slug: "capricorn", nameHi: "मकर", nameEn: "Capricorn", syllables: ["bho", "ja", "ji", "khi", "khu", "khe", "kho", "ga", "gi"], syllablesHi: ["भो", "जा", "जी", "खी", "खू", "खे", "खो", "गा", "गी"], natureHi: "मेहनती, धैर्यवान और लक्ष्य पर टिके रहने वाले", natureEn: "Hardworking, patient and goal-focused" },
  { slug: "aquarius", nameHi: "कुंभ", nameEn: "Aquarius", syllables: ["gu", "ge", "go", "sa", "si", "su", "se", "so", "da"], syllablesHi: ["गू", "गे", "गो", "सा", "सी", "सू", "से", "सो", "दा"], natureHi: "नई सोच वाले, दोस्तों के प्रिय और स्वतंत्र", natureEn: "Original thinkers, friendly and independent" },
  { slug: "pisces", nameHi: "मीन", nameEn: "Pisces", syllables: ["di", "du", "tha", "jha", "nya", "de", "do", "cha", "chi"], syllablesHi: ["दी", "दू", "थ", "झ", "ञ", "दे", "दो", "चा", "ची"], natureHi: "दयालु, कल्पनाशील और शांत स्वभाव के", natureEn: "Kind, imaginative and gentle" },
];

// Devanagari pehle akshar ki "chaabi": pehla vyanjan + swar-varg.
// Isse तरुण (त) -> ता, धर्मेंद्र (ध) -> धा, दिव्या (दि) -> दी,
// प्रिया (प्रि) -> पी jaise aam naam bhi mil jaate hain, kyunki
// naam ka pehla akshar hamesha table wale roop me nahi hota.
const MATRA_VOWEL: Record<string, string> = {
  "\u093e": "a", "\u093f": "i", "\u0940": "i", "\u0941": "u",
  "\u0942": "u", "\u0943": "ri", "\u0947": "e", "\u0948": "e",
  "\u094b": "o", "\u094c": "o",
};
const VOWEL_LETTER: Record<string, string> = {
  "\u0905": "a", "\u0906": "a", "\u0907": "i", "\u0908": "i",
  "\u0909": "u", "\u090a": "u", "\u090f": "e", "\u0910": "e",
  "\u0913": "o", "\u0914": "o",
};

function devanagariKey(text: string): string | null {
  const chars = [...text.trim()];
  if (chars.length === 0) return null;
  if (VOWEL_LETTER[chars[0]]) return `swar-${VOWEL_LETTER[chars[0]]}`;
  // Pehla vyanjan (Devanagari block), uske baad ke sanyukt akshar chhodo,
  // pehli matra swar-varg deti hai; matra na ho to "a" (jaise त, ध, स).
  if (!/[\u0915-\u0939]/.test(chars[0])) return null;
  let vowel = "a";
  for (let i = 1; i < Math.min(chars.length, 5); i++) {
    if (MATRA_VOWEL[chars[i]]) { vowel = MATRA_VOWEL[chars[i]]; break; }
    if (chars[i] === "\u094d") continue; // halant — sanyukt akshar
    if (/[\u0915-\u0939]/.test(chars[i]) && chars[i - 1] === "\u094d") continue;
    break;
  }
  return `${chars[0]}-${vowel}`;
}

/** Naam (Devanagari ya Roman) se Naam Rashi dhundho. Na mile to null. */
export function findNaamRashi(name: string): NaamRashiRow | null {
  const clean = name.trim();
  if (!clean) return null;
  // Devanagari: pehle akshar se shuru hone wala sabse lamba milan.
  const hiMatches = NAAM_RASHI_ROWS.flatMap((row) =>
    row.syllablesHi.filter((s) => clean.startsWith(s)).map((s) => ({ row, len: s.length })),
  ).sort((a, b) => b.len - a.len);
  if (hiMatches.length > 0) return hiMatches[0].row;
  // Devanagari chaabi milan (तरुण, धर्मेंद्र, दिव्या, प्रिया jaise naam).
  const key = devanagariKey(clean);
  if (key) {
    const byKey = NAAM_RASHI_ROWS.find((row) =>
      row.syllablesHi.some((s) => devanagariKey(s) === key),
    );
    if (byKey) return byKey;
  }
  // Roman: sirf a-z rakho, lambi swar-dhwani ek karo (Deepak -> dipak),
  // sabse lamba akshar pehle. Kuch Roman akshar do rashi me hain
  // (ta = टा/ता, di = डी/दी) — aam naam dantya wale hote hain
  // (Tarun, Deepak), isliye barabari par unhe pehle rakho.
  const roman = clean.toLowerCase().replace(/[^a-z]/g, "")
    .replace(/ee/g, "i").replace(/oo/g, "u").replace(/aa/g, "a");
  if (!roman) return null;
  if (/^pr[aeiou]/.test(roman)) {
    return NAAM_RASHI_ROWS.find((row) => row.slug === "virgo") ?? null;
  }
  const prefer: Record<string, string> = {
    ta: "libra", ti: "libra", tu: "libra", te: "libra",
    da: "aquarius", di: "pisces", du: "pisces", de: "pisces", do: "pisces",
    na: "scorpio",
  };
  const matches = NAAM_RASHI_ROWS.flatMap((row) =>
    row.syllables.filter((s) => roman.startsWith(s)).map((s) => ({
      row,
      len: s.length,
      bonus: prefer[s] === row.slug ? 1 : 0,
    })),
  ).sort((a, b) => b.len - a.len || b.bonus - a.bonus);
  return matches.length > 0 ? matches[0].row : null;
}

export type NaamRashiLetterMatch = {
  row: NaamRashiRow;
  /** Us akshar se shuru hone wale Roman naam-akshar. */
  syllables: string[];
};

/**
 * A-Z quick filter: ek Roman akshar (A-Z) se shuru hone wale
 * naam-akshar aur unki rashi. Ek akshar kai rashi me aa sakta hai
 * (jaise K -> Ka/Ki Mithun, Kha Makar), isliye sab match milte hain.
 */
export function naamRashiByFirstLetter(letter: string): NaamRashiLetterMatch[] {
  const l = letter.trim().toLowerCase().charAt(0);
  if (!l || !/^[a-z]$/.test(l)) return [];
  return NAAM_RASHI_ROWS.map((row) => ({
    row,
    syllables: row.syllables.filter((s) => s.startsWith(l)),
  })).filter((m) => m.syllables.length > 0);
}
