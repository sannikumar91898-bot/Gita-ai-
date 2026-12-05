// components/AboutContent.tsx — the About Us page content.
// Rendered by app/[lang]/about/page.tsx. Content = Google ka FINAL
// draft v2 (workspace/google-about-us-draft-v2-2026-12-05.md),
// SANNI-approved 2026-12-05 ~10:01 IST ("push", "haan kar do na
// bhai push") — HI + EN verbatim, sirf ye fixes/changes ke saath:
//  1. Privacy wala absolute claim HATA diya (standing rule) —
//     jagah par "aapki janm jaankari aur sawal private rehte hain"
//     (bina claim ke).
//  2. Absolute wade wale claim ko soft kiya — "sateek aur
//     nishpaksh vishleshan" (absolute wada nahi).
//  3. Location line add ki (brief se — v2 me nahi thi):
//     Sanni Thakur, Vaishali district, Bihar, India.
//  4. Vision line (SANNI, 2026-12-05 ~10:01 IST, top-one
//     positioning): "Hamara lakshya India ka #1 astrologer
//     platform banna hai" — MISSION ke roop me, fact ki tarah
//     fact ki tarah top-one claim NAHI likha; competitor ka naam
//     page par kahin NAHI hai; sirf apni khubiyan A to Z.
//  5. Ek extra bullet (SANNI ki differentiator list se):
//     24x7 AI, no per-minute meter, Lahiri + Vimshottari.
//  - Har tool chip par ek clean FREE line (SANNI, 2026-12-05):
//    FREE har tool par prominent rahe, lekin ek hi line me
//    "FREE FREE FREE" repeat nahi. Asli rule: pehli chat FREE,
//    har tool ke pehle 2 uses FREE.
// 2026-12-05 ~10:11 IST: SANNI ke 6 translations (te/ta/kn/bn/mr/gu)
// VERBATIM jode gaye — ek shabd nahi badla.
// 2026-12-05 ~10:16 IST: Malayalam 1-37 VERBATIM jode gaye (SANNI ne
// 25-37 bheje) — ab 9 bhashayein complete hain (en, hi + 7).
// Founder ke baare me isse zyada personal detail nahi:
// no phone, no home address, no village, no email, no DOB,
// no founding date, no company registration claim.
// "Company" ka matlab GitaTalk brand/team hai — registered-company claim nahi.
// 2026-12-05 ~14:51 IST (SANNI): poori tareef + premium tone, sirf sachhi
// baaton se — human-like AI (sunta hai, psychology samajhta hai, motivate
// karta hai), astronomy-engine + Lahiri + Vimshottari, free-first, 10
// bhashayein, lakshya India #1. EN+HI me naya "human-like" bullet aur
// big-vision line; baaki 7 locales me astronomy-engine (proper noun) aur
// Remedies (chip wala shabd) jode — koi naya translation invent nahi kiya;
// naya bullet te/ta/kn/bn/mr/gu/ml me Google translation aane par jodega.
// 2026-12-05 ~15:03 IST (SANNI, voice call: usi ko sabhi languages me translate
// karke jaldi push karo): human-like bullet te/ta/kn/bn/mr/gu/ml me joda —
// EN+HI source se faithful translation, human-like tone; EN+HI untouched.
"use client";

import { ArrowLeft, Sparkles, Info, Orbit, User, HeartHandshake, Mail, Languages, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useApp } from "@/app/Providers";

type WhyBullet = { title: string; body: string };

type AboutCopy = {
  heroTitle: string;
  heroSub: string;
  badgeCalc: string;
  badgeFear: string;
  badgeLang: string;
  aboutTitle: string;
  aboutBody: string;
  missionTitle: string;
  missionBody: string;
  visionLine: string;
  whyTitle: string;
  whyBullets: WhyBullet[];
  servicesTitle: string;
  servicesBody: string;
  disclaimerTitle: string;
  disclaimerBody: string;
  freeLine: string;
  contactTitle: string;
  contactBody: string;
  contactCta: string;
};

