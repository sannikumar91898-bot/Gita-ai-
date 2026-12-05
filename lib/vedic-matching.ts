// lib/vedic-matching.ts
// 🔥 Production Vedic Ashtakoota & Manglik Engine — audit-passed + Venus + Moon precision

import {
  AstroTime,
  Body,
  GeoVector,
  RotateVector,
  Rotation_EQD_ECT,
  SiderealTime,
  EclipticGeoMoon,
} from "astronomy-engine";

// ============================================================
// 1. CONSTANTS & TABLES
// ============================================================

const RASHIS = [
  "Mesha", "Vrishabha", "Mithuna", "Karka", "Simha", "Kanya",
  "Tula", "Vrishchika", "Dhanu", "Makara", "Kumbha", "Meena",
] as const;

const RASHIS_HI = [
  "मेष", "वृषभ", "मिथुन", "कर्क", "सिंह", "कन्या",
  "तुला", "वृश्चिक", "धनु", "मकर", "कुंभ", "मीन",
] as const;

const RASHI_LORDS = [
  "Mars", "Venus", "Mercury", "Moon", "Sun", "Mercury",
  "Venus", "Mars", "Jupiter", "Saturn", "Saturn", "Jupiter",
] as const;

const NAKSHATRAS = [
  "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra",
  "Punarvasu", "Pushya", "Ashlesha", "Magha", "Purva Phalguni",
  "Uttara Phalguni", "Hasta", "Chitra", "Swati", "Vishakha",
  "Anuradha", "Jyeshtha", "Mula", "Purva Ashadha", "Uttara Ashadha",
  "Shravana", "Dhanishta", "Shatabhisha", "Purva Bhadrapada",
  "Uttara Bhadrapada", "Revati",
] as const;

const NAKSHATRAS_HI = [
  "अश्विनी", "भरणी", "कृत्तिका", "रोहिणी", "मृगशिरा", "आर्द्रा",
  "पुनर्वसु", "पुष्य", "आश्लेषा", "मघा", "पूर्वा फाल्गुनी",
  "उत्तरा फाल्गुनी", "हस्त", "चित्रा", "स्वाति", "विशाखा",
  "अनुराधा", "ज्येष्ठा", "मूल", "पूर्वाषाढ़ा", "उत्तराषाढ़ा",
  "श्रवण", "धनिष्ठा", "शतभिषा", "पूर्वा भाद्रपद",
  "उत्तरा भाद्रपद", "रेवती",
] as const;

const VARNA_TABLE: Record<string, number> = {
  Karka: 1, Vrishchika: 1, Meena: 1,
  Mesha: 2, Simha: 2, Dhanu: 2,
  Vrishabha: 3, Kanya: 3, Makara: 3,
  Mithuna: 4, Tula: 4, Kumbha: 4,
};

const VASHYA_GROUPS: Record<string, string> = {
  Mesha: "Chatushpada", Vrishabha: "Chatushpada",
  Dhanu: "Chatushpada", Makara: "Chatushpada",
  Mithuna: "Manava", Kanya: "Manava", Tula: "Manava", Kumbha: "Manava",
  Karka: "Jalachara", Meena: "Jalachara",
  Simha: "Vanachara",
  Vrishchika: "Keeta",
};

const VASHYA_MATRIX: Record<string, Record<string, number>> = {
  Chatushpada: { Chatushpada: 2, Manava: 1, Jalachara: 1, Vanachara: 0, Keeta: 0.5 },
  Manava:      { Chatushpada: 1, Manava: 2, Jalachara: 2, Vanachara: 0, Keeta: 1 },
  Jalachara:   { Chatushpada: 1, Manava: 2, Jalachara: 2, Vanachara: 1, Keeta: 0.5 },
  Vanachara:   { Chatushpada: 0, Manava: 0, Jalachara: 1, Vanachara: 2, Keeta: 0.5 },
  Keeta:       { Chatushpada: 0.5, Manava: 1, Jalachara: 0.5, Vanachara: 0.5, Keeta: 2 },
};

const YONI_TABLE = [
  "Horse", "Elephant", "Sheep", "Serpent", "Serpent", "Dog",
  "Cat", "Sheep", "Cat", "Rat", "Rat", "Cow", "Buffalo", "Tiger",
  "Buffalo", "Tiger", "Deer", "Deer", "Dog", "Monkey", "Mongoose",
  "Monkey", "Lion", "Horse", "Lion", "Cow", "Elephant",
];

const YONI_ENEMIES: Record<string, string> = {
  Horse: "Buffalo", Buffalo: "Horse",
  Elephant: "Lion", Lion: "Elephant",
  Sheep: "Monkey", Monkey: "Sheep",
  Serpent: "Mongoose", Mongoose: "Serpent",
  Dog: "Deer", Deer: "Dog",
  Cat: "Rat", Rat: "Cat",
  Cow: "Tiger", Tiger: "Cow",
};

const GANA_TABLE = [
  "Deva", "Manushya", "Rakshasa", "Manushya", "Deva", "Manushya",
  "Deva", "Deva", "Rakshasa", "Rakshasa", "Manushya", "Manushya",
  "Deva", "Rakshasa", "Deva", "Rakshasa", "Deva", "Rakshasa",
  "Rakshasa", "Manushya", "Manushya", "Deva", "Rakshasa",
  "Rakshasa", "Manushya", "Manushya", "Deva",
];

const NADI_TABLE = [
  1, 2, 3, 3, 2, 1, 1, 2, 3,
  3, 2, 1, 1, 2, 3, 3, 2, 1,
  1, 2, 3, 3, 2, 1, 1, 2, 3,
];

