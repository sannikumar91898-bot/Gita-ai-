// lib/gemstone-signs.ts — Gemstone per-rashi pages (sitemap 992 -> ~1500).
// Har rashi ka apna traditional primary ratna: kaun sa pathar, kis grah
// se juda hai, uske baare me kya mana jata hai, aur use aam taur par
// kaise pehna jata hai. Content GitaTalk ka apna hai (en + hi me poora;
// baaki 8 locale me naam + facts usi bhasha me, guidance English
// fallback — daily/weekly pages wala pattern). Tone: calm/hopeful —
// koi darr, dosh panic, exact-date promise, negative disclaimer ya
// fixed price nahi. Ratna ki keemat kahin nahi likhi hai. Har entry me
// saaf caution hai: pehenne se pehle kisi achhe astrologer se apni
// kundli check karwayein. Ye margdarshan hai, medical/financial
// salah nahi. Ek hi clean FREE line (index page par).

// ZodiacSign (lib/seo-index-data.ts) se sirf slug + hindiName chahiye —
// @/ alias standalone tsc test compile me resolve nahi hota, isliye
// structural type yahan define hai (poora ZodiacSign bhi chalta hai).
export type GemstoneSign = { slug: string; hindiName: string };

export type GemstoneContent = {
  /** Primary ratna — English naam (Hindi naam stoneHi me). */
  stone: string;
  /** Ratna ka Hindi naam (sirf en entry me). */
  stoneHi?: string;
  /** Swami grah. */
  planet: string;
  /** 2 vakya — paramparik manyata ke anusar kya sahara milta hai. */
  benefits: string;
  /** 2-3 vakya — din / dhatu / ungli, "usually worn" jaisi naram bhasha. */
  howToWear: string;
  /** 2 vakya — pehle kundli check karwayein; galat ratna pareshani de sakta hai. */
  caution: string;
};

export type GemstoneContentLang = { en: GemstoneContent; hi: GemstoneContent };

/** Index page ki ek clean FREE line — en + hi. */
export const GEMSTONE_FREE_LINE: { en: string; hi: string } = {
  en: "Gemstone guidance for all 12 signs is completely FREE — pick your sign and read about its traditional stone.",
  hi: "सभी 12 राशियों की रत्न जानकारी बिल्कुल FREE है — अपनी राशि चुनें और उसके पारंपरिक रत्न के बारे में पढ़ें।",
};

export const GEMSTONE_SLUGS = [
  "aries", "taurus", "gemini", "cancer", "leo", "virgo",
  "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces",
] as const;

