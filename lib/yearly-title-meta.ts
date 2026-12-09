// lib/yearly-title-meta.ts — Yearly Rashifal pages ka title/meta
// (12 rashi x 2 saal x 10 locales = 240 title + description).
// Templates: workspace/gita-ai-seo-templates-2026-12-08/yearly-templates.md
// (8 Dec 2026) + build_templates.py — SANNI ne "Laga do" kaha (9 Dec 2026).
//
// Design (repo pattern — lib/yearly-faqs.ts jaisa, self-contained, @/ alias nahi):
// - SIGN_NAMES yahan copy hain (lib/seo-index-data.ts se, wahi values).
// - Title me "| GitaTalk" / "— GitaTalk" suffix NAHI hota — app/layout.tsx ka
//   title template "%s | GitaTalk" use ek baar jodta hai. Pehle yearlyMetaTitle
//   "| GitaTalk" wala title deta tha, isliye live title
//   "… | GitaTalk | GitaTalk" banta tha (diagnosis 9 Dec 2026).
// - Theme coverage (templates file ke hisaab se):
//   en + hi — saare 24 combos ke liye poori theme table hai.
//   hinglish — hi theme ki transliteration (wahi shabd, Roman script) —
//     md ke 3 examples me bhi yahi pattern hai ("Career aage badhega…").
//     3 example combos ke liye md ki hinglish line verbatim li hai.
//   te/ta/kn/bn/mr/gu/ml — theme sirf 3 example combos ke liye hai (md §5);
//     baaki 21 combos me description theme ke bina banta hai — na English
//     leak, na "{THEME}" placeholder. SANNI/translator se theme milne par
//     THEME_EXAMPLES jaisi table me jod dena.
// - Tone calm/hopeful; koi fixed price nahi, koi darr/dosh panic nahi,
//   koi negative disclaimer nahi, koi exact-date promise nahi.

export const YEARLY_LOCALES = [
  "en", "hi", "hinglish", "te", "ta", "kn", "bn", "mr", "gu", "ml",
] as const;

export type YearlyTitleYear = "2026" | "2027";

const SIGN_NAMES: Record<string, Record<string, string>> = {
  aries: { en: "Aries", hi: "मेष", hinglish: "Mesh", te: "మేషం", ta: "மேஷம்", kn: "ಮೇಷ", bn: "মেষ", mr: "मेष", gu: "મેષ", ml: "മേടം" },
  taurus: { en: "Taurus", hi: "वृषभ", hinglish: "Vrishabh", te: "వృషభం", ta: "ரிஷபம்", kn: "ವೃಷಭ", bn: "বৃষ", mr: "वृषभ", gu: "વૃષભ", ml: "ഇടവം" },
  gemini: { en: "Gemini", hi: "मिथुन", hinglish: "Mithun", te: "మిథునం", ta: "மிதுனம்", kn: "ಮಿಥುನ", bn: "মিথুন", mr: "मिथुन", gu: "મિથુન", ml: "മിഥുനം" },
  cancer: { en: "Cancer", hi: "कर्क", hinglish: "Kark", te: "కర్కాటకం", ta: "கடகம்", kn: "ಕಟಕ", bn: "কর্কট", mr: "कर्क", gu: "કર્ક", ml: "കർക്കടകം" },
  leo: { en: "Leo", hi: "सिंह", hinglish: "Singh", te: "సింహం", ta: "சிம்மம்", kn: "ಸಿಂಹ", bn: "সিংহ", mr: "सिंह", gu: "સિંહ", ml: "ചിങ്ങം" },
  virgo: { en: "Virgo", hi: "कन्या", hinglish: "Kanya", te: "కన్య", ta: "கன்னி", kn: "ಕನ್ಯಾ", bn: "কন্যা", mr: "कन्या", gu: "કન્યા", ml: "കന്നി" },
  libra: { en: "Libra", hi: "तुला", hinglish: "Tula", te: "తుల", ta: "துலாம்", kn: "ತುಲಾ", bn: "তুলা", mr: "तूळ", gu: "તુલા", ml: "തുലാം" },
  scorpio: { en: "Scorpio", hi: "वृश्चिक", hinglish: "Vrishchik", te: "వృశ్చికం", ta: "விருச்சிகம்", kn: "ವೃಶ್ಚಿಕ", bn: "বৃশ্চিক", mr: "वृश्चिक", gu: "વૃશ્ચિક", ml: "വൃശ്ചികം" },
  sagittarius: { en: "Sagittarius", hi: "धनु", hinglish: "Dhanu", te: "ధనుస్సు", ta: "தனுசு", kn: "ಧನು", bn: "ধনু", mr: "धनु", gu: "ધનુ", ml: "ധനു" },
  capricorn: { en: "Capricorn", hi: "मकर", hinglish: "Makar", te: "మకరం", ta: "மகரம்", kn: "ಮಕರ", bn: "মকর", mr: "मकर", gu: "મકર", ml: "മകരം" },
  aquarius: { en: "Aquarius", hi: "कुंभ", hinglish: "Kumbh", te: "కుంభం", ta: "கும்பம்", kn: "ಕುಂಭ", bn: "কুম্ভ", mr: "कुंभ", gu: "કુંભ", ml: "കുംഭം" },
  pisces: { en: "Pisces", hi: "मीन", hinglish: "Meen", te: "మీనం", ta: "மீனம்", kn: "ಮೀನ", bn: "মীন", mr: "मीन", gu: "મીન", ml: "മീനം" },
};