const FRIENDS: Record<string, string[]> = {
  Sun: ["Moon", "Mars", "Jupiter"],
  Moon: ["Sun", "Mercury"],
  Mars: ["Sun", "Moon", "Jupiter"],
  Mercury: ["Sun", "Venus"],
  Jupiter: ["Sun", "Moon", "Mars"],
  Venus: ["Mercury", "Saturn"],
  Saturn: ["Mercury", "Venus"],
};

const PLANET_ENEMIES: Record<string, string[]> = {
  Sun: ["Venus", "Saturn"],
  Moon: [],
  Mars: ["Mercury"],
  Mercury: ["Moon"],
  Jupiter: ["Mercury", "Venus"],
  Venus: ["Sun", "Moon"],
  Saturn: ["Sun", "Moon", "Mars"],
};

const MARS_OWN_SIGNS = ["Mesha", "Vrishchika", "Makara"];
const MANGLIK_HOUSES = [1, 4, 7, 8, 12];

// ============================================================
// 2. ASTRONOMY UTILITIES
// ============================================================

function getJulianDay(date: Date): number {
  return date.getTime() / 86400000 + 2440587.5;
}

// Lahiri (Chitrapaksha) ayanamsa — Julian-day based (\~1900–2100 valid)
function getAyanamsa(date: Date): number {
  const jd = getJulianDay(date);
  const years = (jd - 2451545.0) / 365.25;
  return 23.85305 + years * 0.013969;
}

function getObliquityRad(date: Date): number {
  const jd = getJulianDay(date);
  const T = (jd - 2451545.0) / 36525;
  const epsDeg =
    23.4392911111 -
    (46.815 * T + 0.00059 * T * T - 0.001813 * T * T * T) / 3600;
  return (epsDeg * Math.PI) / 180;
}

// Tropical (of-date) ecliptic longitude in degrees
function getTropicalLongitude(planet: Body, date: Date): number {
  // Moon: use dedicated high-accuracy function
  if (planet === Body.Moon) {
    const time = new AstroTime(date); // 🔥 FIXED HERE
    const moon = EclipticGeoMoon(time);
    return (moon.lon + 360) % 360;
  }

  const time = new AstroTime(date); // 🔥 FIXED HERE
  const vec = GeoVector(planet, time, true);
  const rot = Rotation_EQD_ECT(time);
  const ecl = RotateVector(rot, vec);
  const lon = (Math.atan2(ecl.y, ecl.x) * 180) / Math.PI;
  return (lon + 360) % 360;
}

// Sidereal (Lahiri) longitude in degrees
function getSiderealLongitude(planet: Body, date: Date): number {
  const tropical = getTropicalLongitude(planet, date);
  return (tropical - getAyanamsa(date) + 360) % 360;
}

// Sidereal Ascendant (Lagna)
function getAscendant(date: Date, lat: number, lon: number): number {
  const time = new AstroTime(date); // 🔥 FIXED HERE
  const gastHours = SiderealTime(time);
  let lstHours = gastHours + lon / 15;
  lstHours = ((lstHours % 24) + 24) % 24;

  const ramc = ((lstHours * 15) * Math.PI) / 180;
  const eps = getObliquityRad(date);
  const phi = (lat * Math.PI) / 180;

  const y = Math.cos(ramc);
  const x = -(Math.sin(ramc) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps));

  let ascTrop = (Math.atan2(y, x) * 180) / Math.PI;
  ascTrop = (ascTrop + 360) % 360;

  return (ascTrop - getAyanamsa(date) + 360) % 360;
}

// Retrograde check — 24h later longitude compare
function isRetrograde(planet: Body, date: Date): boolean {
  const lon1 = getTropicalLongitude(planet, date);
  const lon2 = getTropicalLongitude(
    planet,
    new Date(date.getTime() + 86400000),
  );
  let diff = lon2 - lon1;
  if (diff > 180) diff -= 360;
  if (diff < -180) diff += 360;
  return diff < 0;
}

const getRashiIndex = (lon: number) => Math.floor(lon / 30);
const getNakshatraIndex = (lon: number) => Math.floor(lon / (360 / 27));
const getPada = (lon: number) =>
  Math.floor((lon % (360 / 27)) / (360 / 108)) + 1;
const getDegreeInRashi = (lon: number) => lon % 30;

// ============================================================
// 3. MANGLIK ANALYSIS
// ============================================================

interface ManglikAnalysis {
  present: boolean;
  cancelled: boolean;
  reason: string;
  fromLagna: boolean;
  fromMoon: boolean;
  fromVenus: boolean;
  lagnaHouse: number;
  moonHouse: number;
  venusHouse: number;
  marsSign: string;
}

// ---------- Dosha reason text (SANNI rule, 2026-12-05) ----------
// Dosha "reason" lines used to be hardcoded Hindi ("गुरु की शुभ दृष्टि
// मंगल पर है") on every locale — they are shown on the result screen,
// so they must be in the language the user chose. Unknown languages
// fall back to English, never Hindi. {sign}/{lord}/{n} placeholders
// stay in English (technical terms).
type ReasonTxt = {
  cancelOwn: string;
  cancelJupiter: string;
  cancelRetro: string;
  cancelled: string;
  fromLagna: string;
  fromMoon: string;
  fromVenus: string;
  join: string;
  marsPrefix: string;
  bhakootSameLord: string;
  bhakootFriends: string;
  bhakootActive: string;
  manglikBoth: string;
  manglikBoy: string;
  manglikGirl: string;
  nadiCancelled: string;
  nadiPresent: string;
  meaning: Record<string, string>;
};