export const GEMSTONE_CONTENT: Record<string, GemstoneContentLang> = {
  aries: {
    en: {
      stone: "Red Coral (Moonga)",
      stoneHi: "मूंगा",
      planet: "Mars (Mangal)",
      benefits:
        "Red Coral is traditionally linked with Mars, the planet of courage and drive. People who wear it often speak of feeling steadier in their decisions and bolder about beginning things they have been putting off — a small, daily reminder to act with a calm heart.",
      howToWear:
        "Red Coral is usually worn on a Tuesday morning, set in gold or copper, on the ring finger of the right hand. Many people first wear it for a short while and notice how it feels before making it a daily habit.",
      caution:
        "Before wearing Red Coral, please get your kundli checked by a good astrologer. A stone that does not suit your chart can bring worry instead of calm, so this choice is best made with guidance — and this page is general guidance, not medical or financial advice.",
    },
    hi: {
      stone: "मूंगा (Red Coral)",
      planet: "मंगल",
      benefits:
        "मूंगा परंपरा से मंगल से जुड़ा है, जो साहस और जोश का ग्रह माना जाता है। इसे पहनने वाले अक्सर कहते हैं कि फैसले लेते समय मन ज़्यादा स्थिर लगता है और टाली हुई शुरुआत करने का हौसला बढ़ता है — यह हर दिन शांत मन से कदम उठाने की एक छोटी याद दिलाता है।",
      howToWear:
        "मूंगा आमतौर पर मंगलवार की सुबह सोने या तांबे में जड़वाकर दाहिने हाथ की अनामिका में पहना जाता है। कई लोग पहले इसे थोड़े समय के लिए पहनकर देखते हैं कि कैसा लगता है, फिर इसे रोज़ की आदत बनाते हैं।",
      caution:
        "मूंगा पहनने से पहले कृपया किसी अच्छे ज्योतिषी से अपनी कुंडली ज़रूर जाँचवाएँ। जो रत्न आपकी कुंडली से मेल न खाए, वह शांति की जगह चिंता दे सकता है, इसलिए यह फैसला मार्गदर्शन से लें — और यह पेज सामान्य मार्गदर्शन है, चिकित्सा या वित्तीय सलाह नहीं।",
    },
  },
  taurus: {
    en: {
      stone: "Diamond (Heera)",
      stoneHi: "हीरा",
      planet: "Venus (Shukra)",
      benefits:
        "Diamond is traditionally linked with Venus, the planet of comfort, beauty and steady affection. It is believed to support clarity in money matters and a calm, unhurried way of enjoying the good things already around you.",
      howToWear:
        "Diamond is usually worn on a Friday, set in silver or white gold, on the middle finger. It is often kept clean with a soft cloth and worn after a calm morning, not in a rush.",
      caution:
        "Before wearing a Diamond, please get your kundli checked by a good astrologer. A stone chosen without checking the chart can add confusion instead of clarity, so ask first — and remember, this page is general guidance, not medical or financial advice.",
    },
    hi: {
      stone: "हीरा (Diamond)",
      planet: "शुक्र",
      benefits:
        "हीरा परंपरा से शुक्र से जुड़ा है, जो सुकून, सुंदरता और स्थिर स्नेह का ग्रह माना जाता है। मान्यता है कि यह पैसे के मामलों में साफ सोच और अपने आसपास की अच्छी चीज़ों का बिना जल्दबाज़ी आनंद लेने में सहारा देता है।",
      howToWear:
        "हीरा आमतौर पर शुक्रवार को चाँदी या सफ़ेद सोने में जड़वाकर बीच की उंगली में पहना जाता है। इसे अक्सर नरम कपड़े से साफ रखा जाता है और जल्दबाज़ी में नहीं, शांत सुबह के बाद पहना जाता है।",
      caution:
        "हीरा पहनने से पहले कृपया किसी अच्छे ज्योतिषी से अपनी कुंडली ज़रूर जाँचवाएँ। बिना कुंडली देखे चुना गया रत्न साफ सोच की जगह उलझन बढ़ा सकता है, इसलिए पहले पूछ लें — और याद रखें, यह पेज सामान्य मार्गदर्शन है, चिकित्सा या वित्तीय सलाह नहीं।",
    },
  },
  gemini: {
    en: {
      stone: "Emerald (Panna)",
      stoneHi: "पन्ना",
      planet: "Mercury (Budh)",
      benefits:
        "Emerald is traditionally linked with Mercury, the planet of words, learning and quick thinking. It is believed to support clear speech, honest conversation and a mind that stays curious without scattering in every direction.",
      howToWear:
        "Emerald is usually worn on a Wednesday, set in gold, on the little finger of the right hand. People often pair it with a simple morning routine — a few quiet minutes before the day's talking begins.",
      caution:
        "Before wearing an Emerald, please get your kundli checked by a good astrologer. The wrong stone can make a restless mind feel more scattered, so a short check first saves later worry — and this page is general guidance, not medical or financial advice.",
    },
    hi: {
      stone: "पन्ना (Emerald)",
      planet: "बुध",
      benefits:
        "पन्ना परंपरा से बुध से जुड़ा है, जो शब्दों, सीखने और तेज़ सोच का ग्रह माना जाता है। मान्यता है कि यह साफ बोलने, ईमानदार बातचीत और जिज्ञासु मन को हर दिशा में बिखरने से बचाने में सहारा देता है।",
      howToWear:
        "पन्ना आमतौर पर बुधवार को सोने में जड़वाकर दाहिने हाथ की छोटी उंगली में पहना जाता है। लोग अक्सर इसे एक साधारण सुबह की दिनचर्या के साथ जोड़ते हैं — दिन की बातचीत शुरू होने से पहले कुछ शांत मिनट।",
      caution:
        "पन्ना पहनने से पहले कृपया किसी अच्छे ज्योतिषी से अपनी कुंडली ज़रूर जाँचवाएँ। गलत रत्न बेचैन मन को और बिखरा हुआ महसूस करा सकता है, इसलिए पहले एक छोटी जाँच बाद की चिंता बचा लेती है — और यह पेज सामान्य मार्गदर्शन है, चिकित्सा या वित्तीय सलाह नहीं।",
    },
  },
  cancer: {
    en: {
      stone: "Pearl (Moti)",
      stoneHi: "मोती",
      planet: "Moon (Chandra)",
      benefits:
        "Pearl is traditionally linked with the Moon, the planet of feelings, home and quiet intuition. It is believed to support emotional calm, restful sleep and a softer way of responding when the day feels heavy.",
      howToWear:
        "Pearl is usually worn on a Monday, set in silver, on the little finger or the ring finger. Because pearls are soft, they are usually kept away from perfumes and harsh soaps, and wiped gently after wearing.",
      caution:
        "Before wearing a Pearl, please get your kundli checked by a good astrologer. A stone that does not suit you can disturb sleep and peace of mind instead of supporting them, so check first — and this page is general guidance, not medical or financial advice.",
    },
    hi: {
      stone: "मोती (Pearl)",
      planet: "चंद्रमा",
      benefits:
        "मोती परंपरा से चंद्रमा से जुड़ा है, जो भावनाओं, घर और शांत अंतर्ज्ञान का ग्रह माना जाता है। मान्यता है कि यह भावनात्मक शांति, अच्छी नींद और भारी दिन में नरमी से जवाब देने में सहारा देता है।",
      howToWear:
        "मोती आमतौर पर सोमवार को चाँदी में जड़वाकर छोटी उंगली या अनामिका में पहना जाता है। मोती नरम होता है, इसलिए इसे आमतौर पर इत्र और तेज़ साबुन से दूर रखा जाता है, और पहनने के बाद धीरे से पोंछा जाता है।",
      caution:
        "मोती पहनने से पहले कृपया किसी अच्छे ज्योतिषी से अपनी कुंडली ज़रूर जाँचवाएँ। जो रत्न आपसे मेल न खाए, वह सहारा देने की जगह नींद और मन की शांति में खलल डाल सकता है, इसलिए पहले जाँचवाएँ — और यह पेज सामान्य मार्गदर्शन है, चिकित्सा या वित्तीय सलाह नहीं।",
    },
  },
  leo: {
    en: {
      stone: "Ruby (Manik)",
      stoneHi: "माणिक",
      planet: "Sun (Surya)",
      benefits:
        "Ruby is traditionally linked with the Sun, the source of warmth, confidence and leadership. It is believed to support self-belief, a generous heart and the courage to lead one good thing at a time, without needing loud praise.",
      howToWear:
        "Ruby is usually worn on a Sunday morning, set in gold, on the ring finger of the right hand. Many people wear it after a short moment of quiet — a prayer, a deep breath, or simply a calm start to the day.",
      caution:
        "Before wearing a Ruby, please get your kundli checked by a good astrologer. A stone that does not suit your chart can add heat to an already warm temper, so guidance first — and this page is general guidance, not medical or financial advice.",
    },
    hi: {
      stone: "माणिक (Ruby)",
      planet: "सूर्य",
      benefits:
        "माणिक परंपरा से सूर्य से जुड़ा है, जो गर्मजोशी, आत्मविश्वास और नेतृत्व का स्रोत माना जाता है। मान्यता है कि यह खुद पर भरोसा, उदार दिल और बिना ज़ोर की तारीफ़ के, एक अच्छी चीज़ का नेतृत्व करने का साहस देता है।",
      howToWear:
        "माणिक आमतौर पर रविवार की सुबह सोने में जड़वाकर दाहिने हाथ की अनामिका में पहना जाता है। कई लोग इसे शांत पल के बाद पहनते हैं — प्रार्थना, गहरी साँस, या बस दिन की शांत शुरुआत।",
      caution:
        "माणिक पहनने से पहले कृपया किसी अच्छे ज्योतिषी से अपनी कुंडली ज़रूर जाँचवाएँ। जो रत्न आपकी कुंडली से मेल न खाए, वह पहले से गर्म स्वभाव में और गर्मी जोड़ सकता है, इसलिए पहले मार्गदर्शन लें — और यह पेज सामान्य मार्गदर्शन है, चिकित्सा या वित्तीय सलाह नहीं।",
    },
  },
  virgo: {
    en: {
      stone: "Emerald (Panna) — light green",
      stoneHi: "हल्का हरा पन्ना",
      planet: "Mercury (Budh)",
      benefits:
        "Emerald in a light green shade is traditionally linked with Mercury, the planet of detail, craft and careful work. It is believed to support clear thinking, tidy habits and the quiet satisfaction of finishing one good task properly.",
      howToWear:
        "Light green Emerald is usually worn on a Wednesday, set in gold, on the little finger. It is often chosen in a clear, even shade, and worn with a simple daily routine — one tidy habit at a time.",
      caution:
        "Before wearing an Emerald, please get your kundli checked by a good astrologer. Even a well-known stone can feel wrong for a particular chart, so a quick check keeps a good intention from turning into needless worry — and this page is general guidance, not medical or financial advice.",
    },
    hi: {
      stone: "हल्का हरा पन्ना (Emerald)",
      planet: "बुध",
      benefits:
        "हल्का हरा पन्ना परंपरा से बुध से जुड़ा है, जो बारीकी, हुनर और सावधानी से काम करने का ग्रह माना जाता है। मान्यता है कि यह साफ सोच, सुथरी आदतों और एक अच्छे काम को ठीक से पूरा करने की शांत संतुष्टि में सहारा देता है।",
      howToWear:
        "हल्का हरा पन्ना आमतौर पर बुधवार को सोने में जड़वाकर छोटी उंगली में पहना जाता है। इसे अक्सर साफ, एक समान रंग में चुना जाता है, और एक साधारण रोज़ की दिनचर्या के साथ पहना जाता है — एक बार में एक सुथरी आदत।",
      caution:
        "पन्ना पहनने से पहले कृपया किसी अच्छे ज्योतिषी से अपनी कुंडली ज़रूर जाँचवाएँ। जाना-माना रत्न भी किसी खास कुंडली के लिए गलत महसूस हो सकता है, इसलिए एक छोटी जाँच अच्छी नीयत को बेवजह की चिंता बनने से बचाती है — और यह पेज सामान्य मार्गदर्शन है, चिकित्सा या वित्तीय सलाह नहीं।",
    },
  },
  libra: {
    en: {
      stone: "Opal (Opal)",
      stoneHi: "ओपल",
      planet: "Venus (Shukra)",
      benefits:
        "Opal is traditionally linked with Venus, the planet of balance, beauty and fair partnership. It is believed to support gentle judgement, honest give-and-take and the calm that comes when both sides of a decision feel heard.",
      howToWear:
        "Opal is usually worn on a Friday, set in silver, on the middle finger or the ring finger. Opals are soft and like gentle care, so they are usually kept away from hard knocks and strong chemicals.",
      caution:
        "Before wearing an Opal, please get your kundli checked by a good astrologer. A stone that does not suit you can unsettle a calm mind instead of steadying it, so ask an astrologer first — and this page is general guidance, not medical or financial advice.",
    },
    hi: {
      stone: "ओपल (Opal)",
      planet: "शुक्र",
      benefits:
        "ओपल परंपरा से शुक्र से जुड़ा है, जो संतुलन, सुंदरता और निष्पक्ष साझेदारी का ग्रह माना जाता है। मान्यता है कि यह नरम समझदारी, ईमानदार लेन-देन और उस शांति में सहारा देता है जो तब मिलती है जब फैसले के दोनों पक्षों को सुना हुआ लगे।",
      howToWear:
        "ओपल आमतौर पर शुक्रवार को चाँदी में जड़वाकर बीच की उंगली या अनामिका में पहना जाता है। ओपल नरम होता है और नरम देखभाल पसंद करता है, इसलिए इसे आमतौर पर तेज़ टक्कर और तेज़ रसायनों से दूर रखा जाता है।",
      caution:
        "ओपल पहनने से पहले कृपया किसी अच्छे ज्योतिषी से अपनी कुंडली ज़रूर जाँचवाएँ। जो रत्न आपसे मेल न खाए, वह शांत मन को स्थिर करने की जगह बेचैन कर सकता है, इसलिए पहले ज्योतिषी से पूछें — और यह पेज सामान्य मार्गदर्शन है, चिकित्सा या वित्तीय सलाह नहीं।",
    },
  },
  scorpio: {
    en: {
      stone: "Red Coral (Moonga) — deep red",
      stoneHi: "गहरा लाल मूंगा",
      planet: "Mars (Mangal)",
      benefits:
        "Deep red Coral is traditionally linked with Mars, the planet of depth, willpower and quiet intensity. It is believed to support steady focus, honest words and the strength to let go of one old hurt instead of carrying it further.",
      howToWear:
        "Deep red Coral is usually worn on a Tuesday, set in gold, on the ring finger. Many people wear it first for a few days only, paying attention to sleep and mood, before deciding to wear it every day.",
      caution:
        "Before wearing Red Coral, please get your kundli checked by a good astrologer. Mars already gives Scorpio strong intensity, so the wrong stone can add pressure instead of focus — a check first is the calm way — and this page is general guidance, not medical or financial advice.",
    },
    hi: {
      stone: "गहरा लाल मूंगा (Red Coral)",
      planet: "मंगल",
      benefits:
        "गहरा लाल मूंगा परंपरा से मंगल से जुड़ा है, जो गहराई, इच्छाशक्ति और शांत तीव्रता का ग्रह माना जाता है। मान्यता है कि यह स्थिर एकाग्रता, ईमानदार शब्दों और एक पुरानी तकलीफ़ को आगे ढोने के बजाय छोड़ देने की ताकत में सहारा देता है।",
      howToWear:
        "गहरा लाल मूंगा आमतौर पर मंगलवार को सोने में जड़वाकर अनामिका में पहना जाता है। कई लोग पहले इसे सिर्फ कुछ दिन पहनते हैं, नींद और मन पर ध्यान देते हैं, फिर रोज़ पहनने का फैसला करते हैं।",
      caution:
        "मूंगा पहनने से पहले कृपया किसी अच्छे ज्योतिषी से अपनी कुंडली ज़रूर जाँचवाएँ। मंगल वृश्चिक को पहले से ही गहरी तीव्रता देता है, इसलिए गलत रत्न एकाग्रता की जगह दबाव बढ़ा सकता है — पहले जाँच ही शांत रास्ता है — और यह पेज सामान्य मार्गदर्शन है, चिकित्सा या वित्तीय सलाह नहीं।",
    },
  },
  sagittarius: {
    en: {
      stone: "Yellow Sapphire (Pukhraj)",
      stoneHi: "पुखराज",
      planet: "Jupiter (Guru)",
      benefits:
        "Yellow Sapphire is traditionally linked with Jupiter, the planet of wisdom, learning and hopeful growth. It is believed to support clear judgement, a love of learning and the patience to aim high one honest step at a time.",
      howToWear:
        "Yellow Sapphire is usually worn on a Thursday morning, set in gold, on the index finger of the right hand. People often wear it after a short prayer or a moment of gratitude, and keep it clean with lukewarm water.",
      caution:
        "Before wearing a Yellow Sapphire, please get your kundli checked by a good astrologer. A stone that does not suit your chart can cloud clear judgement instead of sharpening it, so take guidance first — and this page is general guidance, not medical or financial advice.",
    },
    hi: {
      stone: "पुखराज (Yellow Sapphire)",
      planet: "गुरु",
      benefits:
        "पुखराज परंपरा से गुरु से जुड़ा है, जो ज्ञान, सीखने और उम्मीद भरी बढ़त का ग्रह माना जाता है। मान्यता है कि यह साफ समझ, सीखने का प्रेम और एक-एक ईमानदार कदम से ऊँचा लक्ष्य रखने के धैर्य में सहारा देता है।",
      howToWear:
        "पुखराज आमतौर पर गुरुवार की सुबह सोने में जड़वाकर दाहिने हाथ की तर्जनी में पहना जाता है। लोग अक्सर इसे छोटी प्रार्थना या कृतज्ञता के पल के बाद पहनते हैं, और गुनगुने पानी से साफ रखते हैं।",
      caution:
        "पुखराज पहनने से पहले कृपया किसी अच्छे ज्योतिषी से अपनी कुंडली ज़रूर जाँचवाएँ। जो रत्न आपकी कुंडली से मेल न खाए, वह साफ समझ को तेज़ करने की जगह धुंधला कर सकता है, इसलिए पहले मार्गदर्शन लें — और यह पेज सामान्य मार्गदर्शन है, चिकित्सा या वित्तीय सलाह नहीं।",
    },
  },
  capricorn: {
    en: {
      stone: "Blue Sapphire (Neelam)",
      stoneHi: "नीलम",
      planet: "Saturn (Shani)",
      benefits:
        "Blue Sapphire is traditionally linked with Saturn, the planet of patience, discipline and slow, lasting growth. It is believed to support steady effort, honest routines and the quiet confidence that comes from keeping your word day after day.",
      howToWear:
        "Blue Sapphire is usually worn on a Saturday, set in silver, on the middle finger — and traditionally only after trying it for a few days first, to see how the days feel. It is often kept clean and worn with patience, not in a hurry.",
      caution:
        "Before wearing a Blue Sapphire, please get your kundli checked by a good astrologer — this stone is traditionally treated with the most care of all. A stone that does not suit you can bring sudden unease instead of steady progress, so never wear it on a guess — and this page is general guidance, not medical or financial advice.",
    },
    hi: {
      stone: "नीलम (Blue Sapphire)",
      planet: "शनि",
      benefits:
        "नीलम परंपरा से शनि से जुड़ा है, जो धैर्य, अनुशासन और धीमी, टिकाऊ बढ़त का ग्रह माना जाता है। मान्यता है कि यह स्थिर मेहनत, ईमानदार दिनचर्या और रोज़ अपना वचन निभाने से मिलने वाले शांत आत्मविश्वास में सहारा देता है।",
      howToWear:
        "नीलम आमतौर पर शनिवार को चाँदी में जड़वाकर बीच की उंगली में पहना जाता है — और परंपरा से पहले कुछ दिन आज़माकर ही, यह देखने के लिए कि दिन कैसे लगते हैं। इसे अक्सर साफ रखा जाता है और जल्दबाज़ी में नहीं, धैर्य से पहना जाता है।",
      caution:
        "नीलम पहनने से पहले कृपया किसी अच्छे ज्योतिषी से अपनी कुंडली ज़रूर जाँचवाएँ — इस रत्न को परंपरा से सबसे ज़्यादा सावधानी से लिया जाता है। जो रत्न आपसे मेल न खाए, वह स्थिर बढ़त की जगह अचानक बेचैनी दे सकता है, इसलिए इसे कभी अंदाज़े पर न पहनें — और यह पेज सामान्य मार्गदर्शन है, चिकित्सा या वित्तीय सलाह नहीं।",
    },
  },
  aquarius: {
    en: {
      stone: "Blue Sapphire (Neelam) — deep blue",
      stoneHi: "गहरा नीला नीलम",
      planet: "Saturn (Shani)",
      benefits:
        "Deep blue Sapphire is traditionally linked with Saturn, the planet of patience, honest friendship and new ideas made real. It is believed to support clear priorities, steady friendships and the courage to turn one good idea into something useful for others.",
      howToWear:
        "Deep blue Sapphire is usually worn on a Saturday, set in silver, on the middle finger, after trying it for a few days first. Many people keep a short note of how they feel during those trial days, and decide calmly afterwards.",
      caution:
        "Before wearing a Blue Sapphire, please get your kundli checked by a good astrologer, and try the stone for a few days first if one is suggested. A stone that does not suit you can disturb calm routines instead of supporting them — and this page is general guidance, not medical or financial advice.",
    },
    hi: {
      stone: "गहरा नीला नीलम (Blue Sapphire)",
      planet: "शनि",
      benefits:
        "गहरा नीला नीलम परंपरा से शनि से जुड़ा है, जो धैर्य, ईमानदार दोस्ती और नए विचारों को हकीकत बनाने का ग्रह माना जाता है। मान्यता है कि यह साफ प्राथमिकताओं, स्थिर दोस्ती और एक अच्छे विचार को दूसरों के लिए उपयोगी बनाने के साहस में सहारा देता है।",
      howToWear:
        "गहरा नीला नीलम आमतौर पर शनिवार को चाँदी में जड़वाकर बीच की उंगली में पहना जाता है, पहले कुछ दिन आज़माकर। कई लोग उन आज़माइश के दिनों में कैसा लगता है, इसका छोटा नोट रखते हैं, और फिर शांति से फैसला करते हैं।",
      caution:
        "नीलम पहनने से पहले कृपया किसी अच्छे ज्योतिषी से अपनी कुंडली ज़रूर जाँचवाएँ, और अगर कोई रत्न सुझाया जाए तो पहले कुछ दिन आज़माकर देखें। जो रत्न आपसे मेल न खाए, वह शांत दिनचर्या को सहारा देने की जगह बिगाड़ सकता है — और यह पेज सामान्य मार्गदर्शन है, चिकित्सा या वित्तीय सलाह नहीं।",
    },
  },
  pisces: {
    en: {
      stone: "Yellow Sapphire (Pukhraj) — light yellow",
      stoneHi: "हल्का पीला पुखराज",
      planet: "Jupiter (Guru)",
      benefits:
        "Light yellow Sapphire is traditionally linked with Jupiter, the planet of kindness, imagination and gentle wisdom. It is believed to support a calm heart, creative rest and the habit of protecting one hour a day for yourself, so kindness stays joyful.",
      howToWear:
        "Light yellow Sapphire is usually worn on a Thursday, set in gold, on the index finger. It is often worn after a calm morning prayer, and kept clean with a soft cloth and lukewarm water.",
      caution:
        "Before wearing a Yellow Sapphire, please get your kundli checked by a good astrologer. A stone that does not suit a sensitive chart can add confusion instead of gentle clarity, so a short check first is always wise — and this page is general guidance, not medical or financial advice.",
    },
    hi: {
      stone: "हल्का पीला पुखराज (Yellow Sapphire)",
      planet: "गुरु",
      benefits:
        "हल्का पीला पुखराज परंपरा से गुरु से जुड़ा है, जो दयालुता, कल्पना और नरम ज्ञान का ग्रह माना जाता है। मान्यता है कि यह शांत दिल, रचनात्मक आराम और रोज़ अपने लिए एक घंटा बचाने की आदत में सहारा देता है, ताकि दयालुता खुश रहे।",
      howToWear:
        "हल्का पीला पुखराज आमतौर पर गुरुवार को सोने में जड़वाकर तर्जनी में पहना जाता है। इसे अक्सर शांत सुबह की प्रार्थना के बाद पहना जाता है, और नरम कपड़े व गुनगुने पानी से साफ रखा जाता है।",
      caution:
        "पुखराज पहनने से पहले कृपया किसी अच्छे ज्योतिषी से अपनी कुंडली ज़रूर जाँचवाएँ। जो रत्न संवेदनशील कुंडली से मेल न खाए, वह नरम स्पष्टता की जगह उलझन बढ़ा सकता है, इसलिए पहले एक छोटी जाँच हमेशा समझदारी है — और यह पेज सामान्य मार्गदर्शन है, चिकित्सा या वित्तीय सलाह नहीं।",
    },
  },
};