const YEAR_TITLE: Record<string, string> = {
  en: "{S} Horoscope {Y} | Yearly Rashifal Free — GitaTalk",
  hi: "{S} राशिफल {Y} | Yearly Horoscope FREE — GitaTalk",
  hinglish: "{S} Rashifal {Y} | Yearly Horoscope Free — GitaTalk",
  te: "{S} రాశిఫలం {Y} | వార్షిక జాతకం ఉచితం — GitaTalk",
  ta: "{S} ராசிபலன் {Y} | ஆண்டு ஜாதகம் இலவசம் — GitaTalk",
  kn: "{S} ರಾಶಿಫಲ {Y} | ವಾರ್ಷಿಕ ಜಾತಕ ಉಚಿತ — GitaTalk",
  bn: "{S} রাশিফল {Y} | বার্ষিক জাতক ফ্রি — GitaTalk",
  mr: "{S} राशिभविष्य {Y} | वार्षिक कुंडली मोफत — GitaTalk",
  gu: "{S} રાશિફળ {Y} | વાર્ષિક જાતક મફત — GitaTalk",
  ml: "{S} രാശിഫലം {Y} | വാർഷിക ജാതകം സൗജന്യം — GitaTalk",
};

const YEAR_DESC: Record<string, string> = {
  en: "Free {S} horoscope {Y} — {THEME} Career, love & money guidance for the year, calmly. — GitaTalk",
  hi: "{S} का मुफ्त {Y} राशिफल — {THEME} करियर, प्रेम और धन मार्गदर्शन, शांति से। GitaTalk पर पढ़ें।",
  hinglish: "{S} ka free {Y} rashifal — {THEME} Career, love aur money guidance, shaanti se. GitaTalk par padhein.",
  te: "{S} ఉచిత {Y} రాశిఫలం — {THEME} కెరీర్, ప్రేమ, ధన మార్గదర్శకం, శాంతంగా. GitaTalkలో చదవండి.",
  ta: "{S} இலவச {Y} ராசிபலன் — {THEME} தொழில், காதல், பணம் வழிகாட்டுதல், அமைதியாக. GitaTalk-இல் படியுங்கள்.",
  kn: "{S} ಉಚಿತ {Y} ರಾಶಿಫಲ — {THEME} ವೃತ್ತಿ, ಪ್ರೇಮ, ಹಣ ಮಾರ್ಗದರ್ಶನ, ಶಾಂತವಾಗಿ. GitaTalk ನಲ್ಲಿ ಓದಿ.",
  bn: "{S}-এর ফ্রি {Y} রাশিফল — {THEME} কেরিয়ার, প্রেম ও অর্থের নির্দেশনা, শান্তভাবে। GitaTalk-এ পড়ুন।",
  mr: "{S} चे मोफत {Y} राशिभविष्य — {THEME} करिअर, प्रेम आणि धन मार्गदर्शन, शांतपणे. GitaTalk वर वाचा.",
  gu: "{S} નું મફત {Y} રાશિફળ — {THEME} કારકિર્દી, પ્રેમ અને ધન માર્ગદર્શન, શાંતિથી. GitaTalk પર વાંચો.",
  ml: "{S} സൗജന്യ {Y} രാശിഫലം — {THEME} കരിയർ, പ്രേമം, ധനം മാർഗനിർദേശം, ശാന്തമായി. GitaTalk-ൽ വായിക്കൂ.",
};

