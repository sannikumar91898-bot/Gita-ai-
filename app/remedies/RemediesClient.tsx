// app/remedies/page.tsx
"use client";

import { ArrowLeft, Gem, Info, MessageCircle, Sparkles, Star, Home, Sun, User, Crown, HelpCircle } from "lucide-react";
import Link from "next/link";
import { useApp } from "../Providers";
import { displayPlanet, resolveKundliLang } from "@/lib/kundli-i18n";

// 🔥 10 Language Translation Helper
const getUIText = (lang: string, key: string) => {
  const ui: Record<string, Record<string, string>> = {
    hi: { 
      title: "रत्न और उपाय", sub: "ग्रहों के अनुसार रत्न", planet: "ग्रह", stone: "रत्न", metal: "धातु", day: "दिन", finger: "उंगली", 
      warning: "ध्यान दें: बिना ज्योतिषी की सलाह के कोई भी रत्न न पहनें।", cta: "व्यक्तिगत सलाह लें", 
      gold: "सोना", silver: "चांदी", copper: "तांबा", platinum: "प्लैटिनम", 
      sunday: "रविवार", monday: "सोमवार", tuesday: "मंगलवार", wednesday: "बुधवार", thursday: "गुरुवार", friday: "शुक्रवार", saturday: "शनिवार", 
      ring: "अनामिका", little: "कनिष्ठा", index: "तर्जनी", middle: "मध्यमा",
      bannerTitle: "ज्योतिषी - 24x7 उपलब्ध", bannerSub: "अपने नाम करें – पहली चैट FREE",
      home: "होम", chat: "चैट", daily: "राशिफल", profile: "प्रोफाइल",
      prefill: "नमस्ते, मुझे मेरी कुंडली के हिसाब से सही रत्न पहनने की सलाह चाहिए। कौन सा रत्न मेरे लिए शुभ रहेगा?",
      honestNote: "यह एक सामान्य जानकारी है — यहाँ कोई व्यक्तिगत सिफारिश नहीं है, क्योंकि आपकी जन्म जानकारी (कुंडली) इस्तेमाल नहीं हुई है।", seoTitle: "ग्रहों के रत्न और उपाय क्या हैं?", seoDesc: "वैदिक ज्योतिष में हर ग्रह की एक खास ऊर्जा मानी जाती है। कभी-कभी कुंडली में कोई ग्रह कमजोर होता है, जिससे करियर, विवाह या स्वास्थ्य में दिक्कत आती है। रत्न को उस ग्रह की ऊर्जा को संतुलित करने का एक तरीका माना जाता है।", whyTitle: "रत्न पहनने से पहले ज्योतिषी से सलाह क्यों लें?", whyBody: "हर व्यक्ति की कुंडली अलग होती है। एक व्यक्ति को सूट करने वाला रत्न दूसरे को सूट नहीं भी कर सकता — गलत रत्न से आमतौर पर कोई फायदा नहीं होता, नुकसान नहीं। इसलिए रत्न पहनने से पहले अपनी कुंडली (खासकर लग्न और दशा) की जाँच कराना अच्छा रहता है।", faqTitle: "अक्सर पूछे जाने वाले प्रश्न (FAQs)", f1q: "क्या मैं नकली रत्न पहन सकता हूँ?", f1a: "ज्योतिष के अनुसार प्राकृतिक और बिना उपचार वाले रत्नों की सलाह दी जाती है, क्योंकि उनमें ग्रहों की ऊर्जा को ग्रहण करने की क्षमता मानी जाती है।", f2q: "मुझे कैसे पता चलेगा कि कौन सा रत्न मेरे लिए सही है?", f2a: "रत्न आमतौर पर लग्न के स्वामी और कुंडली के सबसे कमजोर शुभ ग्रह के आधार पर बताया जाता है। व्यक्तिगत सलाह के लिए 'Get Personal Recommendation' पर टैप करके हमारे ज्योतिषी से चैट करें।"
    },
    hinglish: { 
      title: "Gemstones & Remedies", sub: "Gemstones according to Planets", planet: "Planet", stone: "Stone", metal: "Metal", day: "Day", finger: "Finger", 
      warning: "Note: Do not wear any gemstone without consulting an astrologer.", cta: 'Get Personal Recommendation', 
      gold: "Gold", silver: "Silver", copper: "Copper", platinum: "Platinum", 
      sunday: "Sunday", monday: "Monday", tuesday: "Tuesday", wednesday: "Wednesday", thursday: "Thursday", friday: "Friday", saturday: "Saturday", 
      ring: "Ring Finger", little: "Little Finger", index: "Index Finger", middle: "Middle Finger",
      bannerTitle: "Astrologer - 24x7 Available", bannerSub: "Make them yours – First Chat FREE",
      home: "Home", chat: "Chat", daily: "Daily", profile: "Profile",
      prefill: "Namaste, mujhe meri kundli ke hisaab se sahi ratna pehnne ki salah chahiye. Kaun sa ratna mere liye shubh rahega?",
      honestNote: "Yeh ek general reference hai — yahan koi personal recommendation nahi hai, kyunki aapki birth details (Kundli) use nahi hui hain.", seoTitle: "Planetary Remedies & Gemstones kya hain?", seoDesc: "Vedic Astrology mein har planet ki ek specific energy mani jati hai. Kabhi-kabhi Kundli mein koi planet weak hota hai, jisse career, marriage ya health mein dikkat aati hai. Ratna ko us planet ki energy ko balance karne ka ek tareeka mana jata hai.", whyTitle: "Ratna pehnne se pehle jyotishi se salah kyun lein?", whyBody: "Har vyakti ki Kundli alag hoti hai. Ek vyakti ko suit karne wala ratna dusre ko suit nahi bhi kar sakta — galat ratna se aam taur par koi fayda nahi hota, nuksaan nahi. Isliye ratna pehnne se pehle apni Kundli (khaas taur par Lagna aur Dasha) check karana achha rehta hai.", faqTitle: "Frequently Asked Questions (FAQs)", f1q: "Kya main artificial ratna pehen sakta hoon?", f1a: "Jyotish ke anusar natural aur untreated ratnon ki salah di jati hai, kyunki unmein planetary energies ko absorb karne ki capacity mani jati hai.", f2q: "Mujhe kaise pata chalega ki kaun sa ratna mere liye sahi hai?", f2a: "Ratna aam taur par Lagna ke swami aur Kundli ke sabse kamzor shubh planet ke basis par bataya jata hai. Personal salah ke liye 'Get Personal Recommendation' par tap karke hamare jyotishi se chat karein."
    },
    en: { 
      title: "Gemstones & Remedies", sub: "Gemstones according to Planets", planet: "Planet", stone: "Stone", metal: "Metal", day: "Day", finger: "Finger", 
      warning: "Note: Do not wear any gemstone without consulting an astrologer.", cta: 'Get Personal Recommendation', 
      gold: "Gold", silver: "Silver", copper: "Copper", platinum: "Platinum", 
      sunday: "Sunday", monday: "Monday", tuesday: "Tuesday", wednesday: "Wednesday", thursday: "Thursday", friday: "Friday", saturday: "Saturday", 
      ring: "Ring Finger", little: "Little Finger", index: "Index Finger", middle: "Middle Finger",
      bannerTitle: "Astrologer - 24x7 Available", bannerSub: "Make them yours – First Chat FREE",
      home: "Home", chat: "Chat", daily: "Daily", profile: "Profile",
      prefill: "Hello, I want a personal gemstone recommendation based on my Kundli. Which stone will be auspicious for me?",
      honestNote: "This is a general reference — there is no personal recommendation here, because no birth details (Kundli) were used.", seoTitle: "What are Planetary Remedies & Gemstones?", seoDesc: "In Vedic Astrology, every planet is believed to carry a specific energy. Sometimes a planet in the birth chart (Kundli) is weak, which is linked to obstacles in career, marriage, or health. A gemstone (Ratna) is seen as one way to balance that planet's energy.", whyTitle: "Why consult an astrologer before wearing a gemstone?", whyBody: "Every individual has a unique birth chart. A stone that suits one person may simply not suit another — a wrong stone usually gives no benefit, not harm. That is why it is good to have your Kundli (especially the Ascendant and Dasha periods) checked before wearing any Ratna.", faqTitle: "Frequently Asked Questions (FAQs)", f1q: "Can I wear an artificial gemstone?", f1a: "Astrologically, natural and untreated gemstones are recommended because they are believed to have the crystalline structure to absorb and transmit planetary energies.", f2q: "How do I know which stone suits me?", f2a: "The gemstone is usually recommended based on the Lord of your Ascendant (Lagna) and the weakest benefic planet in your chart. Tap on 'Get Personal Recommendation' to chat with our AI astrologer."
    },
    te: { 
      title: "రత్నాలు & పరిహారాలు", sub: "గ్రహాల ప్రకారం రత్నాలు", planet: "గ్రహం", stone: "రత్నం", metal: "లోహం", day: "రోజు", finger: "వేలు", 
      warning: "గమనిక: జ్యోతిష్యుడిని సంప్రదించకుండా ఏ రత్నాన్ని ధరించవద్దు.", cta: "వ్యక్తిగత సిఫార్సు పొందండి", 
      gold: "బంగారం", silver: "వెండి", copper: "రాగి", platinum: "ప్లాటినం", 
      sunday: "ఆదివారం", monday: "సోమవారం", tuesday: "మంగళవారం", wednesday: "బుధవారం", thursday: "గురువారం", friday: "శుక్రవారం", saturday: "శనివారం", 
      ring: "ఉంగరపు వేలు", little: "చిటికెన వేలు", index: "చూపుడు వేలు", middle: "మధ్య వేలు",
      bannerTitle: "జ్యోతిష్యుడు - 24x7 అందుబాటులో", bannerSub: "ఇప్పుడే మాట్లాడండి — మొదటి చాట్ ఉచితం",
      home: "హోమ్", chat: "చాట్", daily: "డైలీ", profile: "ప్రొఫైల్",
      prefill: "నమస్తే, నా కుండలి ఆధారంగా నాకు సరైన రత్నం ఏదో సిఫార్సు చేయండి. నాకు ఏ రత్నం శుభప్రదం?",
      honestNote: "ఇది సాధారణ సూచన మాత్రమే — ఇక్కడ వ్యక్తిగత సిఫార్సు లేదు, ఎందుకంటే మీ జన్మ వివరాలు (కుండలి) ఉపయోగించబడలేదు.", seoTitle: "గ్రహాల రత్నాలు, పరిహారాలు అంటే ఏమిటి?", seoDesc: "వేద జ్యోతిష్యంలో ప్రతి గ్రహానికి ఒక ప్రత్యేక శక్తి ఉంటుందని నమ్ముతారు. కొన్నిసార్లు కుండలిలో ఒక గ్రహం బలహీనంగా ఉంటుంది, దానివల్ల కెరీర్, వివాహం లేదా ఆరోగ్యంలో ఇబ్బందులు వస్తాయి. రత్నం ఆ గ్రహ శక్తిని సమతుల్యం చేసే ఒక మార్గంగా భావిస్తారు.", whyTitle: "రత్నం ధరించే ముందు జ్యోతిష్యుడిని ఎందుకు సంప్రదించాలి?", whyBody: "ప్రతి వ్యక్తి కుండలి వేరుగా ఉంటుంది. ఒకరికి సరిపోయే రత్నం మరొకరికి సరిపోకపోవచ్చు — తప్పు రత్నం వల్ల సాధారణంగా ప్రయోజనం ఉండదు, హాని కాదు. అందుకే రత్నం ధరించే ముందు మీ కుండలి (ముఖ్యంగా లగ్నం, దశ) పరిశీలించడం మంచిది.", faqTitle: "తరచుగా అడిగే ప్రశ్నలు", f1q: "నేను కృత్రిమ రత్నం ధరించవచ్చా?", f1a: "జ్యోతిష్యం ప్రకారం సహజమైన, చికిత్స చేయని రత్నాలే సిఫార్సు చేస్తారు, ఎందుకంటే వాటికి గ్రహ శక్తులను గ్రహించే సామర్థ్యం ఉంటుందని నమ్ముతారు.", f2q: "ఏ రత్నం నాకు సరైనదో ఎలా తెలుసుకోవాలి?", f2a: "రత్నం సాధారణంగా లగ్నాధిపతి, కుండలిలో అత్యంత బలహీనమైన శుభ గ్రహం ఆధారంగా సూచిస్తారు. వ్యక్తిగత సలహా కోసం 'Get Personal Recommendation' నొక్కి మా జ్యోతిష్యుడితో చాట్ చేయండి."
    },
    ta: { 
      title: "ரத்தினங்கள் & பரிகாரங்கள்", sub: "கிரகங்களுக்கு ஏற்ப ரத்தினங்கள்", planet: "கிரகம்", stone: "ரத்தினம்", metal: "உலோகம்", day: "நாள்", finger: "விரல்", 
      warning: "குறிப்பு: ஜோதிடரை ஆலோசிக்காமல் எந்த ரத்தினத்தையும் அணிய வேண்டாம்.", cta: "தனிப்பயனாக்கப்பட்ட பரிந்துரையைப் பெறுங்கள்", 
      gold: "தங்கம்", silver: "வெள்ளி", copper: "செம்பு", platinum: "பிளாட்டினம்", 
      sunday: "ஞாயிறு", monday: "திங்கள்", tuesday: "செவ்வாய்", wednesday: "புதன்", thursday: "வியாழன்", friday: "வெள்ளி", saturday: "சனி", 
      ring: "மோதிர விரல்", little: "சிறு விரல்", index: "ஆள்காட்டி விரல்", middle: "நடு விரல்",
      bannerTitle: "ஜோதிடர் - 24x7 கிடைக்கும்", bannerSub: "இப்போது பேசுங்கள் — முதல் அரட்டை இலவசம்",
      home: "முகப்பு", chat: "அரட்டை", daily: "தினசரி", profile: "சுயவிவரம்",
      prefill: "வணக்கம், எனது ஜாதகத்தின் அடிப்படையில் எனக்கு எந்த ரத்தினம் சரியானது என்று பரிந்துரைக்க முடியுமா?",
      honestNote: "இது பொதுவான குறிப்பு மட்டுமே — இங்கு தனிப்பட்ட பரிந்துரை இல்லை, ஏனெனில் உங்கள் பிறப்பு விவரங்கள் (ஜாதகம்) பயன்படுத்தப்படவில்லை.", seoTitle: "கிரக பரிகாரங்கள் & ரத்தினங்கள் என்றால் என்ன?", seoDesc: "வேத ஜோதிடத்தில் ஒவ்வொரு கிரகத்திற்கும் ஒரு குறிப்பிட்ட சக்தி இருப்பதாக நம்பப்படுகிறது. சில நேரங்களில் ஜாதகத்தில் ஒரு கிரகம் பலவீனமாக இருக்கும், இதனால் தொழில், திருமணம் அல்லது உடல்நலத்தில் சிக்கல்கள் வரலாம். ரத்தினம் அந்த கிரக சக்தியை சமநிலைப்படுத்தும் ஒரு வழியாகக் கருதப்படுகிறது.", whyTitle: "ரத்தினம் அணிவதற்கு முன் ஜோதிடரை ஏன் அணுக வேண்டும்?", whyBody: "ஒவ்வொருவரின் ஜாதகமும் வேறுபட்டது. ஒருவருக்கு பொருந்தும் ரத்தினம் மற்றவருக்கு பொருந்தாமல் போகலாம் — தவறான ரத்தினத்தால் பொதுவாக பலன் இல்லை, தீங்கு இல்லை. எனவே ரத்தினம் அணிவதற்கு முன் உங்கள் ஜாதகத்தை (குறிப்பாக லக்னம் மற்றும் தசை) பரிசோதிப்பது நல்லது.", faqTitle: "அடிக்கடி கேட்கப்படும் கேள்விகள்", f1q: "செயற்கை ரத்தினம் அணியலாமா?", f1a: "ஜோதிடப்படி இயற்கையான, சிகிச்சை செய்யப்படாத ரத்தினங்களே பரிந்துரைக்கப்படுகின்றன, ஏனெனில் அவற்றுக்கு கிரக சக்திகளை உறிஞ்சும் திறன் இருப்பதாக நம்பப்படுகிறது.", f2q: "எந்த ரத்தினம் எனக்கு சரியானது என்று எப்படி அறிவது?", f2a: "ரத்தினம் பொதுவாக லக்னாதிபதி மற்றும் ஜாதகத்தில் மிகவும் பலவீனமான சுப கிரகத்தின் அடிப்படையில் பரிந்துரைக்கப்படுகிறது. தனிப்பட்ட ஆலோசனைக்கு 'Get Personal Recommendation' என்பதைத் தட்டி எங்கள் ஜோதிடருடன் அரட்டையடிக்கவும்."
    },
    kn: { 
      title: "ರತ್ನಗಳು & ಪರಿಹಾರಗಳು", sub: "ಗ್ರಹಗಳ ಪ್ರಕಾರ ರತ್ನಗಳು", planet: "ಗ್ರಹ", stone: "ರತ್ನ", metal: "ಲೋಹ", day: "ದಿನ", finger: "ಬೆರಳು", 
      warning: "ಗಮನಿಸಿ: ಜ್ಯೋತಿಷಿಯನ್ನು ಸಂಪರ್ಕಿಸದೆ ಯಾವುದೇ ರತ್ನವನ್ನು ಧರಿಸಬೇಡಿ.", cta: "ವೈಯಕ್ತಿಕ ಶಿಫಾರಸು ಪಡೆಯಿರಿ", 
      gold: "ಚಿನ್ನ", silver: "ಬೆಳ್ಳಿ", copper: "ತಾಮ್ರ", platinum: "ಪ್ಲಾಟಿನಂ", 
      sunday: "ಭಾನುವಾರ", monday: "ಸೋಮವಾರ", tuesday: "ಮಂಗಳವಾರ", wednesday: "ಬುಧವಾರ", thursday: "ಗುರುವಾರ", friday: "ಶುಕ್ರವಾರ", saturday: "ಶನಿವಾರ", 
      ring: "ಉಂಗುರದ ಬೆರಳು", little: "ಕಿರುಬೆರಳು", index: "ತೋರು ಬೆರಳು", middle: "ಮಧ್ಯದ ಬೆರಳು",
      bannerTitle: "ಜ್ಯೋತಿಷಿ - 24x7 ಲಭ್ಯವಿದೆ", bannerSub: "ಈಗ ಮಾತನಾಡಿ — ಮೊದಲ ಚಾಟ್ ಉಚಿತ",
      home: "ಮುಖಪುಟ", chat: "ಚಾಟ್", daily: "ದೈನಂದಿನ", profile: "ಪ್ರೊಫೈಲ್",
      prefill: "ನಮಸ್ಕಾರ, ನನ್ನ ಕುಂಡಲಿ ಆಧಾರದ ಮೇಲೆ ನನಗೆ ಯಾವ ರತ್ನ ಶುಭವೆಂದು ಸಲಹೆ ನೀಡಬಹುದೇ?",
      honestNote: "ಇದು ಸಾಮಾನ್ಯ ಮಾಹಿತಿ ಮಾತ್ರ — ಇಲ್ಲಿ ಯಾವುದೇ ವೈಯಕ್ತಿಕ ಶಿಫಾರಸು ಇಲ್ಲ, ಏಕೆಂದರೆ ನಿಮ್ಮ ಜನ್ಮ ವಿವರಗಳನ್ನು (ಕುಂಡಲಿ) ಬಳಸಲಾಗಿಲ್ಲ.", seoTitle: "ಗ್ರಹಗಳ ಪರಿಹಾರಗಳು ಮತ್ತು ರತ್ನಗಳು ಎಂದರೇನು?", seoDesc: "ವೈದಿಕ ಜ್ಯೋತಿಷ್ಯದಲ್ಲಿ ಪ್ರತಿ ಗ್ರಹಕ್ಕೂ ಒಂದು ನಿರ್ದಿಷ್ಟ ಶಕ್ತಿ ಇರುತ್ತದೆ ಎಂದು ನಂಬಲಾಗಿದೆ. ಕೆಲವೊಮ್ಮೆ ಕುಂಡಲಿಯಲ್ಲಿ ಒಂದು ಗ್ರಹ ದುರ್ಬಲವಾಗಿರುತ್ತದೆ, ಇದರಿಂದ ವೃತ್ತಿ, ವಿವಾಹ ಅಥವಾ ಆರೋಗ್ಯದಲ್ಲಿ ತೊಂದರೆಗಳು ಬರಬಹುದು. ರತ್ನವನ್ನು ಆ ಗ್ರಹದ ಶಕ್ತಿಯನ್ನು ಸಮತೋಲನಗೊಳಿಸುವ ಒಂದು ಮಾರ್ಗವೆಂದು ಪರಿಗಣಿಸಲಾಗುತ್ತದೆ.", whyTitle: "ರತ್ನ ಧರಿಸುವ ಮೊದಲು ಜ್ಯೋತಿಷಿಯನ್ನು ಏಕೆ ಸಂಪರ್ಕಿಸಬೇಕು?", whyBody: "ಪ್ರತಿಯೊಬ್ಬರ ಕುಂಡಲಿಯೂ ವಿಭಿನ್ನವಾಗಿರುತ್ತದೆ. ಒಬ್ಬರಿಗೆ ಹೊಂದುವ ರತ್ನ ಇನ್ನೊಬ್ಬರಿಗೆ ಹೊಂದದಿರಬಹುದು — ತಪ್ಪು ರತ್ನದಿಂದ ಸಾಮಾನ್ಯವಾಗಿ ಪ್ರಯೋಜನವಿರುವುದಿಲ್ಲ, ಹಾನಿಯೂ ಇಲ್ಲ. ಆದ್ದರಿಂದ ರತ್ನ ಧರಿಸುವ ಮೊದಲು ನಿಮ್ಮ ಕುಂಡಲಿಯನ್ನು (ವಿಶೇಷವಾಗಿ ಲಗ್ನ ಮತ್ತು ದಶೆ) ಪರಿಶೀಲಿಸುವುದು ಒಳ್ಳೆಯದು.", faqTitle: "ಪದೇ ಪದೇ ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು", f1q: "ನಾನು ಕೃತಕ ರತ್ನವನ್ನು ಧರಿಸಬಹುದೇ?", f1a: "ಜ್ಯೋತಿಷ್ಯದ ಪ್ರಕಾರ ನೈಸರ್ಗಿಕ ಮತ್ತು ಸಂಸ್ಕರಿಸದ ರತ್ನಗಳನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ, ಏಕೆಂದರೆ ಅವುಗಳಿಗೆ ಗ್ರಹ ಶಕ್ತಿಗಳನ್ನು ಹೀರಿಕೊಳ್ಳುವ ಸಾಮರ್ಥ್ಯವಿದೆ ಎಂದು ನಂಬಲಾಗಿದೆ.", f2q: "ಯಾವ ರತ್ನ ನನಗೆ ಸರಿ ಎಂದು ಹೇಗೆ ತಿಳಿಯುವುದು?", f2a: "ರತ್ನವನ್ನು ಸಾಮಾನ್ಯವಾಗಿ ಲಗ್ನಾಧಿಪತಿ ಮತ್ತು ಕುಂಡಲಿಯಲ್ಲಿನ ಅತ್ಯಂತ ದುರ್ಬಲ ಶುಭ ಗ್ರಹದ ಆಧಾರದ ಮೇಲೆ ಸೂಚಿಸಲಾಗುತ್ತದೆ. ವೈಯಕ್ತಿಕ ಸಲಹೆಗಾಗಿ 'Get Personal Recommendation' ಒತ್ತಿ ನಮ್ಮ ಜ್ಯೋತಿಷಿಯೊಂದಿಗೆ ಚಾಟ್ ಮಾಡಿ."
    },
    bn: { 
      title: "রত্ন & প্রতিকার", sub: "গ্রহ অনুযায়ী রত্ন", planet: "গ্রহ", stone: "রত্ন", metal: "ধাতু", day: "দিন", finger: "আঙুল", 
      warning: "দ্রষ্টব্য: জ্যোতিষীর পরামর্শ ছাড়া কোনো রত্ন পরবেন না।", cta: "ব্যক্তিগত সুপারিশ পান", 
      gold: "সোনা", silver: "রূপা", copper: "তামা", platinum: "প্ল্যাটিনাম", 
      sunday: "রবিবার", monday: "সোমবার", tuesday: "মঙ্গলবার", wednesday: "বুধবার", thursday: "বৃহস্পতিবার", friday: "শুক্রবার", saturday: "শনিবার", 
      ring: "অনামিকা", little: "কনিষ্ঠা", index: "তর্জনী", middle: "মধ্যমা",
      bannerTitle: "জ্যোতিষী - 24x7 উপলব্ধ", bannerSub: "এখনই কথা বলুন — প্রথম চ্যাট ফ্রি",
      home: "হোম", chat: "চ্যাট", daily: "দৈনিক", profile: "প্রোফাইল",
      prefill: "নমস্কার, আমার কুণ্ডলী অনুযায়ী আমার জন্য কোন রত্ন শুভ হবে তা পরামর্শ দিতে পারেন?",
      honestNote: "এটি শুধু সাধারণ তথ্য — এখানে কোনো ব্যক্তিগত সুপারিশ নেই, কারণ আপনার জন্মবিবরণ (কুণ্ডলী) ব্যবহার করা হয়নি।", seoTitle: "গ্রহ প্রতিকার ও রত্ন কী?", seoDesc: "বৈদিক জ্যোতিষশাস্ত্রে প্রতিটি গ্রহের একটি নির্দিষ্ট শক্তি আছে বলে মনে করা হয়। কখনও কখনও কুণ্ডলীতে কোনো গ্রহ দুর্বল থাকে, যার ফলে কর্মজীবন, বিবাহ বা স্বাস্থ্যে সমস্যা দেখা দেয়। রত্নকে সেই গ্রহের শক্তির ভারসাম্য রক্ষার একটি উপায় বলে মনে করা হয়।", whyTitle: "রত্ন পরার আগে জ্যোতিষীর পরামর্শ কেন নেবেন?", whyBody: "প্রত্যেকের কুণ্ডলী আলাদা। একজনের জন্য উপযুক্ত রত্ন অন্যজনের জন্য উপযুক্ত নাও হতে পারে — ভুল রত্নে সাধারণত কোনো লাভ হয় না, ক্ষতিও নয়। তাই রত্ন পরার আগে আপনার কুণ্ডলী (বিশেষ করে লগ্ন ও দশা) যাচাই করা ভালো।", faqTitle: "সচরাচর জিজ্ঞাসিত প্রশ্নাবলী", f1q: "আমি কি কৃত্রিম রত্ন পরতে পারি?", f1a: "জ্যোতিষশাস্ত্র অনুযায়ী প্রাকৃতিক ও অপরিশোধিত রত্নের পরামর্শ দেওয়া হয়, কারণ সেগুলোর গ্রহশক্তি শোষণ করার ক্ষমতা আছে বলে মনে করা হয়।", f2q: "কোন রত্ন আমার জন্য সঠিক তা কীভাবে জানব?", f2a: "রত্ন সাধারণত লগ্নের অধিপতি ও কুণ্ডলীর সবচেয়ে দুর্বল শুভ গ্রহের ভিত্তিতে বলা হয়। ব্যক্তিগত পরামর্শের জন্য 'Get Personal Recommendation'-এ ট্যাপ করে আমাদের জ্যোতিষীর সাথে চ্যাট করুন।"
    },
    mr: { 
      title: "रत्ने & उपाय", sub: "ग्रहांनुसार रत्ने", planet: "ग्रह", stone: "रत्न", metal: "धातू", day: "दिवस", finger: "बोट", 
      warning: "टीप: ज्योतिषाच्या सल्ल्याशिवाय कोणतेही रत्न घालू नका.", cta: "वैयक्तिक शिफारस मिळवा", 
      gold: "सोने", silver: "चांदी", copper: "तांबे", platinum: "प्लॅटिनम", 
      sunday: "रविवार", monday: "सोमवार", tuesday: "मंगळवार", wednesday: "बुधवार", thursday: "गुरुवार", friday: "शुक्रवार", saturday: "शनिवार", 
      ring: "अनामिका", little: "कनिष्ठा", index: "तर्जनी", middle: "मध्यमा",
      bannerTitle: "ज्योतिषी - 24x7 उपलब्ध", bannerSub: "आता बोला — पहिली चॅट मोफत",
      home: "होम", chat: "चॅट", daily: "दैनिक", profile: "प्रोफाइल",
      prefill: "नमस्कार, माझ्या कुंडलीनुसार मला कोणते रत्न शुभ ठरेल याचा सल्ला देऊ शकता का?",
      honestNote: "ही फक्त सामान्य माहिती आहे — इथे कोणतीही वैयक्तिक शिफारस नाही, कारण तुमची जन्ममाहिती (कुंडली) वापरलेली नाही.", seoTitle: "ग्रह उपाय आणि रत्ने म्हणजे काय?", seoDesc: "वैदिक ज्योतिषात प्रत्येक ग्रहाची एक विशिष्ट ऊर्जा मानली जाते. कधीकधी कुंडलीत एखादा ग्रह कमकुवत असतो, त्यामुळे करिअर, विवाह किंवा आरोग्यात अडचणी येतात. रत्न हा त्या ग्रहाची ऊर्जा संतुलित करण्याचा एक मार्ग मानला जातो.", whyTitle: "रत्न घालण्यापूर्वी ज्योतिषाचा सल्ला का घ्यावा?", whyBody: "प्रत्येकाची कुंडली वेगळी असते. एकाला सूट होणारे रत्न दुसऱ्याला सूट होईलच असे नाही — चुकीच्या रत्नाने साधारणपणे फायदा होत नाही, नुकसानही होत नाही. त्यामुळे रत्न घालण्यापूर्वी तुमची कुंडली (खासकरून लग्न आणि दशा) तपासून घेणे चांगले.", faqTitle: "नेहमी विचारले जाणारे प्रश्न", f1q: "मी कृत्रिम रत्न घालू शकतो का?", f1a: "ज्योतिषानुसार नैसर्गिक आणि प्रक्रिया न केलेल्या रत्नांची शिफारस केली जाते, कारण त्यांच्यात ग्रहऊर्जा शोषून घेण्याची क्षमता मानली जाते.", f2q: "कोणते रत्न माझ्यासाठी योग्य आहे हे कसे कळेल?", f2a: "रत्न साधारणपणे लग्नाचा स्वामी आणि कुंडलीतील सर्वात कमकुवत शुभ ग्रह यांच्या आधारे सांगितले जाते. वैयक्तिक सल्ल्यासाठी 'Get Personal Recommendation' वर टॅप करून आमच्या ज्योतिषाशी चॅट करा."
    },
    gu: { 
      title: "રત્નો & ઉપાયો", sub: "ગ્રહો મુજબ રત્નો", planet: "ગ્રહ", stone: "રત્ન", metal: "ધાતુ", day: "દિવસ", finger: "આંગળી", 
      warning: "નોંધ: જ્યોતિષીની સલાહ વિના કોઈપણ રત્ન ન પહેરો.", cta: "વ્યક્તિગત સલાહ મેળવો", 
      gold: "સોનું", silver: "ચાંદી", copper: "તાંબું", platinum: "પ્લેટિનમ", 
      sunday: "રવિવાર", monday: "સોમવાર", tuesday: "મંગળવાર", wednesday: "બુધવાર", thursday: "ગુરુવાર", friday: "શુક્રવાર", saturday: "શનિવાર", 
      ring: "અનામિકા", little: "કનિષ્ઠા", index: "તર્જની", middle: "મધ્યમા",
      bannerTitle: "જ્યોતિષી - 24x7 ઉપલબ્ધ", bannerSub: "હમણાં વાત કરો — પ્રથમ ચેટ મફત",
      home: "હોમ", chat: "ચેટ", daily: "દૈનિક", profile: "પ્રોફાઇલ",
      prefill: "નમસ્તે, મારી કુંડળી મુજબ મારે કયું રત્ન પહેરવું શુભ રહેશે તેની સલાહ આપી શકશો?",
      honestNote: "આ ફક્ત સામાન્ય માહિતી છે — અહીં કોઈ વ્યક્તિગત ભલામણ નથી, કારણ કે તમારી જન્મ વિગતો (કુંડળી) વાપરવામાં આવી નથી.", seoTitle: "ગ્રહ ઉપાયો અને રત્નો એટલે શું?", seoDesc: "વૈદિક જ્યોતિષમાં દરેક ગ્રહની એક ચોક્કસ ઊર્જા માનવામાં આવે છે. ક્યારેક કુંડળીમાં કોઈ ગ્રહ નબળો હોય છે, જેના કારણે કારકિર્દી, લગ્ન કે આરોગ્યમાં તકલીફ થાય છે. રત્નને તે ગ્રહની ઊર્જાને સંતુલિત કરવાનો એક માર્ગ માનવામાં આવે છે.", whyTitle: "રત્ન પહેરતા પહેલા જ્યોતિષીની સલાહ શા માટે લેવી?", whyBody: "દરેક વ્યક્તિની કુંડળી અલગ હોય છે. એકને અનુકૂળ રત્ન બીજાને અનુકૂળ ન પણ હોય — ખોટા રત્નથી સામાન્ય રીતે કોઈ ફાયદો થતો નથી, નુકસાન પણ નહીં. તેથી રત્ન પહેરતા પહેલા તમારી કુંડળી (ખાસ કરીને લગ્ન અને દશા) તપાસાવવી સારી.", faqTitle: "વારંવાર પૂછાતા પ્રશ્નો", f1q: "શું હું કૃત્રિમ રત્ન પહેરી શકું?", f1a: "જ્યોતિષ મુજબ કુદરતી અને પ્રક્રિયા વગરના રત્નોની ભલામણ કરવામાં આવે છે, કારણ કે તેમાં ગ્રહ ઊર્જા શોષવાની ક્ષમતા માનવામાં આવે છે.", f2q: "કયું રત્ન મારા માટે યોગ્ય છે તે કેવી રીતે જાણવું?", f2a: "રત્ન સામાન્ય રીતે લગ્નના સ્વામી અને કુંડળીના સૌથી નબળા શુભ ગ્રહના આધારે કહેવામાં આવે છે. વ્યક્તિગત સલાહ માટે 'Get Personal Recommendation' પર ટેપ કરીને અમારા જ્યોતિષી સાથે ચેટ કરો."
    },
    ml: { 
      title: "രത്നങ്ങൾ & പരിഹാരങ്ങൾ", sub: "ഗ്രഹങ്ങൾക്കനുസരിച്ചുള്ള രത്നങ്ങൾ", planet: "ഗ്രഹം", stone: "രത്നം", metal: "ലോഹം", day: "ദിവസം", finger: "വിരൽ", 
      warning: "ശ്രദ്ധിക്കുക: ജ്യോതിഷിയെ കാണാതെ ഒരു രത്നവും ധരിക്കരുത്.", cta: "വ്യക്തിഗത ശുപാർശ നേടുക", 
      gold: "സ്വർണ്ണം", silver: "വെള്ളി", copper: "ചെമ്പ്", platinum: "പ്ലാറ്റിനം", 
      sunday: "ഞായറാഴ്ച", monday: "തിങ്കളാഴ്ച", tuesday: "ചൊവ്വാഴ്ച", wednesday: "ബുധനാഴ്ച", thursday: "വ്യാഴാഴ്ച", friday: "വെള്ളിയാഴ്ച", saturday: "ശനിയാഴ്ച", 
      ring: "മോതിരവിരൽ", little: "ചെറുവിരൽ", index: "ചൂണ്ടുവിരൽ", middle: "നടുവിരൽ",
      bannerTitle: "ജ്യോതിഷി - 24x7 ലഭ്യമാണ്", bannerSub: "ഇപ്പോൾ സംസാരിക്കുക — ആദ്യ ചാറ്റ് സൗജന്യം",
      home: "ഹോം", chat: "ചാറ്റ്", daily: "ദൈനംദിനം", profile: "പ്രൊഫൈൽ",
      prefill: "നമസ്തേ, എന്റെ കുണ്ഡലി അനുസരിച്ച് എനിക്ക് ഏത് രത്നമാണ് ശുഭകരമെന്ന് നിർദ്ദേശിക്കാമോ?",
      honestNote: "ഇത് പൊതുവായ വിവരങ്ങൾ മാത്രമാണ് — ഇവിടെ വ്യക്തിഗത ശുപാർശയില്ല, കാരണം നിങ്ങളുടെ ജനന വിവരങ്ങൾ (കുണ്ഡലി) ഉപയോഗിച്ചിട്ടില്ല.", seoTitle: "ഗ്രഹ പരിഹാരങ്ങളും രത്നങ്ങളും എന്താണ്?", seoDesc: "വേദ ജ്യോതിഷത്തിൽ ഓരോ ഗ്രഹത്തിനും ഒരു പ്രത്യേക ഊർജ്ജമുണ്ടെന്ന് വിശ്വസിക്കപ്പെടുന്നു. ചിലപ്പോൾ ജാതകത്തിൽ ഒരു ഗ്രഹം ദുർബലമായിരിക്കും, അതിനാൽ കരിയർ, വിവാഹം അല്ലെങ്കിൽ ആരോഗ്യത്തിൽ പ്രശ്നങ്ങൾ വരാം. രത്നം ആ ഗ്രഹത്തിന്റെ ഊർജ്ജത്തെ സന്തുലിതമാക്കാനുള്ള ഒരു മാർഗമായി കണക്കാക്കപ്പെടുന്നു.", whyTitle: "രത്നം ധരിക്കുന്നതിന് മുമ്പ് ജ്യോതിഷിയെ സമീപിക്കുന്നത് എന്തുകൊണ്ട്?", whyBody: "ഓരോരുത്തരുടെയും ജാതകം വ്യത്യസ്തമാണ്. ഒരാൾക്ക് യോജിക്കുന്ന രത്നം മറ്റൊരാൾക്ക് യോജിക്കണമെന്നില്ല — തെറ്റായ രത്നം കൊണ്ട് സാധാരണയായി ഗുണമില്ല, ദോഷവുമില്ല. അതിനാൽ രത്നം ധരിക്കുന്നതിന് മുമ്പ് നിങ്ങളുടെ ജാതകം (പ്രത്യേകിച്ച് ലഗ്നവും ദശയും) പരിശോധിക്കുന്നത് നല്ലതാണ്.", faqTitle: "പതിവായി ചോദിക്കുന്ന ചോദ്യങ്ങൾ", f1q: "എനിക്ക് കൃത്രിമ രത്നം ധരിക്കാമോ?", f1a: "ജ്യോതിഷപ്രകാരം പ്രകൃതിദത്തവും സംസ്കരിക്കാത്തതുമായ രത്നങ്ങളാണ് ശുപാർശ ചെയ്യുന്നത്, കാരണം അവയ്ക്ക് ഗ്രഹ ഊർജ്ജം ആഗിരണം ചെയ്യാൻ കഴിവുണ്ടെന്ന് വിശ്വസിക്കപ്പെടുന്നു.", f2q: "ഏത് രത്നമാണ് എനിക്ക് യോജിക്കുന്നതെന്ന് എങ്ങനെ അറിയാം?", f2a: "രത്നം സാധാരണയായി ലഗ്നാധിപനെയും ജാതകത്തിലെ ഏറ്റവും ദുർബലമായ ശുഭഗ്രഹത്തെയും അടിസ്ഥാനമാക്കിയാണ് പറയുന്നത്. വ്യക്തിഗത ഉപദേശത്തിനായി 'Get Personal Recommendation' ടാപ്പ് ചെയ്ത് ഞങ്ങളുടെ ജ്യോതിഷിയുമായി ചാറ്റ് ചെയ്യൂ."
    },
  };
  return ui[lang]?.[key] || ui["en"][key] || ui["hi"][key];
};