const REASON_TXT: Record<string, ReasonTxt> = {
  hi: {
    cancelOwn: "मंगल {sign} राशि (स्वराशि/उच्च) में है",
    cancelJupiter: "गुरु की शुभ दृष्टि मंगल पर है",
    cancelRetro: "मंगल वक्री होने से दोष में कमी",
    cancelled: "दोष भंग — {list}",
    fromLagna: "लग्न से {n}वें भाव में",
    fromMoon: "चंद्र से {n}वें भाव में",
    fromVenus: "शुक्र से {n}वें भाव में",
    join: " व ",
    marsPrefix: "मंगल ",
    bhakootSameLord: "दोनों राशि स्वामी {lord} हैं — भकूट दोष भंग",
    bhakootFriends: "{lord1} व {lord2} परस्पर मित्र — भकूट दोष भंग",
    bhakootActive: "राशि स्थिति {a}–{b} — भकूट दोष सक्रिय",
    manglikBoth: "दोनों मांगलिक हैं — परस्पर दोष भंग (शास्त्र सम्मत)",
    manglikBoy: "वर — {reason}",
    manglikGirl: "वधू — {reason}",
    nadiCancelled: "Nadi समान लेकिन भिन्न राशि के कारण दोष भंग",
    nadiPresent: "Nadi दोष — दोनों की नाड़ी समान",
    meaning: {
      Varna: "वर्ण मिलान — सामाजिक सामंजस्य",
      Vashya: "वश्य मिलान — नियंत्रण संतुलन",
      Tara: "तारा मिलान — भाग्य सामंजस्य",
      Yoni: "योनि मिलान — शारीरिक लय",
      "Graha Maitri": "ग्रह मैत्री — मानसिक सामंजस्य",
      Gana: "गण मिलान — स्वभाव तालमेल",
      Bhakoot: "भकूट — भावनात्मक स्थिरता",
      Nadi: "नाड़ी — संतान व स्वास्थ्य",
    },
  },
  hinglish: {
    cancelOwn: "Mangal {sign} rashi (swarashi/uchch) me hai",
    cancelJupiter: "Guru ki shubh drishti Mangal par hai",
    cancelRetro: "Mangal vakri hone se dosh me kami",
    cancelled: "Dosh bhang — {list}",
    fromLagna: "Lagna se {n}th house me",
    fromMoon: "Chandra se {n}th house me",
    fromVenus: "Shukra se {n}th house me",
    join: " aur ",
    marsPrefix: "Mangal ",
    bhakootSameLord: "Dono rashi swami {lord} hain — Bhakoot dosh bhang",
    bhakootFriends: "{lord1} aur {lord2} paraspar mitra — Bhakoot dosh bhang",
    bhakootActive: "Rashi sthiti {a}–{b} — Bhakoot dosh active",
    manglikBoth: "Dono Manglik hain — paraspar dosh bhang (shastra sammat)",
    manglikBoy: "Boy — {reason}",
    manglikGirl: "Girl — {reason}",
    nadiCancelled: "Nadi same lekin alag rashi ke kaaran dosh bhang",
    nadiPresent: "Nadi dosh — dono ki nadi same",
    meaning: {
      Varna: "Varna match — social harmony",
      Vashya: "Vashya match — balance of control",
      Tara: "Tara match — harmony of fortune",
      Yoni: "Yoni match — physical rhythm",
      "Graha Maitri": "Graha Maitri — mental harmony",
      Gana: "Gana match — matching nature",
      Bhakoot: "Bhakoot — emotional stability",
      Nadi: "Nadi — children and health",
    },
  },
  en: {
    cancelOwn: "Mars is in {sign} (own sign / exalted)",
    cancelJupiter: "Jupiter's benefic aspect is on Mars",
    cancelRetro: "Mars being retrograde reduces the dosha",
    cancelled: "Dosha cancelled — {list}",
    fromLagna: "from Lagna in the {n}th house",
    fromMoon: "from the Moon in the {n}th house",
    fromVenus: "from Venus in the {n}th house",
    join: " and ",
    marsPrefix: "Mars ",
    bhakootSameLord: "Both rashi lords are {lord} — Bhakoot dosha is cancelled",
    bhakootFriends: "{lord1} and {lord2} are mutual friends — Bhakoot dosha is cancelled",
    bhakootActive: "Rashi positions {a}–{b} — Bhakoot dosha is active",
    manglikBoth: "Both are Manglik — the dosha cancels mutually (as per scripture)",
    manglikBoy: "Boy — {reason}",
    manglikGirl: "Girl — {reason}",
    nadiCancelled: "Nadi is the same but the dosha is cancelled because the rashis are different",
    nadiPresent: "Nadi dosha — both have the same Nadi",
    meaning: {
      Varna: "Varna match — social harmony",
      Vashya: "Vashya match — balance of control",
      Tara: "Tara match — harmony of fortune",
      Yoni: "Yoni match — physical rhythm",
      "Graha Maitri": "Graha Maitri — mental harmony",
      Gana: "Gana match — matching nature",
      Bhakoot: "Bhakoot — emotional stability",
      Nadi: "Nadi — children and health",
    },
  },
  te: {
    cancelOwn: "Mars {sign} లో ఉంది (own sign / exalted)",
    cancelJupiter: "Jupiter యొక్క శుభ దృష్టి Mars పై ఉంది",
    cancelRetro: "Mars వక్రగతిలో ఉండటం dosha ను తగ్గిస్తుంది",
    cancelled: "Dosha రద్దు అయింది — {list}",
    fromLagna: "Lagna నుండి {n}వ ఇంట్లో",
    fromMoon: "చంద్రుడి నుండి {n}వ ఇంట్లో",
    fromVenus: "Venus నుండి {n}వ ఇంట్లో",
    join: " మరియు ",
    marsPrefix: "Mars ",
    bhakootSameLord: "రెండు రాశుల అధిపతులు {lord} — Bhakoot dosha రద్దు అయింది",
    bhakootFriends: "{lord1}, {lord2} పరస్పర స్నేహితులు — Bhakoot dosha రద్దు అయింది",
    bhakootActive: "రాశి స్థానాలు {a}–{b} — Bhakoot dosha క్రియాశీలంగా ఉంది",
    manglikBoth: "ఇద్దరూ Manglik — dosha పరస్పరం రద్దు అవుతుంది (as per scripture)",
    manglikBoy: "Boy — {reason}",
    manglikGirl: "Girl — {reason}",
    nadiCancelled: "Nadi ఒకటే అయినా రాశులు వేరు కాబట్టి dosha రద్దు అయింది",
    nadiPresent: "Nadi dosha — ఇద్దరికీ ఒకే Nadi ఉంది",
    meaning: {
      Varna: "Varna match — సామాజిక సామరస్యం",
      Vashya: "Vashya match — నియంత్రణ సమతుల్యత",
      Tara: "Tara match — అదృష్ట సామరస్యం",
      Yoni: "Yoni match — శారీరక లయ",
      "Graha Maitri": "Graha Maitri — మానసిక సామరస్యం",
      Gana: "Gana match — కలిసే స్వభావం",
      Bhakoot: "Bhakoot — భావోద్వేగ స్థిరత్వం",
      Nadi: "Nadi — పిల్లలు, ఆరోగ్యం",
    },
  },
  ta: {
    cancelOwn: "Mars {sign} இல் உள்ளது (own sign / exalted)",
    cancelJupiter: "Jupiter இன் நல்ல பார்வை Mars மீது உள்ளது",
    cancelRetro: "Mars வக்கிரமாக இருப்பது dosha வை குறைக்கிறது",
    cancelled: "Dosha நீங்கியது — {list}",
    fromLagna: "Lagna வில் இருந்து {n}ஆம் வீட்டில்",
    fromMoon: "சந்திரனில் இருந்து {n}ஆம் வீட்டில்",
    fromVenus: "Venus இல் இருந்து {n}ஆம் வீட்டில்",
    join: " மற்றும் ",
    marsPrefix: "Mars ",
    bhakootSameLord: "இரு ராசிகளின் அதிபதிகளும் {lord} — Bhakoot dosha நீங்கியது",
    bhakootFriends: "{lord1}, {lord2} பரஸ்பர நண்பர்கள் — Bhakoot dosha நீங்கியது",
    bhakootActive: "ராசி நிலைகள் {a}–{b} — Bhakoot dosha செயலில் உள்ளது",
    manglikBoth: "இருவரும் Manglik — dosha பரஸ்பரம் நீங்குகிறது (as per scripture)",
    manglikBoy: "Boy — {reason}",
    manglikGirl: "Girl — {reason}",
    nadiCancelled: "Nadi ஒன்றாக இருந்தாலும் ராசிகள் வேறு என்பதால் dosha நீங்கியது",
    nadiPresent: "Nadi dosha — இருவருக்கும் ஒரே Nadi உள்ளது",
    meaning: {
      Varna: "Varna match — சமூக இணக்கம்",
      Vashya: "Vashya match — கட்டுப்பாட்டு சமநிலை",
      Tara: "Tara match — அதிர்ஷ்ட இணக்கம்",
      Yoni: "Yoni match — உடல் தாளம்",
      "Graha Maitri": "Graha Maitri — மன இணக்கம்",
      Gana: "Gana match — பொருந்தும் இயல்பு",
      Bhakoot: "Bhakoot — உணர்வு நிலைத்தன்மை",
      Nadi: "Nadi — குழந்தைகள், ஆரோக்கியம்",
    },
  },
  kn: {
    cancelOwn: "Mars {sign} ನಲ್ಲಿದೆ (own sign / exalted)",
    cancelJupiter: "Jupiter ನ ಶುಭ ದೃಷ್ಟಿ Mars ಮೇಲೆ ಇದೆ",
    cancelRetro: "Mars ವಕ್ರವಾಗಿರುವುದು dosha ವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ",
    cancelled: "Dosha ರದ್ದಾಗಿದೆ — {list}",
    fromLagna: "Lagna ದಿಂದ {n}ನೇ ಮನೆಯಲ್ಲಿ",
    fromMoon: "ಚಂದ್ರನಿಂದ {n}ನೇ ಮನೆಯಲ್ಲಿ",
    fromVenus: "Venus ನಿಂದ {n}ನೇ ಮನೆಯಲ್ಲಿ",
    join: " ಮತ್ತು ",
    marsPrefix: "Mars ",
    bhakootSameLord: "ಎರಡೂ ರಾಶಿಗಳ ಅಧಿಪತಿಗಳು {lord} — Bhakoot dosha ರದ್ದಾಗಿದೆ",
    bhakootFriends: "{lord1}, {lord2} ಪರಸ್ಪರ ಸ್ನೇಹಿತರು — Bhakoot dosha ರದ್ದಾಗಿದೆ",
    bhakootActive: "ರಾಶಿ ಸ್ಥಾನಗಳು {a}–{b} — Bhakoot dosha ಸಕ್ರಿಯವಾಗಿದೆ",
    manglikBoth: "ಇಬ್ಬರೂ Manglik — dosha ಪರಸ್ಪರ ರದ್ದಾಗುತ್ತದೆ (as per scripture)",
    manglikBoy: "Boy — {reason}",
    manglikGirl: "Girl — {reason}",
    nadiCancelled: "Nadi ಒಂದೇ ಆದರೂ ರಾಶಿಗಳು ಬೇರೆ ಇರುವುದರಿಂದ dosha ರದ್ದಾಗಿದೆ",
    nadiPresent: "Nadi dosha — ಇಬ್ಬರಿಗೂ ಒಂದೇ Nadi ಇದೆ",
    meaning: {
      Varna: "Varna match — ಸಾಮಾಜಿಕ ಸಾಮರಸ್ಯ",
      Vashya: "Vashya match — ನಿಯಂತ್ರಣ ಸಮತೋಲನ",
      Tara: "Tara match — ಅದೃಷ್ಟ ಸಾಮರಸ್ಯ",
      Yoni: "Yoni match — ದೈಹಿಕ ಲಯ",
      "Graha Maitri": "Graha Maitri — ಮಾನಸಿಕ ಸಾಮರಸ್ಯ",
      Gana: "Gana match — ಹೊಂದುವ ಸ್ವಭಾವ",
      Bhakoot: "Bhakoot — ಭಾವನಾತ್ಮಕ ಸ್ಥಿರತೆ",
      Nadi: "Nadi — ಮಕ್ಕಳು, ಆರೋಗ್ಯ",
    },
  },
  bn: {
    cancelOwn: "Mars {sign}-এ আছে (own sign / exalted)",
    cancelJupiter: "Jupiter-এর শুভ দৃষ্টি Mars-এর উপর আছে",
    cancelRetro: "Mars বক্রী থাকায় dosha কমে যায়",
    cancelled: "Dosha বাতিল হয়েছে — {list}",
    fromLagna: "Lagna থেকে {n}তম ঘরে",
    fromMoon: "চাঁদ থেকে {n}তম ঘরে",
    fromVenus: "Venus থেকে {n}তম ঘরে",
    join: " ও ",
    marsPrefix: "Mars ",
    bhakootSameLord: "দুই রাশির অধিপতিই {lord} — Bhakoot dosha বাতিল হয়েছে",
    bhakootFriends: "{lord1} ও {lord2} পারস্পরিক বন্ধু — Bhakoot dosha বাতিল হয়েছে",
    bhakootActive: "রাশির অবস্থান {a}–{b} — Bhakoot dosha সক্রিয় আছে",
    manglikBoth: "দুজনেই Manglik — dosha পারস্পরিকভাবে বাতিল হয় (as per scripture)",
    manglikBoy: "Boy — {reason}",
    manglikGirl: "Girl — {reason}",
    nadiCancelled: "Nadi এক হলেও রাশি আলাদা হওয়ায় dosha বাতিল হয়েছে",
    nadiPresent: "Nadi dosha — দুজনেরই একই Nadi আছে",
    meaning: {
      Varna: "Varna match — সামাজিক সামঞ্জস্য",
      Vashya: "Vashya match — নিয়ন্ত্রণের ভারসাম্য",
      Tara: "Tara match — ভাগ্যের সামঞ্জস্য",
      Yoni: "Yoni match — শারীরিক ছন্দ",
      "Graha Maitri": "Graha Maitri — মানসিক সামঞ্জস্য",
      Gana: "Gana match — মানানসই স্বভাব",
      Bhakoot: "Bhakoot — মানসিক স্থিতি",
      Nadi: "Nadi — সন্তান ও স্বাস্থ্য",
    },
  },
  mr: {
    cancelOwn: "Mars {sign} मध्ये आहे (own sign / exalted)",
    cancelJupiter: "Jupiter ची शुभ दृष्टी Mars वर आहे",
    cancelRetro: "Mars वक्री असल्याने dosha कमी होतो",
    cancelled: "Dosha रद्द झाला — {list}",
    fromLagna: "Lagna पासून {n}व्या घरात",
    fromMoon: "चंद्रापासून {n}व्या घरात",
    fromVenus: "Venus पासून {n}व्या घरात",
    join: " आणि ",
    marsPrefix: "Mars ",
    bhakootSameLord: "दोन्ही राशींचे स्वामी {lord} आहेत — Bhakoot dosha रद्द झाला",
    bhakootFriends: "{lord1} आणि {lord2} परस्पर मित्र आहेत — Bhakoot dosha रद्द झाला",
    bhakootActive: "राशींची स्थाने {a}–{b} — Bhakoot dosha सक्रिय आहे",
    manglikBoth: "दोघेही Manglik आहेत — dosha परस्पर रद्द होतो (as per scripture)",
    manglikBoy: "Boy — {reason}",
    manglikGirl: "Girl — {reason}",
    nadiCancelled: "Nadi एकच असली तरी राशी वेगळ्या असल्याने dosha रद्द झाला",
    nadiPresent: "Nadi dosha — दोघांचीही एकच Nadi आहे",
    meaning: {
      Varna: "Varna match — सामाजिक सुसंवाद",
      Vashya: "Vashya match — नियंत्रणाचा समतोल",
      Tara: "Tara match — नशिबाचा सुसंवाद",
      Yoni: "Yoni match — शारीरिक लय",
      "Graha Maitri": "Graha Maitri — मानसिक सुसंवाद",
      Gana: "Gana match — जुळणारा स्वभाव",
      Bhakoot: "Bhakoot — भावनिक स्थिरता",
      Nadi: "Nadi — मुले, आरोग्य",
    },
  },
  gu: {
    cancelOwn: "Mars {sign} માં છે (own sign / exalted)",
    cancelJupiter: "Jupiter ની શુભ દૃષ્ટિ Mars પર છે",
    cancelRetro: "Mars વક્રી હોવાથી dosha ઓછો થાય છે",
    cancelled: "Dosha રદ થયો — {list}",
    fromLagna: "Lagna થી {n}મા ઘરમાં",
    fromMoon: "ચંદ્રથી {n}મા ઘરમાં",
    fromVenus: "Venus થી {n}મા ઘરમાં",
    join: " અને ",
    marsPrefix: "Mars ",
    bhakootSameLord: "બંને રાશિના સ્વામી {lord} છે — Bhakoot dosha રદ થયો",
    bhakootFriends: "{lord1} અને {lord2} પરસ્પર મિત્રો છે — Bhakoot dosha રદ થયો",
    bhakootActive: "રાશિની સ્થિતિ {a}–{b} — Bhakoot dosha સક્રિય છે",
    manglikBoth: "બંને Manglik છે — dosha પરસ્પર રદ થાય છે (as per scripture)",
    manglikBoy: "Boy — {reason}",
    manglikGirl: "Girl — {reason}",
    nadiCancelled: "Nadi એક જ છે પણ રાશિ અલગ હોવાથી dosha રદ થયો",
    nadiPresent: "Nadi dosha — બંનેની એક જ Nadi છે",
    meaning: {
      Varna: "Varna match — સામાજિક સુમેળ",
      Vashya: "Vashya match — નિયંત્રણનું સંતુલન",
      Tara: "Tara match — નસીબનો સુમેળ",
      Yoni: "Yoni match — શારીરિક લય",
      "Graha Maitri": "Graha Maitri — માનસિક સુમેળ",
      Gana: "Gana match — મળતો સ્વભાવ",
      Bhakoot: "Bhakoot — ભાવનાત્મક સ્થિરતા",
      Nadi: "Nadi — બાળકો, આરોગ્ય",
    },
  },
  ml: {
    cancelOwn: "Mars {sign} ൽ ഉണ്ട് (own sign / exalted)",
    cancelJupiter: "Jupiter ന്റെ ശുഭ ദൃഷ്ടി Mars ന് മുകളിലുണ്ട്",
    cancelRetro: "Mars വക്രിയായിരിക്കുന്നത് dosha കുറയ്ക്കുന്നു",
    cancelled: "Dosha റദ്ദ് ആയി — {list}",
    fromLagna: "Lagna യിൽ നിന്ന് {n}ആം ഭാവത്തിൽ",
    fromMoon: "ചന്ദ്രനിൽ നിന്ന് {n}ആം ഭാവത്തിൽ",
    fromVenus: "Venus ൽ നിന്ന് {n}ആം ഭാവത്തിൽ",
    join: " ഉം ",
    marsPrefix: "Mars ",
    bhakootSameLord: "രണ്ട് രാശികളുടെയും അധിപൻ {lord} ആണ് — Bhakoot dosha റദ്ദ് ആയി",
    bhakootFriends: "{lord1}, {lord2} പരസ്പര സുഹൃത്തുക്കളാണ് — Bhakoot dosha റദ്ദ് ആയി",
    bhakootActive: "രാശി സ്ഥാനങ്ങൾ {a}–{b} — Bhakoot dosha സജീവമാണ്",
    manglikBoth: "രണ്ടുപേരും Manglik ആണ് — dosha പരസ്പരം റദ്ദ് ആകുന്നു (as per scripture)",
    manglikBoy: "Boy — {reason}",
    manglikGirl: "Girl — {reason}",
    nadiCancelled: "Nadi ഒന്നാണെങ്കിലും രാശികൾ വ്യത്യസ്തമായതിനാൽ dosha റദ്ദ് ആയി",
    nadiPresent: "Nadi dosha — രണ്ടുപേർക്കും ഒരേ Nadi ആണ്",
    meaning: {
      Varna: "Varna match — സാമൂഹിക യോജിപ്പ്",
      Vashya: "Vashya match — നിയന്ത്രണത്തിന്റെ സന്തുലനം",
      Tara: "Tara match — ഭാഗ്യത്തിന്റെ യോജിപ്പ്",
      Yoni: "Yoni match — ശാരീരിക താളം",
      "Graha Maitri": "Graha Maitri — മാനസിക യോജിപ്പ്",
      Gana: "Gana match — ചേരുന്ന സ്വഭാവം",
      Bhakoot: "Bhakoot — വൈകാരിക സ്ഥിരത",
      Nadi: "Nadi — കുട്ടികൾ, ആരോഗ്യം",
    },
  },
};

