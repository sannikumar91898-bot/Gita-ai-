// i18n.ts

export type Lang = "en" | "hi" | "hinglish" | "te" | "ta" | "kn" | "bn" | "mr" | "gu" | "ml";

// Language naam hamesha apni lipi (native) + English (label) me fixed — page ki bhasha ke saath translate kabhi nahi, taaki galti se badli bhasha wapas badli ja sake.
export const LANGUAGES: { code: Lang; label: string; native: string }[] = [
  { code: "hi", label: "Hindi", native: "हिन्दी" },
  { code: "hinglish", label: "Hinglish", native: "Hinglish" },
  { code: "en", label: "English", native: "English" },
  { code: "te", label: "Telugu", native: "తెలుగు" },
  { code: "ta", label: "Tamil", native: "தமிழ்" },
  { code: "kn", label: "Kannada", native: "ಕನ್ನಡ" },
  { code: "bn", label: "Bengali", native: "বাংলা" },
  { code: "mr", label: "Marathi", native: "मराठी" },
  { code: "gu", label: "Gujarati", native: "ગુજરાતી" },
  { code: "ml", label: "Malayalam", native: "മലയാളം" },
];

type Dict = Record<string, string>;

const en: Dict = {
  appName: "GitaTalk", // Brand naam hamesha English
  // ... (Purane words same rahenge)
  enterDetails: "Enter Your Details",
  chooseLanguage: "Choose your language",
  heyThere: "Hey there!",
  yourName: "What is your name?",
  yourGender: "What is your gender?",
  birthDate: "Enter your birth date",
  birthTime: "Enter your birth time",
  unknownTime: "Don't know my exact time of birth",
  birthPlace: "Where were you born?",
  searchPlace: "Search city...",
  consent: "I consent to storing my birth details securely to generate my personal kundli.",
  startChat: "Start chat with Astrologer",
  next: "Next",
  chatPlaceholder: "Ask your question...",
  login: "Login",
  createAccount: "Create Account",
  // ... (Baaki purane words same rahenge)
};

const hi: Dict = {
  appName: "GitaTalk", // Brand naam hamesha English
  // ... (Purane words)
  enterDetails: "अपनी जानकारी दर्ज करें",
  chooseLanguage: "अपनी भाषा चुनें",
  heyThere: "नमस्ते!",
  yourName: "आपका नाम क्या है?",
  yourGender: "आपका लिंग क्या है?",
  birthDate: "अपनी जन्म तिथि दर्ज करें",
  birthTime: "अपना जन्म समय दर्ज करें",
  unknownTime: "मुझे अपना सही जन्म समय नहीं पता",
  birthPlace: "आपका जन्म कहाँ हुआ था?",
  searchPlace: "शहर खोजें...",
  consent: "मैं अपनी कुंडली बनाने के लिए अपनी जानकारी सुरक्षित रूप से सहेजने की सहमति देता हूँ।",
  startChat: "ज्योतिषी से चैट शुरू करें",
  next: "आगे बढ़ें",
  chatPlaceholder: "अपना सवाल पूछें...",
  login: "लॉगिन",
  createAccount: "अकाउंट बनाएँ",
  // ... (Baaki purane words)
};

const hinglish: Dict = {
  appName: "GitaTalk", // Brand naam hamesha English
  // ... (Purane words)
  enterDetails: "Apni Details Enter Karein",
  chooseLanguage: "Apni language chunein",
  heyThere: "Namaste!",
  yourName: "Aapka naam kya hai?",
  yourGender: "Aapka gender kya hai?",
  birthDate: "Apni birth date daalein",
  birthTime: "Apna birth time daalein",
  unknownTime: "Mujhe apna exact birth time nahi pata",
  birthPlace: "Aapka janm kahan hua tha?",
  searchPlace: "City search karein...",
  consent: "Main apni kundli banane ke liye details save karne ki consent deta hoon.",
  startChat: "Astrologer se chat shuru karein",
  next: "Aage Badhein",
  chatPlaceholder: "Apna sawaal poochhein...",
  login: "Login",
  createAccount: "Create Account",
  // ... (Baaki purane words)
};

// Baaki 7 languages (te, ta, kn, bn, mr, gu, ml) ke liye English fallback use hoga.
const te: Dict = { appName: "GitaTalk", tagline: "మీ వ్యక్తిగత AI జ్యోతిష్యుడు", navHome: "హోమ్", navChat: "చాట్", next: "తదుపరి", login: "లాగిన్", createAccount: "ఖాతా సృష్టించండి" };
const ta: Dict = { appName: "GitaTalk", tagline: "உங்கள் தனிப்பட்ட AI ஜோதிடர்", navHome: "முகப்பு", navChat: "அரட்டை", next: "அடுத்து", login: "உள்நுழைக", createAccount: "கணக்கை உருவாக்கு" };
const kn: Dict = { appName: "GitaTalk", tagline: "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ AI ಜ್ಯೋತಿಷಿ", navHome: "ಮುಖಪುಟ", navChat: "ಚಾಟ್", next: "ಮುಂದೆ", login: "ಲಾಗಿನ್", createAccount: "ಖಾತೆ ರಚಿಸಿ" };
const bn: Dict = { appName: "GitaTalk", tagline: "আপনার ব্যক্তিগত AI জ্যোতিষী", navHome: "হোম", navChat: "চ্যাট", next: "পরবর্তী", login: "লগইন", createAccount: "অ্যাকাউন্ট তৈরি করুন" };
const mr: Dict = {
  appName: "GitaTalk",
  tagline: "तुमचा वैयक्तिक AI ज्योतिषी",
  navHome: "होम",
  navChat: "चॅट",
  enterDetails: "तुमची माहिती भरा",
  chooseLanguage: "तुमची भाषा निवडा",
  heyThere: "नमस्कार!",
  yourName: "तुमचं नाव काय आहे?",
  yourGender: "तुमचं लिंग काय आहे?",
  birthDate: "तुमची जन्मतारीख भरा",
  birthTime: "तुमची जन्मवेळ भरा",
  unknownTime: "मला माझी नेमकी जन्मवेळ माहित नाही",
  birthPlace: "तुमचा जन्म कुठे झाला?",
  searchPlace: "शहर शोधा...",
  consent: "माझी कुंडली तयार करण्यासाठी माझी माहिती सुरक्षितपणे जतन करण्यास मी संमती देतो/देते.",
  startChat: "ज्योतिषाशी चॅट सुरू करा",
  next: "पुढे",
  chatPlaceholder: "तुमचा प्रश्न विचारा...",
  login: "लॉगिन",
  createAccount: "खाते तयार करा",
};
const gu: Dict = { appName: "GitaTalk", tagline: "તમારા અંગત AI જ્યોતિષી", navHome: "હોમ", navChat: "ચેટ", next: "આગળ", login: "લોગિન", createAccount: "એકાઉન્ટ બનાવો" };
const ml: Dict = { appName: "GitaTalk", tagline: "നിങ്ങളുടെ വ്യക്തിഗത AI ജ്യോതിഷി", navHome: "ഹോം", navChat: "ചാറ്റ്", next: "അടുത്തത്", login: "ലോഗിൻ", createAccount: "അക്കൗണ്ട് ഉണ്ടാക്കൂ" };

export const DICTS: Record<Lang, Dict> = { en, hi, hinglish, te, ta, kn, bn, mr, gu, ml };

export function translate(lang: Lang, key: string): string {
  // Agar nayi bhasha me word nahi hai, toh English fallback use hoga
  return DICTS[lang]?.[key] ?? DICTS.en[key] ?? key;
}