// Theme table — 24 rashi/saal, en + hi poori (templates §4).
const THEME_EN: Record<string, Record<string, string>> = {
  "2026": {
    aries: "Career moves ahead while home brings peace.",
    taurus: "Money and family grow with steady effort.",
    gemini: "Your words and efforts open new doors.",
    cancer: "A fresh start — focus on yourself first.",
    leo: "Slow down, recharge — inner work pays off.",
    virgo: "Wishes and friendships bring good gains.",
    libra: "Career rises — hard work gets noticed.",
    scorpio: "Fortune favours learning and travel.",
    sagittarius: "Old patterns change — make room for new.",
    capricorn: "Partnerships matter — listen, then decide.",
    aquarius: "Daily routine and health need care.",
    pisces: "Creativity and love flow — be patient.",
  },
  "2027": {
    aries: "Confidence and creativity rise — begin boldly.",
    taurus: "Home brings peace — family time heals.",
    gemini: "Courage and effort bring quick results.",
    cancer: "Money and speech improve — speak kindly.",
    leo: "A fresh start for you — shine, calmly.",
    virgo: "Rest and inner work bring quiet strength.",
    libra: "Wishes come true — friends support you.",
    scorpio: "Career grows — your work gets noticed.",
    sagittarius: "Luck and travel open new paths.",
    capricorn: "Deep change — let go of what is old.",
    aquarius: "Partnership brings balance and warmth.",
    pisces: "Routine and health improve, step by step.",
  },
};

const THEME_HI: Record<string, Record<string, string>> = {
  "2026": {
    aries: "करियर आगे बढ़ेगा, घर से शांति मिलेगी।",
    taurus: "धन और परिवार स्थिर मेहनत से बढ़ेंगे।",
    gemini: "आपकी बातों और मेहनत से नए रास्ते खुलेंगे।",
    cancer: "नई शुरुआत — पहले खुद पर ध्यान दें।",
    leo: "धीमे चलें, आराम करें — भीतरी काम फल देगा।",
    virgo: "इच्छाएँ और दोस्ती अच्छे लाभ लाएँगी।",
    libra: "करियर ऊपर जाएगा — मेहनत नज़र आएगी।",
    scorpio: "भाग्य सीखने और यात्रा का साथ देगा।",
    sagittarius: "पुराने ढर्रे बदलेंगे — नए के लिए जगह बनाएँ।",
    capricorn: "साझेदारी मायने रखेगी — सुनें, फिर तय करें।",
    aquarius: "दिनचर्या और सेहत पर ध्यान दें।",
    pisces: "रचनात्मकता और प्रेम बहेंगे — धैर्य रखें।",
  },
  "2027": {
    aries: "आत्मविश्वास और रचनात्मकता बढ़ेगी — साहस से शुरू करें।",
    taurus: "घर से शांति मिलेगी — परिवार का साथ सुकून देगा।",
    gemini: "साहस और मेहनत से जल्दी नतीजे मिलेंगे।",
    cancer: "धन और वाणी सुधरेंगे — मीठा बोलें।",
    leo: "आपके लिए नई शुरुआत — शांति से चमकें।",
    virgo: "आराम और भीतरी काम से शांत शक्ति मिलेगी।",
    libra: "इच्छाएँ पूरी होंगी — दोस्त साथ देंगे।",
    scorpio: "करियर बढ़ेगा — आपका काम नज़र आएगा।",
    sagittarius: "भाग्य और यात्रा नए रास्ते खोलेंगे।",
    capricorn: "गहरा बदलाव — पुराने को जाने दें।",
    aquarius: "साझेदारी से संतुलन और गर्माहट मिलेगी।",
    pisces: "दिनचर्या और सेहत धीरे-धीरे सुधरेंगे।",
  },
};