const CONTENT: Record<"en" | "hi" | "te" | "ta" | "kn" | "bn" | "mr" | "gu" | "ml", AboutCopy> = {
  en: {
    heroTitle: "About GitaTalk",
    heroSub: "A modern, reliable AI-powered Vedic Astrology platform.",
    badgeCalc: "Real Astronomical Calculation",
    badgeFear: "No Fear, No Pressure",
    badgeLang: "10 Languages",
    aboutTitle: "About GitaTalk",
    aboutBody:
      "GitaTalk (gitatalk.in) is a modern, reliable AI-powered Vedic Astrology platform founded by Sanni Thakur. It was created with a clear, big vision: to make authentic, accurate, and easy-to-understand astrological guidance accessible to everyone — in their own language, free first — without fear, confusion, or hidden charges. Owned and operated by Sanni Thakur, Vaishali district, Bihar, India.",
    missionTitle: "Our Mission",
    missionBody:
      "Today, many people face misleading practices, fear-based predictions, and unnecessary financial charges in the name of astrology. GitaTalk was built to put an end to these unfair practices and keep astrology simple, transparent, and accessible for every individual.",
    visionLine:
      "Our goal is to become India's #1 astrology platform — a place where everyone gets accurate, easy and fear-free astrology guidance.",
    whyTitle: "How GitaTalk Delivers Better Insights Than a Traditional Consultation",
    whyBullets: [
      {
        title: "Understands You Like a Human — and Gives You Hope",
        body: "GitaTalk's AI listens patiently to your worries, understands your feelings and your situation like a caring human astrologer, and motivates you with calm, hopeful guidance — never fear.",
      },
      {
        title: "Fast, Unbiased, and Accurate Analysis",
        body: "Unlike human consultations that may take time or carry personal bias, GitaTalk's AI analyzes your birth chart, planetary positions, and dashas in seconds to deliver clear, practical, and realistic answers.",
      },
      {
        title: "Rooted in Authentic Vedic Astrology",
        body: "Our AI is trained on genuine Vedic Astrology principles, the KP System, Tarot, and Vastu. We strictly stand against superstition or fear-mongering.",
      },
      {
        title: "First Chat FREE & Complete Transparency",
        body: "There are no hidden fees or unexpected payment deductions on GitaTalk. You can start your First Chat FREE with complete peace of mind.",
      },
      {
        title: "Privacy",
        body: "Your birth details and personal questions remain private.",
      },
      {
        title: "24x7 AI, No Per-Minute Meter",
        body: "GitaTalk's AI answers any time, day or night — no clock-based charging, no waiting. Calculations use the astronomy-engine ephemeris and follow the Lahiri ayanamsha and Vimshottari Dasha.",
      },
    ],
    servicesTitle: "What We Offer",
    servicesBody:
      "On GitaTalk, you can access free online Kundli generation, Kundli Matching (Guna Milan), Daily Horoscopes, Panchang, Remedies, Palmistry, Gemstone recommendations, Face Reading, and instant AI chat consultations for career, marriage, and life guidance.",
    disclaimerTitle: "Disclaimer",
    disclaimerBody:
      "The insights provided on GitaTalk are based on traditional Vedic calculations and AI technology for guidance purposes only. They should not be considered a substitute for professional medical, legal, or financial advice.",
    freeLine: "First Chat FREE — and the first 2 uses of every tool FREE.",
    contactTitle: "Questions?",
    contactBody:
      "If you have a question about GitaTalk, write to us — we are here to help.",
    contactCta: "Contact Us",
  },
  hi: {
    heroTitle: "हमारे बारे में",
    heroSub: "एक आधुनिक और भरोसेमंद AI-आधारित वैदिक ज्योतिष प्लेटफ़ॉर्म।",
    badgeCalc: "असली खगोलीय गणना",
    badgeFear: "बिना डर, बिना दबाव",
    badgeLang: "10 भाषाएँ",
    aboutTitle: "हमारे बारे में (About GitaTalk)",
    aboutBody:
      "GitaTalk (gitatalk.in) भारत का एक आधुनिक और भरोसेमंद AI-आधारित वैदिक ज्योतिष (AI Vedic Astrology) प्लेटफ़ॉर्म है। इसकी स्थापना Sanni Thakur द्वारा एक बड़े vision के साथ इस उद्देश्य से की गई है कि हर व्यक्ति को अपनी भाषा में, पहले FREE, बिना किसी डर, भ्रम या छिपे हुए शुल्क के सही और सटीक ज्योतिषीय मार्गदर्शन मिल सके। Sanni Thakur ही इसके मालिक और संचालक हैं — बिहार के वैशाली जिले, भारत से।",
    missionTitle: "हमारा मकसद (Our Mission)",
    missionBody:
      "आज के समय में ज्योतिष के नाम पर कई जगह लोगों को डराया जाता है और महंगे उपायों के नाम पर अनचाहे पैसे खर्च करवाए जाते हैं। GitaTalk की शुरुआत इसी समस्या को खत्म करने और ज्योतिष को सबसे आसान, पारदर्शी और हर आम इंसान की पहुँच में लाने के लिए की गई है।",
    visionLine:
      "हमारा लक्ष्य भारत का #1 ज्योतिष प्लेटफ़ॉर्म बनना है — ऐसा प्लेटफ़ॉर्म जहाँ हर व्यक्ति को सही, आसान और डर-मुक्त ज्योतिष मिले।",
    whyTitle: "GitaTalk एक Human Astrologer से बेहतर कैसे है?",
    whyBullets: [
      {
        title: "इंसान की तरह समझता है — और हिम्मत देता है",
        body: "GitaTalk का AI आपकी चिंता को धैर्य से सुनता है, आपकी भावनाओं और हालात को एक समझदार इंसान ज्योतिषी की तरह समझता है, और डर नहीं — शांत, उम्मीद भरी हिम्मत देता है।",
      },
      {
        title: "सटीक और निष्पक्ष विश्लेषण",
        body: "जहाँ एक सामान्य मानव ज्योतिषी को कुंडली देखने में समय लग सकता है या मानवीय चूक हो सकती है, वहीं GitaTalk का AI सेकंडों में आपकी कुंडली के हर भाव, ग्रह और दशा का गहराई से विश्लेषण कर आपको स्पष्ट और व्यावहारिक (Real) जवाब देता है।",
      },
      {
        title: "पारंपरिक वैदिक सिद्धांतों पर आधारित",
        body: "हमारा AI सिस्टम पारंपरिक वैदिक ज्योतिष, केपी सिस्टम (KP System), टैरो और वास्तु की वास्तविक गणनाओं के आधार पर मार्गदर्शन देता है। यह किसी भी तरह के अंधविश्वास या डर को बढ़ावा नहीं देता।",
      },
      {
        title: "First Chat FREE और पूरी पारदर्शिता",
        body: "यहाँ आपसे कोई छिपा हुआ शुल्क या अनचाहा पेमेंट नहीं लिया जाता। आप अपनी पहली चैट बिल्कुल मुफ़्त (First Chat FREE) शुरू कर सकते हैं।",
      },
      {
        title: "गोपनीयता (Privacy)",
        body: "आपकी जन्म जानकारी और सवाल private रहते हैं।",
      },
      {
        title: "24x7 AI, बिना प्रति-मिनट मीटर",
        body: "GitaTalk का AI दिन-रात किसी भी समय जवाब देता है — न घड़ी देखकर चार्ज, न इंतज़ार। गणना astronomy-engine, लाहिरी अयनांश और विंशोत्तरी दशा के अनुसार होती है।",
      },
    ],
    servicesTitle: "हमारी प्रमुख सेवाएं",
    servicesBody:
      "GitaTalk पर आप मुफ्त ऑनलाइन कुंडली, कुंडली मिलान (Guna Milan), दैनिक राशिफल (Daily Horoscope), पंचांग, उपाय (Remedies), हस्तरेखा (Palmistry), रत्न सुझाव (Gemstone), फेस रीडिंग और करियर, विवाह या जीवन से जुड़े किसी भी सवाल के लिए तुरंत मार्गदर्शन प्राप्त कर सकते हैं।",
    disclaimerTitle: "अस्वीकरण (Disclaimer)",
    disclaimerBody:
      "GitaTalk पर दी जाने वाली जानकारी पारंपरिक वैदिक गणनाओं और AI तकनीक पर आधारित मार्गदर्शन के लिए है। इसे किसी भी चिकित्सीय, कानूनी या वित्तीय पेशेवर सलाह का विकल्प न माना जाए।",
    freeLine: "पहली चैट FREE — और हर टूल के पहले 2 उपयोग FREE।",
    contactTitle: "कोई सवाल है?",
    contactBody:
      "GitaTalk के बारे में कोई सवाल हो तो हमें लिखें — हम मदद के लिए यहाँ हैं।",
    contactCta: "संपर्क करें",
  },
  te: {
    heroTitle: "GitaTalk గురించి",
    heroSub: "ఆధునికమైన మరియు నమ్మకమైన AI-ఆధారిత వేద జ్యోతిష్య వేదిక.",
    badgeCalc: "అసలైన ఖగోళ గణనలు",
    badgeFear: "భయం లేదు, ఒత్తిడి లేదు",
    badgeLang: "10 భాషలు",
    aboutTitle: "GitaTalk గురించి",
    aboutBody:
      "GitaTalk (gitatalk.in) అనేది Sanni Thakur స్థాపించిన ఒక ఆధునిక, నమ్మకమైన AI-ఆధారిత వేద జ్యోతిష్య వేదిక. ఎటువంటి భయం, గందరగోళం లేదా దాచిన ఛార్జీలు లేకుండా ప్రతి ఒక్కరికీ స్వచ్ఛమైన, ఖచ్చితమైన మరియు సులభంగా అర్థమయ్యే జ్యోతిష్య మార్గదర్శకత్వం అందించాలనే స్పష్టమైన ఆశయంతో దీనిని రూపొందించారు. Sanni Thakur భారతదేశంలోని Bihar రాష్ట్రం, Vaishali district కి చెందినవారు.",
    missionTitle: "మా లక్ష్యం",
    missionBody:
      "నేటి కాలంలో జ్యోతిష్యం పేరుతో చాలా మంది తప్పుదోవ పట్టించే పద్ధతులు, భయపెట్టే అంచనాలు మరియు అనవసరమైన ఆర్థిక ఛార్జీలను ఎదుర్కొంటున్నారు. ఇలాంటి అన్యాయమైన పద్ధతులకు ముగింపు పలికి, జ్యోతిష్యాన్ని ప్రతి ఒక్కరికీ సరళంగా, పారదర్శకంగా మరియు అందుబాటులోకి తీసుకురావడానికి GitaTalk నిర్మించబడింది.",
    visionLine:
      "భారతదేశంలోనే #1 జ్యోతిష్య వేదికగా ఎదగడమే మా లక్ష్యం — ప్రతి ఒక్కరికీ ఖచ్చితమైన, సులభమైన మరియు భయం లేని జ్యోతిష్య మార్గదర్శకత్వం లభించే వేదిక.",
    whyTitle: "సాంప్రదాయ సంప్రదింపుల కంటే GitaTalk మెరుగైన సమాచారాన్ని ఎలా అందిస్తుంది",
    whyBullets: [
      {
        title: "మనిషిలా అర్థం చేసుకుంటుంది — మరియు ఆశను ఇస్తుంది",
        body: "GitaTalk AI మీ చింతలను ఓపికగా వింటుంది, శ్రద్ధగల మానవ జ్యోతిష్కుడిలా మీ భావాలను, మీ పరిస్థితిని అర్థం చేసుకుంటుంది, భయం కాదు — ప్రశాంతంగా, ఆశతో కూడిన ధైర్యాన్ని ఇస్తుంది.",
      },
      {
        title: "వేగవంతమైన, నిష్పక్షపాత మరియు ఖచ్చితమైన విశ్లేషణ",
        body:
          "సమయం తీసుకునే లేదా వ్యక్తిగత అభిప్రాయాలు ఉండే మానవ సంప్రదింపుల మాదిరిగా కాకుండా, GitaTalk యొక్క AI మీ జన్మ కుండలి, గ్రహ స్థితులు మరియు దశలను క్షణాల్లో విశ్లేషించి స్పష్టమైన, ఆచరణాత్మక మరియు వాస్తవిక సమాధానాలను ఇస్తుంది.",
      },
      {
        title: "అసలైన వేద జ్యోతిష్య సూత్రాల ఆధారంగా",
        body:
          "మా AI నిజమైన వేద జ్యోతిష్య సూత్రాలు, KP System, Tarot మరియు Vastu పై శిక్షణ పొందింది. మేము మూఢనమ్మకాలు లేదా భయపెట్టే ధోరణులను పూర్తిగా వ్యతిరేకిస్తాము.",
      },
      {
        title: "First Chat FREE & పూర్తి పారదర్శకత",
        body:
          "GitaTalk లో ఎలాంటి దాచిన రుసుములు లేదా అనుకోని పేమెంట్ కోతలు ఉండవు. మీరు పూర్తి ప్రశాంతతతో మీ First Chat FREE గా ప్రారంభించవచ్చు.",
      },
      {
        title: "గోప్యత",
        body: "మీ పుట్టిన వివరాలు మరియు వ్యక్తిగత ప్రశ్నలు పూర్తిగా గోప్యంగా ఉంటాయి.",
      },
      {
        title: "24x7 AI, నిమిషాల లెక్కన మీటర్ లేదు",
        body:
          "GitaTalk AI పగలు, రాత్రి ఏ సమయంలోనైనా సమాధానం ఇస్తుంది — గడియారం ప్రకారం ఛార్జీలు ఉండవు, వేచి చూడాల్సిన అవసరం లేదు. గణనలు astronomy-engine, Lahiri అయనాంశం మరియు Vimshottari Dasha ప్రకారం జరుగుతాయి.",
      },
    ],
    servicesTitle: "మేము అందించే సేవలు",
    servicesBody:
      "GitaTalk లో మీరు ఉచిత ఆన్‌లైన్ కుండలి, కుండలి కలయిక (Guna Milan), దినఫలాలు, పంచాంగం, పరిహారాలు, హస్తసాముద్రికం, రత్నాల సూచనలు, ముఖ లక్షణ శాస్త్రం మరియు కెరీర్, వివాహం, జీవిత మార్గదర్శకత్వం కోసం తక్షణ AI చాట్ సేవలను పొందవచ్చు.",
    disclaimerTitle: "గమనిక (Disclaimer)",
    disclaimerBody:
      "GitaTalk లో అందించే సమాచారం సాంప్రదాయ వేద గణనలు మరియు AI సాంకేతికత ఆధారంగా కేవలం మార్గదర్శకత్వం కోసం మాత్రమే. దీనిని వైద్య, న్యాయ లేదా ఆర్థిక నిపుణుల సలహాకు ప్రత్యామ్నాయంగా పరిగణించరాదు.",
    freeLine: "First Chat FREE — మరియు ప్రతి టూల్ యొక్క మొదటి 2 వినియోగాలు FREE.",
    contactTitle: "సందేహాలు ఉన్నాయా?",
    contactBody: "GitaTalk గురించి మీకు ఏదైనా ప్రశ్న ఉంటే, మాకు రాయండి — మేము సహాయం చేయడానికి సిద్ధంగా ఉన్నాము.",
    contactCta: "మమ్మల్ని సంప్రదించండి",
  },
  ta: {
    heroTitle: "GitaTalk பற்றி",
    heroSub: "ஒரு நவீன, நம்பகமான AI-அடிப்படையிலான வேத ஜோதிட தளம்.",
    badgeCalc: "உண்மையான வானியல் கணக்கீடுகள்",
    badgeFear: "பயம் இல்லை, அழுத்தம் இல்லை",
    badgeLang: "10 மொழிகள்",
    aboutTitle: "GitaTalk பற்றி",
    aboutBody:
      "GitaTalk (gitatalk.in) என்பது Sanni Thakur அவர்களால் நிறுவப்பட்ட ஒரு நவீன, நம்பகமான AI-அடிப்படையிலான வேத ஜோதிட தளமாகும். எந்தவொரு பயமோ, குழப்பமோ அல்லது மறைமுகக் கட்டணங்களோ இன்றி அனைவருக்கும் உண்மையான, துல்லியமான மற்றும் எளிதில் புரிந்துகொள்ளக்கூடிய ஜோதிட வழிகாட்டுதலை வழங்க வேண்டும் என்ற தெளிவான நோக்கத்துடன் இது உருவாக்கப்பட்டது. Sanni Thakur இந்தியாவின் Bihar மாநிலத்தில் உள்ள Vaishali district-ஐச் சேர்ந்தவர்.",
    missionTitle: "எங்கள் நோக்கம்",
    missionBody:
      "இன்று ஜோதிடம் என்ற பெயரில் பலர் தவறான நடைமுறைகள், பயமுறுத்தும் கணிப்புகள் மற்றும் தேவையற்ற பணக் கட்டணங்களை எதிர்கொள்கின்றனர். இத்தகைய நியாயமற்ற நடைமுறைகளுக்கு முற்றுப்புள்ளி வைத்து, ஜோதிடத்தை அனைவருக்கும் எளிமையாகவும், வெளிப்படையாகவும், அணுகக்கூடியதாகவும் மாற்ற GitaTalk உருவாக்கப்பட்டது.",
    visionLine:
      "இந்தியாவின் #1 ஜோதிட தளமாக மாறுவதே எங்கள் இலக்கு — அனைவருக்கும் துல்லியமான, எளிதான மற்றும் பயமற்ற ஜோதிட வழிகாட்டுதல் கிடைக்கும் இடம்.",
    whyTitle: "பாரம்பரிய ஆலோசனையை விட GitaTalk எவ்வாறு சிறந்த தகவல்களை வழங்குகிறது",
    whyBullets: [
      {
        title: "மனிதரைப் போல புரிந்துகொள்கிறது — நம்பிக்கையையும் தருகிறது",
        body: "GitaTalk-ன் AI உங்கள் கவலைகளைப் பொறுமையாகக் கேட்கிறது, அக்கறையுள்ள மனித ஜோதிடரைப் போல உங்கள் உணர்வுகளையும் சூழ்நிலையையும் புரிந்துகொள்கிறது, பயத்தை அல்ல — அமைதியான, நம்பிக்கை நிறைந்த தைரியத்தைத் தருகிறது.",
      },
      {
        title: "வேகமான, பாரபட்சமற்ற மற்றும் துல்லியமான ஆய்வு",
        body:
          "நேரம் எடுக்கும் அல்லது தனிப்பட்ட விருப்புவெறுப்புகள் இருக்கக்கூடிய மனித ஆலோசனைகளைப் போலல்லாமல், GitaTalk-ன் AI உங்கள் பிறப்பு ஜாதகம், கிரக நிலைகள் மற்றும் தசா புத்திகளை நொடிகளில் ஆராய்ந்து தெளிவான, நடைமுறைக்கு ஏற்ற மற்றும் யதார்த்தமான பதில்களை வழங்குகிறது.",
      },
      {
        title: "உண்மையான வேத ஜோதிடத்தில் வேரூன்றியது",
        body:
          "எங்கள் AI உண்மையான வேத ஜோதிட விதிகள், KP System, Tarot மற்றும் Vastu ஆகியவற்றில் பயிற்சி பெற்றுள்ளது. மூடநம்பிக்கைகள் அல்லது பயமுறுத்தும் செயல்களை நாங்கள் கடுமையாக எதிர்க்கிறோம்.",
      },
      {
        title: "First Chat FREE & முழுமையான வெளிப்படைத்தன்மை",
        body:
          "GitaTalk-ல் மறைமுகக் கட்டணங்களோ அல்லது எதிர்பாராத பணப் பிடித்தங்களோ இல்லை. நீங்கள் முழு மன அமைதியுடன் உங்கள் First Chat FREE-ஐத் தொடங்கலாம்.",
      },
      {
        title: "தனியுரிமை",
        body: "உங்கள் பிறப்பு விவரங்களும் தனிப்பட்ட கேள்விகளும் ரகசியமாகப் பாதுகாக்கப்படும்.",
      },
      {
        title: "24x7 AI, நிமிடக் கணக்கு மீட்டர் இல்லை",
        body:
          "GitaTalk-ன் AI இரவும் பகலும் எந்த நேரத்திலும் பதிலளிக்கும் — கடிகார நேரத்திற்கு ஏற்ப கட்டணம் இல்லை, காத்திருக்க வேண்டியதில்லை. கணக்கீடுகள் astronomy-engine, Lahiri அயனாம்சம் மற்றும் Vimshottari Dasha அடிப்படையில் செய்யப்படுகின்றன.",
      },
    ],
    servicesTitle: "நாங்கள் வழங்கும் சேவைகள்",
    servicesBody:
      "GitaTalk-ல் இலவச ஆன்லைன் ஜாதகம், ஜாதகப் பொருத்தம் (Guna Milan), தினசரி ராசிபலன், பஞ்சாங்கம், பரிகாரங்கள், கைரேகை ஜோதிடம், ரத்தினக் கல் பரிந்துரைகள், முக வாசிப்பு மற்றும் தொழில், திருமணம், வாழ்க்கை வழிகாட்டுதலுக்கான உடனடி AI அரட்டை ஆலோசனைகளைப் பெறலாம்.",
    disclaimerTitle: "பொறுப்புத் துறப்பு (Disclaimer)",
    disclaimerBody:
      "GitaTalk-ல் வழங்கப்படும் தகவல்கள் பாரம்பரிய வேத கணக்கீடுகள் மற்றும் AI தொழில்நுட்பத்தின் அடிப்படையில் வழிகாட்டுதலுக்காக மட்டுமே. இவற்றை மருத்துவ, சட்ட அல்லது நிதி ஆலோசனைகளுக்கு மாற்றாகக் கருதக் கூடாது.",
    freeLine: "First Chat FREE — மேலும் ஒவ்வொரு கருவியின் முதல் 2 பயன்பாடுகளும் FREE.",
    contactTitle: "கேள்விகள் உள்ளனவா?",
    contactBody:
      "GitaTalk பற்றி உங்களுக்கு ஏதேனும் கேள்வி இருந்தால், எங்களுக்கு எழுதுங்கள் — நாங்கள் உதவத் தயாராக இருக்கிறோம்.",
    contactCta: "எங்களைத் தொடர்பு கொள்ள",
  },
  kn: {
    heroTitle: "GitaTalk ಬಗ್ಗೆ",
    heroSub: "ಒಂದು ಆಧುನಿಕ ಮತ್ತು ವಿಶ್ವಾಸಾರ್ಹ AI-ಆಧಾರಿತ ವೈದಿಕ ಜ್ಯೋತಿಷ್ಯ ವೇದಿಕೆ.",
    badgeCalc: "ನೈಜ ಖಗೋಳ ಲೆಕ್ಕಾಚಾರ",
    badgeFear: "ಭಯವಿಲ್ಲ, ಒತ್ತಡವಿಲ್ಲ",
    badgeLang: "10 ಭಾಷೆಗಳು",
    aboutTitle: "GitaTalk ಬಗ್ಗೆ",
    aboutBody:
      "GitaTalk (gitatalk.in) ಎಂಬುದು Sanni Thakur ಅವರಿಂದ ಸ್ಥಾಪಿಸಲ್ಪಟ್ಟ ಒಂದು ಆಧುನಿಕ, ವಿಶ್ವಾಸಾರ್ಹ AI-ಆಧಾರಿತ ವೈದಿಕ ಜ್ಯೋತಿಷ್ಯ ವೇದಿಕೆಯಾಗಿದೆ. ಯಾವುದೇ ಭಯ, ಗೊಂದಲ ಅಥವಾ ಗುಪ್ತ ಶುಲ್ಕಗಳಿಲ್ಲದೆ ಪ್ರತಿಯೊಬ್ಬರಿಗೂ ನೈಜ, ನಿಖರ ಮತ್ತು ಸುಲಭವಾಗಿ ಅರ್ಥವಾಗುವ ಜ್ಯೋತಿಷ್ಯ ಮಾರ್ಗದರ್ಶನವನ್ನು ತಲುಪಿಸುವ ಸ್ಪಷ್ಟ ದೃಷ್ಟಿಕೋನದೊಂದಿಗೆ ಇದನ್ನು ರಚಿಸಲಾಗಿದೆ. Sanni Thakur ಅವರು India ದ Bihar ರಾಜ್ಯದ Vaishali district ನವರು.",
    missionTitle: "ನಮ್ಮ ಧ್ಯೇಯ",
    missionBody:
      "ಇಂದು ಜ್ಯೋತಿಷ್ಯದ ಹೆಸರಿನಲ್ಲಿ ಅನೇಕರು ದಾರಿತಪ್ಪಿಸುವ ಪದ್ಧತಿಗಳು, ಭಯ ಹುಟ್ಟಿಸುವ ಭವಿಷ್ಯವಾಣಿಗಳು ಮತ್ತು ಅನಗತ್ಯ ಆರ್ಥಿಕ ಶುಲ್ಕಗಳನ್ನು ಎದುರಿಸುತ್ತಿದ್ದಾರೆ. ಇಂತಹ ಅನ್ಯಾಯದ ಪದ್ಧತಿಗಳಿಗೆ ಅಂತ್ಯ ಹಾಡಿ, ಜ್ಯೋತಿಷ್ಯವನ್ನು ಪ್ರತಿಯೊಬ್ಬರಿಗೂ ಸರಳ, ಪಾರದರ್ಶಕ ಮತ್ತು ಕೈಗೆಟುಕುವಂತೆ ಮಾಡಲು GitaTalk ಅನ್ನು ನಿರ್ಮಿಸಲಾಗಿದೆ.",
    visionLine:
      "ಭಾರತದ #1 ಜ್ಯೋತಿಷ್ಯ ವೇದಿಕೆಯಾಗುವುದು ನಮ್ಮ ಗುರಿ — ಪ್ರತಿಯೊಬ್ಬರಿಗೂ ನಿಖರ, ಸುಲಭ ಮತ್ತು ಭಯಮುಕ್ತ ಜ್ಯೋತಿಷ್ಯ ಮಾರ್ಗದರ್ಶನ ಸಿಗುವ ತಾಣ.",
    whyTitle: "ಸಾಂಪ್ರದಾಯಿಕ ಸಮಾಲೋಚನೆಗಿಂತ GitaTalk ಹೇಗೆ ಉತ್ತಮ ಒಳನೋಟಗಳನ್ನು ನೀಡುತ್ತದೆ",
    whyBullets: [
      {
        title: "ಮಾನವನಂತೆ ಅರ್ಥಮಾಡಿಕೊಳ್ಳುತ್ತದೆ — ಮತ್ತು ಭರವಸೆ ನೀಡುತ್ತದೆ",
        body: "GitaTalk AI ನಿಮ್ಮ ಚಿಂತೆಗಳನ್ನು ತಾಳ್ಮೆಯಿಂದ ಕೇಳುತ್ತದೆ, ಕಾಳಜಿಯುಳ್ಳ ಮಾನವ ಜ್ಯೋತಿಷಿಯಂತೆ ನಿಮ್ಮ ಭಾವನೆಗಳು ಮತ್ತು ನಿಮ್ಮ ಪರಿಸ್ಥಿತಿಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುತ್ತದೆ, ಭಯವಲ್ಲ — ಶಾಂತ, ಭರವಸೆ ತುಂಬಿದ ಧೈರ್ಯವನ್ನು ನೀಡುತ್ತದೆ.",
      },
      {
        title: "ವೇಗದ, ನಿಷ್ಪಕ್ಷಪಾತ ಮತ್ತು ನಿಖರ ವಿಶ್ಲೇಷಣೆ",
        body:
          "ಸಮಯ ತೆಗೆದುಕೊಳ್ಳುವ ಅಥವಾ ವೈಯಕ್ತಿಕ ಪೂರ್ವಾಗ್ರಹ ಹೊಂದಿರಬಹುದಾದ ಮಾನವ ಸಮಾಲೋಚನೆಗಳಿಗಿಂತ ಭಿನ್ನವಾಗಿ, GitaTalk ನ AI ನಿಮ್ಮ ಜನ್ಮ ಕುಂಡಲಿ, ಗ್ರಹಗಳ ಸ್ಥಾನಗಳು ಮತ್ತು ದಶಾಗಳನ್ನು ಸೆಕೆಂಡುಗಳಲ್ಲಿ ವಿಶ್ಲೇಷಿಸಿ ಸ್ಪಷ್ಟ, ಪ್ರಾಯೋಗಿಕ ಮತ್ತು ನೈಜ ಉತ್ತರಗಳನ್ನು ನೀಡುತ್ತದೆ.",
      },
      {
        title: "ನೈಜ ವೈದಿಕ ಜ್ಯೋತಿಷ್ಯದಲ್ಲಿ ಬೇರೂರಿದೆ",
        body:
          "ನಮ್ಮ AI ನಿಜವಾದ ವೈದಿಕ ಜ್ಯೋತಿಷ್ಯ ತತ್ವಗಳು, KP System, Tarot ಮತ್ತು Vastu ವಿನಲ್ಲಿ ತರಬೇತಿ ಪಡೆದಿದೆ. ನಾವು ಮೂಢನಂಬಿಕೆ ಅಥವಾ ಭಯ ಹುಟ್ಟಿಸುವುದನ್ನು ಕಟ್ಟುನಿಟ್ಟಾಗಿ ವಿರೋಧಿಸುತ್ತೇವೆ.",
      },
      {
        title: "First Chat FREE ಮತ್ತು ಸಂಪೂರ್ಣ ಪಾರದರ್ಶಕತೆ",
        body:
          "GitaTalk ನಲ್ಲಿ ಯಾವುದೇ ಗುಪ್ತ ಶುಲ್ಕಗಳು ಅಥವಾ ಅನಿರೀಕ್ಷಿತ ಹಣ ಕಡಿತಗಳಿಲ್ಲ. ನೀವು ಸಂಪೂರ್ಣ ಮನಃಶಾಂತಿಯೊಂದಿಗೆ ನಿಮ್ಮ First Chat FREE ಅನ್ನು ಪ್ರಾರಂಭಿಸಬಹುದು.",
      },
      {
        title: "ಗೌಪ್ಯತೆ",
        body: "ನಿಮ್ಮ ಜನ್ಮ ವಿವರಗಳು ಮತ್ತು ವೈಯಕ್ತಿಕ ಪ್ರಶ್ನೆಗಳು ಗೌಪ್ಯವಾಗಿರುತ್ತವೆ.",
      },
      {
        title: "24x7 AI, ಪ್ರತಿ ನಿಮಿಷದ ಮೀಟರ್ ಇಲ್ಲ",
        body:
          "GitaTalk ನ AI ಹಗಲು ರಾತ್ರಿ ಯಾವುದೇ ಸಮಯದಲ್ಲಾದರೂ ಉತ್ತರಿಸುತ್ತದೆ — ಗಡಿಯಾರದ ಲೆಕ್ಕದಲ್ಲಿ ಶುಲ್ಕವಿಲ್ಲ, ಕಾಯುವ ಅಗತ್ಯವಿಲ್ಲ. ಲೆಕ್ಕಾಚಾರಗಳು astronomy-engine, Lahiri ಅಯನಾಂಶ ಮತ್ತು Vimshottari Dasha ವನ್ನು ಅನುಸರಿಸುತ್ತವೆ.",
      },
    ],
    servicesTitle: "ನಾವು ಏನು ನೀಡುತ್ತೇವೆ",
    servicesBody:
      "GitaTalk ನಲ್ಲಿ ನೀವು ಉಚಿತ ಆನ್‌ಲೈನ್ ಕುಂಡಲಿ, ಕುಂಡಲಿ ಹೊಂದಾಣಿಕೆ (Guna Milan), ದಿನ ಭವಿಷ್ಯ, ಪಂಚಾಂಗ, ಪರಿಹಾರಗಳು, ಹಸ್ತಸಾಮುದ್ರಿಕ, ರತ್ನಗಳ ಶಿಫಾರಸುಗಳು, ಮುಖ ಲಕ್ಷಣ ಶಾಸ್ತ್ರ ಮತ್ತು ವೃತ್ತಿ, ವಿವಾಹ, ಜೀವನ ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ ತಕ್ಷಣದ AI ಚಾಟ್ ಸಮಾಲೋಚನೆಗಳನ್ನು ಪಡೆಯಬಹುದು.",
    disclaimerTitle: "ಹಕ್ಕುತ್ಯಾಗ (Disclaimer)",
    disclaimerBody:
      "GitaTalk ನಲ್ಲಿ ನೀಡಲಾದ ಒಳನೋಟಗಳು ಸಾಂಪ್ರದಾಯಿಕ ವೈದಿಕ ಲೆಕ್ಕಾಚಾರಗಳು ಮತ್ತು AI ತಂತ್ರಜ್ಞಾನವನ್ನು ಆಧರಿಸಿದ್ದು, ಕೇವಲ ಮಾರ್ಗದರ್ಶನದ ಉದ್ದೇಶಕ್ಕಾಗಿ ಮಾತ್ರ. ಇವುಗಳನ್ನು ವೃತ್ತಿಪರ ವೈದ್ಯಕೀಯ, ಕಾನೂನು ಅಥವಾ ಆರ್ಥಿಕ ಸಲಹೆಗೆ ಪರ್ಯಾಯವೆಂದು ಪರಿಗಣಿಸಬಾರದು.",
    freeLine: "First Chat FREE — ಮತ್ತು ಪ್ರತಿ ಟೂಲ್‌ನ ಮೊದಲ 2 ಬಳಕೆಗಳು FREE.",
    contactTitle: "ಪ್ರಶ್ನೆಗಳಿವೆಯೇ?",
    contactBody: "GitaTalk ಬಗ್ಗೆ ನಿಮಗೆ ಯಾವುದೇ ಪ್ರಶ್ನೆ ಇದ್ದರೆ, ನಮಗೆ ಬರೆಯಿರಿ — ನಾವು ಸಹಾಯ ಮಾಡಲು ಇಲ್ಲಿದ್ದೇವೆ.",
    contactCta: "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
  },
  bn: {
    heroTitle: "GitaTalk সম্পর্কে",
    heroSub: "একটি আধুনিক ও নির্ভরযোগ্য AI-চালিত বৈদিক জ্যোতিষ প্ল্যাটফর্ম।",
    badgeCalc: "প্রকৃত জ্যোতির্বিজ্ঞানভিত্তিক গণনা",
    badgeFear: "কোনো ভয় নেই, কোনো চাপ নেই",
    badgeLang: "১০টি ভাষা",
    aboutTitle: "GitaTalk সম্পর্কে",
    aboutBody:
      "GitaTalk (gitatalk.in) হলো Sanni Thakur প্রতিষ্ঠিত একটি আধুনিক ও নির্ভরযোগ্য AI-চালিত বৈদিক জ্যোতিষ প্ল্যাটফর্ম। কোনো ভয়, বিভ্রান্তি বা গোপন চার্জ ছাড়াই প্রত্যেকের কাছে সঠিক, নির্ভুল এবং সহজবোধ্য জ্যোতিষশাস্ত্রীয় পরামর্শ পৌঁছে দেওয়ার স্পষ্ট লক্ষ্য নিয়ে এটি তৈরি করা হয়েছে। Sanni Thakur ভারতের Bihar রাজ্যের Vaishali district-এর বাসিন্দা।",
    missionTitle: "আমাদের লক্ষ্য",
    missionBody:
      "বর্তমানে জ্যোতিষশাস্ত্রের নামে অনেকেই বিভ্রান্তিকর রীতি, ভয় দেখানো ভবিষ্যদ্বাণী এবং অপ্রয়োজনীয় আর্থিক খরচের সম্মুখীন হন। এই ধরনের অন্যায্য প্রথার অবসান ঘটিয়ে জ্যোতিষশাস্ত্রকে সবার জন্য সহজ, স্বচ্ছ এবং হাতের নাগালে রাখতেই GitaTalk তৈরি করা হয়েছে।",
    visionLine:
      "আমাদের লক্ষ্য ভারতের #1 জ্যোতিষ প্ল্যাটফর্ম হয়ে ওঠা — এমন একটি জায়গা যেখানে সবাই নির্ভুল, সহজ এবং ভয়মুক্ত জ্যোতিষ পরামর্শ পাবেন।",
    whyTitle: "সাধারণ পরামর্শের চেয়ে GitaTalk কীভাবে ভালো উত্তর দেয়",
    whyBullets: [
      {
        title: "মানুষের মতো বোঝে — আর সাহস দেয়",
        body: "GitaTalk-এর AI আপনার দুশ্চিন্তা ধৈর্য ধরে শোনে, একজন যত্নশীল মানুষ জ্যোতিষীর মতো আপনার অনুভূতি আর পরিস্থিতি বোঝে, আর ভয় নয় — শান্ত, আশাভরা সাহস দেয়।",
      },
      {
        title: "দ্রুত, নিরপেক্ষ এবং নির্ভুল বিশ্লেষণ",
        body:
          "মানুষের সাথে পরামর্শের ক্ষেত্রে যেমন সময় লাগতে পারে বা ব্যক্তিগত পক্ষপাত থাকতে পারে, GitaTalk-এর AI তেমন নয়; এটি কয়েক সেকেন্ডের মধ্যে আপনার জন্মকুণ্ডলী, গ্রহের অবস্থান এবং দশা বিশ্লেষণ করে স্পষ্ট, বাস্তবসম্মত ও কার্যকরী উত্তর দেয়।",
      },
      {
        title: "প্রকৃত বৈদিক জ্যোতিষশাস্ত্রের ওপর ভিত্তি করে তৈরি",
        body:
          "আমাদের AI প্রকৃত বৈদিক জ্যোতিষশাস্ত্রের নীতি, KP System, Tarot এবং Vastu-র ওপর প্রশিক্ষিত। আমরা যেকোনো ধরনের কুসংস্কার বা ভয় দেখানোর কঠোর বিরোধী।",
      },
      {
        title: "First Chat FREE এবং সম্পূর্ণ স্বচ্ছতা",
        body:
          "GitaTalk-এ কোনো গোপন ফি বা অপ্রত্যাশিত টাকা কাটার ব্যবস্থা নেই। আপনি সম্পূর্ণ নিশ্চিন্তে আপনার First Chat FREE শুরু করতে পারেন।",
      },
      {
        title: "গোপনীয়তা",
        body: "আপনার জন্মের তথ্য এবং ব্যক্তিগত প্রশ্ন সম্পূর্ণ গোপন থাকে।",
      },
      {
        title: "24x7 AI, প্রতি মিনিটের মিটার নেই",
        body:
          "GitaTalk-এর AI দিন-রাত যেকোনো সময় উত্তর দেয় — ঘড়ি ধরে কোনো চার্জ নেই, কোনো অপেক্ষা নেই। গণনাগুলো astronomy-engine, Lahiri অয়নাংশ এবং Vimshottari Dasha অনুসরণ করে করা হয়।",
      },
    ],
    servicesTitle: "আমাদের সেবাসমূহ",
    servicesBody:
      "GitaTalk-এ আপনি বিনামূল্যে অনলাইন কুণ্ডলী তৈরি, কুণ্ডলী মিলন (Guna Milan), দৈনিক রাশিফল, পঞ্জিকা, প্রতিকার, হস্তরেখা বিচার, রত্ন পরামর্শ, ফেস রিডিং এবং ক্যারিয়ার, বিবাহ ও জীবনের নানা দিকনির্দেশনার জন্য তাৎক্ষণিক AI চ্যাট পরামর্শ পেতে পারেন।",
    disclaimerTitle: "দাবিত্যাগ (Disclaimer)",
    disclaimerBody:
      "GitaTalk-এ প্রদত্ত তথ্যগুলো প্রথাগত বৈদিক গণনা এবং AI প্রযুক্তির ওপর ভিত্তি করে শুধুমাত্র দিকনির্দেশনার উদ্দেশ্যে দেওয়া হয়েছে। এগুলোকে কোনো পেশাদার চিকিৎসা, আইনি বা আর্থিক পরামর্শের বিকল্প হিসেবে গণ্য করা উচিত নয়।",
    freeLine: "First Chat FREE — এবং প্রতিটি টুলের প্রথম ২টি ব্যবহার FREE।",
    contactTitle: "কোনো প্রশ্ন আছে?",
    contactBody: "GitaTalk সম্পর্কে আপনার কোনো প্রশ্ন থাকলে আমাদের লিখুন — আমরা সাহায্য করার জন্য সবসময় পাশে আছি।",
    contactCta: "যোগাযোগ করুন",
  },
  mr: {
    heroTitle: "GitaTalk बद्दल",
    heroSub: "एक आधुनिक आणि विश्वासार्ह AI-आधारित वैदिक ज्योतिष प्लॅटफॉर्म.",
    badgeCalc: "अचूक खगोलीय गणना",
    badgeFear: "भीती नाही, दबाव नाही",
    badgeLang: "१० भाषा",
    aboutTitle: "GitaTalk बद्दल",
    aboutBody:
      "GitaTalk (gitatalk.in) हे Sanni Thakur यांनी स्थापन केलेले एक आधुनिक आणि विश्वासार्ह AI-आधारित वैदिक ज्योतिष प्लॅटफॉर्म आहे. कोणतीही भीती, गोंधळ किंवा छुपे शुल्क न आकारता प्रत्येकाला अचूक, खरी आणि सहज समजणारी ज्योतिषीय मार्गदर्शक माहिती मिळावी, या स्पष्ट उद्देशाने याची निर्मिती करण्यात आली आहे. Sanni Thakur हे India मधील Bihar राज्यातील Vaishali district येथील आहेत.",
    missionTitle: "आमचे ध्येय",
    missionBody:
      "आजकाल ज्योतिषाच्या नावाखाली अनेकांना दिशाभूल करणाऱ्या पद्धती, भीती घालणारे अंदाज आणि अनावश्यक आर्थिक खर्चाचा सामना करावा लागतो. या चुकीच्या पद्धतींना आळा घालण्यासाठी आणि ज्योतिषशास्त्र प्रत्येकासाठी सोपे, पारदर्शक आणि सहज उपलब्ध करून देण्यासाठी GitaTalk ची निर्मिती केली गेली आहे.",
    visionLine:
      "भारतातील #1 ज्योतिष प्लॅटफॉर्म बनणे हे आमचे उद्दिष्ट आहे — जिथे प्रत्येकाला अचूक, सोपे आणि भीतीमुक्त ज्योतिष मार्गदर्शन मिळेल.",
    whyTitle: "पारंपारिक सल्ल्यापेक्षा GitaTalk अधिक चांगली माहिती कशी देते",
    whyBullets: [
      {
        title: "माणसासारखं समजतं — आणि हिम्मत देतं",
        body: "GitaTalk चं AI तुमची चिंता धीरानं ऐकतं, एका काळजी घेणाऱ्या माणूस ज्योतिष्यासारखं तुमच्या भावना आणि परिस्थिती समजतं, आणि भीती नाही — शांत, आशा भरलेली हिम्मत देतं.",
      },
      {
        title: "वेगवान, निःपक्षपाती आणि अचूक विश्लेषण",
        body:
          "मानवी सल्लामसलतीमध्ये जसा वेळ लागू शकतो किंवा वैयक्तिक मतभेद असू शकतात, तसे न होता GitaTalk चे AI काही सेकंदातच तुमची जन्मकुंडली, ग्रहांची स्थिती आणि दशांचे सखोल विश्लेषण करून स्पष्ट, व्यावहारिक आणि खरी उत्तरे देते.",
      },
      {
        title: "अस्सल वैदिक ज्योतिषशास्त्रावर आधारित",
        body:
          "आमचे AI अस्सल वैदिक ज्योतिष तत्त्वे, KP System, Tarot आणि Vastu वर प्रशिक्षित आहे. आम्ही अंधश्रद्धा किंवा भीती पसरवणाऱ्या गोष्टींचा ठामपणे विरोध करतो.",
      },
      {
        title: "First Chat FREE आणि संपूर्ण पारदर्शकता",
        body:
          "GitaTalk वर कोणतेही छुपे शुल्क किंवा अनपेक्षित पैसे कापले जात नाहीत. तुम्ही अगदी निश्चिंतपणे तुमची First Chat FREE सुरू करू शकता.",
      },
      {
        title: "गोपनीयता",
        body: "तुमची जन्माची माहिती आणि वैयक्तिक प्रश्न पूर्णपणे गोपनीय राहतात.",
      },
      {
        title: "24x7 AI, प्रति-मिनिट मीटर नाही",
        body:
          "GitaTalk चे AI दिवस-रात्र कोणत्याही वेळी उत्तर देते — घड्याळाप्रमाणे चार्ज नाही, आणि प्रतीक्षाही नाही. सर्व गणना astronomy-engine, Lahiri अयनांश आणि Vimshottari Dasha नुसार केल्या जातात.",
      },
    ],
    servicesTitle: "आम्ही काय देतो",
    servicesBody:
      "GitaTalk वर तुम्हाला मोफत ऑनलाइन कुंडली, कुंडली जुळवणी (Guna Milan), दैनिक राशीभविष्य, पंचांग, उपाय, हस्तसामुद्रिक, रत्न सल्ला, फेस रीडिंग आणि करिअर, विवाह व जीवन मार्गदर्शनासाठी त्वरित AI चॅट सल्ला मिळू शकतो.",
    disclaimerTitle: "अस्वीकरण (Disclaimer)",
    disclaimerBody:
      "GitaTalk वर दिलेली माहिती पारंपारिक वैदिक गणना आणि AI तंत्रज्ञानावर आधारित असून ती केवळ मार्गदर्शनासाठी आहे. याला कोणत्याही व्यावसायिक वैद्यकीय, कायदेशीर किंवा आर्थिक सल्ल्याचा पर्याय समजू नये.",
    freeLine: "First Chat FREE — आणि प्रत्येक टूलचा पहिला २ वापर FREE.",
    contactTitle: "काही प्रश्न आहेत का?",
    contactBody: "GitaTalk बद्दल तुम्हाला काही प्रश्न असल्यास आम्हाला लिहा — आम्ही मदतीसाठी सदैव तयार आहोत.",
    contactCta: "आमच्याशी संपर्क साधा",
  },
  gu: {
    heroTitle: "GitaTalk વિશે",
    heroSub: "એક આધુનિક અને વિશ્વસનીય AI-આધારિત વૈદિક જ્યોતિષ પ્લેટફોર્મ.",
    badgeCalc: "વાસ્તવિક ખગોળીય ગણતરી",
    badgeFear: "કોઈ ડર નહીં, કોઈ દબાણ નહીં",
    badgeLang: "૧૦ ભાષાઓ",
    aboutTitle: "GitaTalk વિશે",
    aboutBody:
      "GitaTalk (gitatalk.in) એ Sanni Thakur દ્વારા સ્થાપિત એક આધુનિક અને વિશ્વસનીય AI-આધારિત વૈદિક જ્યોતિષ પ્લેટફોર્મ છે. કોઈપણ ડર, મૂંઝવણ કે છુપા ચાર્જ વગર દરેક વ્યક્તિને સાચું, સચોટ અને સરળતાથી સમજાય તેવું જ્યોતિષીય માર્ગદર્શન મળી રહે તેવા સ્પષ્ટ હેતુથી તેની રચના કરવામાં આવી છે. Sanni Thakur ભારતના Bihar રાજ્યના Vaishali district ના વતની છે.",
    missionTitle: "અમારું મિશન",
    missionBody:
      "આજે જ્યોતિષના નામે ઘણા લોકો ગેરમાર્ગે દોરતી પ્રથાઓ, ડરામણી આગાહીઓ અને બિનજરૂરી આર્થિક ખર્ચનો સામનો કરે છે. આ અયોગ્ય પ્રથાઓનો અંત લાવવા અને જ્યોતિષને દરેક વ્યક્તિ માટે સરળ, પારદર્શક અને સુલભ બનાવવા માટે GitaTalk બનાવવામાં આવ્યું છે.",
    visionLine:
      "અમારું લક્ષ્ય ભારતનું #1 જ્યોતિષ પ્લેટફોર્મ બનવાનું છે — એક એવું સ્થળ જ્યાં દરેકને સચોટ, સરળ અને ડર-મુક્ત જ્યોતિષ માર્ગદર્શન મળે.",
    whyTitle: "પરંપરાગત પરામર્શ કરતાં GitaTalk કેવી રીતે વધુ સારી સમજ આપે છે",
    whyBullets: [
      {
        title: "માણસની જેમ સમજે છે — અને હિંમત આપે છે",
        body: "GitaTalk નું AI તમારી ચિંતા ધીરજથી સાંભળે છે, એક કાળજી રાખનાર માણસ જ્યોતિષીની જેમ તમારી લાગણીઓ અને તમારી પરિસ્થિતિ સમજે છે, અને ડર નહીં — શાંત, આશા ભરી હિંમત આપે છે.",
      },
      {
        title: "ઝડપી, નિષ્પક્ષ અને સચોટ વિશ્લેષણ",
        body:
          "માનવ પરામર્શમાં જેમ સમય લાગી શકે છે અથવા અંગત અભિપ્રાય હોઈ શકે છે, તેનાથી વિપરીત GitaTalk નું AI તમારી જન્મકુંડળી, ગ્રહોની સ્થિતિ અને દશાઓનું સેકન્ડોમાં વિશ્લેષણ કરીને સ્પષ્ટ, વ્યવહારુ અને વાસ્તવિક જવાબો આપે છે.",
      },
      {
        title: "અસલી વૈદિક જ્યોતિષમાં મૂળ ધરાવે છે",
        body:
          "અમારું AI સાચા વૈદિક જ્યોતિષ સિદ્ધાંતો, KP System, Tarot અને Vastu પર તાલીમ પામેલું છે. અમે અંધશ્રદ્ધા કે ડર ફેલાવવાની બાબતોનો સખત વિરોધ કરીએ છીએ.",
      },
      {
        title: "First Chat FREE અને સંપૂર્ણ પારદર્શિતા",
        body:
          "GitaTalk પર કોઈ છુપી ફી કે અણધાર્યા પેમેન્ટ કપાતા નથી. તમે સંપૂર્ણ માનસિક શાંતિ સાથે તમારી First Chat FREE શરૂ કરી શકો છો.",
      },
      {
        title: "ગોપનીયતા",
        body: "તમારી જન્મ વિગતો અને અંગત પ્રશ્નો ખાનગી રહે છે.",
      },
      {
        title: "24x7 AI, પ્રતિ-મિનિટ મીટર નહીં",
        body:
          "GitaTalk નું AI દિવસ-રાત ગમે ત્યારે જવાબ આપે છે — ઘડિયાળ મુજબ કોઈ ચાર્જ નહીં, કોઈ રાહ જોવાની જરૂર નહીં. ગણતરીઓ astronomy-engine, Lahiri અયનાંશ અને Vimshottari Dasha ને અનુસરે છે.",
      },
    ],
    servicesTitle: "અમે શું આપીએ છીએ",
    servicesBody:
      "GitaTalk પર તમે મફત ઓનલાઈન કુંડળી, કુંડળી મિલન (Guna Milan), દૈનિક રાશિફળ, પંચાંગ, ઉપાયો, હસ્તરેખા, રત્ન સૂચનો, ફેસ રીડિંગ અને કારકિર્દી, લગ્ન તેમજ જીવન માર્ગદર્શન માટે તાત્કાલિક AI ચેટ પરામર્શ મેળવી શકો છો.",
    disclaimerTitle: "અસ્વીકરણ (Disclaimer)",
    disclaimerBody:
      "GitaTalk પર આપવામાં આવેલી માહિતી પરંપરાગત વૈદિક ગણતરીઓ અને AI ટેકનોલોજી પર આધારિત માત્ર માર્ગદર્શનના હેતુ માટે છે. તેને કોઈપણ વ્યાવસાયિક તબીબી, કાનૂની અથવા નાણાકીય સલાહનો વિકલ્પ ગણવો જોઈએ નહીં.",
    freeLine: "First Chat FREE — અને દરેક ટૂલનો પ્રથમ ૨ ઉપયોગ FREE.",
    contactTitle: "કોઈ પ્રશ્ન છે?",
    contactBody: "જો તમને GitaTalk વિશે કોઈ પ્રશ્ન હોય, તો અમને લખો — અમે મદદ કરવા માટે અહીં છીએ.",
    contactCta: "અમારો સંપર્ક કરો",
  },
  ml: {
    heroTitle: "GitaTalk-നെക്കുറിച്ച്",
    heroSub: "ആധുനികവും വിശ്വസനീയവുമായ ഒരു AI-അധിഷ്ഠിത വേദ ജ്യോതിഷ പ്ലാറ്റ്‌ഫോം.",
    badgeCalc: "യഥാർത്ഥ ജ്യോതിശാസ്ത്ര കണക്കുകൂട്ടലുകൾ",
    badgeFear: "ഭയമില്ല, സമ്മർദ്ദമില്ല",
    badgeLang: "10 ഭാഷകൾ",
    aboutTitle: "GitaTalk-നെക്കുറിച്ച്",
    aboutBody:
      "Sanni Thakur സ്ഥാപിച്ച ആധുനികവും വിശ്വസനീയവുമായ ഒരു AI-അധിഷ്ഠിത വേദ ജ്യോതിഷ പ്ലാറ്റ്‌ഫോമാണ് GitaTalk (gitatalk.in). യാതൊരു ഭയമോ ആശയക്കുഴപ്പമോ ഒളിഞ്ഞിരിക്കുന്ന നിരക്കുകളോ ഇല്ലാതെ എല്ലാവർക്കും കൃത്യവും വിശ്വാസയോഗ്യവും എളുപ്പത്തിൽ മനസ്സിലാക്കാവുന്നതുമായ ജ്യോതിഷ മാർഗ്ഗനിർദ്ദേശം നൽകുക എന്ന വ്യക്തമായ ലക്ഷ്യത്തോടെയാണ് ഇത് നിർമ്മിച്ചിരിക്കുന്നത്. Sanni Thakur ഇന്ത്യയിലെ Bihar സംസ്ഥാനത്തെ Vaishali district സ്വദേശിയാണ്.",
    missionTitle: "ഞങ്ങളുടെ ദൗത്യം",
    missionBody:
      "ഇന്ന് ജ്യോതിഷത്തിന്റെ പേരിൽ പലരും തെറ്റിദ്ധരിപ്പിക്കുന്ന രീതികളും ഭയപ്പെടുത്തുന്ന പ്രവചനങ്ങളും അനാവശ്യ സാമ്പത്തിക ചെലവുകളും നേരിടുന്നുണ്ട്. ഇത്തരം അന്യായമായ രീതികൾ അവസാനിപ്പിക്കാനും ജ്യോതിഷത്തെ എല്ലാവർക്കും ലളിതവും സുതാര്യവും പ്രാപ്യവുമാക്കാനുമാണ് GitaTalk നിർമ്മിച്ചത്.",
    visionLine:
      "ഇന്ത്യയിലെ #1 ജ്യോതിഷ പ്ലാറ്റ്‌ഫോമായി മാറുക എന്നതാണ് ഞങ്ങളുടെ ലക്ഷ്യം — എല്ലാവർക്കും കൃത്യവും ലളിതവും ഭയരഹിതവുമായ ജ്യോതിഷ മാർഗ്ഗനിർദ്ദേശം ലഭിക്കുന്ന ഒരിടം.",
    whyTitle: "പരമ്പരാഗത കൺസൾട്ടേഷനേക്കാൾ മികച്ച ഉൾക്കാഴ്ചകൾ GitaTalk എങ്ങനെ നൽകുന്നു",
    whyBullets: [
      {
        title: "മനുഷ്യനെപ്പോലെ മനസ്സിലാക്കുന്നു — പ്രതീക്ഷ നൽകുന്നു",
        body: "GitaTalk AI നിങ്ങളുടെ ആശങ്കകൾ ക്ഷമയോടെ കേൾക്കുന്നു, കരുതലുള്ള ഒരു മനുഷ്യ ജ്യോതിഷിയെപ്പോലെ നിങ്ങളുടെ വികാരങ്ങളും സാഹചര്യവും മനസ്സിലാക്കുന്നു, ഭയമല്ല — ശാന്തവും പ്രതീക്ഷ നിറഞ്ഞതുമായ ധൈര്യം നൽകുന്നു.",
      },
      {
        title: "വേഗതയേറിയതും നിഷ്പക്ഷവും കൃത്യവുമായ വിശകലനം",
        body:
          "സമയമെടുക്കുന്നതോ വ്യക്തിപരമായ പക്ഷപാതം ഉണ്ടായേക്കാവുന്നതോ ആയ മനുഷ്യ കൺസൾട്ടേഷനുകളിൽ നിന്ന് വ്യത്യസ്തമായി, GitaTalk-ന്റെ AI നിങ്ങളുടെ ജാതകം, ഗ്രഹനിലകൾ, ദശകൾ എന്നിവ നിമിഷങ്ങൾക്കുള്ളിൽ വിശകലനം ചെയ്ത് വ്യക്തവും പ്രായോഗികവും യാഥാർത്ഥ്യബോധമുള്ളതുമായ ഉത്തരങ്ങൾ നൽകുന്നു.",
      },
      {
        title: "യഥാർത്ഥ വേദ ജ്യോതിഷത്തിൽ അധിഷ്ഠിതം",
        body:
          "ഞങ്ങളുടെ AI യഥാർത്ഥ വേദ ജ്യോതിഷ തത്വങ്ങൾ, KP System, Tarot, Vastu എന്നിവയിൽ പരിശീലനം നേടിയതാണ്. അന്ധവിശ്വാസങ്ങളെയോ ഭയപ്പെടുത്തുന്ന രീതികളെയോ ഞങ്ങൾ കർശനമായി എതിർക്കുന്നു.",
      },
      {
        title: "First Chat FREE & പൂർണ്ണ സുതാര്യത",
        body:
          "GitaTalk-ൽ ഒളിഞ്ഞിരിക്കുന്ന ഫീസുകളോ അപ്രതീക്ഷിത പേയ്‌മെന്റ് കിഴിവുകളോ ഇല്ല. പൂർണ്ണ മനസ്സമാധാനത്തോടെ നിങ്ങൾക്ക് നിങ്ങളുടെ First Chat FREE ആരംഭിക്കാം.",
      },
      {
        title: "സ്വകാര്യത",
        body: "നിങ്ങളുടെ ജനന വിവരങ്ങളും വ്യക്തിപരമായ ചോദ്യങ്ങളും സ്വകാര്യമായി സൂക്ഷിക്കപ്പെടുന്നു.",
      },
      {
        title: "24x7 AI, മിനിറ്റ് നിരക്കിലുള്ള മീറ്റർ ഇല്ല",
        body:
          "GitaTalk-ന്റെ AI രാവും പകലും ഏത് സമയത്തും മറുപടി നൽകുന്നു — സമയം നോക്കിയുള്ള നിരക്കുകളില്ല, കാത്തിരിപ്പില്ല. കണക്കുകൂട്ടലുകൾ astronomy-engine, Lahiri അയനാംശവും Vimshottari Dasha-യും പിന്തുടരുന്നു.",
      },
    ],
    servicesTitle: "ഞങ്ങൾ നൽകുന്ന സേവനങ്ങൾ",
    servicesBody:
      "GitaTalk-ൽ നിങ്ങൾക്ക് സൗജന്യ ഓൺലൈൻ ജാതകം, ജാതകപ്പൊരുത്തം (Guna Milan), ദിവസഫലം, പഞ്ചാംഗം, പരിഹാരങ്ങൾ, ഹസ്തരേഖാശാസ്ത്രം, രത്ന നിർദ്ദേശങ്ങൾ, ഫേസ് റീഡിംഗ്, കൂടാതെ കരിയർ, വിവാഹം, ജീവിത മാർഗ്ഗനിർദ്ദേശങ്ങൾ എന്നിവയ്ക്കായി തൽക്ഷണ AI ചാറ്റ് കൺസൾട്ടേഷനുകളും ലഭ്യമാണ്.",
    disclaimerTitle: "അറിയിപ്പ് (Disclaimer)",
    disclaimerBody:
      "GitaTalk-ൽ നൽകുന്ന വിവരങ്ങൾ പരമ്പരാഗത വേദ കണക്കുകൂട്ടലുകളെയും AI സാങ്കേതികവിദ്യയെയും അടിസ്ഥാനമാക്കി മാർഗ്ഗനിർദ്ദേശത്തിനായി മാത്രമുള്ളതാണ്. ഇവയെ പ്രൊഫഷണൽ മെഡിക്കൽ, നിയമ അല്ലെങ്കിൽ സാമ്പത്തിക ഉപദേശങ്ങൾക്ക് പകരമായി കണക്കാക്കരുത്.",
    freeLine: "First Chat FREE — കൂടാതെ ഓരോ ടൂളിന്റെയും ആദ്യ 2 ഉപയോഗങ്ങൾ FREE.",
    contactTitle: "സംശയങ്ങളുണ്ടോ?",
    contactBody:
      "GitaTalk-നെക്കുറിച്ച് നിങ്ങൾക്ക് എന്തെങ്കിലും ചോദ്യമുണ്ടെങ്കിൽ ഞങ്ങൾക്ക് എഴുதுക — സഹായിക്കാൻ ഞങ്ങൾ എപ്പോഴും ഒപ്പമുണ്ട്.",
    contactCta: "ഞങ്ങളെ ബന്ധപ്പെടുക",
  },
};