/** Is rashi ka gemstone content (en/hi) — nahi mila to undefined. */
export function getGemstoneContent(slug: string): GemstoneContentLang | undefined {
  return GEMSTONE_CONTENT[slug];
}

/** Sign page ka meta title — en/hi template, rashi + ratna ka naam usi bhasha me.
 *  Title me "| GitaTalk" suffix NAHI — root layout template "%s | GitaTalk"
 *  ek baar jodta hai (pehle dohra "| GitaTalk | GitaTalk" banta tha). */
export function gemstoneMetaTitle(sign: GemstoneSign, lang: string, signName?: string): string {
  const content = getGemstoneContent(sign.slug);
  const name = signName || sign.slug.charAt(0).toUpperCase() + sign.slug.slice(1);
  const stone = content?.en.stone ?? "";
  if (lang === "hi") return `${sign.hindiName} राशि का रत्न ${content?.hi.stone ?? ""} — लाभ, दिन, विधि FREE`;
  if (lang === "hinglish") return `${name} Rashi Ratna ${stone} — Labh, Din, Vidhi FREE`;
  const word: Record<string,string> = { te:"రాశి రత్నం", ta:"ராசி ரத்தினம்", kn:"ರಾಶಿ ರತ್ನ", bn:"রাশির রত্ন", mr:"राशीचे रत्न", gu:"રાશિનું રત્ન", ml:"രാശി രത്നം" };
  if (word[lang]) return `${name} ${word[lang]} ${stone} FREE`;
  return `${name} Gemstone ${stone} — Benefits, Day, How to Wear FREE`;
}