// Bhare hue 3 examples — saare 10 locales, md §5 se verbatim.
// (Ye theme THEME_EN/HI wali line se thodi lambi hai — example ko priority milti hai,
//  generator build_templates.py ke year_meta jaisa.)
const THEME_EXAMPLES: Record<string, Record<string, string>> = {
  "aries-2026": {
    en: "Career moves ahead while home brings peace.",
    hi: "करियर आगे बढ़ेगा, घर से शांति मिलेगी।",
    hinglish: "Career aage badhega, ghar se shaanti milegi.",
    te: "కెరీర్ ముందుకు సాగుతుంది, ఇంటి నుండి శాంతి లభిస్తుంది.",
    ta: "தொழில் முன்னேறும், வீட்டில் அமைதி கிடைக்கும்.",
    kn: "ವೃತ್ತಿ ಮುಂದುವರಿಯುತ್ತದೆ, ಮನೆಯಿಂದ ಶಾಂತಿ ಸಿಗುತ್ತದೆ.",
    bn: "কেরিয়ার এগিয়ে যাবে, ঘর থেকে শান্তি মিলবে।",
    mr: "करिअर पुढे जाईल, घरातून शांती मिळेल.",
    gu: "કારકિર્દી આગળ વધશે, ઘરથી શાંતિ મળશે.",
    ml: "കരിയർ മുന്നോട്ട് പോകും, വീട്ടിൽ നിന്ന് സമാധാനം ലഭിക്കും.",
  },
  "leo-2027": {
    en: "A fresh start for you — confidence and creativity rise.",
    hi: "आपके लिए नई शुरुआत — आत्मविश्वास और रचनात्मकता बढ़ेगी।",
    hinglish: "Aapke liye nayi shuruaat — aatmavishwas aur creativity badhegi.",
    te: "మీకు కొత్త ప్రారంభం — ఆత్మవిశ్వాసం, సృజనాత్మకత పెరుగుతాయి.",
    ta: "உங்களுக்கு புதிய தொடக்கம் — நம்பிக்கை, படைப்பாற்றல் வளரும்.",
    kn: "ನಿಮಗೆ ಹೊಸ ಆರಂಭ — ಆತ್ಮವಿಶ್ವಾಸ, ಸೃಜನಶೀಲತೆ ಬೆಳೆಯುತ್ತದೆ.",
    bn: "আপনার জন্য নতুন শুরু — আত্মবিশ্বাস ও সৃজনশীলতা বাড়বে।",
    mr: "तुमच्यासाठी नवी सुरुवात — आत्मविश्वास आणि सर्जनशीलता वाढेल.",
    gu: "તમારા માટે નવી શરૂઆત — આત્મવિશ્વાસ અને સર્જનાત્મકતા વધશે.",
    ml: "നിങ്ങൾക്ക് പുതിയ തുടക്കം — ആത്മവിശ്വാസവും സർഗ്ഗാത്മകതയും വളരും.",
  },
  "pisces-2026": {
    en: "Creativity and love flow — patience turns ideas into results.",
    hi: "रचनात्मकता और प्रेम बहेंगे — धैर्य विचारों को नतीजों में बदलेगा।",
    hinglish: "Creativity aur prem bahenge — dhairya vichaaron ko nateejo me badlega.",
    te: "సృజనాత్మకత, ప్రేమ ప్రవహిస్తాయి — ఓర్పు ఆలోచనలను ఫలితాలుగా మారుస్తుంది.",
    ta: "படைப்பாற்றல், அன்பு பெருகும் — பொறுமை எண்ணங்களை விளைவுகளாக மாற்றும்.",
    kn: "ಸೃಜನಶೀಲತೆ, ಪ್ರೇಮ ಹರಿಯುತ್ತವೆ — ತಾಳ್ಮೆ ಆಲೋಚನೆಗಳನ್ನು ಫಲಿತಾಂಶಗಳಾಗಿ ಬದಲಾಯಿಸುತ್ತದೆ.",
    bn: "সৃজনশীলতা ও প্রেম বইবে — ধৈর্য ভাবনাকে ফলে বদলাবে।",
    mr: "सर्जनशीलता आणि प्रेम वाहतील — संयम विचारांना निकालात बदलेल.",
    gu: "સર્જનાત્મકતા અને પ્રેમ વહેશે — ધીરજ વિચારોને પરિણામમાં બદલશે.",
    ml: "സർഗ്ഗാത്മകതയും പ്രേമവും ഒഴുകും — ക്ഷമ ആശയങ്ങളെ ഫലങ്ങളാക്കി മാറ്റും.",
  },
};