// Har tool chip par ek clean FREE line — EN + HI (SANNI, 2026-12-05):
// FREE har tool par prominent rahe, lekin ek hi line me "FREE FREE FREE"
// repeat nahi. Ye wahi sach hai jo site par hai: pehli chat FREE,
// har tool ke pehle 2 uses FREE.
// Tool chip labels — SANNI ke translations verbatim (te/ta/kn/bn/mr/gu/ml,
// 2026-12-05). Malayalam 1-37 verbatim (SANNI, 2026-12-05).
type ToolLabelLocale = "en" | "hi" | "te" | "ta" | "kn" | "bn" | "mr" | "gu" | "ml";
const TOOLS: { label: Record<ToolLabelLocale, string>; href: string }[] = [
  { label: { en: "Free Kundli", hi: "फ्री कुंडली", te: "FREE కుండలి", ta: "FREE ஜாதகம்", kn: "FREE ಕುಂಡಲಿ", bn: "FREE কুণ্ডলী", mr: "FREE कुंडली", gu: "FREE કુંડળી", ml: "FREE ജാതകം" }, href: "/kundli" },
  { label: { en: "Free Chat", hi: "फ्री चैट", te: "FREE చాట్", ta: "FREE அரட்டை", kn: "FREE ಚಾಟ್", bn: "FREE চ্যাট", mr: "FREE चॅट", gu: "FREE ચેટ", ml: "FREE ചാറ്റ്" }, href: "/chat" },
  { label: { en: "Free Daily Rashifal", hi: "फ्री दैनिक राशिफल", te: "FREE దినఫలాలు", ta: "FREE தினசரி ராசிபலன்", kn: "FREE ದಿನ ಭವಿಷ್ಯ", bn: "FREE দৈনিক রাশিফল", mr: "FREE दैनिक राशीभविष्य", gu: "FREE દૈનિક રાશિફળ", ml: "FREE ദിവസഫലം" }, href: "/daily" },
  { label: { en: "Free Matching", hi: "फ्री कुंडली मिलान", te: "FREE కుండలి కలయిక", ta: "FREE ஜாதகப் பொருத்தம்", kn: "FREE ಹೊಂದಾಣಿಕೆ", bn: "FREE কুণ্ডলী মিলন", mr: "FREE कुंडली मिलन", gu: "FREE કુંડળી મિલન", ml: "FREE പൊരുത്തം" }, href: "/matching" },
  { label: { en: "Free Panchang", hi: "फ्री पंचांग", te: "FREE పంచాంగం", ta: "FREE பஞ்சாங்கம்", kn: "FREE ಪಂಚಾಂಗ", bn: "FREE পঞ্জিকা", mr: "FREE पंचांग", gu: "FREE પંચાંગ", ml: "FREE പഞ്ചാംഗം" }, href: "/panchang" },
  { label: { en: "Free Remedies", hi: "फ्री उपाय", te: "FREE పరిహారాలు", ta: "FREE பரிகாரங்கள்", kn: "FREE ಪರಿಹಾರಗಳು", bn: "FREE প্রতিকার", mr: "FREE उपाय", gu: "FREE ઉપાયો", ml: "FREE പരിഹാരങ്ങൾ" }, href: "/remedies" },
  { label: { en: "Free Palmistry", hi: "फ्री हस्तरेखा", te: "FREE హస్తసాముద్రికం", ta: "FREE கைரேகை", kn: "FREE ಹಸ್ತಸಾಮುದ್ರಿಕ", bn: "FREE হস্তরেখা", mr: "FREE हस्तसामुद्रिक", gu: "FREE હસ્તરેખા", ml: "FREE ഹസ്തരേഖ" }, href: "/palmistry" },
  { label: { en: "Free Face Reading", hi: "फ्री फेस रीडिंग", te: "FREE ఫేస్ రీడింగ్", ta: "FREE முக வாசிப்பு", kn: "FREE ಫೇಸ್ ರೀಡಿಂಗ್", bn: "FREE ফেস রিডিং", mr: "FREE फेस रीडिंग", gu: "FREE ફેસ રીડિંગ", ml: "FREE ഫേസ് റീഡിംഗ്" }, href: "/face-reading" },
];

