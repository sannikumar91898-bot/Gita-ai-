// lib/persona-handoff.ts
// Persona handoff: jab ek astrologer ka Groq model down/busy ho, to chupchaap
// dusre persona par switch NAHI karte. Pehle chhota health-check request,
// phir user ko naam lekar batate hain ki kaun available hai. Koi available
// na ho to calm fallback reply (bina charge). SANNI 2026-12-07.

export type PersonaId = "gita" | "kriti" | "devaki" | "gargi";

export const PERSONA_NAMES: Record<PersonaId, string> = {
  gita: "Gita",
  kriti: "Acharya Kriti",
  devaki: "Dr Devaki Shastri",
  gargi: "Gargi Maa",
};

/**
 * Health-check probe order: failed persona ke DUSRE model bucket wale
 * personas pehle. gita/devaki = 120b bucket; kriti/gargi = 20b bucket.
 */
export const PERSONA_HANDOFF_ORDER: Record<PersonaId, PersonaId[]> = {
  gita: ["kriti", "gargi"],
  devaki: ["kriti", "gargi"],
  kriti: ["devaki", "gita"],
  gargi: ["devaki", "gita"],
};

const HANDOFF_TEMPLATES: Record<string, string> = {
  en: "{from} is busy right now, but here is the good news — {to} is available at the moment and their server is working fine. You can talk to {to} right away — they will look at your chart and guide you with the same care.",
  hi: "{from} abhi thodi der ke liye busy hain, lekin achhi khabar hai — {to} abhi available hain, unka server theek chal raha hai. Aap unse abhi baat kar sakte hain, wo aapki kundli dekhkar aapki madad karenge.",
  hinglish: "{from} abhi thodi der ke liye busy hain, lekin achhi khabar hai — {to} abhi available hain, unka server theek chal raha hai. Aap unse abhi baat kar sakte hain, wo aapki kundli dekhkar aapki help karenge.",
  te: "{from} ఇప్పుడు కొద్దిసేపు బిజీగా ఉన్నారు, కానీ మంచి వార్త — {to} ఇప్పుడు అందుబాటులో ఉన్నారు, వారి సర్వర్ బాగా పనిచేస్తోంది. మీరు ఇప్పుడే {to} గారితో మాట్లాడవచ్చు, వారు మీ జాతకం చూసి మీకు సహాయం చేస్తారు.",
  ta: "{from} இப்போது சிறிது நேரம் பிஸியாக இருக்கிறார், ஆனால் நல்ல செய்தி — {to} இப்போது கிடைக்கிறார், அவரது சர்வர் நன்றாக வேலை செய்கிறது. நீங்கள் இப்போதே {to}விடம் பேசலாம், அவர் உங்கள் ஜாதகத்தைப் பார்த்து உங்களுக்கு உதவுவார்.",
  kn: "{from} ಈಗ ಸ್ವಲ್ಪ ಹೊತ್ತು ಬ್ಯುಸಿಯಾಗಿದ್ದಾರೆ, ಆದರೆ ಒಳ್ಳೆಯ ಸುದ್ದಿ — {to} ಈಗ ಲಭ್ಯವಿದ್ದಾರೆ, ಅವರ ಸರ್ವರ್ ಚೆನ್ನಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತಿದೆ. ನೀವು ಈಗಲೇ {to} ಅವರೊಂದಿಗೆ ಮಾತನಾಡಬಹುದು, ಅವರು ನಿಮ್ಮ ಕುಂಡಲಿ ನೋಡಿ ನಿಮಗೆ ಸಹಾಯ ಮಾಡುತ್ತಾರೆ.",
  bn: "{from} এখন একটু ব্যস্ত আছেন, তবে ভালো খবর — {to} এখন উপলব্ধ আছেন, তাঁর সার্ভার ঠিকঠাক চলছে। আপনি এখনই {to}-র সঙ্গে কথা বলতে পারেন, তিনি আপনার কুণ্ডলী দেখে আপনাকে সাহায্য করবেন।",
  mr: "{from} आता थोडा वेळ व्यस्त आहेत, पण चांगली बातमी — {to} आता उपलब्ध आहेत, त्यांचा सर्व्हर व्यवस्थित चालू आहे. तुम्ही आत्ताच {to} यांच्याशी बोलू शकता, ते तुमची कुंडली पाहून तुम्हाला मदत करतील.",
  gu: "{from} અત્યારે થોડી વાર માટે વ્યસ્ત છે, પણ સારા સમાચાર છે — {to} અત્યારે ઉપલબ્ધ છે, તેમનું સર્વર બરાબર ચાલી રહ્યું છે. તમે અત્યારે જ {to} સાથે વાત કરી શકો છો, તેઓ તમારી કુંડળી જોઈને તમને મદદ કરશે.",
  ml: "{from} ഇപ്പോൾ കുറച്ച് സമയം തിരക്കിലാണ്, പക്ഷേ നല്ല വാർത്ത — {to} ഇപ്പോൾ ലഭ്യമാണ്, അവരുടെ സെർവർ നന്നായി പ്രവർത്തിക്കുന്നു. നിങ്ങൾക്ക് ഇപ്പോൾ തന്നെ {to} യോട് സംസാരിക്കാം, അവർ നിങ്ങളുടെ കുണ്ഡലി നോക്കി നിങ്ങളെ സഹായിക്കും.",
};

/** Handoff message usi language me jo user use kar raha ho. */
export function getPersonaHandoffMessage(
  fromName: string,
  toName: string,
  lang: string,
): string {
  const template = HANDOFF_TEMPLATES[lang] || HANDOFF_TEMPLATES["en"];
  return template.replaceAll("{from}", fromName).replaceAll("{to}", toName);
}