// Hinglish theme — hi theme ki transliteration (wahi shabd, Roman script).
// 3 example combos ke liye md ki hinglish line verbatim (upar THEME_EXAMPLES).
const THEME_HINGLISH: Record<string, Record<string, string>> = {
  "2026": {
    aries: "Career aage badhega, ghar se shaanti milegi.",
    taurus: "Dhan aur parivaar sthir mehnat se badhenge.",
    gemini: "Aapki baaton aur mehnat se naye raaste khulenge.",
    cancer: "Nayi shuruaat — pehle khud par dhyaan dein.",
    leo: "Dheeme chalein, aaraam karein — bheetari kaam phal dega.",
    virgo: "Ichchhaayein aur dosti achhe laabh laayengi.",
    libra: "Career upar jaayega — mehnat nazar aayegi.",
    scorpio: "Bhaagya seekhne aur yatra ka saath dega.",
    sagittarius: "Puraane dharrre badlenge — naye ke liye jagah banaayein.",
    capricorn: "Saajhedaari maayne rakhegi — sunein, phir tay karein.",
    aquarius: "Dincharya aur sehat par dhyaan dein.",
    pisces: "Creativity aur prem bahenge — dhairya vichaaron ko nateejo me badlega.",
  },
  "2027": {
    aries: "Aatmavishwas aur rachnaatmakta badhegi — saahas se shuru karein.",
    taurus: "Ghar se shaanti milegi — parivaar ka saath sukoon dega.",
    gemini: "Saahas aur mehnat se jaldi nateeje milenge.",
    cancer: "Dhan aur vaani sudhrenge — meetha bolein.",
    leo: "Aapke liye nayi shuruaat — aatmavishwas aur creativity badhegi.",
    virgo: "Aaraam aur bheetari kaam se shaant shakti milegi.",
    libra: "Ichchhaayein poori hongi — dost saath denge.",
    scorpio: "Career badhega — aapka kaam nazar aayega.",
    sagittarius: "Bhaagya aur yatra naye raaste kholenge.",
    capricorn: "Gehra badlaav — puraane ko jaane dein.",
    aquarius: "Saajhedaari se santulan aur garmaahat milegi.",
    pisces: "Dincharya aur sehat dheere-dheere sudhrenge.",
  },
};

function safeLoc(lang: string): string {
  return (YEARLY_LOCALES as readonly string[]).includes(lang) ? lang : "en";
}

function signName(slug: string, loc: string): string {
  const names = SIGN_NAMES[slug];
  if (names) return names[loc] ?? names.en;
  return slug.charAt(0).toUpperCase() + slug.slice(1);
}

/** Title ke aakhri "| GitaTalk" / "— GitaTalk" ko hatana — layout template ek baar jodta hai. */
export function withoutYearlyBrandSuffix(title: string): string {
  return title.replace(/\s*[|—-]\s*GitaTalk\s*$/, "");
}

/** Is rashi/saal/locale ki theme line — na mile to undefined (theme-less description). */
function themeFor(sign: string, year: YearlyTitleYear, loc: string): string | undefined {
  const ex = THEME_EXAMPLES[`${sign}-${year}`];
  if (ex && ex[loc]) return ex[loc];
  if (loc === "en") return THEME_EN[year]?.[sign];
  if (loc === "hi") return THEME_HI[year]?.[sign];
  if (loc === "hinglish") return THEME_HINGLISH[year]?.[sign];
  return undefined;
}

/**
 * Ek rashi/saal ka title + description — 12 x 2 x 10 locales = 240.
 * Title me brand suffix NAHI hota (layout template "%s | GitaTalk" ek baar jodta hai),
 * isliye final rendered title me "| GitaTalk" exactly ek baar aata hai.
 */
export function yearlyTitleMeta(
  sign: string,
  year: YearlyTitleYear,
  lang: string,
): { title: string; description: string } {
  const loc = safeLoc(lang);
  const name = signName(sign, loc);
  const title = withoutYearlyBrandSuffix(
    (YEAR_TITLE[loc] ?? YEAR_TITLE.en).replace("{S}", name).replace("{Y}", year),
  );
  const theme = themeFor(sign, year, loc);
  let description = (YEAR_DESC[loc] ?? YEAR_DESC.en)
    .replace("{S}", name)
    .replace("{Y}", year);
  if (theme) {
    description = description.replace("{THEME}", theme);
  } else {
    // Theme us locale me nahi hai (md me sirf 3 examples) — "{THEME}" ko
    // khaali karke description banao, placeholder kabhi live nahi jana chahiye.
    description = description.replace("{THEME} ", "");
  }
  return { title, description };
}