const GEMSTONES = [
  { planetKey: "Sun", planetHi: "सूर्य", stoneKey: "Ruby", stoneHi: "माणिक्य", color: "#EF4444", metalKey: "copper", dayKey: "sunday", fingerKey: "ring" },
  { planetKey: "Moon", planetHi: "चंद्र", stoneKey: "Pearl", stoneHi: "मोती", color: "#FFFFFF", metalKey: "silver", dayKey: "monday", fingerKey: "little" },
  { planetKey: "Mars", planetHi: "मंगल", stoneKey: "Red Coral", stoneHi: "मूंगा", color: "#DC2626", metalKey: "copper", dayKey: "tuesday", fingerKey: "ring" },
  { planetKey: "Mercury", planetHi: "बुध", stoneKey: "Emerald", stoneHi: "पन्ना", color: "#22C55E", metalKey: "gold", dayKey: "wednesday", fingerKey: "little" },
  { planetKey: "Jupiter", planetHi: "गुरु", stoneKey: "Yellow Sapphire", stoneHi: "पुखराज", color: "#FDE047", metalKey: "gold", dayKey: "thursday", fingerKey: "index" },
  { planetKey: "Venus", planetHi: "शुक्र", stoneKey: "Diamond", stoneHi: "हीरा", color: "#E2E8F0", metalKey: "platinum", dayKey: "friday", fingerKey: "middle" },
  { planetKey: "Saturn", planetHi: "शनि", stoneKey: "Blue Sapphire", stoneHi: "नीलम", color: "#3B82F6", metalKey: "silver", dayKey: "saturday", fingerKey: "middle" },
  { planetKey: "Rahu", planetHi: "राहु", stoneKey: "Hessonite", stoneHi: "गोमेद", color: "#D97706", metalKey: "silver", dayKey: "saturday", fingerKey: "middle" },
  { planetKey: "Ketu", planetHi: "केतु", stoneKey: "Cat's Eye", stoneHi: "लहसुनिया", color: "#6B7280", metalKey: "silver", dayKey: "tuesday", fingerKey: "middle" },
];