function reasonTxt(lang: string): ReasonTxt {
  return REASON_TXT[lang] || REASON_TXT.en;
}

function analyzeManglik(
  marsLon: number,
  moonLon: number,
  venusLon: number,
  jupLon: number,
  marsRetro: boolean,
  lagnaLon: number | null,
  lang: string = "en",
): ManglikAnalysis {
  const marsRashi = getRashiIndex(marsLon);
  const marsSign = RASHIS[marsRashi];

  // From Lagna (primary, if available)
  let lagnaHouse = 0;
  let fromLagna = false;
  if (lagnaLon !== null) {
    lagnaHouse = ((marsRashi - getRashiIndex(lagnaLon) + 12) % 12) + 1;
    fromLagna = MANGLIK_HOUSES.includes(lagnaHouse);
  }

  // From Moon
  const moonHouse = ((marsRashi - getRashiIndex(moonLon) + 12) % 12) + 1;
  const fromMoon = MANGLIK_HOUSES.includes(moonHouse);

  // From Venus (karaka of marriage)
  const venusHouse = ((marsRashi - getRashiIndex(venusLon) + 12) % 12) + 1;
  const fromVenus = MANGLIK_HOUSES.includes(venusHouse);

  const present = fromLagna || fromMoon || fromVenus;

  // Cancellation checks
  const cancelReasons: string[] = [];
  const rt = reasonTxt(lang);
  if (present) {
    if (MARS_OWN_SIGNS.includes(marsSign)) {
      cancelReasons.push(rt.cancelOwn.replace("{sign}", marsSign));
    }
    // Jupiter's drishti: Jupiter in 1/5/7/9 from Mars
    const jupFromMars = ((getRashiIndex(jupLon) - marsRashi + 12) % 12) + 1;
    if ([1, 5, 7, 9].includes(jupFromMars)) {
      cancelReasons.push(rt.cancelJupiter);
    }
    if (marsRetro) {
      cancelReasons.push(rt.cancelRetro);
    }
  }

  const cancelled = present && cancelReasons.length > 0;

  let reason = "";
  if (present) {
    if (cancelled) {
      reason = rt.cancelled.replace("{list}", cancelReasons.join(", "));
    } else {
      const parts: string[] = [];
      if (fromLagna) parts.push(rt.fromLagna.replace("{n}", String(lagnaHouse)));
      if (fromMoon) parts.push(rt.fromMoon.replace("{n}", String(moonHouse)));
      if (fromVenus) parts.push(rt.fromVenus.replace("{n}", String(venusHouse)));
      reason = rt.marsPrefix + parts.join(rt.join);
    }
  }

  return {
    present,
    cancelled,
    reason,
    fromLagna,
    fromMoon,
    fromVenus,
    lagnaHouse,
    moonHouse,
    venusHouse,
    marsSign,
  };
}

