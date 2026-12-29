// lib/naam-rashi.ts — Naam Rashi akshar table + finder.
// Naam ke pehle akshar/dhwani se rashi: paramparik nakshatra-pada
// aksharon ki saral, aam taur par use hone wali list (12 rashi).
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
  { slug: "gemini", nameHi: "मिथुन", nameEn: "Gemini", syllables: ["ka", "ki", "ku", "gha", "ke", "ko", "ha"], syllablesHi: ["का", "की", "कू", "घा", "के", "को", "हा"], natureHi: "जिज्ञासु, बातचीत में तेज़ और सीखने के शौकीन", natureEn: "Curious, talkative and quick to learn" },
  { slug: "cancer", nameHi: "कर्क", nameEn: "Cancer", syllables: ["hi", "hu", "he", "ho", "da", "di", "du", "de", "do"], syllablesHi: ["हि", "हू", "हे", "हो", "डा", "डी", "डू", "डे", "डो"], natureHi: "भावुक, परिवार से जुड़े और देखभाल करने वाले", natureEn: "Emotional, family-minded and caring" },
  { slug: "leo", nameHi: "सिंह", nameEn: "Leo", syllables: ["ma", "mi", "mu", "me", "mo"], syllablesHi: ["मा", "मी", "मू", "मे", "मो"], natureHi: "आत्मविश्वासी, उदार और नेतृत्व करने वाले", natureEn: "Confident, generous and natural leaders" },
  { slug: "virgo", nameHi: "कन्या", nameEn: "Virgo", syllables: ["to", "pa", "pi", "pri", "pu", "pe", "po"], syllablesHi: ["टो", "पा", "पी", "पू", "पे", "पो"], natureHi: "व्यवस्थित, बारीकी पर ध्यान देने वाले और मददगार", natureEn: "Organised, detail-minded and helpful" },
  { slug: "libra", nameHi: "तुला", nameEn: "Libra", syllables: ["ra", "ri", "ru", "re", "ro"], syllablesHi: ["रा", "री", "रू", "रे", "रो"], natureHi: "संतुलित, न्यायप्रिय और सबको साथ लेकर चलने वाले", natureEn: "Balanced, fair and people-friendly" },
  { slug: "scorpio", nameHi: "वृश्चिक", nameEn: "Scorpio", syllables: ["na", "ni", "nu", "ne", "no", "ya", "yi", "yu"], syllablesHi: ["ना", "नी", "नू", "ने", "नो", "या", "यी", "यू"], natureHi: "गहरे सोचने वाले, दृढ़ और रहस्यमय स्वभाव के", natureEn: "Deep-thinking, determined and private" },
  { slug: "sagittarius", nameHi: "धनु", nameEn: "Sagittarius", syllables: ["ye", "yo", "bha", "bhi", "bhu"], syllablesHi: ["ये", "यो", "भा", "भी", "भू"], natureHi: "उम्मीद भरे, खुले मन के और यात्रा पसंद करने वाले", natureEn: "Hopeful, open-minded and travel-loving" },
  { slug: "capricorn", nameHi: "मकर", nameEn: "Capricorn", syllables: ["bho", "ja", "ji", "kha", "khi", "khu", "khe", "kho", "ga", "gi"], syllablesHi: ["भो", "जा", "जी", "खा", "खी", "खू", "खे", "खो", "गा", "गी"], natureHi: "मेहनती, धैर्यवान और लक्ष्य पर टिके रहने वाले", natureEn: "Hardworking, patient and goal-focused" },
  { slug: "aquarius", nameHi: "कुंभ", nameEn: "Aquarius", syllables: ["gu", "ge", "go", "sa", "si", "su", "se", "so"], syllablesHi: ["गू", "गे", "गो", "सा", "सी", "सू", "से", "सो"], natureHi: "नई सोच वाले, दोस्तों के प्रिय और स्वतंत्र", natureEn: "Original thinkers, friendly and independent" },
  { slug: "pisces", nameHi: "मीन", nameEn: "Pisces", syllables: ["tha", "jha", "cha", "chi"], syllablesHi: ["था", "झा", "चा", "ची"], natureHi: "दयालु, कल्पनाशील और शांत स्वभाव के", natureEn: "Kind, imaginative and gentle" },
];

/** Naam (Devanagari ya Roman) se Naam Rashi dhundho. Na mile to null. */
export function findNaamRashi(name: string): NaamRashiRow | null {
  const clean = name.trim();
  if (!clean) return null;
  // Devanagari: pehle akshar se shuru hone wala sabse lamba milan.
  const hiMatches = NAAM_RASHI_ROWS.flatMap((row) =>
    row.syllablesHi.filter((s) => clean.startsWith(s)).map((s) => ({ row, len: s.length })),
  ).sort((a, b) => b.len - a.len);
  if (hiMatches.length > 0) return hiMatches[0].row;
  // Roman: sirf a-z rakho, sabse lamba akshar pehle.
  const roman = clean.toLowerCase().replace(/[^a-z]/g, "");
  if (!roman) return null;
  const matches = NAAM_RASHI_ROWS.flatMap((row) =>
    row.syllables.filter((s) => roman.startsWith(s)).map((s) => ({ row, len: s.length })),
  ).sort((a, b) => b.len - a.len);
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