export default function RemediesPage() {
  const { lang, theme } = useApp();
  const isDark = theme === "dark";

  const t = (key: string) => getUIText(lang, key);

  const getLocalizedPlanet = (p: any) => displayPlanet(p.planetKey, resolveKundliLang(lang));
  const getLocalizedStone = (s: any) => lang === "hi" ? s.stoneHi : s.stoneKey;

  const pageClass = isDark ? "bg-[#0A0F19] text-slate-100" : "bg-[#FEF8EF] text-slate-900";
  const cardClass = isDark ? "border-slate-800 bg-[#151d2c] shadow-lg" : "border-orange-100 bg-white shadow-xl";
  
  const dividerClass = isDark ? "border-slate-800/50" : "border-gray-100";
  const navClass = isDark ? "bg-[#0b101b] border-slate-800 text-slate-400" : "bg-white border-gray-200 text-gray-500";

  const chatLink = `/chat/gita?prefill=${encodeURIComponent(t("prefill"))}`;

  // 🔥 FAQ SCHEMA (Google Rich Snippets के लिए)
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Which gemstone should I wear according to my Kundli?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You should wear the gemstone of the planet that is beneficial for your ascendant (Lagna) or the one that is weak in your birth chart. For personalized advice, consult our AI astrologer."
        }
      },
      {
        "@type": "Question",
        "name": "Can I wear a gemstone without consulting an astrologer?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "It is not recommended. A wrong gemstone usually gives no benefit. Always get your Kundli analyzed before wearing a Ratna."
        }
      }
    ]
  };

  return (
    <main className={`min-h-[100dvh] w-full pb-36 ${pageClass} font-sans`}>
      
      {/* Inject FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-4 space-y-5">
        
        {/* HEADER */}
        <header className={`flex items-center gap-3 rounded-2xl border p-4 sm:p-5 ${cardClass}`}>
          <Link href="/" className={`rounded-xl p-2.5 transition-colors ${isDark ? "bg-[#0A0F19] text-slate-300 hover:bg-slate-800" : "bg-orange-50 text-orange-600 hover:bg-orange-100"}`}>
            <ArrowLeft size={20} />
          </Link>
          <div className="flex-1">
            <h1 className="text-[17px] sm:text-[20px] font-black uppercase tracking-tight text-[#ff6b00]">
              {t("title")}
            </h1>
            <p className={`text-[11px] sm:text-[13px] font-bold ${isDark ? "text-slate-400" : "text-gray-500"}`}>{t("sub")}</p>
          </div>
          <Gem className="text-[#ff6b00]" size={26} />
        </header>

        {/* HONESTY NOTE — this page uses no birth data, so it cannot
            give a personal recommendation. Saying so plainly, on the
            page, before the table. */}
        <div className={`rounded-xl border p-4 ${isDark ? "border-amber-500/30 bg-amber-500/5" : "border-amber-200 bg-amber-50"}`}>
          <p className={`text-[13px] font-semibold leading-relaxed ${isDark ? "text-amber-300" : "text-amber-800"}`}>
            {t("honestNote")}
          </p>
        </div>

        {/* WARNING BOX */}
        <div className={`rounded-xl border p-4 relative overflow-hidden ${isDark ? "border-rose-500/30 bg-[#2a151a]" : "border-red-200 bg-red-50"}`}>
          <div className="absolute top-0 left-0 w-1.5 h-full bg-rose-500"></div>
          <div className="flex items-start gap-3">
            <Info size={20} className="text-rose-500 shrink-0 mt-0.5" />
            <p className={`text-[13px] font-bold leading-relaxed ${isDark ? "text-rose-300" : "text-red-800"}`}>
              {t("warning")}
            </p>
          </div>
        </div>

        {/* 🔥 GEMSTONES GRID: 2 Columns on Desktop, 1 on Mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {GEMSTONES.map((item, idx) => (
            <div key={idx} className={`group relative overflow-hidden rounded-[1.5rem] border p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${cardClass}`}>
              
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-40 pointer-events-none" style={{ backgroundColor: item.color }} />

              <div className="relative z-10 flex gap-4">
                <div className="shrink-0">
                  <div className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl shadow-inner border border-white/20" style={{ backgroundColor: item.color }}>
                    <Gem size={32} className="text-black/40 drop-shadow-md" />
                  </div>
                </div>

                <div className="flex-1 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className={`text-[10px] font-black uppercase tracking-widest ${isDark ? "text-slate-500" : "text-gray-400"}`}>{t("planet")}</p>
                      <h2 className="text-[18px] sm:text-[20px] font-black text-[#ff6b00]">{getLocalizedPlanet(item)}</h2>
                    </div>
                    <div className="text-right">
                      <p className={`text-[10px] font-black uppercase tracking-widest ${isDark ? "text-slate-500" : "text-gray-400"}`}>{t("stone")}</p>
                      <p className={`text-[15px] sm:text-[16px] font-bold ${isDark ? "text-white" : "text-gray-900"}`}>{getLocalizedStone(item)}</p>
                    </div>
                  </div>
                  
                  <div className={`grid grid-cols-3 gap-y-3 gap-x-2 pt-3 border-t mt-2 ${dividerClass}`}>
                    <div>
                      <p className={`text-[10px] font-bold uppercase ${isDark ? "text-slate-500" : "text-gray-400"}`}>{t("metal")}</p>
                      <p className={`text-[12.5px] font-semibold ${isDark ? "text-slate-300" : "text-gray-700"}`}>{t(item.metalKey)}</p>
                    </div>
                    <div>
                      <p className={`text-[10px] font-bold uppercase ${isDark ? "text-slate-500" : "text-gray-400"}`}>{t("day")}</p>
                      <p className={`text-[12.5px] font-semibold ${isDark ? "text-slate-300" : "text-gray-700"}`}>{t(item.dayKey)}</p>
                    </div>
                    <div>
                      <p className={`text-[10px] font-bold uppercase ${isDark ? "text-slate-500" : "text-gray-400"}`}>{t("finger")}</p>
                      <p className={`text-[12.5px] font-semibold ${isDark ? "text-slate-300" : "text-gray-700"}`}>{t(item.fingerKey)}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA BUTTON (Frictionless Chat) */}
        <Link 
          href={chatLink} 
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF6B00] to-[#FF8A00] px-4 py-4 text-[15px] sm:text-[16px] font-bold text-white shadow-lg shadow-orange-500/20 transition-transform hover:scale-[1.02] active:scale-95 mt-2"
        >
          <Sparkles size={20} /> {t("cta")}
        </Link>

        {/* 🔥 SEO CONTENT BLOCK (For Ranking) — translated, not English-only */}
        <section className={`mt-8 px-5 sm:px-7 py-6 w-full rounded-[1.5rem] border ${isDark ? "border-slate-800/60 bg-[#0c111b]" : "border-orange-100 bg-white"} space-y-4`}>
          <h2 className={`text-[18px] sm:text-[20px] font-bold ${isDark ? "text-white" : "text-gray-900"}`}>
            {t("seoTitle")}
          </h2>
          
          <p className={`text-[13px] sm:text-[14px] leading-relaxed ${isDark ? "text-slate-300" : "text-gray-600"}`}>
            {t("seoDesc")}
          </p>

          <div className={`p-4 rounded-xl border ${isDark ? "border-amber-500/20 bg-amber-500/5" : "border-amber-200 bg-amber-50"}`}>
            <h3 className={`text-[15px] font-bold mb-2 flex items-center gap-2 ${isDark ? "text-amber-400" : "text-amber-700"}`}>
              <HelpCircle size={18} /> {t("whyTitle")}
            </h3>
            <p className={`text-[13px] leading-relaxed ${isDark ? "text-slate-300" : "text-gray-700"}`}>
              {t("whyBody")}
            </p>
          </div>

          <h3 className={`text-[15px] font-bold mt-4 ${isDark ? "text-white" : "text-gray-900"}`}>{t("faqTitle")}</h3>
          
          <div className="space-y-3 mt-2">
            <div>
              <p className={`text-[13.5px] font-bold ${isDark ? "text-slate-200" : "text-gray-800"}`}>Q: {t("f1q")}</p>
              <p className={`text-[13px] leading-relaxed mt-1 ${isDark ? "text-slate-400" : "text-gray-600"}`}>A: {t("f1a")}</p>
            </div>
            <div>
              <p className={`text-[13.5px] font-bold ${isDark ? "text-slate-200" : "text-gray-800"}`}>Q: {t("f2q")}</p>
              <p className={`text-[13px] leading-relaxed mt-1 ${isDark ? "text-slate-400" : "text-gray-600"}`}>A: {t("f2a")}</p>
            </div>
          </div>
        </section>

        {/* 🔥 LEGAL FOOTER (For Trust & DPDP Act Compliance) */}
        <footer className="mt-4 pt-6 pb-2 border-t border-slate-800/80 w-full text-center">
          <div className="flex flex-wrap justify-center gap-4 mb-4 text-[12px] font-semibold text-slate-400">
            <Link href={`/${lang}/privacy-policy`} className="hover:text-[#ff6b00] transition-colors">Privacy Policy</Link>
            <Link href={`/${lang}/terms`} className="hover:text-[#ff6b00] transition-colors">Terms & Refund Policy</Link>
            <a href="mailto:gitaaisupport@gmail.com" className="hover:text-[#ff6b00] transition-colors">Contact Us</a>
          </div>
          <p className="text-[11px] text-slate-500">
            © {new Date().getFullYear()} GitaTalk (gitatalk.in). All rights reserved.<br/>
            Astrology is for guidance purposes only. Not a substitute for professional advice.
          </p>
        </footer>

      </div>

      {/* STICKY BOTTOM BANNER & NAVIGATION */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex flex-col w-full">
        
        {/* Pink Banner */}
        <div className="bg-gradient-to-r from-[#d81b60] via-[#e91e63] to-[#c2185b] px-4 py-2.5 flex items-center justify-between shadow-[0_-4px_20px_rgba(233,30,99,0.3)]">
          <div className="flex items-center gap-3">
             <div className="h-8 w-8 rounded-full border border-white/50 flex items-center justify-center shrink-0 bg-white/10">
               <Crown size={16} className="text-white" />
             </div>
             <div>
               <p className="text-[11px] font-bold text-white leading-tight">{t("bannerTitle")}</p>
               <p className="text-[13px] font-extrabold text-white leading-tight">{t("bannerSub")}</p>
             </div>
          </div>
          <Link href="/chat" className="h-8 w-8 rounded-full bg-white flex items-center justify-center shrink-0 shadow-md active:scale-95 transition-transform">
               <Crown size={16} className="text-[#d81b60]" fill="#d81b60" />
          </Link>
        </div>

        {/* Bottom Navigation Bar */}
        <nav className={`border-t w-full ${navClass}`}>
          <div className="max-w-7xl mx-auto flex justify-around items-center pt-2.5 pb-5 px-2">
            <Link href="/" className="flex flex-col items-center gap-1 hover:text-orange-500 transition-colors">
              <Home size={22} />
              <span className="text-[11px] font-medium">{t("home")}</span>
            </Link>
            <Link href="/chat" className="flex flex-col items-center gap-1 hover:text-orange-500 transition-colors">
              <MessageCircle size={22} />
              <span className="text-[11px] font-medium">{t("chat")}</span>
            </Link>
            <Link href="/daily" className="flex flex-col items-center gap-1 hover:text-orange-500 transition-colors">
              <Sun size={22} />
              <span className="text-[11px] font-medium">{t("daily")}</span>
            </Link>
            <Link href="/profile" className="flex flex-col items-center gap-1 hover:text-orange-500 transition-colors">
              <User size={22} />
              <span className="text-[11px] font-medium">{t("profile")}</span>
            </Link>
          </div>
        </nav>
      </div>

    </main>
  );
}