// ============================================================
// 4. PUBLIC TYPES & MAIN ENGINE
// ============================================================

export interface BirthPlace {
  latitude: number;  // +ve = North
  longitude: number; // +ve = East
}

export function calculateVedicMatching(
  boyDate: Date,
  girlDate: Date,
  boyPlace?: BirthPlace,
  girlPlace?: BirthPlace,
  // Dosha reason/meaning lines are rendered in this language
  // (SANNI rule, 2026-12-05). Defaults to English, never Hindi.
  lang: string = "en",
) {
  const rt = reasonTxt(lang);
  // A. Planetary positions
  const boyMoonLon = getSiderealLongitude(Body.Moon, boyDate);
  const girlMoonLon = getSiderealLongitude(Body.Moon, girlDate);
  const boyMarsLon = getSiderealLongitude(Body.Mars, boyDate);
  const girlMarsLon = getSiderealLongitude(Body.Mars, girlDate);
  const boyJupLon = getSiderealLongitude(Body.Jupiter, boyDate);
  const girlJupLon = getSiderealLongitude(Body.Jupiter, girlDate);
  const boyVenusLon = getSiderealLongitude(Body.Venus, boyDate);
  const girlVenusLon = getSiderealLongitude(Body.Venus, girlDate);

  const boyMarsRetro = isRetrograde(Body.Mars, boyDate);
  const girlMarsRetro = isRetrograde(Body.Mars, girlDate);

  const boyLagnaLon = boyPlace
    ? getAscendant(boyDate, boyPlace.latitude, boyPlace.longitude)
    : null;
  const girlLagnaLon = girlPlace
    ? getAscendant(girlDate, girlPlace.latitude, girlPlace.longitude)
    : null;

  // B. Rashis & Nakshatras
  const boyRashi = getRashiIndex(boyMoonLon);
  const girlRashi = getRashiIndex(girlMoonLon);
  const boyNak = getNakshatraIndex(boyMoonLon);
  const girlNak = getNakshatraIndex(girlMoonLon);

  // C. 8 Kootas

  // 1. Varna
  const varna =
    VARNA_TABLE[RASHIS[boyRashi]] <= VARNA_TABLE[RASHIS[girlRashi]] ? 1 : 0;

  // 2. Vashya
  const bV = VASHYA_GROUPS[RASHIS[boyRashi]];
  const gV = VASHYA_GROUPS[RASHIS[girlRashi]];
  const vashya = VASHYA_MATRIX[bV]?.[gV] ?? 1;

  // 3. Tara
  const taraDiffB2G = ((girlNak - boyNak + 27) % 27) + 1; // 1..27
  const taraDiffG2B = ((boyNak - girlNak + 27) % 27) + 1;
  const isTaraAuspicious = (diff: number) =>
    ![3, 5, 7].includes(((diff - 1) % 9) + 1); // tara 1..9
  const tara =
    isTaraAuspicious(taraDiffB2G) && isTaraAuspicious(taraDiffG2B) ? 3 : 1.5;

  // 4. Yoni
  const boyYoni = YONI_TABLE[boyNak];
  const girlYoni = YONI_TABLE[girlNak];
  let yoni = 2;
  if (boyYoni === girlYoni) yoni = 4;
  else if (YONI_ENEMIES[boyYoni] === girlYoni) yoni = 0;

  // 5. Graha Maitri
  const boyLord = RASHI_LORDS[boyRashi];
  const girlLord = RASHI_LORDS[girlRashi];
  const bothFriends =
    FRIENDS[boyLord]?.includes(girlLord) &&
    FRIENDS[girlLord]?.includes(boyLord);
  const oneFriend =
    FRIENDS[boyLord]?.includes(girlLord) ||
    FRIENDS[girlLord]?.includes(boyLord);
  const isEnemy =
    PLANET_ENEMIES[boyLord]?.includes(girlLord) ||
    PLANET_ENEMIES[girlLord]?.includes(boyLord);

  let grahaMaitri = 3;
  if (boyLord === girlLord) grahaMaitri = 5;
  else if (isEnemy) grahaMaitri = 0;
  else if (bothFriends) grahaMaitri = 5;
  else if (oneFriend) grahaMaitri = 4;

  // 6. Gana
  const boyGana = GANA_TABLE[boyNak];
  const girlGana = GANA_TABLE[girlNak];
  let gana = 3;
  if (boyGana === girlGana) gana = 6;
  else if (
    (boyGana === "Deva" && girlGana === "Manushya") ||
    (boyGana === "Manushya" && girlGana === "Deva")
  ) gana = 5;
  else if (boyGana === "Rakshasa" || girlGana === "Rakshasa") gana = 0;

  // 7. Bhakoot — with cancellation
  const bhakootPos = ((girlRashi - boyRashi + 12) % 12) + 1; // 1..12
  const isBhakootDoshRaw = [2, 5, 6, 8, 9, 12].includes(bhakootPos);
  let isBhakootCancelled = false;
  let bhakootReason = "";

  if (isBhakootDoshRaw) {
    if (boyLord === girlLord) {
      isBhakootCancelled = true;
      bhakootReason = rt.bhakootSameLord.replace("{lord}", boyLord);
    } else if (bothFriends) {
      isBhakootCancelled = true;
      bhakootReason = rt.bhakootFriends.replace("{lord1}", boyLord).replace("{lord2}", girlLord);
    } else {
      bhakootReason = rt.bhakootActive
        .replace("{a}", String(bhakootPos))
        .replace("{b}", String(14 - bhakootPos));
    }
  }
  const bhakoot = !isBhakootDoshRaw || isBhakootCancelled ? 7 : 0;

  // 8. Nadi
  const boyNadi = NADI_TABLE[boyNak];
  const girlNadi = NADI_TABLE[girlNak];
  let nadi = boyNadi !== girlNadi ? 8 : 0;
  let isNadiCancelled = false;
  if (nadi === 0 && boyRashi !== girlRashi) {
    nadi = 8;
    isNadiCancelled = true;
  }

  const totalScore =
    varna + vashya + tara + yoni + grahaMaitri + gana + bhakoot + nadi;

  // D. Manglik
  const boyManglik = analyzeManglik(
    boyMarsLon, boyMoonLon, boyVenusLon, boyJupLon, boyMarsRetro, boyLagnaLon, lang,
  );
  const girlManglik = analyzeManglik(
    girlMarsLon, girlMoonLon, girlVenusLon, girlJupLon, girlMarsRetro, girlLagnaLon, lang,
  );

  const manglikPresent = boyManglik.present || girlManglik.present;
  let manglikCancelled = false;
  let manglikReason = "";

  if (boyManglik.present && girlManglik.present) {
    manglikCancelled = true;
    manglikReason = rt.manglikBoth;
  } else if (boyManglik.present) {
    manglikCancelled = boyManglik.cancelled;
    manglikReason = rt.manglikBoy.replace("{reason}", boyManglik.reason);
  } else if (girlManglik.present) {
    manglikCancelled = girlManglik.cancelled;
    manglikReason = rt.manglikGirl.replace("{reason}", girlManglik.reason);
  }

  // E. Return
  return {
    totalScore: Math.round(totalScore * 10) / 10,
    details: [
      { name: "Varna",        score: varna,       max: 1, meaning: rt.meaning["Varna"] },
      { name: "Vashya",       score: vashya,      max: 2, meaning: rt.meaning["Vashya"] },
      { name: "Tara",         score: tara,        max: 3, meaning: rt.meaning["Tara"] },
      { name: "Yoni",         score: yoni,        max: 4, meaning: rt.meaning["Yoni"] },
      { name: "Graha Maitri", score: grahaMaitri, max: 5, meaning: rt.meaning["Graha Maitri"] },
      { name: "Gana",         score: gana,        max: 6, meaning: rt.meaning["Gana"] },
      { name: "Bhakoot",      score: bhakoot,     max: 7, meaning: rt.meaning["Bhakoot"] },
      { name: "Nadi",         score: nadi,        max: 8, meaning: rt.meaning["Nadi"] },
    ],
    doshas: {
      manglik: {
        present: manglikPresent,
        cancelled: manglikCancelled,
        reason: manglikReason,
      },
      nadi: {
        present: boyNadi === girlNadi,
        cancelled: isNadiCancelled,
        reason:
          boyNadi === girlNadi
            ? isNadiCancelled
              ? rt.nadiCancelled
              : rt.nadiPresent
            : "",
      },
      bhakoot: {
        present: isBhakootDoshRaw,
        cancelled: isBhakootCancelled,
        reason: bhakootReason,
      },
    },
    boy: {
      rashi: RASHIS[boyRashi],
      rashiHi: RASHIS_HI[boyRashi],
      nakshatra: NAKSHATRAS[boyNak],
      nakshatraHi: NAKSHATRAS_HI[boyNak],
      pada: getPada(boyMoonLon),
      degreeInRashi: Math.round(getDegreeInRashi(boyMoonLon) * 100) / 100,
      lagna: boyLagnaLon !== null ? RASHIS[getRashiIndex(boyLagnaLon)] : null,
      lagnaHi: boyLagnaLon !== null ? RASHIS_HI[getRashiIndex(boyLagnaLon)] : null,
      marsHouse: boyManglik.fromLagna
        ? boyManglik.lagnaHouse
        : boyManglik.fromMoon
          ? boyManglik.moonHouse
          : boyManglik.venusHouse,
      marsSign: boyManglik.marsSign,
      isManglik: boyManglik.present,
      marsRetrograde: boyMarsRetro,
    },
    girl: {
      rashi: RASHIS[girlRashi],
      rashiHi: RASHIS_HI[girlRashi],
      nakshatra: NAKSHATRAS[girlNak],
      nakshatraHi: NAKSHATRAS_HI[girlNak],
      pada: getPada(girlMoonLon),
      degreeInRashi: Math.round(getDegreeInRashi(girlMoonLon) * 100) / 100,
      lagna: girlLagnaLon !== null ? RASHIS[getRashiIndex(girlLagnaLon)] : null,
      lagnaHi: girlLagnaLon !== null ? RASHIS_HI[getRashiIndex(girlLagnaLon)] : null,
      marsHouse: girlManglik.fromLagna
        ? girlManglik.lagnaHouse
        : girlManglik.fromMoon
          ? girlManglik.moonHouse
          : girlManglik.venusHouse,
      marsSign: girlManglik.marsSign,
      isManglik: girlManglik.present,
      marsRetrograde: girlMarsRetro,
    },
  };
}

export type VedicMatchingResult = ReturnType<typeof calculateVedicMatching>;