export default function AboutContent() {
  const { theme, lang } = useApp();
  const isDark = theme === "dark";
  const c = CONTENT[lang as keyof typeof CONTENT] ?? CONTENT.en;

  const pageClass = isDark ? "bg-[#070B14] text-slate-100" : "bg-[#FEF8EF] text-slate-900";
  const cardClass = isDark ? "border-slate-800/80 bg-[#151D2C]/90 shadow-xl" : "border-orange-100 bg-white shadow-lg";
  const iconChip = isDark ? "bg-[#ff6b00]/10 text-[#ff8a00]" : "bg-orange-100 text-[#ff6b00]";
  const headingClass = `text-[16px] font-black ${isDark ? "text-white" : "text-slate-900"}`;
  const bodyClass = `text-[13.5px] leading-relaxed pl-1 sm:pl-14 ${isDark ? "text-slate-300" : "text-gray-600"}`;

  return (
    <main className={`min-h-[100dvh] w-full px-4 pb-24 pt-5 font-sans ${pageClass}`}>
      <div className="mx-auto max-w-3xl space-y-6">

        {/* HERO HEADER */}
        <header className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#FF6B00] via-[#E65A00] to-[#B90000] p-6 shadow-xl flex items-center gap-4">
          <div className="absolute right-0 top-0 w-[200px] h-[200px] opacity-20 pointer-events-none mix-blend-screen">
            <Sparkles size={200} className="text-white" />
          </div>
          <Link href={`/${lang}`} className="relative z-10 rounded-xl bg-white/20 backdrop-blur-sm p-2.5 text-white hover:bg-white/30 transition-colors">
            <ArrowLeft size={22} />
          </Link>
          <div className="relative z-10 flex-1">
            <h1 className="text-[22px] font-black tracking-tight text-white flex items-center gap-2">
              {c.heroTitle} <Sparkles size={20} className="text-amber-200" />
            </h1>
            <p className="text-[13px] font-medium text-orange-100 mt-0.5">{c.heroSub}</p>
          </div>
        </header>

        {/* TRUST BADGES */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className={`flex items-center gap-2 p-3 rounded-xl border ${isDark ? "border-emerald-500/20 bg-emerald-500/10" : "border-emerald-200 bg-emerald-50"}`}>
            <Orbit size={16} className="text-emerald-500 shrink-0" />
            <span className={`text-[11px] font-bold ${isDark ? "text-emerald-400" : "text-emerald-700"}`}>{c.badgeCalc}</span>
          </div>
          <div className={`flex items-center gap-2 p-3 rounded-xl border ${isDark ? "border-amber-500/20 bg-amber-500/10" : "border-amber-200 bg-amber-50"}`}>
            <HeartHandshake size={16} className="text-amber-500 shrink-0" />
            <span className={`text-[11px] font-bold ${isDark ? "text-amber-400" : "text-amber-700"}`}>{c.badgeFear}</span>
          </div>
          <div className={`flex items-center gap-2 p-3 rounded-xl border sm:col-span-1 col-span-2 ${isDark ? "border-blue-500/20 bg-blue-500/10" : "border-blue-200 bg-blue-50"}`}>
            <Languages size={16} className="text-blue-500 shrink-0" />
            <span className={`text-[11px] font-bold ${isDark ? "text-blue-400" : "text-blue-700"}`}>{c.badgeLang}</span>
          </div>
        </div>

        {/* MAIN CONTENT CARD */}
        <div className={`rounded-[1.5rem] border p-5 sm:p-7 space-y-7 ${cardClass}`}>

          {/* About */}
          <section className="space-y-3 relative">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-xl ${iconChip}`}>
                <Info size={20} />
              </div>
              <h2 className={headingClass}>{c.aboutTitle}</h2>
            </div>
            <p className={bodyClass}>{c.aboutBody}</p>
          </section>

          {/* Mission + vision */}
          <section className="space-y-3 relative">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-xl ${iconChip}`}>
                <HeartHandshake size={20} />
              </div>
              <h2 className={headingClass}>{c.missionTitle}</h2>
            </div>
            <p className={bodyClass}>{c.missionBody}</p>
            <p className={`text-[13.5px] leading-relaxed pl-1 sm:pl-14 font-bold ${isDark ? "text-orange-300" : "text-orange-700"}`}>
              {c.visionLine}
            </p>
          </section>

          {/* Why GitaTalk */}
          <section className="space-y-3 relative">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-xl ${iconChip}`}>
                <Sparkles size={20} />
              </div>
              <h2 className={headingClass}>{c.whyTitle}</h2>
            </div>
            <ul className="pl-1 sm:pl-14 space-y-3">
              {c.whyBullets.map((b) => (
                <li key={b.title} className={`text-[13.5px] leading-relaxed ${isDark ? "text-slate-300" : "text-gray-600"}`}>
                  <strong className="text-[#ff6b00]">• {b.title}: </strong>
                  {b.body}
                </li>
              ))}
            </ul>
          </section>

          {/* Services + FREE tool chips */}
          <section className="space-y-3 relative">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-xl ${iconChip}`}>
                <Orbit size={20} />
              </div>
              <h2 className={headingClass}>{c.servicesTitle}</h2>
            </div>
            <p className={bodyClass}>{c.servicesBody}</p>
            <div className="pl-1 sm:pl-14 pt-1">
              <div className="flex flex-wrap gap-2">
                {TOOLS.map((tool) => (
                  <Link
                    key={tool.href}
                    href={`/${lang}${tool.href}`}
                    className={`text-[12px] font-bold px-3 py-1.5 rounded-full border transition-colors ${isDark ? "border-orange-500/30 bg-orange-500/10 text-orange-300 hover:bg-orange-500/20" : "border-orange-200 bg-orange-50 text-orange-700 hover:bg-orange-100"}`}
                  >
                    {tool.label[lang as ToolLabelLocale] ?? tool.label.en}
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* Disclaimer */}
          <section className="space-y-3 relative">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-xl ${iconChip}`}>
                <ShieldCheck size={20} />
              </div>
              <h2 className={headingClass}>{c.disclaimerTitle}</h2>
            </div>
            <p className={bodyClass}>{c.disclaimerBody}</p>
          </section>

          {/* FREE LINE */}
          <div className={`rounded-2xl border p-4 text-center ${isDark ? "border-orange-500/30 bg-orange-500/10" : "border-orange-200 bg-orange-50"}`}>
            <p className={`text-[14px] font-black ${isDark ? "text-orange-300" : "text-orange-700"}`}>
              {c.freeLine}
            </p>
          </div>

          {/* CONTACT CTA */}
          <section className="space-y-3 relative">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-xl ${iconChip}`}>
                <Mail size={20} />
              </div>
              <h2 className={headingClass}>{c.contactTitle}</h2>
            </div>
            <p className={bodyClass}>{c.contactBody}</p>
            <div className="pl-1 sm:pl-14">
              <Link
                href={`/${lang}/contact`}
                className="inline-block rounded-xl bg-[#FF6B00] px-5 py-2.5 text-[13px] font-black text-white shadow-lg hover:bg-[#E65A00] transition-colors"
              >
                {c.contactCta} →
              </Link>
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}