/** Sign page ka meta description — ratna ke benefits ka pehla vakya, isliye har page alag. */
export function gemstoneMetaDescription(slug: string, lang: string): string {
  const content = getGemstoneContent(slug);
  const cl = lang === "hi" ? "hi" : "en";
  const benefits = content?.[cl].benefits ?? "";
  const firstSentence =
    cl === "hi"
      ? `${benefits.split("।")[0]}।`
      : `${benefits.split(". ")[0]}.`;
  const suffix =
    cl === "hi"
      ? " GitaTalk पर मुफ्त रत्न जानकारी — शांत, उम्मीद भरा पारंपरिक मार्गदर्शन।"
      : " Free gemstone guide on GitaTalk — calm, hopeful traditional guidance.";
  return `${firstSentence}${suffix}`;
}

// ---- 5-section localized content (sab 10 bhasha) ----
export type GemstoneFacts = { day: string; metal: string; finger: string };
export const GEMSTONE_FACTS: Record<string, GemstoneFacts> = {
  aries: { day: "tuesday", metal: "goldCopper", finger: "ring" },
  taurus: { day: "friday", metal: "silverWhiteGold", finger: "middle" },
  gemini: { day: "wednesday", metal: "gold", finger: "little" },
  cancer: { day: "monday", metal: "silver", finger: "littleRing" },
  leo: { day: "sunday", metal: "gold", finger: "ring" },
  virgo: { day: "wednesday", metal: "gold", finger: "little" },
  libra: { day: "friday", metal: "silver", finger: "middleRing" },
  scorpio: { day: "tuesday", metal: "gold", finger: "ring" },
  sagittarius: { day: "thursday", metal: "gold", finger: "index" },
  capricorn: { day: "saturday", metal: "silver", finger: "middle" },
  aquarius: { day: "saturday", metal: "silver", finger: "middle" },
  pisces: { day: "thursday", metal: "gold", finger: "index" },
};
const DAYS: Record<string, Record<string,string>> = {
  sunday:{en:"Sunday",hi:"रविवार",hinglish:"Ravivaar",te:"ఆదివారం",ta:"ஞாயிறு",kn:"ಭಾನುವಾರ",bn:"রবিবার",mr:"रविवार",gu:"રવિવાર",ml:"ഞായറാഴ്ച"},
  monday:{en:"Monday",hi:"सोमवार",hinglish:"Somvaar",te:"సోమవారం",ta:"திங்கள்",kn:"ಸೋಮವಾರ",bn:"সোমবার",mr:"सोमवार",gu:"સોમવાર",ml:"തിങ്കളാഴ്ച"},
  tuesday:{en:"Tuesday",hi:"मंगलवार",hinglish:"Mangalvaar",te:"మంగళవారం",ta:"செவ்வாய்",kn:"ಮಂಗಳವಾರ",bn:"মঙ্গলবার",mr:"मंगळवार",gu:"મંગળવાર",ml:"ചൊവ്വാഴ്ച"},
  wednesday:{en:"Wednesday",hi:"बुधवार",hinglish:"Budhvaar",te:"బుధవారం",ta:"புதன்",kn:"ಬುಧವಾರ",bn:"বুধবার",mr:"बुधवार",gu:"બુધવાર",ml:"ബുധനാഴ്ച"},
  thursday:{en:"Thursday",hi:"गुरुवार",hinglish:"Guruvaar",te:"గురువారం",ta:"வியாழன்",kn:"ಗುರುವಾರ",bn:"বৃহস্পতিবার",mr:"गुरुवार",gu:"ગુરુવાર",ml:"വ്യാഴാഴ്ച"},
  friday:{en:"Friday",hi:"शुक्रवार",hinglish:"Shukravaar",te:"శుక్రవారం",ta:"வெள்ளி",kn:"ಶುಕ್ರವಾರ",bn:"শুক্রবার",mr:"शुक्रवार",gu:"શુક્રવાર",ml:"വെള്ളിയാഴ്ച"},
  saturday:{en:"Saturday",hi:"शनिवार",hinglish:"Shanivaar",te:"శనివారం",ta:"சனி",kn:"ಶನಿವಾರ",bn:"শনিবার",mr:"शनिवार",gu:"શનિવાર",ml:"ശനിയാഴ്ച"},
};
const METALS: Record<string, Record<string,string>> = {
  gold:{en:"Gold",hi:"सोना",hinglish:"Sona",te:"బంగారం",ta:"தங்கம்",kn:"ಚಿನ್ನ",bn:"সোনা",mr:"सोने",gu:"સોનું",ml:"സ്വർണം"},
  silver:{en:"Silver",hi:"चाँदी",hinglish:"Chandi",te:"వెండి",ta:"வெள்ளி",kn:"ಬೆಳ್ಳಿ",bn:"রুপা",mr:"चांदी",gu:"ચાંદી",ml:"വെള്ളി"},
  goldCopper:{en:"Gold or copper",hi:"सोना या तांबा",hinglish:"Sona ya tamba",te:"బంగారం లేదా రాగి",ta:"தங்கம் அல்லது செம்பு",kn:"ಚಿನ್ನ ಅಥವಾ ತಾಮ್ರ",bn:"সোনা বা তামা",mr:"सोने किंवा तांबे",gu:"સોનું અથવા તાંબુ",ml:"സ്വർണം അല്ലെങ്കിൽ ചെമ്പ്"},
  silverWhiteGold:{en:"Silver or white gold",hi:"चाँदी या सफ़ेद सोना",hinglish:"Chandi ya safed sona",te:"వెండి లేదా తెల్ల బంగారం",ta:"வெள்ளி அல்லது வெள்ளை தங்கம்",kn:"ಬೆಳ್ಳಿ ಅಥವಾ ಬಿಳಿ ಚಿನ್ನ",bn:"রুপা বা সাদা সোনা",mr:"चांदी किंवा पांढरे सोने",gu:"ચાંદી અથવા સફેદ સોનું",ml:"വെള്ളി അല്ലെങ്കിൽ വെള്ള സ്വർണം"},
};
const FINGERS: Record<string, Record<string,string>> = {
  ring:{en:"Ring finger",hi:"अनामिका",hinglish:"Anamika",te:"ఉంగరపు వేలు",ta:"மோதிர விரல்",kn:"ಉಂಗುರ ಬೆರಳು",bn:"অনামিকা",mr:"अनामिका",gu:"અનામિકા",ml:"മോതിരവിരൽ"},
  middle:{en:"Middle finger",hi:"बीच की उंगली",hinglish:"Beech ki ungli",te:"మధ్య వేలు",ta:"நடு விரல்",kn:"ಮಧ್ಯ ಬೆರಳು",bn:"মধ্যমা",mr:"मधले बोट",gu:"વચલી આંગળી",ml:"നടുവിരൽ"},
  little:{en:"Little finger",hi:"छोटी उंगली",hinglish:"Chhoti ungli",te:"చిటికెన వేలు",ta:"சுண்டு விரல்",kn:"ಕಿರುಬೆರಳು",bn:"কনিষ্ঠা",mr:"करंगळी",gu:"ટચલી આંગળી",ml:"ചെറുവിരൽ"},
  index:{en:"Index finger",hi:"तर्जनी",hinglish:"Tarjani",te:"చూపుడు వేలు",ta:"ஆள்காட்டி விரல்",kn:"ತೋರುಬೆರಳು",bn:"তর্জনী",mr:"तर्जनी",gu:"તર્જની",ml:"ചൂണ്ടുവിരൽ"},
  littleRing:{en:"Little or ring finger",hi:"छोटी उंगली या अनामिका",hinglish:"Chhoti ungli ya anamika",te:"చిటికెన లేదా ఉంగరపు వేలు",ta:"சுண்டு அல்லது மோதிர விரல்",kn:"ಕಿರು ಅಥವಾ ಉಂಗುರ ಬೆರಳು",bn:"কনিষ্ঠা বা অনামিকা",mr:"करंगळी किंवा अनामिका",gu:"ટચલી અથવા અનામિકા",ml:"ചെറുവിരൽ അല്ലെങ്കിൽ മോതിരവിരൽ"},
  middleRing:{en:"Middle or ring finger",hi:"बीच की उंगली या अनामिका",hinglish:"Beech ki ungli ya anamika",te:"మధ్య లేదా ఉంగరపు వేలు",ta:"நடு அல்லது மோதிர விரல்",kn:"ಮಧ್ಯ ಅಥವಾ ಉಂಗುರ ಬೆರಳು",bn:"মধ্যমা বা অনামিকা",mr:"मधले बोट किंवा अनामिका",gu:"વચલી અથવા અનામિકા",ml:"നടുവിരൽ അല്ലെങ്കിൽ മോതിരവിരൽ"},
};
export const GEMSTONE_LABELS: Record<string,{stone:string;benefits:string;how:string;dayMetal:string;caution:string;day:string;metal:string;finger:string;planet:string}> = {
  en:{stone:"Auspicious stone",benefits:"Benefits",how:"How to wear",dayMetal:"Day and metal",caution:"Before you wear it",day:"Day",metal:"Metal",finger:"Finger",planet:"Planet"},
  hi:{stone:"शुभ रत्न",benefits:"लाभ",how:"पहनने की विधि",dayMetal:"दिन और धातु",caution:"पहनने से पहले सावधानी",day:"दिन",metal:"धातु",finger:"उंगली",planet:"ग्रह"},
  hinglish:{stone:"Shubh Ratna",benefits:"Labh",how:"Pehenne ki vidhi",dayMetal:"Din aur dhatu",caution:"Pehenne se pehle savdhani",day:"Din",metal:"Dhatu",finger:"Ungli",planet:"Grah"},
  te:{stone:"శుభ రత్నం",benefits:"ప్రయోజనాలు",how:"ధరించే విధానం",dayMetal:"రోజు మరియు లోహం",caution:"ధరించే ముందు జాగ్రత్త",day:"రోజు",metal:"లోహం",finger:"వేలు",planet:"గ్రహం"},
  ta:{stone:"சுப ரத்தினம்",benefits:"பலன்கள்",how:"அணியும் முறை",dayMetal:"நாள் மற்றும் உலோகம்",caution:"அணிவதற்கு முன் எச்சரிக்கை",day:"நாள்",metal:"உலோகம்",finger:"விரல்",planet:"கிரகம்"},
  kn:{stone:"ಶುಭ ರತ್ನ",benefits:"ಪ್ರಯೋಜನಗಳು",how:"ಧರಿಸುವ ವಿಧಾನ",dayMetal:"ದಿನ ಮತ್ತು ಲೋಹ",caution:"ಧರಿಸುವ ಮೊದಲು ಎಚ್ಚರಿಕೆ",day:"ದಿನ",metal:"ಲೋಹ",finger:"ಬೆರಳು",planet:"ಗ್ರಹ"},
  bn:{stone:"শুভ রত্ন",benefits:"উপকারিতা",how:"পরার পদ্ধতি",dayMetal:"দিন ও ধাতু",caution:"পরার আগে সতর্কতা",day:"দিন",metal:"ধাতু",finger:"আঙুল",planet:"গ্রহ"},
  mr:{stone:"शुभ रत्न",benefits:"फायदे",how:"घालण्याची पद्धत",dayMetal:"दिवस आणि धातू",caution:"घालण्यापूर्वी काळजी",day:"दिवस",metal:"धातू",finger:"बोट",planet:"ग्रह"},
  gu:{stone:"શુભ રત્ન",benefits:"લાભ",how:"પહેરવાની રીત",dayMetal:"દિવસ અને ધાતુ",caution:"પહેરતા પહેલાં સાવધાની",day:"દિવસ",metal:"ધાતુ",finger:"આંગળી",planet:"ગ્રહ"},
  ml:{stone:"ശുഭ രത്നം",benefits:"പ്രയോജനങ്ങൾ",how:"ധരിക്കുന്ന രീതി",dayMetal:"ദിവസവും ലോഹവും",caution:"ധരിക്കുന്നതിന് മുമ്പ് ശ്രദ്ധ",day:"ദിവസം",metal:"ലോഹം",finger:"വിരൽ",planet:"ഗ്രഹം"},
};
type Tpl = {intro:string;benefits:string;how:string;caution:string};
const TPL: Record<string,Tpl> = {
  hinglish:{intro:"{sign} rashi ka paramparik shubh ratna {stone} hai, jo {planet} grah se juda mana jata hai. Ye jaankari shant aur ummeed bhari paramparik margdarshan hai.",benefits:"Parampara me mana jata hai ki {stone} {sign} rashi walon ko man ki shanti, sahi faisle aur roz ke kaam me sthirta ka sahara deta hai. Ye koi pakka vaada nahi, ek shubh yaad dilane wala saath hai.",how:"{stone} aam taur par {day} ko {metal} me jadwakar {finger} me pehna jata hai. Pehle kuch din pehenkar dekhein ki kaisa lagta hai, phir roz ki aadat banayein.",caution:"Pehenne se pehle kisi achhe jyotishi se apni kundli zaroor check karwayein. Jo ratna kundli se mel na khaye wo shanti ki jagah chinta de sakta hai."},
  te:{intro:"{sign} రాశి యొక్క సాంప్రదాయ శుభ రత్నం {stone}, ఇది {planet} గ్రహంతో ముడిపడి ఉందని నమ్ముతారు. ఇది ప్రశాంతమైన సాంప్రదాయ మార్గదర్శనం.",benefits:"సంప్రదాయం ప్రకారం {stone} {sign} రాశి వారికి మనశ్శాంతి, సరైన నిర్ణయాలు మరియు రోజువారీ పనిలో స్థిరత్వానికి తోడ్పడుతుందని నమ్ముతారు. ఇది ఖచ్చితమైన వాగ్దానం కాదు.",how:"{stone} సాధారణంగా {day} నాడు {metal} లో పొదిగి {finger} లో ధరిస్తారు. ముందు కొన్ని రోజులు ధరించి ఎలా అనిపిస్తుందో చూడండి.",caution:"ధరించే ముందు మంచి జ్యోతిష్యుడితో మీ జాతకం తప్పకుండా చూపించుకోండి. జాతకానికి సరిపోని రత్నం శాంతికి బదులు ఆందోళన ఇవ్వవచ్చు."},
  ta:{intro:"{sign} ராசியின் பாரம்பரிய சுப ரத்தினம் {stone}, இது {planet} கிரகத்துடன் தொடர்புடையது என நம்பப்படுகிறது. இது அமைதியான பாரம்பரிய வழிகாட்டுதல்.",benefits:"பாரம்பரியத்தின்படி {stone} {sign} ராசியினருக்கு மன அமைதி, சரியான முடிவுகள் மற்றும் தினசரி வேலையில் நிலைத்தன்மைக்கு துணையாக இருக்கும் என நம்பப்படுகிறது. இது உறுதியான வாக்குறுதி அல்ல.",how:"{stone} பொதுவாக {day} அன்று {metal} இல் பதித்து {finger} இல் அணியப்படுகிறது. முதலில் சில நாட்கள் அணிந்து எப்படி இருக்கிறது என்று பாருங்கள்.",caution:"அணிவதற்கு முன் நல்ல ஜோதிடரிடம் உங்கள் ஜாதகத்தை கண்டிப்பாக காட்டுங்கள். ஜாதகத்திற்கு பொருந்தாத ரத்தினம் அமைதிக்கு பதில் கவலை தரலாம்."},
  kn:{intro:"{sign} ರಾಶಿಯ ಸಾಂಪ್ರದಾಯಿಕ ಶುಭ ರತ್ನ {stone}, ಇದು {planet} ಗ್ರಹದೊಂದಿಗೆ ಸಂಬಂಧ ಹೊಂದಿದೆ ಎಂದು ನಂಬಲಾಗಿದೆ. ಇದು ಶಾಂತ ಸಾಂಪ್ರದಾಯಿಕ ಮಾರ್ಗದರ್ಶನ.",benefits:"ಸಂಪ್ರದಾಯದ ಪ್ರಕಾರ {stone} {sign} ರಾಶಿಯವರಿಗೆ ಮನಶ್ಶಾಂತಿ, ಸರಿಯಾದ ನಿರ್ಧಾರಗಳು ಮತ್ತು ದಿನನಿತ್ಯದ ಕೆಲಸದಲ್ಲಿ ಸ್ಥಿರತೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ ಎಂದು ನಂಬಲಾಗಿದೆ. ಇದು ಖಚಿತ ಭರವಸೆಯಲ್ಲ.",how:"{stone} ಸಾಮಾನ್ಯವಾಗಿ {day} ದಿನ {metal} ದಲ್ಲಿ ಕೂರಿಸಿ {finger} ದಲ್ಲಿ ಧರಿಸುತ್ತಾರೆ. ಮೊದಲು ಕೆಲವು ದಿನ ಧರಿಸಿ ಹೇಗನಿಸುತ್ತದೆ ನೋಡಿ.",caution:"ಧರಿಸುವ ಮೊದಲು ಒಳ್ಳೆಯ ಜ್ಯೋತಿಷಿಯಿಂದ ನಿಮ್ಮ ಜಾತಕವನ್ನು ಖಂಡಿತ ತೋರಿಸಿ. ಜಾತಕಕ್ಕೆ ಹೊಂದದ ರತ್ನ ಶಾಂತಿಯ ಬದಲು ಚಿಂತೆ ಕೊಡಬಹುದು."},
  bn:{intro:"{sign} রাশির ঐতিহ্যবাহী শুভ রত্ন {stone}, এটি {planet} গ্রহের সঙ্গে যুক্ত বলে মনে করা হয়। এটি শান্ত ঐতিহ্যবাহী নির্দেশনা।",benefits:"ঐতিহ্য অনুযায়ী {stone} {sign} রাশির জাতকদের মনের শান্তি, সঠিক সিদ্ধান্ত ও দৈনন্দিন কাজে স্থিরতায় সাহায্য করে বলে মনে করা হয়। এটি কোনো নিশ্চিত প্রতিশ্রুতি নয়।",how:"{stone} সাধারণত {day} {metal} এ বসিয়ে {finger} এ পরা হয়। প্রথমে কয়েকদিন পরে দেখুন কেমন লাগে।",caution:"পরার আগে ভালো জ্যোতিষীর কাছে আপনার কুণ্ডলী অবশ্যই দেখিয়ে নিন। কুণ্ডলীর সঙ্গে না মেলা রত্ন শান্তির বদলে দুশ্চিন্তা দিতে পারে।"},
  mr:{intro:"{sign} राशीचे पारंपरिक शुभ रत्न {stone} आहे, ते {planet} ग्रहाशी जोडलेले मानले जाते. हे शांत पारंपरिक मार्गदर्शन आहे.",benefits:"परंपरेनुसार {stone} {sign} राशीच्या लोकांना मनाची शांती, योग्य निर्णय आणि रोजच्या कामात स्थिरता यासाठी आधार देते असे मानले जाते. हे पक्के वचन नाही.",how:"{stone} साधारणपणे {day} रोजी {metal} मध्ये बसवून {finger} मध्ये घातले जाते. आधी काही दिवस घालून कसे वाटते ते पहा.",caution:"घालण्यापूर्वी चांगल्या ज्योतिषाकडून आपली कुंडली नक्की तपासून घ्या. कुंडलीशी न जुळणारे रत्न शांतीऐवजी चिंता देऊ शकते."},
  gu:{intro:"{sign} રાશિનું પરંપરાગત શુભ રત્ન {stone} છે, તે {planet} ગ્રહ સાથે જોડાયેલું માનવામાં આવે છે. આ શાંત પરંપરાગત માર્ગદર્શન છે.",benefits:"પરંપરા મુજબ {stone} {sign} રાશિના લોકોને મનની શાંતિ, સાચા નિર્ણયો અને રોજના કામમાં સ્થિરતામાં સહારો આપે છે એમ માનવામાં આવે છે. આ પાક્કું વચન નથી.",how:"{stone} સામાન્ય રીતે {day} એ {metal} માં જડાવીને {finger} માં પહેરવામાં આવે છે. પહેલા થોડા દિવસ પહેરીને જુઓ કેવું લાગે છે.",caution:"પહેરતા પહેલાં સારા જ્યોતિષી પાસે તમારી કુંડળી જરૂર ચેક કરાવો. કુંડળી સાથે મેળ ન ખાતું રત્ન શાંતિને બદલે ચિંતા આપી શકે છે."},
  ml:{intro:"{sign} രാശിയുടെ പരമ്പരാഗത ശുഭ രത്നം {stone} ആണ്, ഇത് {planet} ഗ്രഹവുമായി ബന്ധപ്പെട്ടതാണെന്ന് വിശ്വസിക്കുന്നു. ഇത് ശാന്തമായ പരമ്പരാഗത മാർഗനിർദേശമാണ്.",benefits:"പരമ്പരാഗതമായി {stone} {sign} രാശിക്കാർക്ക് മനസ്സമാധാനം, ശരിയായ തീരുമാനങ്ങൾ, ദൈനംദിന ജോലിയിൽ സ്ഥിരത എന്നിവയ്ക്ക് തുണയാകുമെന്ന് വിശ്വസിക്കുന്നു. ഇത് ഉറപ്പുള്ള വാഗ്ദാനമല്ല.",how:"{stone} സാധാരണയായി {day} {metal} ൽ പതിച്ച് {finger} ൽ ധരിക്കുന്നു. ആദ്യം കുറച്ച് ദിവസം ധരിച്ച് എങ്ങനെയുണ്ടെന്ന് നോക്കുക.",caution:"ധരിക്കുന്നതിന് മുമ്പ് നല്ല ജ്യോതിഷിയെക്കൊണ്ട് നിങ്ങളുടെ ജാതകം തീർച്ചയായും പരിശോധിപ്പിക്കുക. ജാതകത്തിന് ചേരാത്ത രത്നം സമാധാനത്തിന് പകരം ആശങ്ക നൽകാം."},
};
export function gemstoneFactValues(slug:string, lang:string){
  const f=GEMSTONE_FACTS[slug]; const l=lang in GEMSTONE_LABELS?lang:"en";
  return f?{day:DAYS[f.day][l],metal:METALS[f.metal][l],finger:FINGERS[f.finger][l]}:{day:"",metal:"",finger:""};
}
export function gemstoneSections(slug:string, lang:string, signName:string, planetName:string){
  const c=getGemstoneContent(slug); if(!c) return [];
  const l=lang in GEMSTONE_LABELS?lang:"en"; const lb=GEMSTONE_LABELS[l]; const fv=gemstoneFactValues(slug,l);
  const stone=l==="hi"?c.hi.stone:c.en.stone;
  const fill=(s:string)=>s.replaceAll("{sign}",signName).replaceAll("{stone}",stone).replaceAll("{planet}",planetName).replaceAll("{day}",fv.day).replaceAll("{metal}",fv.metal).replaceAll("{finger}",fv.finger);
  let intro:string,benefits:string,how:string,caution:string;
  if(l==="en"){intro=`The traditional auspicious stone for ${signName} is ${stone}, linked with ${planetName}. This is calm, hopeful traditional guidance.`;benefits=c.en.benefits;how=c.en.howToWear;caution=c.en.caution;}
  else if(l==="hi"){intro=`${signName} राशि का पारंपरिक शुभ रत्न ${stone} है, जो ${planetName} ग्रह से जुड़ा माना जाता है। यह शांत, उम्मीद भरा पारंपरिक मार्गदर्शन है।`;benefits=c.hi.benefits;how=c.hi.howToWear;caution=c.hi.caution;}
  else {const t=TPL[l];intro=fill(t.intro);benefits=fill(t.benefits);how=fill(t.how);caution=fill(t.caution);}
  const dayMetal=`${lb.day}: ${fv.day} • ${lb.metal}: ${fv.metal} • ${lb.finger}: ${fv.finger}`;
  return [
    {heading:lb.stone,body:intro},
    {heading:lb.benefits,body:benefits},
    {heading:lb.how,body:how},
    {heading:lb.dayMetal,body:dayMetal},
    {heading:lb.caution,body:caution},
  ];
}
