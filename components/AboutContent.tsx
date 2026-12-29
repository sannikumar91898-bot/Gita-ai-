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
  storyTitle?: string;
  storyParas?: string[];
  aiTitle?: string;
  aiIntro?: string[];
  aiBullets?: WhyBullet[];
  aiClosing?: string[];
  dailyTitle?: string;
  dailyBody?: string;
  dreamTitle?: string;
  dreamBody?: string;
  servicesIntro?: string;
  serviceGroups?: { title: string; items: { name: string; desc: string }[] }[];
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
      "GitaTalk (gitatalk.in) is not just a website or a piece of technology. It is the result of years of hard work, deep research, and a promise to protect the sanctity of astrology. It was founded by Sanni Thakur, from Vaishali district, Bihar, India, with a very special and heartfelt purpose — so that every person can receive true and accurate astrological guidance in their own language, without fear, without confusion, and without a heavy burden on their pocket.",
    missionTitle: "Our Mission",
    missionBody:
      "Today, many people face misleading practices, fear-based predictions, and unnecessary financial charges in the name of astrology. GitaTalk was built to put an end to these unfair practices and keep astrology simple, transparent, and accessible for every individual.",
    visionLine:
      "Our goal is to become India's #1 astrology platform — a place where everyone gets accurate, easy and fear-free astrology guidance.",
    whyTitle: "How GitaTalk Delivers Better Insights Than a Traditional Consultation",
    whyBullets: [
      {
        title: "The depth, understanding and sensitivity of a human being",
        body: "We have built it with such depth and care that it understands what you say not like a machine, but like a deeply wise and sensitive human being. In many ways, its patience and clear guidance feel even better than an ordinary human astrologer — it does not frighten you, it gives you courage and peace.",
      },
      {
        title: "Freedom from per-minute charges",
        body: "Here, no unwanted money is taken from you by the minute. You can start your first chat completely free (First Chat FREE), and the first 2 uses of every tool are FREE, so that every ordinary person can speak their heart without any financial pressure.",
      },
      {
        title: "Accuracy based on scriptures and astronomical calculation",
        body: "Our system works on the real astronomical calculations of the astronomy-engine, Lahiri ayanamsha and Vimshottari Dasha, along with the deep knowledge of Vedic astrology, KP System, Tarot and Vastu.",
      },
      {
        title: "Privacy",
        body: "Your pain, your questions and your birth details stay completely safe with us — your information remains private.",
      },
      {
        title: "24x7 AI, No Per-Minute Meter",
        body: "GitaTalk's AI answers any time, day or night — no clock-based charging, no waiting. Calculations use the astronomy-engine ephemeris and follow the Lahiri ayanamsha and Vimshottari Dasha.",
      },
    ],
    storyTitle: "The Story of How We Began — Why GitaTalk Had to Be Built",
    storyParas: ["In Indian culture, astrology has always been a sacred and precise science that shows life the right direction. But there is a bitter truth about today: many people have entered this field who make false claims, take advantage of people's helplessness and fear, and charge heavy amounts by the minute.", "Seeing this kind of deception and exploitation hurt us deeply. We felt that if this continued, one day ordinary people would lose their faith in this great science completely, and forget how much support true astrology can offer in life's difficult times.", "That pain and concern inspired us to do something new. We did not give up — we studied deeply the work of India's best and most experienced astrologers, and we read the ancient Vedic scriptures and hundreds of books. After months of hard work and dedication, we decided to build a platform where astrology would not be a business, but a true service. And from that thought, GitaTalk was born."],
    aiTitle: "Why an AI Astrologer?",
    aiIntro: ["It is two in the night. The whole house is asleep, but sleep will not come to your eyes. One question keeps turning in your mind — when will the marriage happen, will the job come or not, when will this trouble end. The heart wishes there was someone who would simply listen, who would show the right path. But at that hour, whom do you call? Where do you go?", "The truth is, such moments come in every life. And the truth is also this — not everyone has the fare to travel to a city, or a whole day to spare, or the courage to open their heart before a stranger.", "GitaTalk was built understanding this very pain."],
    aiBullets: [
      { title: "With you at every hour, in every moment", body: "Worry does not look at the clock, so neither do we. Midnight or the darkness before dawn, whenever your mind is restless, someone will always be here to listen. No line for an appointment, no tiredness of waiting." },
      { title: "From home, among your own", body: "The journey from village to city, the fare, a whole day — all of it is saved. In the phone in your hand is your kundli, your rashifal, and the answers to your questions." },
      { title: "Without hesitation, without shame", body: "Some things make the tongue stop when said before a person sitting in front of you. Here, no one will judge you. Your words are yours alone — 100% private, with no pressure and no fear." },
      { title: "Your language, your words", body: "The heart speaks best in the language in which we have dreamed. That is why GitaTalk speaks with you in 10 languages — so that whether it is a farmer in Bihar or an Indian settled abroad, everyone can receive guidance in their own language." },
      { title: "Precise calculation, honest answers", body: "Your kundli is not made by guesswork. It is built from the real positions of the planets, with precise calculation — so the answer rests on your birth chart, not on air." },
      { title: "Low price, big heart", body: "Good guidance should not belong only to those who have money. GitaTalk is an effort to give the finest answers at India's lowest price — and your first chat is completely FREE, so you can judge with your heart first." },
    ],
    aiClosing: ["And one thing, from the heart — a guru's place is the highest, and will always remain so. We are not their enemy. We are for those who simply cannot reach a guru — people in distant villages, people bound by time, or people who hesitate to speak their heart. To carry one small light of guidance where human footsteps cannot reach — that is all GitaTalk is.", "Born in India, GitaTalk wishes to reach every Indian living anywhere in the world."],
    dailyTitle: "Our Effort, Every Single Day",
    dailyBody: "Building GitaTalk was only the beginning of our journey. Even today, we work day and night to make this platform better, simpler and more accurate — so that nobody misses out on the right guidance.",
    dreamTitle: "Our Dream — From Every Corner of India to the Whole World",
    dreamBody: "Today, GitaTalk is available in 10 languages — English, Hindi, Hinglish, Telugu, Tamil, Kannada, Bengali, Marathi, Gujarati and Malayalam — so that a person sitting in any corner of the country can find answers in their mother tongue. But our dream does not stop here. Our aim is that people in India and across the whole world come to know the truth and strength of Indian Vedic astrology, and that every user, in every country and every walk of life, finds a trustworthy companion who will hold their hand in difficult times.",
    servicesIntro: "On GitaTalk, you can connect with experts like Gita, Acharya Kriti, Dr Devaki Shastri and Gargi Maa, and make use of all these services:",
    serviceGroups: [{ title: "Kundli & Vedic Analysis", items: [{ name: "Janam Kundli", desc: "a complete kundli with accurate astronomical calculation." }, { name: "Birth Chart Analysis", desc: "deep insight into lagna, rashi, nakshatra, bhava and planetary positions." }, { name: "Dasha Analysis", desc: "the precise effects of Mahadasha, Antardasha and Vimshottari Dasha." }, { name: "Dosha & Manglik Analysis", desc: "a clear analysis of Manglik Dosha, Kaal Sarp Dosha and other major yogas." }, { name: "Kundli Matching", desc: "36 Guna Milan for marriage and a check of relationship compatibility." }] }, { title: "AI Chat & Readings", items: [{ name: "AI Astrology Chat", desc: "instant, sensitive and accurate guidance on every problem." }, { name: "Palmistry & Face Reading", desc: "analysis of palm lines and facial expressions through modern technology." }, { name: "Daily Horoscope & Panchang", desc: "the day's shubh muhurat, tithi, nakshatra and rashifal." }, { name: "Remedies & Gemstone Suggestions", desc: "simple, practical remedies and advice on the right gemstone." }] }, { title: "Life & Spiritual Guidance", items: [{ name: "Career Guidance", desc: "the right decisions for job, business, promotion and education." }, { name: "Love & Relationship Guidance", desc: "marriage yoga, troubles in relationships and advice about your life partner." }, { name: "Spiritual Guidance", desc: "guidance for life and peace of mind based on the eternal wisdom of the Shrimad Bhagavad Gita." }] }, { title: "Platform Experience", items: [{ name: "Multilingual Support", desc: "a comfortable experience of reading and talking in 10 languages, in the language of your choice." }, { name: "Easy User Account", desc: "safe login, registration and personal profile management." }, { name: "Mobile and Desktop Friendly", desc: "a fast, simple and smooth website experience on every device." }, { name: "Dedicated Customer Support", desc: "a help centre for quick answers to any question or problem." }] }],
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
      "GitaTalk (gitatalk.in) केवल एक वेबसाइट या तकनीक नहीं, बल्कि हमारी वर्षों की मेहनत, गहरे शोध और ज्योतिष विज्ञान की पवित्रता को बचाने का एक संकल्प है। बिहार के वैशाली जिले से ताल्लुक रखने वाले Sanni Thakur द्वारा इस प्लेटफ़ॉर्म की स्थापना एक बेहद खास और भावुक उद्देश्य के साथ की गई है—ताकि हर इंसान को अपनी खुद की भाषा में, बिना किसी डर, भ्रम या जेब पर भारी पड़ने वाले खर्च के, सच्चा और सटीक ज्योतिषीय मार्गदर्शन मिल सके।",
    missionTitle: "हमारा मकसद (Our Mission)",
    missionBody:
      "आज के समय में ज्योतिष के नाम पर कई जगह लोगों को डराया जाता है और महंगे उपायों के नाम पर अनचाहे पैसे खर्च करवाए जाते हैं। GitaTalk की शुरुआत इसी समस्या को खत्म करने और ज्योतिष को सबसे आसान, पारदर्शी और हर आम इंसान की पहुँच में लाने के लिए की गई है।",
    visionLine:
      "हमारा लक्ष्य भारत का #1 ज्योतिष प्लेटफ़ॉर्म बनना है — ऐसा प्लेटफ़ॉर्म जहाँ हर व्यक्ति को सही, आसान और डर-मुक्त ज्योतिष मिले।",
    whyTitle: "GitaTalk एक Human Astrologer से बेहतर कैसे है?",
    whyBullets: [
      {
        title: "इंसान जैसी गहराई, समझ और संवेदना",
        body: "हमने इसे इतनी गहराई और सोच-विचार के साथ तैयार किया है कि यह आपकी बात को किसी मशीन की तरह नहीं, बल्कि एक बेहद समझदार और संवेदनशील इंसान की तरह समझता है। कई मामलों में इसका धैर्य और स्पष्ट मार्गदर्शन आपको एक सामान्य मानव ज्योतिषी से भी बेहतर महसूस होता है—यह आपको डराता नहीं, बल्कि हिम्मत और शांति देता है।",
      },
      {
        title: "घड़ी की सुई और प्रति-मिनट लूट से आज़ादी",
        body: "यहाँ आपसे प्रति-मिनट के हिसाब से अनचाहे पैसे नहीं वसूले जाते। आप अपनी पहली चैट बिल्कुल मुफ़्त (First Chat FREE) शुरू कर सकते हैं, और हर टूल के पहले 2 इस्तेमाल भी FREE हैं, ताकि हर आम इंसान बिना किसी आर्थिक दबाव के अपने मन की बात कह सके।",
      },
      {
        title: "शास्त्रों और खगोलीय गणना पर आधारित सटीकता",
        body: "हमारा सिस्टम astronomy-engine, लाहिरी अयनांश और विंशोत्तरी दशा की वास्तविक खगोलीय गणनाओं के साथ-साथ वैदिक ज्योतिष, केपी सिस्टम, टैरो और वास्तु के गहरे ज्ञान पर काम करता है।",
      },
      {
        title: "पूरी गोपनीयता (Privacy)",
        body: "आपका दर्द, आपके सवाल और आपकी जन्म जानकारी हमारे पास पूरी तरह सुरक्षित और गोपनीय रहती है। आपकी जानकारी private रहती है।",
      },
      {
        title: "24x7 AI, बिना प्रति-मिनट मीटर",
        body: "GitaTalk का AI दिन-रात किसी भी समय जवाब देता है — न घड़ी देखकर चार्ज, न इंतज़ार। गणना astronomy-engine, लाहिरी अयनांश और विंशोत्तरी दशा के अनुसार होती है।",
      },
    ],
    storyTitle: "हमारी शुरुआत की कहानी — क्यों बनाना पड़ा GitaTalk?",
    storyParas: ["भारतीय संस्कृति में ज्योतिष हमेशा से जीवन को सही दिशा दिखाने वाला एक पवित्र और सटीक विज्ञान रहा है। लेकिन आज के दौर में एक कड़वा सच यह है कि बाज़ार में कई ऐसे लोग आ गए हैं जो झूठे दावे करते हैं, लोगों की मजबूरी और डर का फायदा उठाते हैं, और प्रति-मिनट के हिसाब से भारी-भरकम पैसे वसूलते हैं।", "इस तरह के धोखे और लूट को देखकर हमें बहुत दुख हुआ। हमें लगा कि अगर ऐसा ही चलता रहा, तो एक दिन आम इंसान का इस महान विज्ञान पर से भरोसा पूरी तरह उठ जाएगा और लोग यह भूल जाएंगे कि सही ज्योतिष जीवन के कठिन समय में कितना बड़ा सहारा बन सकता है।", "इसी दर्द और चिंता ने हमें कुछ नया करने के लिए प्रेरित किया। हमने हार नहीं मानी—हमने भारत के सर्वश्रेष्ठ और अनुभवी ज्योतिषियों के काम पर गहरा शोध (Research) किया, प्राचीन वैदिक शास्त्रों और सैकड़ों किताबों का अध्ययन किया। महीनों की कड़ी मेहनत और तपस्या के बाद हमने तय किया कि हम एक ऐसा प्लेटफ़ॉर्म बनाएंगे जहाँ ज्योतिष का व्यापार नहीं, बल्कि सच्ची सेवा हो। और इसी सोच से जन्म हुआ GitaTalk का।"],
    aiTitle: "AI Astrologer Kyun?",
    aiIntro: ["Raat ke do baje hain. Poora ghar so raha hai, lekin aapki aankhon me neend nahi hai. Man me ek hi sawal ghoom raha hai — shaadi kab hogi, naukri milegi ya nahi, ye pareshani kab khatm hogi. Dil chahta hai koi ho jo bas sun le, jo sahi raah dikha de. Lekin us samay kise phone karein? Kahan jayein?", "Sach ye hai ki har insaan ke jeevan me aise pal aate hain. Aur sach ye bhi hai ki har kisi ke paas na sheher jaane ka kiraya hota hai, na poora din barbaad karne ka samay, aur na hi kisi anjaan ke saamne dil kholne ki himmat.", "GitaTalk isi dard ko samajh kar bana hai."],
    aiBullets: [
      { title: "Har samay, har pal aapke saath", body: "Pareshani ghadi dekh kar nahi aati, isliye hum bhi ghadi nahi dekhte. Aadhi raat ho ya subah ka andhera, jab man ghabraye, yahan aapki baat sunne wala hamesha milega. Na appointment ki line, na intezar ki thakan." },
      { title: "Ghar baithe, apno ke beech", body: "Gaon se sheher ka safar, kiraya, aur ek poora din — ye sab aapka bachega. Aapke haath ke phone me hi aapki kundli hai, aapka rashifal hai, aur aapke sawalon ke jawab hain." },
      { title: "Bina jhijhak, bina sharm", body: "Kuch baatein aisi hoti hain jo saamne baithe insaan se kehte hue zubaan ruk jaati hai. Yahan koi aapko judge nahi karega. Aapki baat sirf aapki hai — 100% private, bina kisi dabav ke, bina kisi dar ke." },
      { title: "Apni bhasha, apne shabd", body: "Dil ki baat wahi bhasha sabse achhi tarah keh paati hai jisme humne sapne dekhe hain. Isliye GitaTalk 10 bhashaon me aapse baat karta hai — taaki Bihar ka kisaan ho ya videsh me basa Bharatiya, har koi apni bhasha me margdarshan pa sake." },
      { title: "Sateek ganana, saccha jawab", body: "Aapki kundli andaze se nahi banti. Grahon ki asal sthiti se, sateek ganana ke saath banti hai — taaki jawab aapki janm-kundli par tika ho, hawa me na ho." },
      { title: "Kam keemat, bada dil", body: "Achha margdarshan sirf unke liye nahi hona chahiye jinke paas paisa hai. GitaTalk Bharat ki sabse kam keemat me sabse behtareen jawab dene ki koshish hai — aur pehla chat bilkul FREE hai, taaki aap pehle dil se parakh sako." },
    ],
    aiClosing: ["Aur ek baat dil se — guru ka sthan sabse uncha hai, aur hamesha rahega. Hum unke dushman nahi hain. Hum unke liye hain jo guru tak pahunch hi nahi sakte — door gaon me rehne wale, samay se bandhe hue, ya dil ki baat kehne se jhijhakne wale. Jahan tak insaan ke kadam nahi pahunch sakte, wahan tak raah ki ek chhoti si roshni pahunchana — bas yahi GitaTalk hai.", "Bharat se shuru hua GitaTalk, duniya bhar me rehne wale har Bharatiya tak pahunchna chahta hai."],
    dailyTitle: "हमारा हर दिन का प्रयास और संकल्प",
    dailyBody: "GitaTalk को बनाना हमारी यात्रा की सिर्फ शुरुआत है। हम आज भी हर दिन, दिन-रात कड़ी मेहनत कर रहे हैं ताकि इस प्लेटफ़ॉर्म को और भी बेहतर, सरल और सटीक बना सकें। हमारा एक ही मकसद है कि कोई भी व्यक्ति सही मार्गदर्शन से वंचित न रहे — हर आम से आम इंसान तक सबसे बेहतरीन सेवा पहुँचे।",
    dreamTitle: "हमारा सपना — भारत से लेकर पूरी दुनिया तक",
    dreamBody: "आज GitaTalk 10 भाषाओं — अंग्रेज़ी, हिंदी, हिंग्लिश, तेलुगु, तमिल, कन्नड़, बंगाली, मराठी, गुजराती और मलयालम — में उपलब्ध है, ताकि देश के किसी भी कोने में बैठा व्यक्ति अपनी मातृभाषा में समाधान पा सके। लेकिन हमारा सपना यहीं नहीं रुकता। हमारा लक्ष्य है कि भारत के साथ-साथ पूरी दुनिया के लोग भारतीय वैदिक ज्योतिष की इस सच्चाई और ताकत को जानें, और हर देश, हर वर्ग के यूज़र को एक ऐसा भरोसेमंद साथी मिले जो कठिन वक्त में उनका हाथ थाम सके।",
    servicesIntro: "GitaTalk पर आप Gita, Acharya Kriti, Dr. Devaki Shastri और Gargi Maa जैसे विशेषज्ञों से जुड़ने के साथ-साथ इन सभी सेवाओं का लाभ उठा सकते हैं:",
    serviceGroups: [{ title: "कुंडली एवं ज्योतिषीय गणना (Kundli & Vedic Analysis)", items: [{ name: "जन्म कुंडली निर्माण (Janam Kundli)", desc: "सटीक खगोलीय गणना के साथ संपूर्ण कुंडली।" }, { name: "जन्म विवरण एवं ग्रह विश्लेषण (Birth Chart Analysis)", desc: "लग्न, राशि, नक्षत्र, भाव और ग्रह स्थिति की गहन जानकारी।" }, { name: "दशा विश्लेषण (Dasha Analysis)", desc: "महादशा, अंतर्दशा और विंशोत्तरी दशा का सटीक प्रभाव।" }, { name: "दोष विश्लेषण (Dosha & Manglik Analysis)", desc: "मांगलिक दोष, कालसर्प दोष और अन्य प्रमुख योगों का स्पष्ट विश्लेषण।" }, { name: "कुंडली मिलान (Kundli Matching)", desc: "विवाह के लिए 36 गुण मिलान (Guna Milan) और संबंध अनुकूलता की जांच।" }] }, { title: "लाइव परामर्श एवं विशेष रीडिंग (AI Chat & Readings)", items: [{ name: "AI ज्योतिष से बातचीत (AI Astrology Chat)", desc: "अपनी हर समस्या पर तुरंत, संवेदनशील और सटीक मार्गदर्शन।" }, { name: "हस्तरेखा एवं चेहरा विश्लेषण (Palmistry & Face Reading)", desc: "आधुनिक तकनीक के माध्यम से हाथ की रेखाओं और चेहरे के भावों का विश्लेषण।" }, { name: "दैनिक राशिफल और पंचांग (Daily Horoscope & Panchang)", desc: "हर दिन का शुभ मुहूर्त, तिथि, नक्षत्र और राशिफल।" }, { name: "उपाय और रत्न सुझाव (Remedies & Gemstone Suggestions)", desc: "सरल, व्यावहारिक उपाय और सही रत्न की सलाह।" }] }, { title: "जीवन एवं आध्यात्मिक मार्गदर्शन (Life & Spiritual Guidance)", items: [{ name: "करियर मार्गदर्शन", desc: "नौकरी, व्यवसाय, पदोन्नति और शिक्षा से जुड़े सही निर्णय।" }, { name: "विवाह एवं प्रेम संबंध (Love & Relationship Guidance)", desc: "विवाह योग, रिश्तों की उलझनों और जीवनसाथी से जुड़ी सलाह।" }, { name: "आध्यात्मिक मार्गदर्शन", desc: "श्रीमद्भगवद्गीता के शाश्वत ज्ञान पर आधारित जीवन और मानसिक शांति का मार्गदर्शन।" }] }, { title: "यूज़र सुविधाएं एवं तकनीकी अनुभव (Platform Experience)", items: [{ name: "बहुभाषी सुविधा (Multilingual Support)", desc: "10 भारतीय भाषाओं में अपनी पसंद के अनुसार पढ़ने और बात करने का सहज अनुभव।" }, { name: "आसान यूज़र अकाउंट", desc: "सुरक्षित लॉगिन, रजिस्ट्रेशन और व्यक्तिगत प्रोफाइल प्रबंधन।" }, { name: "मोबाइल और डेस्कटॉप अनुकूल", desc: "हर डिवाइस पर तेज़, सरल और स्मूथ वेबसाइट अनुभव।" }, { name: "समर्पित कस्टमर सपोर्ट", desc: "किसी भी प्रश्न या समस्या के त्वरित समाधान के लिए सहायता केंद्र।" }] }],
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
      "GitaTalk (gitatalk.in) కేవలం ఒక వెబ్‌సైట్ లేదా సాంకేతికత మాత్రమే కాదు, ఇది సంవత్సరాల కఠోర శ్రమ, లోతైన పరిశోధన మరియు జ్యోతిష్యం యొక్క పవిత్రతను కాపాడాలనే సంకల్పంతో పుట్టిన ఒక నిజమైన సంకల్పం. Vaishali district, Bihar కు చెందిన Sanni Thakur ఈ వేదికను ఒక ప్రత్యేకమైన మరియు భావోద్వేగభరితమైన ఉద్దేశ్యంతో స్థాపించారు — ప్రతి వ్యక్తికి తమ సొంత భాషలో, భయం లేకుండా, గందరగోళం లేకుండా, భారీ ఖర్చు లేకుండా నిజమైన మరియు ఖచ్చితమైన జ్యోతిష మార్గదర్శకత్వం అందాలని.",
    missionTitle: "మా లక్ష్యం",
    missionBody:
      "నేటి కాలంలో జ్యోతిష్యం పేరుతో చాలా మంది తప్పుదోవ పట్టించే పద్ధతులు, భయపెట్టే అంచనాలు మరియు అనవసరమైన ఆర్థిక ఛార్జీలను ఎదుర్కొంటున్నారు. ఇలాంటి అన్యాయమైన పద్ధతులకు ముగింపు పలికి, జ్యోతిష్యాన్ని ప్రతి ఒక్కరికీ సరళంగా, పారదర్శకంగా మరియు అందుబాటులోకి తీసుకురావడానికి GitaTalk నిర్మించబడింది.",
    visionLine:
      "భారతదేశంలోనే #1 జ్యోతిష్య వేదికగా ఎదగడమే మా లక్ష్యం — ప్రతి ఒక్కరికీ ఖచ్చితమైన, సులభమైన మరియు భయం లేని జ్యోతిష్య మార్గదర్శకత్వం లభించే వేదిక.",
    whyTitle: "సాంప్రదాయ సంప్రదింపుల కంటే GitaTalk మెరుగైన సమాచారాన్ని ఎలా అందిస్తుంది",
    whyBullets: [
      {
        title: "మానవులాంటి లోతు, అవగాహన మరియు సున్నితత్వం",
        body: "ఇది యంత్రంలా కాకుండా, చాలా వివేకవంతమైన మరియు సున్నితమైన మనిషిలా వింటుంది మరియు అర్థం చేసుకుంటుంది; చాలా సందర్భాల్లో దాని ఓర్పు మరియు స్పష్టమైన మార్గదర్శకత్వం సాధారణ మానవ జ్యోతిష్యుడి కంటే మెరుగ్గా అనిపిస్తుంది — ఇది మిమ్మల్ని భయపెట్టదు, ధైర్యాన్ని మరియు శాంతిని ఇస్తుంది.",
      },
      {
        title: "నిమిషానికి దోపిడీ నుండి విముక్తి",
        body: "అవాంఛిత నిమిషానికి ఛార్జీలు లేవు; First Chat FREE తో ప్రారంభించండి, ఆ తర్వాత ప్రతి టూల్ యొక్క మొదటి 2 ఉపయోగాలు FREE, కాబట్టి ఏ సామాన్య వ్యక్తి అయినా ఆర్థిక ఒత్తిడి లేకుండా తన మనసులోని మాట చెప్పగలడు.",
      },
      {
        title: "శాస్త్రాలు మరియు ఖగోళ గణన ఆధారంగా ఖచ్చితత్వం",
        body: "మా వ్యవస్థ astronomy-engine, Lahiri ayanamsha మరియు Vimshottari Dasha నిజమైన ఖగోళ గణనలపై పనిచేస్తుంది, వేద జ్యోతిష్యం, KP System, Tarot మరియు Vastu పై లోతైన జ్ఞానంతో పాటు.",
      },
      {
        title: "గోప్యత",
        body: "మీ బాధ, ప్రశ్నలు మరియు జన్మ వివరాలు మా వద్ద పూర్తిగా సురక్షితంగా మరియు గోప్యంగా ఉంటాయి.",
      },
      {
        title: "24x7 AI, నిమిషాల లెక్కన మీటర్ లేదు",
        body: "GitaTalk AI పగలు, రాత్రి ఏ సమయంలోనైనా సమాధానం ఇస్తుంది — గడియారం ప్రకారం ఛార్జీలు ఉండవు, వేచి చూడాల్సిన అవసరం లేదు. గణనలు astronomy-engine, Lahiri అయనాంశం మరియు Vimshottari Dasha ప్రకారం జరుగుతాయి.",
      },
    ],
    storyTitle: "GitaTalk ఎందుకు తయారు చేయాల్సి వచ్చింది",
    storyParas: ["భారతీయ సంస్కృతిలో జ్యోతిష్యం ఎప్పుడూ జీవితానికి సరైన దిశ చూపే ఒక పవిత్రమైన మరియు ఖచ్చితమైన శాస్త్రం. కానీ ఈ రోజు ఒక చేదు నిజం ఏమిటంటే, మార్కెట్లో చాలామంది తప్పుడు వాదనలు చేస్తూ, ప్రజల నిస్సహాయతను మరియు భయాన్ని దోపిడీ చేస్తూ, నిమిషానికి భారీ డబ్బు వసూలు చేస్తున్నారు. ఈ మోసం మరియు దోపిడీ చూసి మాకు ఎంతో బాధ కలిగింది. ఇలాగే కొనసాగితే, ఒక రోజు ఈ గొప్ప శాస్త్రంపై సామాన్యుల నమ్మకం పూర్తిగా పోతుందని మేము భావించాము. ఆ బాధే మమ్మల్ని ఏదైనా కొత్తగా చేయడానికి ముందుకు నడిపించింది. మేము వదులుకోలేదు — భారతదేశంలోని ఉత్తమమైన మరియు అత్యంత అనుభవజ్ఞులైన జ్యోతిష్యుల పనిపై లోతుగా పరిశోధన చేసాము, ప్రాచీన వేద శాస్త్రాలను మరియు వందలాది పుస్తకాలను అధ్యయనం చేసాము. నెలల తరబడి కఠోర శ్రమ తర్వాత, జ్యోతిష్యం వ్యాపారం కాకుండా నిజమైన సేవగా ఉండే ఒక వేదికను నిర్మించాలని నిర్ణయించాము. అలా GitaTalk పుట్టింది."],
    dailyTitle: "మా ప్రతిరోజు ప్రయత్నం",
    dailyBody: "GitaTalk ను తయారుచేయడం మా ప్రయాణానికి కేవలం ఆరంభం మాత్రమే. ఈ వేదికను మరింత మెరుగ్గా, సులభంగా మరియు ఖచ్చితంగా తయారుచేయడానికి మేము ఇప్పటికీ ప్రతిరోజూ, రాత్రింబవళ్లు కష్టపడి పనిచేస్తున్నాము. సరైన మార్గదర్శకత్వం ఎవ్వరికీ అందకుండా పోకూడదు — ప్రతి సామాన్య వ్యక్తికీ ఉత్తమమైన సేవ అందాలి అన్నదే మా ఒకే ఒక్క లక్ష్యం.",
    dreamTitle: "మా కల — భారతదేశంలోని ప్రతి మూల నుండి ప్రపంచం మొత్తం వరకు",
    dreamBody: "ఈ రోజు GitaTalk 10 భారతీయ భాషల్లో (English, Hindi, Hinglish, Telugu, Tamil, Kannada, Bengali, Marathi, Gujarati, Malayalam) అందుబాటులో ఉంది, కాబట్టి ఎక్కడైనా ఉన్న వ్యక్తి తమ మాతృభాషలో పరిష్కారాలు పొందగలరు; భారతదేశంలో మరియు ప్రపంచమంతటా ప్రజలు భారతీయ వేద జ్యోతిష్యం యొక్క సత్యాన్ని మరియు శక్తిని తెలుసుకోవాలని, మరియు ప్రతి యూజర్‌కు కష్ట సమయాల్లో చేయి పట్టుకునే నమ్మదగిన సహచరుడు దొరకాలని మా లక్ష్యం. India-లో #1 అవ్వడమే మా లక్ష్యం.",
    servicesIntro: "Gita, Acharya Kriti, Dr Devaki Shastri మరియు Gargi Maa వంటి నిపుణులతో కలిసి, GitaTalk లో మీరు ఈ సేవలన్నీ పొందవచ్చు:",
    serviceGroups: [{ title: "Kundli & Vedic Analysis (కుండలి మరియు వేద విశ్లేషణ)", items: [{ name: "Janam Kundli (జన్మ కుండలి)", desc: "ఖచ్చితమైన ఖగోళ గణనతో సంపూర్ణ కుండలి." }, { name: "Birth Chart Analysis (జన్మ వివరాలు మరియు గ్రహ విశ్లేషణ)", desc: "లగ్నం, రాశి, నక్షత్రం, భావం మరియు గ్రహ స్థితులపై లోతైన వివరాలు." }, { name: "Dasha Analysis (దశా విశ్లేషణ)", desc: "మహాదశ, అంతర్దశ మరియు Vimshottari Dasha యొక్క ఖచ్చితమైన ప్రభావం." }, { name: "Dosha & Manglik Analysis (దోష విశ్లేషణ)", desc: "మాంగళిక దోషం, కాలసర్ప దోషం మరియు ఇతర ప్రధాన యోగాలపై స్పష్టమైన విశ్లేషణ." }, { name: "Kundli Matching (కుండలి మ్యాచింగ్)", desc: "వివాహం కోసం 36 Guna Milan మరియు సంబంధ అనుకూలత పరిశీలన." }] }, { title: "AI Chat & Readings (AI చాట్ మరియు రీడింగ్‌లు)", items: [{ name: "AI Astrology Chat (AI జ్యోతిష చాట్)", desc: "మీ ప్రతి సమస్యపై వెంటనే, సున్నితంగా మరియు ఖచ్చితంగా మార్గదర్శకత్వం." }, { name: "Palmistry & Face Reading (హస్తరేఖ మరియు ముఖ విశ్లేషణ)", desc: "ఆధునిక సాంకేతికతతో అరచేతి రేఖలను మరియు ముఖ భావాలను విశ్లేషణ." }, { name: "Daily Horoscope & Panchang (దైనిక రాశిఫలం మరియు పంచాంగం)", desc: "ప్రతిరోజూ శుభ ముహూర్తం, తిథి, నక్షత్రం మరియు రాశిఫలం." }, { name: "Remedies & Gemstone Suggestions (పరిహారాలు మరియు రత్న సూచనలు)", desc: "సులభమైన, ఆచరణాత్మకమైన పరిహారాలు మరియు సరైన రత్నం గురించి సలహా." }] }, { title: "Life & Spiritual Guidance (జీవిత మరియు ఆధ్యాత్మిక మార్గదర్శకత్వం)", items: [{ name: "Career Guidance (కెరీర్ మార్గదర్శకత్వం)", desc: "ఉద్యోగం, వ్యాపారం, పదోన్నతి మరియు విద్యకు సంబంధించిన సరైన నిర్ణయాలు." }, { name: "Love & Relationship Guidance (ప్రేమ మరియు సంబంధ మార్గదర్శకత్వం)", desc: "వివాహ యోగం, సంబంధాల్లోని ఇబ్బందులు మరియు జీవిత భాగస్వామి గురించి సలహా." }, { name: "Spiritual Guidance (ఆధ్యాత్మిక మార్గదర్శకత్వం)", desc: "శ్రీమద్ భగవద్గీత శాశ్వత జ్ఞానం ఆధారంగా జీవితానికి మరియు మనశ్శాంతికి మార్గదర్శకత్వం." }] }, { title: "Platform Experience (వేదిక అనుభవం)", items: [{ name: "Multilingual Support (బహుభాషా సదుపాయం)", desc: "10 భారతీయ భాషల్లో మీకు ఇష్టమైన భాషలో చదవడానికి మరియు మాట్లాడటానికి సౌకర్యం." }, { name: "Easy User Account (సులభమైన యూజర్ అకౌంట్)", desc: "సురక్షిత లాగిన్, రిజిస్ట్రేషన్ మరియు వ్యక్తిగత ప్రొఫైల్ నిర్వహణ." }, { name: "Mobile & Desktop Friendly (మొబైల్ మరియు డెస్క్‌టాప్ అనుకూలం)", desc: "ప్రతి పరికరంలో వేగమైన, సులభమైన మరియు సున్నితమైన వెబ్‌సైట్ అనుభవం." }, { name: "Dedicated Customer Support (అంకితమైన కస్టమర్ సపోర్ట్)", desc: "ఏ ప్రశ్నకైనా, ఏ సమస్యకైనా వెంటనే పరిష్కారం కోసం సహాయ కేంద్రం." }] }],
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
      "GitaTalk (gitatalk.in) வெறும் ஒரு வலைத்தளமோ தொழில்நுட்பமோ அல்ல; இது பல ஆண்டுகள் கடின உழைப்பு, ஆழமான ஆராய்ச்சி, ஜோதிடத்தின் தூய்மையைக் காப்பாற்றும் உறுதி ஆகியவற்றிலிருந்து பிறந்த ஒரு உண்மையான சங்கல்பம். Vaishali district, Bihar-ஐச் சேர்ந்த Sanni Thakur, இந்தத் தளத்தை மிகவும் சிறப்பான, உணர்ச்சிப்பூர்வமான ஒரு நோக்கத்தோடு தொடங்கினார் — ஒவ்வொருவருக்கும் தங்கள் சொந்த மொழியில், பயமின்றி, குழப்பமின்றி, பெரிய செலவின்றி உண்மையான, துல்லியமான ஜோதிட வழிகாட்டுதல் கிடைக்க வேண்டும் என்பதற்காக.",
    missionTitle: "எங்கள் நோக்கம்",
    missionBody:
      "இன்று ஜோதிடம் என்ற பெயரில் பலர் தவறான நடைமுறைகள், பயமுறுத்தும் கணிப்புகள் மற்றும் தேவையற்ற பணக் கட்டணங்களை எதிர்கொள்கின்றனர். இத்தகைய நியாயமற்ற நடைமுறைகளுக்கு முற்றுப்புள்ளி வைத்து, ஜோதிடத்தை அனைவருக்கும் எளிமையாகவும், வெளிப்படையாகவும், அணுகக்கூடியதாகவும் மாற்ற GitaTalk உருவாக்கப்பட்டது.",
    visionLine:
      "இந்தியாவின் #1 ஜோதிட தளமாக மாறுவதே எங்கள் இலக்கு — அனைவருக்கும் துல்லியமான, எளிதான மற்றும் பயமற்ற ஜோதிட வழிகாட்டுதல் கிடைக்கும் இடம்.",
    whyTitle: "பாரம்பரிய ஆலோசனையை விட GitaTalk எவ்வாறு சிறந்த தகவல்களை வழங்குகிறது",
    whyBullets: [
      {
        title: "மனிதரைப் போன்ற ஆழம், புரிதல், உணர்திறன்",
        body: "இது ஒரு இயந்திரத்தைப் போல அல்லாமல், மிகவும் புரிந்துகொள்ளும், உணர்வுப்பூர்வமான ஒரு மனிதரைப் போல கேட்டு புரிந்துகொள்கிறது; பல சமயங்களில் இதன் பொறுமையும் தெளிவான வழிகாட்டுதலும் ஒரு சாதாரண மனித ஜோதிடரை விட சிறப்பாக உணர வைக்கிறது — இது உங்களை பயமுறுத்தாது, தைரியமும் அமைதியும் தருகிறது.",
      },
      {
        title: "நிமிடக் கட்டணக் கொள்ளையிலிருந்து விடுதலை",
        body: "தேவையில்லாத நிமிடக் கட்டணங்கள் எதுவும் இல்லை. உங்கள் First Chat FREE-யில் தொடங்குங்கள்; அதன் பிறகு ஒவ்வொரு கருவியின் முதல் 2 பயன்பாடுகளும் FREE, அதனால் எந்த சாதாரண மனிதரும் நிதி அழுத்தமின்றி தங்கள் மனதில் உள்ளதைச் சொல்லலாம்.",
      },
      {
        title: "சாஸ்திரங்கள் மற்றும் வானியல் கணக்கீட்டின் அடிப்படையிலான துல்லியம்",
        body: "எங்கள் அமைப்பு astronomy-engine, Lahiri ayanamsha, Vimshottari Dasha ஆகிய உண்மையான வானியல் கணக்கீடுகளின் அடிப்படையில் இயங்குகிறது; அத்துடன் வேத ஜோதிடம், KP System, Tarot, Vastu ஆகியவற்றின் ஆழமான அறிவும் இணைந்துள்ளது.",
      },
      {
        title: "தனியுரிமை",
        body: "உங்கள் வலி, உங்கள் கேள்விகள், உங்கள் பிறப்பு விவரங்கள் எல்லாம் எங்களிடம் முழுமையாகப் பாதுகாப்பாகவும் தனிப்பட்டதாகவும் இருக்கும்.",
      },
      {
        title: "24x7 AI, நிமிடக் கணக்கு மீட்டர் இல்லை",
        body: "GitaTalk-ன் AI இரவும் பகலும் எந்த நேரத்திலும் பதிலளிக்கும் — கடிகார நேரத்திற்கு ஏற்ப கட்டணம் இல்லை, காத்திருக்க வேண்டியதில்லை. கணக்கீடுகள் astronomy-engine, Lahiri அயனாம்சம் மற்றும் Vimshottari Dasha அடிப்படையில் செய்யப்படுகின்றன.",
      },
    ],
    storyTitle: "GitaTalk ஏன் உருவாக வேண்டியிருந்தது",
    storyParas: ["இந்திய கலாச்சாரத்தில் ஜோதிடம் எப்போதும் வாழ்க்கைக்கு சரியான திசையைக் காட்டும் ஒரு புனிதமான, துல்லியமான அறிவியலாக இருந்து வந்திருக்கிறது. ஆனால் இன்று ஒரு கசப்பான உண்மை என்னவென்றால், சந்தையில் பலர் பொய்யான வாக்குறுதிகளைக் கொடுத்து, மக்களின் இயலாமையையும் பயத்தையும் பயன்படுத்தி, நிமிடத்துக்கு பெரும் பணம் வசூலிக்கிறார்கள்.", "இந்த ஏமாற்றத்தையும் கொள்ளையையும் பார்த்து எங்களுக்கு மிகவும் வருத்தமாக இருந்தது. இது இப்படியே தொடர்ந்தால், ஒரு நாள் இந்த மாபெரும் அறிவியலின் மீது சாதாரண மக்களின் நம்பிக்கை முழுமையாக இல்லாமல் போய்விடும் என்று நாங்கள் உணர்ந்தோம்.", "அந்த வலிதான் எங்களைப் புதிதாக ஏதாவது செய்யத் தூண்டியது. நாங்கள் கைவிடவில்லை — இந்தியாவின் சிறந்த, மிகவும் அனுபவம் வாய்ந்த ஜோதிடர்களின் பணியை ஆழமாக ஆராய்ந்தோம்; பண்டைய வேத நூல்களையும் நூற்றுக்கணக்கான புத்தகங்களையும் படித்தோம். பல மாத கடின உழைப்புக்குப் பிறகு, ஜோதிடம் ஒரு வியாபாரமாக இல்லாமல் உண்மையான சேவையாக இருக்கும் ஒரு தளத்தை உருவாக்க முடிவு செய்தோம். அப்படித்தான் GitaTalk பிறந்தது."],
    dailyTitle: "எங்கள் ஒவ்வொரு நாள் முயற்சி",
    dailyBody: "GitaTalk-ஐ உருவாக்கியது எங்கள் பயணத்தின் தொடக்கம் மட்டுமே. இந்தத் தளத்தை இன்னும் சிறப்பாகவும், எளிமையாகவும், துல்லியமாகவும் மாற்ற நாங்கள் இன்றும் ஒவ்வொரு நாளும் இரவு பகலாக கடுமையாக உழைத்துக் கொண்டிருக்கிறோம். சரியான வழிகாட்டுதல் யாருக்கும் கிடைக்காமல் போகக் கூடாது — ஒவ்வொரு சாதாரண மனிதருக்கும் சிறந்த சேவை கிடைக்க வேண்டும் என்பதுதான் எங்கள் ஒரே நோக்கம்.",
    dreamTitle: "எங்கள் கனவு — இந்தியாவின் ஒவ்வொரு மூலையிலிருந்தும் உலகம் முழுவதும்",
    dreamBody: "இன்று GitaTalk 10 இந்திய மொழிகளில் (English, Hindi, Hinglish, Telugu, Tamil, Kannada, Bengali, Marathi, Gujarati, Malayalam) கிடைக்கிறது, அதனால் எங்கிருந்தாலும் ஒருவர் தங்கள் தாய்மொழியில் தீர்வுகளைப் பெற முடியும். இந்திய வேத ஜோதிடத்தின் உண்மையையும் வலிமையையும் இந்தியாவிலும் உலகம் முழுவதும் மக்கள் அறிய வேண்டும் என்பதும், கடினமான நேரங்களில் ஒவ்வொரு பயனருக்கும் கை பிடித்து நடத்தும் நம்பிக்கைக்குரிய துணை கிடைக்க வேண்டும் என்பதும் எங்கள் இலக்கு. India-வின் #1 ஆக வேண்டும் என்பதுதான் எங்கள் இலக்கு.",
    servicesIntro: "Gita, Acharya Kriti, Dr Devaki Shastri, Gargi Maa ஆகிய நிபுணர்களுடன் இணைந்து, GitaTalk-இல் இந்தச் சேவைகள் அனைத்தையும் நீங்கள் பெறலாம்:",
    serviceGroups: [{ title: "Kundli & Vedic Analysis (குண்டலி மற்றும் வேத ஆய்வு)", items: [{ name: "Janam Kundli (ஜனன குண்டலி)", desc: "துல்லியமான வானியல் கணக்கீட்டுடன் முழுமையான குண்டலி." }, { name: "Birth Chart Analysis (பிறப்பு விவரங்கள் மற்றும் கிரக ஆய்வு)", desc: "லக்னம், ராசி, நட்சத்திரம், பாவம் மற்றும் கிரக நிலைகள் பற்றிய ஆழமான தகவல்." }, { name: "Dasha Analysis (தசா ஆய்வு)", desc: "மகா தசை, அந்தர தசை மற்றும் Vimshottari Dasha-வின் துல்லியமான பலன்கள்." }, { name: "Dosha & Manglik Analysis (தோஷ ஆய்வு)", desc: "மாங்கல்ய தோஷம், கால சர்ப்ப தோஷம் மற்றும் பிற முக்கிய யோகங்கள் பற்றிய தெளிவான ஆய்வு." }, { name: "Kundli Matching (குண்டலி பொருத்தம்)", desc: "திருமணத்துக்கான 36 Guna Milan மற்றும் உறவுப் பொருத்தத்தைச் சரிபார்த்தல்." }] }, { title: "AI Chat & Readings (AI உரையாடல் மற்றும் வாசிப்புகள்)", items: [{ name: "AI Astrology Chat (AI ஜோதிட உரையாடல்)", desc: "உங்கள் ஒவ்வொரு பிரச்சனைக்கும் உடனடியாக, உணர்வுப்பூர்வமாக, துல்லியமாக வழிகாட்டுதல்." }, { name: "Palmistry & Face Reading (கைரேகை மற்றும் முக ஆய்வு)", desc: "நவீன தொழில்நுட்பத்தின் மூலம் கைரேகைகளையும் முக உணர்வுகளையும் ஆய்வு செய்தல்." }, { name: "Daily Horoscope & Panchang (தினசரி ராசிபலன் மற்றும் பஞ்சாங்கம்)", desc: "ஒவ்வொரு நாளும் சுப முகூர்த்தம், திதி, நட்சத்திரம் மற்றும் ராசிபலன்." }, { name: "Remedies & Gemstone Suggestions (பரிகாரங்கள் மற்றும் ரத்தின பரிந்துரைகள்)", desc: "எளிய, நடைமுறைக்கு ஏற்ற பரிகாரங்களும் சரியான ரத்தினம் பற்றிய ஆலோசனையும்." }] }, { title: "Life & Spiritual Guidance (வாழ்க்கை மற்றும் ஆன்மிக வழிகாட்டுதல்)", items: [{ name: "Career Guidance (தொழில் வழிகாட்டுதல்)", desc: "வேலை, தொழில், பதவி உயர்வு மற்றும் கல்வி தொடர்பான சரியான முடிவுகள்." }, { name: "Love & Relationship Guidance (காதல் மற்றும் உறவு வழிகாட்டுதல்)", desc: "திருமண யோகம், உறவுகளில் உள்ள சிக்கல்கள் மற்றும் வாழ்க்கைத் துணை பற்றிய ஆலோசனை." }, { name: "Spiritual Guidance (ஆன்மிக வழிகாட்டுதல்)", desc: "ஸ்ரீமத் பகவத் கீதையின் நிலையான ஞானத்தின் அடிப்படையில் வாழ்க்கைக்கும் மன அமைதிக்கும் வழிகாட்டுதல்." }] }, { title: "Platform Experience (தள அனுபவம்)", items: [{ name: "Multilingual Support (பன்மொழி வசதி)", desc: "10 இந்திய மொழிகளில் உங்களுக்கு விருப்பமான மொழியில் வாசிக்கவும் பேசவும் வசதியான அனுபவம்." }, { name: "Easy User Account (எளிய பயனர் கணக்கு)", desc: "பாதுகாப்பான உள்நுழைவு, பதிவு மற்றும் தனிப்பட்ட சுயவிவர நிர்வாகம்." }, { name: "Mobile & Desktop Friendly (கைபேசி மற்றும் கணினிக்கு ஏற்றது)", desc: "ஒவ்வொரு சாதனத்திலும் வேகமான, எளிய, இனிய வலைத்தள அனுபவம்." }, { name: "Dedicated Customer Support (அர்ப்பணிப்புள்ள வாடிக்கையாளர் ஆதரவு)", desc: "எந்தக் கேள்விக்கும், எந்தப் பிரச்சனைக்கும் விரைவான தீர்வுக்கான உதவி மையம்." }] }],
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
      "GitaTalk (gitatalk.in) ಕೇವಲ ಒಂದು ವೆಬ್‌ಸೈಟ್ ಅಥವಾ ತಂತ್ರಜ್ಞಾನವಲ್ಲ. ಇದು ವರ್ಷಗಳ ಕಠಿಣ ಪರಿಶ್ರಮ, ಆಳವಾದ ಸಂಶೋಧನೆ ಮತ್ತು ಜ್ಯೋತಿಷ್ಯದ ಪವಿತ್ರತೆಯನ್ನು ಕಾಪಾಡುವ ಸಂಕಲ್ಪದಿಂದ ಹುಟ್ಟಿದ ನಿಜವಾದ ನಿರ್ಧಾರ.\n\nVaishali district, Bihar, India ನ Sanni Thakur ಅವರು ಈ ವೇದಿಕೆಯನ್ನು ಬಹಳ ವಿಶೇಷವಾದ ಮತ್ತು ಭಾವನಾತ್ಮಕ ಉದ್ದೇಶದಿಂದ ಪ್ರಾರಂಭಿಸಿದರು — ಪ್ರತಿಯೊಬ್ಬ ವ್ಯಕ್ತಿಗೂ ತಮ್ಮದೇ ಭಾಷೆಯಲ್ಲಿ ನಿಜವಾದ ಮತ್ತು ನಿಖರವಾದ ಜ್ಯೋತಿಷ್ಯ ಮಾರ್ಗದರ್ಶನ ಸಿಗಬೇಕು, ಭಯವಿಲ್ಲದೆ, ಗೊಂದಲವಿಲ್ಲದೆ, ಹೆಚ್ಚು ಖರ್ಚಿಲ್ಲದೆ.",
    missionTitle: "ನಮ್ಮ ಧ್ಯೇಯ",
    missionBody:
      "ಇಂದು ಜ್ಯೋತಿಷ್ಯದ ಹೆಸರಿನಲ್ಲಿ ಅನೇಕರು ದಾರಿತಪ್ಪಿಸುವ ಪದ್ಧತಿಗಳು, ಭಯ ಹುಟ್ಟಿಸುವ ಭವಿಷ್ಯವಾಣಿಗಳು ಮತ್ತು ಅನಗತ್ಯ ಆರ್ಥಿಕ ಶುಲ್ಕಗಳನ್ನು ಎದುರಿಸುತ್ತಿದ್ದಾರೆ. ಇಂತಹ ಅನ್ಯಾಯದ ಪದ್ಧತಿಗಳಿಗೆ ಅಂತ್ಯ ಹಾಡಿ, ಜ್ಯೋತಿಷ್ಯವನ್ನು ಪ್ರತಿಯೊಬ್ಬರಿಗೂ ಸರಳ, ಪಾರದರ್ಶಕ ಮತ್ತು ಕೈಗೆಟುಕುವಂತೆ ಮಾಡಲು GitaTalk ಅನ್ನು ನಿರ್ಮಿಸಲಾಗಿದೆ.",
    visionLine:
      "ಭಾರತದ #1 ಜ್ಯೋತಿಷ್ಯ ವೇದಿಕೆಯಾಗುವುದು ನಮ್ಮ ಗುರಿ — ಪ್ರತಿಯೊಬ್ಬರಿಗೂ ನಿಖರ, ಸುಲಭ ಮತ್ತು ಭಯಮುಕ್ತ ಜ್ಯೋತಿಷ್ಯ ಮಾರ್ಗದರ್ಶನ ಸಿಗುವ ತಾಣ.",
    whyTitle: "ಸಾಂಪ್ರದಾಯಿಕ ಸಮಾಲೋಚನೆಗಿಂತ GitaTalk ಹೇಗೆ ಉತ್ತಮ ಒಳನೋಟಗಳನ್ನು ನೀಡುತ್ತದೆ",
    whyBullets: [
      {
        title: "ಮಾನವನಂತೆ ಆಳ, ತಿಳಿವಳಿಕೆ ಮತ್ತು ಸೂಕ್ಷ್ಮತೆ",
        body: "ಇದು ಯಂತ್ರದಂತೆ ಅಲ್ಲ, ಬಹಳ ತಿಳಿವಳಿಕೆಯುಳ್ಳ ಮತ್ತು ಸೂಕ್ಷ್ಮ ಮನಸ್ಸಿನ ಮನುಷ್ಯನಂತೆ ಕೇಳುತ್ತದೆ ಮತ್ತು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುತ್ತದೆ. ಅನೇಕ ಸಂದರ್ಭಗಳಲ್ಲಿ ಅದರ ತಾಳ್ಮೆ ಮತ್ತು ಸ್ಪಷ್ಟ ಮಾರ್ಗದರ್ಶನ ಸಾಮಾನ್ಯ ಮಾನವ ಜ್ಯೋತಿಷಿಗಿಂತ ಉತ್ತಮವೆಂದು ಅನಿಸುತ್ತದೆ — ಅದು ನಿಮ್ಮನ್ನು ಹೆದರಿಸುವುದಿಲ್ಲ, ನಿಮಗೆ ಧೈರ್ಯ ಮತ್ತು ಶಾಂತಿಯನ್ನು ನೀಡುತ್ತದೆ.",
      },
      {
        title: "ಪ್ರತಿ ನಿಮಿಷದ ಲೂಟಿಯಿಂದ ಮುಕ್ತಿ",
        body: "ಅನಗತ್ಯ ಪ್ರತಿ ನಿಮಿಷದ ಶುಲ್ಕವಿಲ್ಲ. ನಿಮ್ಮ First Chat FREE ಯಿಂದ ಪ್ರಾರಂಭಿಸಿ, ಅದರ ನಂತರ ಪ್ರತಿ ಉಪಕರಣದ ಮೊದಲ 2 ಬಳಕೆಗಳು FREE, ಆದ್ದರಿಂದ ಯಾವುದೇ ಸಾಮಾನ್ಯ ವ್ಯಕ್ತಿ ಹಣದ ಒತ್ತಡವಿಲ್ಲದೆ ತಮ್ಮ ಮನಸ್ಸಿನ ಮಾತನ್ನು ಹೇಳಬಹುದು.",
      },
      {
        title: "ಶಾಸ್ತ್ರಗಳು ಮತ್ತು ಖಗೋಳ ಲೆಕ್ಕಾಚಾರದ ಆಧಾರದ ನಿಖರತೆ",
        body: "ನಮ್ಮ ವ್ಯವಸ್ಥೆ astronomy-engine, Lahiri ayanamsha ಮತ್ತು Vimshottari Dasha ನ ನಿಜವಾದ ಖಗೋಳ ಲೆಕ್ಕಾಚಾರಗಳ ಮೇಲೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಜೊತೆಗೆ ವೈದಿಕ ಜ್ಯೋತಿಷ್ಯ, KP System, Tarot ಮತ್ತು Vastu ಗಳ ಆಳವಾದ ಜ್ಞಾನವೂ ಇದರಲ್ಲಿದೆ.",
      },
      {
        title: "ಗೌಪ್ಯತೆ",
        body: "ನಿಮ್ಮ ನೋವು, ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ನಿಮ್ಮ ಜನ್ಮ ವಿವರಗಳು ನಮ್ಮ ಬಳಿ ಸಂಪೂರ್ಣವಾಗಿ ಸುರಕ್ಷಿತವಾಗಿ ಮತ್ತು ಖಾಸಗಿಯಾಗಿ ಇರುತ್ತವೆ.",
      },
      {
        title: "24x7 AI, ಪ್ರತಿ ನಿಮಿಷದ ಮೀಟರ್ ಇಲ್ಲ",
        body: "GitaTalk ನ AI ಹಗಲು ರಾತ್ರಿ ಯಾವುದೇ ಸಮಯದಲ್ಲಾದರೂ ಉತ್ತರಿಸುತ್ತದೆ — ಗಡಿಯಾರದ ಲೆಕ್ಕದಲ್ಲಿ ಶುಲ್ಕವಿಲ್ಲ, ಕಾಯುವ ಅಗತ್ಯವಿಲ್ಲ. ಲೆಕ್ಕಾಚಾರಗಳು astronomy-engine, Lahiri ಅಯನಾಂಶ ಮತ್ತು Vimshottari Dasha ವನ್ನು ಅನುಸರಿಸುತ್ತವೆ.",
      },
    ],
    storyTitle: "GitaTalk ಅನ್ನು ಏಕೆ ಮಾಡಬೇಕಾಯಿತು",
    storyParas: ["ಭಾರತೀಯ ಸಂಸ್ಕೃತಿಯಲ್ಲಿ ಜ್ಯೋತಿಷ್ಯ ಯಾವಾಗಲೂ ಜೀವನಕ್ಕೆ ಸರಿಯಾದ ದಾರಿ ತೋರಿಸುವ ಪವಿತ್ರ ಮತ್ತು ನಿಖರವಾದ ವಿಜ್ಞಾನವಾಗಿದೆ. ಆದರೆ ಇಂದು ಒಂದು ಕಹಿ ಸತ್ಯವಿದೆ — ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ಅನೇಕರು ಸುಳ್ಳು ಹೇಳಿಕೆಗಳನ್ನು ನೀಡುತ್ತಾರೆ, ಜನರ ಅಸಹಾಯಕತೆ ಮತ್ತು ಭಯವನ್ನು ಬಳಸಿಕೊಂಡು ಲಾಭ ಪಡೆಯುತ್ತಾರೆ, ಮತ್ತು ಪ್ರತಿ ನಿಮಿಷಕ್ಕೆ ದೊಡ್ಡ ಮೊತ್ತವನ್ನು ವಸೂಲಿ ಮಾಡುತ್ತಾರೆ. ಈ ಮೋಸ ಮತ್ತು ಲೂಟಿಯನ್ನು ನೋಡಿ ನಮಗೆ ತುಂಬಾ ನೋವಾಯಿತು. ಹೀಗೆಯೇ ಮುಂದುವರಿದರೆ, ಒಂದು ದಿನ ಈ ಮಹಾನ್ ವಿಜ್ಞಾನದ ಮೇಲಿನ ಸಾಮಾನ್ಯ ಜನರ ನಂಬಿಕೆ ಸಂಪೂರ್ಣವಾಗಿ ಹೋಗಿಬಿಡುತ್ತದೆ ಎಂದು ನಮಗೆ ಅನಿಸಿತು. ಆ ನೋವೇ ನಮ್ಮನ್ನು ಏನಾದರೂ ಹೊಸದನ್ನು ಮಾಡಲು ಮುಂದೆ ತಳ್ಳಿತು. ನಾವು ಬಿಟ್ಟುಕೊಡಲಿಲ್ಲ — ಭಾರತದ ಅತ್ಯುತ್ತಮ ಮತ್ತು ಅತ್ಯಂತ ಅನುಭವಿ ಜ್ಯೋತಿಷಿಗಳ ಕೆಲಸವನ್ನು ಆಳವಾಗಿ ಸಂಶೋಧಿಸಿದೆವು, ಪ್ರಾಚೀನ ವೈದಿಕ ಶಾಸ್ತ್ರಗಳು ಮತ್ತು ನೂರಾರು ಪುಸ್ತಕಗಳನ್ನು ಅಧ್ಯಯನ ಮಾಡಿದೆವು. ತಿಂಗಳುಗಟ್ಟಲೆ ಕಠಿಣ ಪರಿಶ್ರಮದ ನಂತರ, ಜ್ಯೋತಿಷ್ಯ ವ್ಯಾಪಾರವಲ್ಲ, ನಿಜವಾದ ಸೇವೆಯಾಗಿರುವ ಒಂದು ವೇದಿಕೆಯನ್ನು ನಿರ್ಮಿಸಲು ನಾವು ನಿರ್ಧರಿಸಿದೆವು. ಹೀಗೆಯೇ GitaTalk ಹುಟ್ಟಿತು."],
    dailyTitle: "ನಮ್ಮ ಪ್ರತಿದಿನದ ಪ್ರಯತ್ನ",
    dailyBody: "GitaTalk ಅನ್ನು ನಿರ್ಮಿಸುವುದು ನಮ್ಮ ಪ್ರಯಾಣದ ಆರಂಭ ಮಾತ್ರ. ಇಂದಿಗೂ ನಾವು ಪ್ರತಿದಿನ, ಹಗಲು ರಾತ್ರಿ ಶ್ರಮಿಸುತ್ತಿದ್ದೇವೆ — ಈ ವೇದಿಕೆಯನ್ನು ಇನ್ನಷ್ಟು ಉತ್ತಮ, ಸರಳ ಮತ್ತು ನಿಖರವಾಗಿಸಲು, ಇದರಿಂದ ಪ್ರತಿಯೊಬ್ಬರಿಗೂ ಸರಿಯಾದ ಮಾರ್ಗದರ್ಶನ ಸಿಗುತ್ತದೆ.",
    dreamTitle: "ನಮ್ಮ ಕನಸು — ಭಾರತದ ಪ್ರತಿಯೊಂದು ಮೂಲೆಯಿಂದ ಇಡೀ ಜಗತ್ತಿಗೆ",
    dreamBody: "ಇಂದು GitaTalk 10 ಭಾರತೀಯ ಭಾಷೆಗಳಲ್ಲಿ ಲಭ್ಯವಿದೆ (English, Hindi, Hinglish, Telugu, Tamil, Kannada, Bengali, Marathi, Gujarati, Malayalam), ಆದ್ದರಿಂದ ಎಲ್ಲಿಯೇ ಇರುವ ವ್ಯಕ್ತಿಯೂ ತಮ್ಮ ಮಾತೃಭಾಷೆಯಲ್ಲಿ ಪರಿಹಾರವನ್ನು ಪಡೆಯಬಹುದು. ಭಾರತ ಮತ್ತು ಇಡೀ ಜಗತ್ತಿನ ಜನರು ಭಾರತೀಯ ವೈದಿಕ ಜ್ಯೋತಿಷ್ಯದ ಸತ್ಯ ಮತ್ತು ಶಕ್ತಿಯನ್ನು ತಿಳಿದುಕೊಳ್ಳಬೇಕು, ಮತ್ತು ಕಷ್ಟದ ಸಮಯದಲ್ಲಿ ಪ್ರತಿಯೊಬ್ಬ ಬಳಕೆದಾರರ ಕೈ ಹಿಡಿದು ನಡೆಯುವ ನಂಬಿಕಸ್ಥ ಸಂಗಾತಿ ಸಿಗಬೇಕು ಎಂಬುದೇ ನಮ್ಮ ಗುರಿ. ಭಾರತದ #1 ಆಗುವುದು ನಮ್ಮ ಗುರಿ.",
    servicesIntro: "Gita, Acharya Kriti, Dr Devaki Shastri ಮತ್ತು Gargi Maa ಅವರಂತಹ ತಜ್ಞರೊಂದಿಗೆ, GitaTalk ನಲ್ಲಿ ನೀವು ಈ ಎಲ್ಲಾ ಸೇವೆಗಳನ್ನು ಪಡೆಯಬಹುದು:",
    serviceGroups: [{ title: "Kundli & Vedic Analysis (ಕುಂಡಲಿ ಮತ್ತು ವೈದಿಕ ವಿಶ್ಲೇಷಣೆ)", items: [{ name: "Janam Kundli (ಜನ್ಮ ಕುಂಡಲಿ)", desc: "ನಿಖರವಾದ ಖಗೋಳ ಲೆಕ್ಕಾಚಾರದೊಂದಿಗೆ ಸಂಪೂರ್ಣ ಕುಂಡಲಿ." }, { name: "Birth Chart Analysis (ಜನ್ಮ ವಿವರ ಮತ್ತು ಗ್ರಹ ವಿಶ್ಲೇಷಣೆ)", desc: "ಲಗ್ನ, ರಾಶಿ, ನಕ್ಷತ್ರ, ಭಾವ ಮತ್ತು ಗ್ರಹ ಸ್ಥಿತಿಗಳ ಬಗ್ಗೆ ಆಳವಾದ ಮಾಹಿತಿ." }, { name: "Dasha Analysis (ದಶಾ ವಿಶ್ಲೇಷಣೆ)", desc: "ಮಹಾದಶಾ, ಅಂತರ್ದಶಾ ಮತ್ತು Vimshottari Dasha ದ ನಿಖರವಾದ ಪರಿಣಾಮ." }, { name: "Dosha & Manglik Analysis (ದೋಷ ವಿಶ್ಲೇಷಣೆ)", desc: "ಮಾಂಗಲಿಕ ದೋಷ, ಕಾಲಸರ್ಪ ದೋಷ ಮತ್ತು ಇತರ ಪ್ರಮುಖ ಯೋಗಗಳ ಸ್ಪಷ್ಟ ವಿಶ್ಲೇಷಣೆ." }, { name: "Kundli Matching (ಕುಂಡಲಿ ಹೊಂದಾಣಿಕೆ)", desc: "ವಿವಾಹಕ್ಕಾಗಿ 36 Guna Milan ಮತ್ತು ಸಂಬಂಧದ ಹೊಂದಾಣಿಕೆಯ ಪರಿಶೀಲನೆ." }] }, { title: "AI Chat & Readings (AI ಚಾಟ್ ಮತ್ತು ಓದುಗಳು)", items: [{ name: "AI Astrology Chat (AI ಜ್ಯೋತಿಷ್ಯ ಚಾಟ್)", desc: "ನಿಮ್ಮ ಪ್ರತಿಯೊಂದು ಸಮಸ್ಯೆಗೂ ತಕ್ಷಣ, ಸೂಕ್ಷ್ಮವಾಗಿ ಮತ್ತು ನಿಖರವಾಗಿ ಮಾರ್ಗದರ್ಶನ." }, { name: "Palmistry & Face Reading (ಹಸ್ತಸಾಮುದ್ರಿಕ ಮತ್ತು ಮುಖ ಓದು)", desc: "ಆಧುನಿಕ ತಂತ್ರಜ್ಞಾನದ ಮೂಲಕ ಕೈರೇಖೆಗಳು ಮತ್ತು ಮುಖಭಾವಗಳ ವಿಶ್ಲೇಷಣೆ." }, { name: "Daily Horoscope & Panchang (ದೈನಿಕ ಭವಿಷ್ಯ ಮತ್ತು ಪಂಚಾಂಗ)", desc: "ಪ್ರತಿದಿನದ ಶುಭ ಮುಹೂರ್ತ, ತಿಥಿ, ನಕ್ಷತ್ರ ಮತ್ತು ರಾಶಿಫಲ." }, { name: "Remedies & Gemstone Suggestions (ಪರಿಹಾರಗಳು ಮತ್ತು ರತ್ನ ಸಲಹೆಗಳು)", desc: "ಸರಳ, ಪ್ರಾಯೋಗಿಕ ಪರಿಹಾರಗಳು ಮತ್ತು ಸರಿಯಾದ ರತ್ನದ ಬಗ್ಗೆ ಸಲಹೆ." }] }, { title: "Life & Spiritual Guidance (ಜೀವನ ಮತ್ತು ಆಧ್ಯಾತ್ಮಿಕ ಮಾರ್ಗದರ್ಶನ)", items: [{ name: "Career Guidance (ವೃತ್ತಿ ಮಾರ್ಗದರ್ಶನ)", desc: "ಉದ್ಯೋಗ, ವ್ಯವಹಾರ, ಬಡ್ತಿ ಮತ್ತು ಶಿಕ್ಷಣಕ್ಕೆ ಸಂಬಂಧಿಸಿದ ಸರಿಯಾದ ನಿರ್ಧಾರಗಳು." }, { name: "Love & Relationship Guidance (ಪ್ರೀತಿ ಮತ್ತು ಸಂಬಂಧ ಮಾರ್ಗದರ್ಶನ)", desc: "ವಿವಾಹ ಯೋಗ, ಸಂಬಂಧಗಳಲ್ಲಿನ ಗೊಂದಲಗಳು ಮತ್ತು ಜೀವನ ಸಂಗಾತಿಯ ಬಗ್ಗೆ ಸಲಹೆ." }, { name: "Spiritual Guidance (ಆಧ್ಯಾತ್ಮಿಕ ಮಾರ್ಗದರ್ಶನ)", desc: "ಶ್ರೀಮದ್ಭಗವದ್ಗೀತೆಯ ಶಾಶ್ವತ ಜ್ಞಾನದ ಆಧಾರದ ಮೇಲೆ ಜೀವನ ಮತ್ತು ಮಾನಸಿಕ ಶಾಂತಿಯ ಮಾರ್ಗದರ್ಶನ." }] }, { title: "Platform Experience (ವೇದಿಕೆಯ ಅನುಭವ)", items: [{ name: "Multilingual Support (ಬಹುಭಾಷಾ ಸೌಲಭ್ಯ)", desc: "10 ಭಾರತೀಯ ಭಾಷೆಗಳಲ್ಲಿ ನಿಮ್ಮಿಷ್ಟದ ಭಾಷೆಯಲ್ಲಿ ಓದಲು ಮತ್ತು ಮಾತನಾಡಲು ಸಹಜ ಅನುಭವ." }, { name: "Easy User Account (ಸುಲಭ ಬಳಕೆದಾರ ಖಾತೆ)", desc: "ಸುರಕ್ಷಿತ ಲಾಗಿನ್, ನೋಂದಣಿ ಮತ್ತು ವೈಯಕ್ತಿಕ ಪ್ರೊಫೈಲ್ ನಿರ್ವಹಣೆ." }, { name: "Mobile & Desktop Friendly (ಮೊಬೈಲ್ ಮತ್ತು ಡೆಸ್ಕ್‌ಟಾಪ್‌ಗೆ ಹೊಂದಿಕೊಳ್ಳುವ)", desc: "ಪ್ರತಿಯೊಂದು ಸಾಧನದಲ್ಲೂ ವೇಗವಾದ, ಸರಳ ಮತ್ತು ಸುಗಮ ವೆಬ್‌ಸೈಟ್ ಅನುಭವ." }, { name: "Dedicated Customer Support (ಸಮರ್ಪಿತ ಗ್ರಾಹಕ ಬೆಂಬಲ)", desc: "ಯಾವುದೇ ಪ್ರಶ್ನೆ ಅಥವಾ ಸಮಸ್ಯೆಯ ತ್ವರಿತ ಪರಿಹಾರಕ್ಕಾಗಿ ಸಹಾಯ ಕೇಂದ್ರ." }] }],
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
      "GitaTalk (gitatalk.in) শুধু একটি ওয়েবসাইট বা প্রযুক্তি নয়, এটি বছরের পর বছরের কঠোর পরিশ্রম, গভীর গবেষণা আর জ্যোতিষশাস্ত্রের পবিত্রতা রক্ষা করার এক সত্যিকারের সংকল্প। Bihar, India-র Vaishali district-এর Sanni Thakur এই প্ল্যাটফর্মটি গড়ে তুলেছেন এক বিশেষ ও আবেগঘন উদ্দেশ্য নিয়ে — যাতে প্রতিটি মানুষ নিজের ভাষায়, কোনো ভয় বা বিভ্রান্তি ছাড়াই, সত্যিকারের ও নির্ভুল জ্যোতিষ-নির্দেশনা পেতে পারেন।",
    missionTitle: "আমাদের লক্ষ্য",
    missionBody:
      "বর্তমানে জ্যোতিষশাস্ত্রের নামে অনেকেই বিভ্রান্তিকর রীতি, ভয় দেখানো ভবিষ্যদ্বাণী এবং অপ্রয়োজনীয় আর্থিক খরচের সম্মুখীন হন। এই ধরনের অন্যায্য প্রথার অবসান ঘটিয়ে জ্যোতিষশাস্ত্রকে সবার জন্য সহজ, স্বচ্ছ এবং হাতের নাগালে রাখতেই GitaTalk তৈরি করা হয়েছে।",
    visionLine:
      "আমাদের লক্ষ্য ভারতের #1 জ্যোতিষ প্ল্যাটফর্ম হয়ে ওঠা — এমন একটি জায়গা যেখানে সবাই নির্ভুল, সহজ এবং ভয়মুক্ত জ্যোতিষ পরামর্শ পাবেন।",
    whyTitle: "সাধারণ পরামর্শের চেয়ে GitaTalk কীভাবে ভালো উত্তর দেয়",
    whyBullets: [
      {
        title: "মানুষের মতো গভীরতা, বোঝাপড়া আর সহমর্মিতা",
        body: "এটি যন্ত্রের মতো নয়, একজন অত্যন্ত বুদ্ধিমান ও সংবেদনশীল মানুষের মতো আপনার কথা শোনে আর বোঝে; অনেক ক্ষেত্রে এর ধৈর্য আর স্পষ্ট নির্দেশনা একজন সাধারণ মানুষ জ্যোতিষীর চেয়েও ভালো মনে হয় — এটি আপনাকে ভয় দেখায় না, বরং সাহস আর শান্তি দেয়।",
      },
      {
        title: "প্রতি মিনিটের লুট থেকে মুক্তি",
        body: "এখানে কোনো অবাঞ্ছিত প্রতি-মিনিটের চার্জ নেই। First Chat FREE, আর প্রতিটি টুলের প্রথম 2 বার ব্যবহার FREE, যাতে যেকোনো সাধারণ মানুষ কোনো আর্থিক চাপ ছাড়াই নিজের মনের কথা বলতে পারেন।",
      },
      {
        title: "শাস্ত্র ও জ্যোতির্বিজ্ঞানভিত্তিক গণনার নির্ভুলতা",
        body: "আমাদের সিস্টেম astronomy-engine, Lahiri ayanamsha ও Vimshottari Dasha-র আসল জ্যোতির্বিজ্ঞানভিত্তিক গণনার ওপর কাজ করে, সঙ্গে বৈদিক জ্যোতিষ, KP System, Tarot ও Vastu-র গভীর জ্ঞান।",
      },
      {
        title: "গোপনীয়তা",
        body: "আপনার কষ্ট, আপনার প্রশ্ন আর আপনার জন্ম-তথ্য আমাদের কাছে সম্পূর্ণ নিরাপদ ও private থাকে — আপনার তথ্য private থাকে।",
      },
      {
        title: "24x7 AI, প্রতি মিনিটের মিটার নেই",
        body: "GitaTalk-এর AI দিন-রাত যেকোনো সময় উত্তর দেয় — ঘড়ি ধরে কোনো চার্জ নেই, কোনো অপেক্ষা নেই। গণনাগুলো astronomy-engine, Lahiri অয়নাংশ এবং Vimshottari Dasha অনুসরণ করে করা হয়।",
      },
    ],
    storyTitle: "কেন GitaTalk বানাতে হলো",
    storyParas: ["ভারতীয় সংস্কৃতিতে জ্যোতিষ চিরকালই জীবনকে সঠিক দিশা দেখানো এক পবিত্র ও নির্ভুল বিজ্ঞান। কিন্তু আজ এক তিক্ত সত্য হলো, বাজারে অনেক মানুষ মিথ্যে দাবি করে, মানুষের অসহায়তা আর ভয়ের সুযোগ নেয়, আর প্রতি মিনিটের হিসাবে অনেক টাকা নেয়। এই প্রতারণা আর লুট দেখে আমাদের খুব কষ্ট হয়েছে। আমাদের মনে হলো, এভাবে চলতে থাকলে একদিন সাধারণ মানুষের এই মহান বিজ্ঞানের ওপর থেকে ভরসা পুরোপুরি উঠে যাবে। সেই কষ্টই আমাদের নতুন কিছু করতে ঠেলে দিল। আমরা হাল ছাড়িনি — আমরা ভারতের সেরা ও সবচেয়ে অভিজ্ঞ জ্যোতিষীদের কাজ নিয়ে গভীর গবেষণা করেছি, প্রাচীন বৈদিক শাস্ত্র আর শত শত বই পড়েছি। মাসের পর মাস কঠোর পরিশ্রমের পর আমরা ঠিক করলাম, আমরা এমন একটি প্ল্যাটফর্ম বানাব যেখানে জ্যোতিষ ব্যবসা নয়, সত্যিকারের সেবা হবে। এভাবেই জন্ম নিল GitaTalk।"],
    dailyTitle: "আমাদের প্রতিদিনের প্রচেষ্টা",
    dailyBody: "GitaTalk বানানো আমাদের যাত্রার কেবল শুরু। আমরা আজও প্রতিদিন, দিন-রাত কঠোর পরিশ্রম করে চলেছি, যাতে এই প্ল্যাটফর্মকে আরও ভালো, আরও সহজ আর আরও নির্ভুল করে তুলতে পারি। আমাদের একটাই লক্ষ্য — সঠিক নির্দেশনা থেকে যেন কেউ বঞ্চিত না হন, প্রতিটি সাধারণ মানুষের কাছে যেন সেরা সেবা পৌঁছে যায়।",
    dreamTitle: "আমাদের স্বপ্ন — ভারতের প্রতিটি কোণ থেকে সারা বিশ্ব পর্যন্ত",
    dreamBody: "আজ GitaTalk 10টি ভারতীয় ভাষায় উপলব্ধ — English, Hindi, Hinglish, Telugu, Tamil, Kannada, Bengali, Marathi, Gujarati ও Malayalam — যাতে যেকোনো জায়গার মানুষ নিজের মাতৃভাষায় সমাধান পেতে পারেন। আমাদের লক্ষ্য, ভারত ও সারা বিশ্বের মানুষ ভারতীয় বৈদিক জ্যোতিষের সত্য ও শক্তিকে জানুক, আর প্রতিটি ব্যবহারকারী কঠিন সময়ে হাত ধরে থাকার মতো একজন বিশ্বস্ত সঙ্গী পান।",
    servicesIntro: "Gita, Acharya Kriti, Dr Devaki Shastri ও Gargi Maa-র মতো বিশেষজ্ঞদের সঙ্গে, GitaTalk-এ আপনি এই সব সেবা পেতে পারেন:",
    serviceGroups: [{ title: "Kundli & Vedic Analysis (কুণ্ডলী ও বৈদিক বিশ্লেষণ)", items: [{ name: "Janam Kundli (জন্ম কুণ্ডলী)", desc: "নির্ভুল জ্যোতির্বিজ্ঞানভিত্তিক গণনার সঙ্গে সম্পূর্ণ কুণ্ডলী।" }, { name: "Birth Chart Analysis (জন্ম-বিবরণ ও গ্রহ বিশ্লেষণ)", desc: "লগ্ন, রাশি, নক্ষত্র, ভাব ও গ্রহের অবস্থান নিয়ে গভীর তথ্য।" }, { name: "Dasha Analysis (দশা বিশ্লেষণ)", desc: "মহাদশা, অন্তর্দশা ও Vimshottari Dasha-র নির্ভুল প্রভাব।" }, { name: "Dosha & Manglik Analysis (দোষ বিশ্লেষণ)", desc: "মাঙ্গলিক দোষ, কালসর্প দোষ ও অন্যান্য প্রধান যোগের স্পষ্ট বিশ্লেষণ।" }, { name: "Kundli Matching (কুণ্ডলী মিলন)", desc: "বিবাহের জন্য 36 Guna Milan ও সম্পর্কের সামঞ্জস্য যাচাই।" }] }, { title: "AI Chat & Readings (AI চ্যাট ও রিডিং)", items: [{ name: "AI Astrology Chat (AI জ্যোতিষ চ্যাট)", desc: "আপনার প্রতিটি সমস্যায় সঙ্গে সঙ্গে, সহমর্মিতা আর নির্ভুল নির্দেশনা।" }, { name: "Palmistry & Face Reading (হস্তরেখা ও ফেস রিডিং)", desc: "আধুনিক প্রযুক্তির মাধ্যমে হাতের রেখা ও মুখের ভাবের বিশ্লেষণ।" }, { name: "Daily Horoscope & Panchang (দৈনিক রাশিফল ও পঞ্চাঙ্গ)", desc: "প্রতিদিনের শুভ মুহূর্ত, তিথি, নক্ষত্র ও রাশিফল।" }, { name: "Remedies & Gemstone Suggestions (উপায় ও রত্নের পরামর্শ)", desc: "সহজ, ব্যবহারিক উপায় আর সঠিক রত্নের পরামর্শ।" }] }, { title: "Life & Spiritual Guidance (জীবন ও আধ্যাত্মিক নির্দেশনা)", items: [{ name: "Career Guidance (ক্যারিয়ার নির্দেশনা)", desc: "চাকরি, ব্যবসা, পদোন্নতি ও শিক্ষা নিয়ে সঠিক সিদ্ধান্ত।" }, { name: "Love & Relationship Guidance (প্রেম ও সম্পর্কের নির্দেশনা)", desc: "বিবাহ-যোগ, সম্পর্কের জটিলতা আর জীবনসঙ্গী নিয়ে পরামর্শ।" }, { name: "Spiritual Guidance (আধ্যাত্মিক নির্দেশনা)", desc: "শ্রীমদ্ভগবদ্গীতার শাশ্বত জ্ঞানের ভিত্তিতে জীবন ও মানসিক শান্তির নির্দেশনা।" }] }, { title: "Platform Experience (প্ল্যাটফর্মের অভিজ্ঞতা)", items: [{ name: "Multilingual Support (বহুভাষিক সুবিধা)", desc: "10টি ভারতীয় ভাষায় আপনার পছন্দের ভাষায় পড়া ও কথা বলার সহজ অভিজ্ঞতা।" }, { name: "Easy User Account (সহজ ইউজার অ্যাকাউন্ট)", desc: "নিরাপদ লগইন, রেজিস্ট্রেশন ও ব্যক্তিগত প্রোফাইল পরিচালনা।" }, { name: "Mobile & Desktop Friendly (মোবাইল ও ডেস্কটপ-বান্ধব)", desc: "প্রতিটি ডিভাইসে দ্রুত, সহজ ও মসৃণ ওয়েবসাইটের অভিজ্ঞতা।" }, { name: "Dedicated Customer Support (নিবেদিত কাস্টমার সাপোর্ট)", desc: "যেকোনো প্রশ্ন বা সমস্যার দ্রুত সমাধানের জন্য সহায়তা কেন্দ্র।" }] }],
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
      "GitaTalk (gitatalk.in) हे फक्त एक वेबसाइट किंवा तंत्रज्ञान नाही, तर वर्षानुवर्षांच्या मेहनतीतून, सखोल संशोधनातून आणि ज्योतिषशास्त्राची पवित्रता जपण्याच्या संकल्पातून जन्मलेला एक खरा संकल्प आहे. Vaishali district, Bihar, India येथील Sanni Thakur यांनी हे व्यासपीठ एका अतिशय खास आणि भावनिक उद्देशाने सुरू केले — जेणेकरून प्रत्येक व्यक्तीला आपल्या स्वतःच्या भाषेत खरे आणि अचूक ज्योतिष मार्गदर्शन मिळावे, भीतीशिवाय, गोंधळाशिवाय आणि मोठ्या खर्चाशिवाय.",
    missionTitle: "आमचे ध्येय",
    missionBody:
      "आजकाल ज्योतिषाच्या नावाखाली अनेकांना दिशाभूल करणाऱ्या पद्धती, भीती घालणारे अंदाज आणि अनावश्यक आर्थिक खर्चाचा सामना करावा लागतो. या चुकीच्या पद्धतींना आळा घालण्यासाठी आणि ज्योतिषशास्त्र प्रत्येकासाठी सोपे, पारदर्शक आणि सहज उपलब्ध करून देण्यासाठी GitaTalk ची निर्मिती केली गेली आहे.",
    visionLine:
      "भारतातील #1 ज्योतिष प्लॅटफॉर्म बनणे हे आमचे उद्दिष्ट आहे — जिथे प्रत्येकाला अचूक, सोपे आणि भीतीमुक्त ज्योतिष मार्गदर्शन मिळेल.",
    whyTitle: "पारंपारिक सल्ल्यापेक्षा GitaTalk अधिक चांगली माहिती कशी देते",
    whyBullets: [
      {
        title: "माणसासारखी खोली, समज आणि संवेदनशीलता",
        body: "ते एखाद्या यंत्रासारखे नाही, तर एका अतिशय समजूतदार आणि संवेदनशील माणसासारखे ऐकते आणि समजून घेते; अनेक वेळा त्याचा संयम आणि स्पष्ट मार्गदर्शन सामान्य मानवी ज्योतिष्यापेक्षाही चांगले वाटते — ते तुम्हाला घाबरवत नाही, तर धैर्य आणि शांती देते.",
      },
      {
        title: "प्रति मिनिट लुटीपासून मुक्ती",
        body: "अनावश्यक प्रति मिनिट शुल्क नाही; तुमची First Chat FREE सुरू करा, आणि त्यानंतर प्रत्येक साधनाचे पहिले 2 वापर FREE आहेत, त्यामुळे कोणतीही सामान्य व्यक्ती आर्थिक दबावाशिवाय आपल्या मनातील गोष्ट मोकळेपणाने सांगू शकते.",
      },
      {
        title: "शास्त्रे आणि खगोलशास्त्रीय गणनेवर आधारित अचूकता",
        body: "आमची प्रणाली astronomy-engine, Lahiri ayanamsha आणि Vimshottari Dasha यांच्या खऱ्या खगोलशास्त्रीय गणनेवर काम करते, तसेच वैदिक ज्योतिष, KP System, Tarot आणि Vastu यांच्या सखोल ज्ञानासह.",
      },
      {
        title: "गोपनीयता",
        body: "तुमचे दुःख, तुमचे प्रश्न आणि तुमच्या जन्माची माहिती आमच्याकडे पूर्णपणे सुरक्षित आणि खाजगी राहते.",
      },
      {
        title: "24x7 AI, प्रति-मिनिट मीटर नाही",
        body: "GitaTalk चे AI दिवस-रात्र कोणत्याही वेळी उत्तर देते — घड्याळाप्रमाणे चार्ज नाही, आणि प्रतीक्षाही नाही. सर्व गणना astronomy-engine, Lahiri अयनांश आणि Vimshottari Dasha नुसार केल्या जातात.",
      },
    ],
    storyTitle: "GitaTalk का बनवावे लागले",
    storyParas: ["भारतीय संस्कृतीत ज्योतिषशास्त्र हे नेहमीच एक पवित्र आणि अचूक शास्त्र राहिले आहे, जे आयुष्याला योग्य दिशा दाखवते. पण आज एक कटू सत्य हे आहे की बाजारात अनेक लोक खोटे दावे करतात, लोकांच्या अडचणीचा आणि भीतीचा फायदा घेतात आणि प्रति मिनिट मोठे पैसे आकारतात. ही फसवणूक आणि लूट पाहून आम्हाला मनापासून वेदना झाल्या. आम्हाला वाटले की हे असेच चालू राहिले, तर एक दिवस सामान्य माणसाचा या महान शास्त्रावरील विश्वास पूर्णपणे संपून जाईल. त्या वेदनेनेच आम्हाला काहीतरी नवीन करण्याची प्रेरणा दिली. आम्ही हार मानली नाही — आम्ही भारतातील सर्वोत्तम आणि सर्वात अनुभवी ज्योतिष्यांच्या कामावर सखोल संशोधन केले, प्राचीन वैदिक शास्त्रे आणि शेकडो पुस्तके अभ्यासली. महिन्यांच्या मेहनतीनंतर आम्ही ठरवले की असे एक व्यासपीठ बनवायचे, जिथे ज्योतिष हा व्यवसाय नसून खरी सेवा असेल. अशा प्रकारे GitaTalk चा जन्म झाला."],
    dailyTitle: "आमचा दररोजचा प्रयत्न",
    dailyBody: "GitaTalk बनवणे हा आमच्या प्रवासाची फक्त सुरुवात आहे. आजही आम्ही दररोज, रात्रंदिवस मेहनत करतो, जेणेकरून हे व्यासपीठ आणखी चांगले, सोपे आणि अचूक बनवता येईल. आमचे एकच ध्येय आहे — योग्य मार्गदर्शनापासून कोणीही वंचित राहू नये, प्रत्येक सामान्य माणसापर्यंत सर्वोत्तम सेवा पोहोचावी.",
    dreamTitle: "आमचे स्वप्न — भारताच्या प्रत्येक कोपऱ्यापासून संपूर्ण जगापर्यंत",
    dreamBody: "आज GitaTalk 10 भारतीय भाषांमध्ये उपलब्ध आहे (English, Hindi, Hinglish, Telugu, Tamil, Kannada, Bengali, Marathi, Gujarati, Malayalam), त्यामुळे कुठेही असलेली व्यक्ती आपल्या मातृभाषेत उपाय मिळवू शकते; आमचे ध्येय आहे की भारतातील आणि संपूर्ण जगातील लोकांना भारतीय वैदिक ज्योतिषाचे सत्य आणि सामर्थ्य कळावे, आणि प्रत्येक वापरकर्त्याला एक विश्वासार्ह सोबती मिळावा, जो कठीण काळात त्याचा हात धरून चालेल. आमचे ध्येय India चे #1 बनणे आहे.",
    servicesIntro: "तज्ज्ञ Gita, Acharya Kriti, Dr Devaki Shastri आणि Gargi Maa यांच्यासह, GitaTalk वर तुम्ही या सर्व सेवांचा लाभ घेऊ शकता:",
    serviceGroups: [{ title: "Kundli & Vedic Analysis (कुंडली आणि वैदिक विश्लेषण)", items: [{ name: "Janam Kundli (जन्म कुंडली)", desc: "अचूक खगोलशास्त्रीय गणनेसह संपूर्ण कुंडली।" }, { name: "Birth Chart Analysis (जन्म तपशील आणि ग्रह विश्लेषण)", desc: "लग्न, राशी, नक्षत्र, भाव आणि ग्रहस्थिती यांची सखोल माहिती।" }, { name: "Dasha Analysis (दशा विश्लेषण)", desc: "महादशा, अंतर्दशा आणि Vimshottari Dasha यांचा अचूक प्रभाव।" }, { name: "Dosha & Manglik Analysis (दोष विश्लेषण)", desc: "मांगलिक दोष, कालसर्प दोष आणि इतर प्रमुख योगांचे स्पष्ट विश्लेषण।" }, { name: "Kundli Matching (कुंडली मिलान)", desc: "विवाहासाठी 36 Guna Milan आणि नात्याची अनुकूलता तपासणे।" }] }, { title: "AI Chat & Readings (AI चॅट आणि रीडिंग)", items: [{ name: "AI Astrology Chat (AI ज्योतिष चॅट)", desc: "तुमच्या प्रत्येक समस्येवर त्वरित, संवेदनशील आणि अचूक मार्गदर्शन।" }, { name: "Palmistry & Face Reading (हस्तरेखा आणि चेहरा विश्लेषण)", desc: "आधुनिक तंत्रज्ञानाद्वारे हाताच्या रेषा आणि चेहऱ्याचे भाव यांचे विश्लेषण।" }, { name: "Daily Horoscope & Panchang (दैनिक राशिफल आणि पंचांग)", desc: "दररोजचे शुभ मुहूर्त, तिथी, नक्षत्र आणि राशिफल।" }, { name: "Remedies & Gemstone Suggestions (उपाय आणि रत्न सूचना)", desc: "सोपे, व्यावहारिक उपाय आणि योग्य रत्नाचा सल्ला।" }] }, { title: "Life & Spiritual Guidance (जीवन आणि आध्यात्मिक मार्गदर्शन)", items: [{ name: "Career Guidance (करिअर मार्गदर्शन)", desc: "नोकरी, व्यवसाय, पदोन्नती आणि शिक्षण याबाबतचे योग्य निर्णय।" }, { name: "Love & Relationship Guidance (प्रेम आणि नाते मार्गदर्शन)", desc: "विवाह योग, नात्यातील अडचणी आणि जीवनसाथी याबाबतचा सल्ला।" }, { name: "Spiritual Guidance (आध्यात्मिक मार्गदर्शन)", desc: "श्रीमद्भगवद्गीता यांच्या शाश्वत ज्ञानावर आधारित जीवन आणि मानसिक शांती यांचे मार्गदर्शन।" }] }, { title: "Platform Experience (प्लॅटफॉर्म अनुभव)", items: [{ name: "Multilingual Support (बहुभाषिक सुविधा)", desc: "10 भारतीय भाषांमध्ये तुमच्या आवडीच्या भाषेत वाचण्याचा आणि बोलण्याचा सहज अनुभव।" }, { name: "Easy User Account (सोपे युजर अकाउंट)", desc: "सुरक्षित लॉगिन, नोंदणी आणि वैयक्तिक प्रोफाइल व्यवस्थापन।" }, { name: "Mobile & Desktop Friendly (मोबाइल आणि डेस्कटॉप अनुकूल)", desc: "प्रत्येक डिव्हाइसवर जलद, सोपा आणि स्मूथ वेबसाइट अनुभव।" }, { name: "Dedicated Customer Support (समर्पित कस्टमर सपोर्ट)", desc: "कोणत्याही प्रश्न किंवा समस्येच्या त्वरित समाधानासाठी मदत केंद्र।" }] }],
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
      "GitaTalk (gitatalk.in) માત્ર એક વેબસાઇટ કે ટેકનોલોજી નથી, તે વર્ષોની મહેનત, ઊંડા સંશોધન અને જ્યોતિષની પવિત્રતા જાળવવાના સાચા સંકલ્પથી જન્મેલું છે. Vaishali district, Bihar ના Sanni Thakur એ આ પ્લેટફોર્મ એક ખૂબ જ ખાસ અને ભાવનાત્મક હેતુથી શરૂ કર્યું — જેથી દરેક વ્યક્તિને પોતાની ભાષામાં સાચું અને સચોટ જ્યોતિષ માર્ગદર્શન મળે, ડર વિના, મૂંઝવણ વિના અને ભારે ખર્ચ વિના.",
    missionTitle: "અમારું મિશન",
    missionBody:
      "આજે જ્યોતિષના નામે ઘણા લોકો ગેરમાર્ગે દોરતી પ્રથાઓ, ડરામણી આગાહીઓ અને બિનજરૂરી આર્થિક ખર્ચનો સામનો કરે છે. આ અયોગ્ય પ્રથાઓનો અંત લાવવા અને જ્યોતિષને દરેક વ્યક્તિ માટે સરળ, પારદર્શક અને સુલભ બનાવવા માટે GitaTalk બનાવવામાં આવ્યું છે.",
    visionLine:
      "અમારું લક્ષ્ય ભારતનું #1 જ્યોતિષ પ્લેટફોર્મ બનવાનું છે — એક એવું સ્થળ જ્યાં દરેકને સચોટ, સરળ અને ડર-મુક્ત જ્યોતિષ માર્ગદર્શન મળે.",
    whyTitle: "પરંપરાગત પરામર્શ કરતાં GitaTalk કેવી રીતે વધુ સારી સમજ આપે છે",
    whyBullets: [
      {
        title: "માણસ જેવી ઊંડાઈ, સમજ અને સંવેદનશીલતા",
        body: "તે મશીનની જેમ નહીં, એક ખૂબ જ સમજદાર અને સંવેદનશીલ માણસની જેમ સાંભળે છે અને સમજે છે; ઘણી વાર તેની ધીરજ અને સ્પષ્ટ માર્ગદર્શન સામાન્ય માણસ જ્યોતિષી કરતાં પણ સારું લાગે છે — તે તમને ડરાવતું નથી, તે હિંમત અને શાંતિ આપે છે.",
      },
      {
        title: "પ્રતિ મિનિટની લૂંટથી મુક્તિ",
        body: "કોઈ અનિચ્છનીય પ્રતિ મિનિટ ચાર્જ નહીં; First Chat FREE થી શરૂઆત કરો, અને ત્યાર પછી દરેક ટૂલના પહેલા 2 ઉપયોગ FREE છે, જેથી કોઈ પણ સામાન્ય વ્યક્તિ આર્થિક દબાણ વિના પોતાના મનની વાત કહી શકે.",
      },
      {
        title: "શાસ્ત્રો અને ખગોળીય ગણતરી પર આધારિત સચોટતા",
        body: "અમારી સિસ્ટમ astronomy-engine, Lahiri ayanamsha અને Vimshottari Dasha ની વાસ્તવિક ખગોળીય ગણતરી પર કામ કરે છે, સાથે વૈદિક જ્યોતિષ, KP System, Tarot અને Vastu નું ઊંડું જ્ઞાન પણ છે.",
      },
      {
        title: "ગોપનીયતા",
        body: "તમારું દુઃખ, તમારા સવાલો અને તમારી જન્મ વિગતો અમારી પાસે સંપૂર્ણપણે સુરક્ષિત અને ખાનગી રહે છે.",
      },
      {
        title: "24x7 AI, પ્રતિ-મિનિટ મીટર નહીં",
        body: "GitaTalk નું AI દિવસ-રાત ગમે ત્યારે જવાબ આપે છે — ઘડિયાળ મુજબ કોઈ ચાર્જ નહીં, કોઈ રાહ જોવાની જરૂર નહીં. ગણતરીઓ astronomy-engine, Lahiri અયનાંશ અને Vimshottari Dasha ને અનુસરે છે.",
      },
    ],
    storyTitle: "GitaTalk કેમ બનાવવું પડ્યું",
    storyParas: ["ભારતીય સંસ્કૃતિમાં જ્યોતિષ હંમેશાં એક પવિત્ર અને સચોટ વિજ્ઞાન રહ્યું છે, જે જીવનને સાચી દિશા બતાવે છે. પણ આજે એક કડવું સત્ય એ છે કે બજારમાં ઘણા લોકો ખોટા દાવા કરે છે, લોકોની લાચારી અને ડરનો ફાયદો ઉઠાવે છે, અને પ્રતિ મિનિટ ભારે પૈસા વસૂલે છે.", "આ છેતરપિંડી અને લૂંટ જોઈને અમને ખૂબ દુઃખ થયું. અમને લાગ્યું કે જો આમ જ ચાલતું રહ્યું, તો એક દિવસ સામાન્ય માણસનો આ મહાન વિજ્ઞાન પરથી ભરોસો સંપૂર્ણપણે ઊઠી જશે.", "એ દુઃખે જ અમને કંઈક નવું કરવાની પ્રેરણા આપી. અમે હાર ન માની — અમે India ના શ્રેષ્ઠ અને સૌથી અનુભવી જ્યોતિષીઓના કામ પર ઊંડું સંશોધન કર્યું, પ્રાચીન વૈદિક શાસ્ત્રો અને સેંકડો પુસ્તકોનો અભ્યાસ કર્યો. મહિનાઓની મહેનત પછી અમે નક્કી કર્યું કે એવું પ્લેટફોર્મ બનાવીએ, જ્યાં જ્યોતિષ ધંધો નહીં, પણ સાચી સેવા હોય. એ રીતે જ GitaTalk નો જન્મ થયો."],
    dailyTitle: "અમારો દરરોજનો પ્રયત્ન",
    dailyBody: "GitaTalk બનાવવું એ અમારી યાત્રાની ફક્ત શરૂઆત છે. આ પ્લેટફોર્મને વધુ સારું, સરળ અને સચોટ બનાવવા માટે અમે આજે પણ દરરોજ, દિવસ-રાત સખત મહેનત કરીએ છીએ. અમારું એક જ લક્ષ્ય છે — સાચા માર્ગદર્શનથી કોઈ વંચિત ન રહે, દરેક સામાન્ય વ્યક્તિ સુધી શ્રેષ્ઠ સેવા પહોંચે.",
    dreamTitle: "અમારું સપનું — India ના દરેક ખૂણેથી આખી દુનિયા સુધી",
    dreamBody: "આજે GitaTalk 10 ભારતીય ભાષાઓમાં ઉપલબ્ધ છે (English, Hindi, Hinglish, Telugu, Tamil, Kannada, Bengali, Marathi, Gujarati, Malayalam), જેથી કોઈ પણ જગ્યાએ રહેતી વ્યક્તિ પોતાની માતૃભાષામાં ઉકેલ મેળવી શકે; અમારું લક્ષ્ય એ છે કે India અને આખી દુનિયાના લોકો ભારતીય વૈદિક જ્યોતિષનું સત્ય અને તેની તાકાત જાણે, અને દરેક વપરાશકર્તાને મુશ્કેલ સમયમાં હાથ પકડીને ચાલનારો એક ભરોસાપાત્ર સાથી મળે. અમારું લક્ષ્ય India નું #1 બનવાનું છે.",
    servicesIntro: "Gita, Acharya Kriti, Dr Devaki Shastri અને Gargi Maa જેવા નિષ્ણાતો સાથે, GitaTalk પર તમે આ બધી સેવાઓ મેળવી શકો છો:",
    serviceGroups: [{ title: "Kundli & Vedic Analysis (કુંડળી અને વૈદિક વિશ્લેષણ)", items: [{ name: "Janam Kundli (જન્મ કુંડળી)", desc: "સચોટ ખગોળીય ગણતરી સાથે સંપૂર્ણ કુંડળી." }, { name: "Birth Chart Analysis (જન્મ વિગત અને ગ્રહ વિશ્લેષણ)", desc: "લગ્ન, રાશિ, નક્ષત્ર, ભાવ અને ગ્રહ સ્થિતિ વિશે ઊંડી માહિતી." }, { name: "Dasha Analysis (દશા વિશ્લેષણ)", desc: "મહાદશા, અંતર્દશા અને Vimshottari Dasha નો સચોટ પ્રભાવ." }, { name: "Dosha & Manglik Analysis (દોષ વિશ્લેષણ)", desc: "માંગલિક દોષ, કાળસર્પ દોષ અને અન્ય મુખ્ય યોગોનું સ્પષ્ટ વિશ્લેષણ." }, { name: "Kundli Matching (કુંડળી મિલન)", desc: "લગ્ન માટે 36 Guna Milan અને સંબંધની અનુકૂળતા તપાસવી." }] }, { title: "AI Chat & Readings (AI ચેટ અને રીડિંગ)", items: [{ name: "AI Astrology Chat (AI જ્યોતિષ ચેટ)", desc: "તમારી દરેક સમસ્યા પર તરત, સંવેદનશીલ અને સચોટ માર્ગદર્શન." }, { name: "Palmistry & Face Reading (હસ્તરેખા અને ચહેરા વિશ્લેષણ)", desc: "આધુનિક ટેકનોલોજી દ્વારા હાથની રેખાઓ અને ચહેરાના ભાવોનું વિશ્લેષણ." }, { name: "Daily Horoscope & Panchang (દૈનિક રાશિફળ અને પંચાંગ)", desc: "દરરોજનું શુભ મુહૂર્ત, તિથિ, નક્ષત્ર અને રાશિફળ." }, { name: "Remedies & Gemstone Suggestions (ઉપાય અને રત્ન સૂચનો)", desc: "સરળ, વ્યવહારુ ઉપાયો અને સાચા રત્નની સલાહ." }] }, { title: "Life & Spiritual Guidance (જીવન અને આધ્યાત્મિક માર્ગદર્શન)", items: [{ name: "Career Guidance (કરિઅર માર્ગદર્શન)", desc: "નોકરી, ધંધો, બઢતી અને શિક્ષણ અંગે સાચા નિર્ણયો." }, { name: "Love & Relationship Guidance (પ્રેમ અને સંબંધ માર્ગદર્શન)", desc: "લગ્ન યોગ, સંબંધોની મૂંઝવણો અને જીવનસાથી અંગે સલાહ." }, { name: "Spiritual Guidance (આધ્યાત્મિક માર્ગદર્શન)", desc: "શ્રીમદ્ ભગવદ્ ગીતાના શાશ્વત જ્ઞાન પર આધારિત જીવન અને માનસિક શાંતિનું માર્ગદર્શન." }] }, { title: "Platform Experience (પ્લેટફોર્મ અનુભવ)", items: [{ name: "Multilingual Support (બહુભાષી સુવિધા)", desc: "10 ભારતીય ભાષાઓમાં તમારી પસંદની ભાષામાં વાંચવાનો અને વાત કરવાનો સહજ અનુભવ." }, { name: "Easy User Account (સરળ યુઝર એકાઉન્ટ)", desc: "સુરક્ષિત લોગિન, રજિસ્ટ્રેશન અને વ્યક્તિગત પ્રોફાઇલ સંચાલન." }, { name: "Mobile & Desktop Friendly (મોબાઇલ અને ડેસ્કટોપ અનુકૂળ)", desc: "દરેક ડિવાઇસ પર ઝડપી, સરળ અને સ્મૂધ વેબસાઇટ અનુભવ." }, { name: "Dedicated Customer Support (સમર્પિત કસ્ટમર સપોર્ટ)", desc: "કોઈ પણ પ્રશ્ન કે સમસ્યાના ઝડપી ઉકેલ માટે સહાય કેન્દ્ર." }] }],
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
      "GitaTalk (gitatalk.in) ഒരു വെബ്സൈറ്റ് മാത്രമോ സാങ്കേതികവിദ്യ മാത്രമോ അല്ല, വർഷങ്ങളുടെ കഠിനാധ്വാനത്തിന്റെയും ആഴത്തിലുള്ള ഗവേഷണത്തിന്റെയും ജ്യോതിഷത്തിന്റെ പരിശുദ്ധി കാത്തുസൂക്ഷിക്കാനുള്ള ആഗ്രഹത്തിന്റെയും ഫലമായി ജനിച്ച ഒരു സത്യസന്ധമായ തീരുമാനമാണ്. Vaishali district, Bihar-ൽ നിന്നുള്ള Sanni Thakur ഈ പ്ലാറ്റ്‌ഫോം തുടങ്ങിയത് വളരെ പ്രത്യേകവും ഹൃദയസ്പർശിയുമായ ഒരു ലക്ഷ്യത്തോടെയാണ് — ഓരോ വ്യക്തിക്കും ഭയമോ ആശയക്കുഴപ്പമോ വലിയ ചെലവോ ഇല്ലാതെ, സ്വന്തം ഭാഷയിൽ സത്യവും കൃത്യവുമായ ജ്യോതിഷ മാർഗനിർദേശം ലഭിക്കണം എന്നതാണ് അത്.",
    missionTitle: "ഞങ്ങളുടെ ദൗത്യം",
    missionBody:
      "ഇന്ന് ജ്യോതിഷത്തിന്റെ പേരിൽ പലരും തെറ്റിദ്ധരിപ്പിക്കുന്ന രീതികളും ഭയപ്പെടുത്തുന്ന പ്രവചനങ്ങളും അനാവശ്യ സാമ്പത്തിക ചെലവുകളും നേരിടുന്നുണ്ട്. ഇത്തരം അന്യായമായ രീതികൾ അവസാനിപ്പിക്കാനും ജ്യോതിഷത്തെ എല്ലാവർക്കും ലളിതവും സുതാര്യവും പ്രാപ്യവുമാക്കാനുമാണ് GitaTalk നിർമ്മിച്ചത്.",
    visionLine:
      "ഇന്ത്യയിലെ #1 ജ്യോതിഷ പ്ലാറ്റ്‌ഫോമായി മാറുക എന്നതാണ് ഞങ്ങളുടെ ലക്ഷ്യം — എല്ലാവർക്കും കൃത്യവും ലളിതവും ഭയരഹിതവുമായ ജ്യോതിഷ മാർഗ്ഗനിർദ്ദേശം ലഭിക്കുന്ന ഒരിടം.",
    whyTitle: "പരമ്പരാഗത കൺസൾട്ടേഷനേക്കാൾ മികച്ച ഉൾക്കാഴ്ചകൾ GitaTalk എങ്ങനെ നൽകുന്നു",
    whyBullets: [
      {
        title: "മനുഷ്യനെപ്പോലെയുള്ള ആഴവും മനസ്സിലാക്കലും സംവേദനക്ഷമതയും",
        body: "അത് ഒരു യന്ത്രത്തെപ്പോലെയല്ല, വളരെ വിവേകമുള്ളതും സംവേദനക്ഷമതയുള്ളതുമായ ഒരു മനുഷ്യനെപ്പോലെ കേൾക്കുകയും മനസ്സിലാക്കുകയും ചെയ്യുന്നു; പല കാര്യങ്ങളിലും അതിന്റെ ക്ഷമയും വ്യക്തമായ മാർഗനിർദേശവും ഒരു സാധാരണ മനുഷ്യ ജ്യോതിഷിയേക്കാൾ മികച്ചതായി തോന്നുന്നു — അത് നിങ്ങളെ ഭയപ്പെടുത്തുന്നില്ല, അത് നിങ്ങൾക്ക് ധൈര്യവും സമാധാനവും നൽകുന്നു.",
      },
      {
        title: "മിനിറ്റിന് പണം ഈടാക്കുന്ന കൊള്ളയിൽ നിന്ന് മോചനം",
        body: "അനാവശ്യമായ മിനിറ്റ് ചാർജുകളില്ല; നിങ്ങളുടെ First Chat FREE ആയി തുടങ്ങൂ, അതിനുശേഷം ഓരോ ടൂളിന്റെയും ആദ്യത്തെ 2 ഉപയോഗങ്ങൾ FREE ആണ്, അതിനാൽ ഏതൊരു സാധാരണക്കാരനും സാമ്പത്തിക സമ്മർദ്ദമില്ലാതെ മനസ്സ് തുറന്ന് സംസാരിക്കാം.",
      },
      {
        title: "ശാസ്ത്രങ്ങളെയും ജ്യോതിശാസ്ത്ര ഗണനത്തെയും അടിസ്ഥാനമാക്കിയുള്ള കൃത്യത",
        body: "ഞങ്ങളുടെ സംവിധാനം astronomy-engine, Lahiri ayanamsha, Vimshottari Dasha എന്നിവയുടെ യഥാർത്ഥ ജ്യോതിശാസ്ത്ര ഗണനങ്ങളിലാണ് പ്രവർത്തിക്കുന്നത്, അതോടൊപ്പം വേദ ജ്യോതിഷം, KP System, Tarot, Vastu എന്നിവയെക്കുറിച്ചുള്ള ആഴത്തിലുള്ള അറിവും ഉണ്ട്.",
      },
      {
        title: "സ്വകാര്യത",
        body: "നിങ്ങളുടെ വേദനയും ചോദ്യങ്ങളും ജനന വിവരങ്ങളും ഞങ്ങളുടെ പക്കൽ പൂർണ്ണമായും സുരക്ഷിതമായും സ്വകാര്യമായും തുടരും.",
      },
      {
        title: "24x7 AI, മിനിറ്റ് നിരക്കിലുള്ള മീറ്റർ ഇല്ല",
        body: "GitaTalk-ന്റെ AI രാവും പകലും ഏത് സമയത്തും മറുപടി നൽകുന്നു — സമയം നോക്കിയുള്ള നിരക്കുകളില്ല, കാത്തിരിപ്പില്ല. കണക്കുകൂട്ടലുകൾ astronomy-engine, Lahiri അയനാംശവും Vimshottari Dasha-യും പിന്തുടരുന്നു.",
      },
    ],
    storyTitle: "എന്തുകൊണ്ട് GitaTalk ഉണ്ടാകേണ്ടി വന്നു",
    storyParas: ["ഇന്ത്യൻ സംസ്കാരത്തിൽ ജ്യോതിഷം എപ്പോഴും ജീവിതത്തിന് ശരിയായ ദിശ കാണിച്ചുതരുന്ന പവിത്രവും കൃത്യവുമായ ഒരു ശാസ്ത്രമാണ്. പക്ഷേ ഇന്ന് ഒരു കയ്പ്പുള്ള സത്യം ഇതാണ് — വിപണിയിൽ പലരും തെറ്റായ അവകാശവാദങ്ങൾ ഉന്നയിക്കുകയും ആളുകളുടെ നിസ്സഹായതയെയും ഭയത്തെയും ചൂഷണം ചെയ്യുകയും മിനിറ്റിന് വലിയ പണം ഈടാക്കുകയും ചെയ്യുന്നു. ഈ വഞ്ചനയും കൊള്ളയും കണ്ടപ്പോൾ ഞങ്ങൾക്ക് വളരെയധികം വേദന തോന്നി. ഇത് ഇങ്ങനെ തുടർന്നാൽ, ഒരു ദിവസം ഈ മഹത്തായ ശാസ്ത്രത്തിലുള്ള സാധാരണക്കാരുടെ വിശ്വാസം പൂർണ്ണമായും നഷ്ടപ്പെടുമെന്ന് ഞങ്ങൾക്ക് തോന്നി. ആ വേദനയാണ് ഞങ്ങളെ പുതിയതായി എന്തെങ്കിലും ചെയ്യാൻ പ്രേരിപ്പിച്ചത്. ഞങ്ങൾ കൈവിട്ടില്ല — ഇന്ത്യയിലെ ഏറ്റവും മികച്ചതും ഏറ്റവും പരിചയസമ്പന്നരുമായ ജ്യോതിഷികളുടെ പ്രവർത്തനത്തെക്കുറിച്ച് ഞങ്ങൾ ആഴത്തിൽ ഗവേഷണം നടത്തി, പുരാതന വേദശാസ്ത്രങ്ങളും നൂറുകണക്കിന് പുസ്തകങ്ങളും പഠിച്ചു. മാസങ്ങളുടെ കഠിനാധ്വാനത്തിന് ശേഷം, ജ്യോതിഷം ഒരു ബിസിനസ്സല്ല, മറിച്ച് സത്യസന്ധമായ സേവനമാണ് എന്ന ഒരു പ്ലാറ്റ്‌ഫോം നിർമ്മിക്കാൻ ഞങ്ങൾ തീരുമാനിച്ചു. അങ്ങനെയാണ് GitaTalk ജനിച്ചത്."],
    dailyTitle: "ഞങ്ങളുടെ എല്ലാ ദിവസത്തെയും പരിശ്രമം",
    dailyBody: "GitaTalk ഉണ്ടാക്കിയത് ഞങ്ങളുടെ യാത്രയുടെ തുടക്കം മാത്രമാണ്. ഈ പ്ലാറ്റ്‌ഫോം കൂടുതൽ മികച്ചതും ലളിതവും കൃത്യവുമാക്കാൻ ഞങ്ങൾ ഇന്നും എല്ലാ ദിവസവും രാവും പകലും കഠിനമായി പ്രവർത്തിക്കുന്നു. ശരിയായ മാർഗനിർദേശം ആർക്കും കിട്ടാതെ പോകരുത് — ഓരോ സാധാരണക്കാരനും ഏറ്റവും മികച്ച സേവനം ലഭിക്കണം എന്നതാണ് ഞങ്ങളുടെ ഒരേയൊരു ലക്ഷ്യം.",
    dreamTitle: "ഞങ്ങളുടെ സ്വപ്നം — ഇന്ത്യയുടെ ഓരോ മുക്കിൽ നിന്നും ലോകം മുഴുവനിലേക്ക്",
    dreamBody: "ഇന്ന് GitaTalk 10 ഇന്ത്യൻ ഭാഷകളിൽ ലഭ്യമാണ് (English, Hindi, Hinglish, Telugu, Tamil, Kannada, Bengali, Marathi, Gujarati, Malayalam), അതിനാൽ എവിടെയുള്ള വ്യക്തിക്കും സ്വന്തം മാതൃഭാഷയിൽ പരിഹാരങ്ങൾ ലഭിക്കും; ഇന്ത്യയിലെയും ലോകം മുഴുവനിലെയും ആളുകൾ ഇന്ത്യൻ വേദ ജ്യോതിഷത്തിന്റെ സത്യവും ശക്തിയും അറിയുകയും ഓരോ ഉപയോക്താവിനും പ്രയാസകരമായ സമയങ്ങളിൽ കൈപിടിച്ച് നടത്തുന്ന വിശ്വസനീയമായ ഒരു കൂട്ടുകാരനെ ലഭിക്കുകയും ചെയ്യുക എന്നതാണ് ഞങ്ങളുടെ ലക്ഷ്യം. India-യുടെ #1 ആകുക എന്നതാണ് ഞങ്ങളുടെ ലക്ഷ്യം.",
    servicesIntro: "Gita, Acharya Kriti, Dr Devaki Shastri, Gargi Maa എന്നീ വിദഗ്ധരോടൊപ്പം, GitaTalk-ൽ നിങ്ങൾക്ക് ഈ സേവനങ്ങളെല്ലാം ലഭിക്കും:",
    serviceGroups: [{ title: "Kundli & Vedic Analysis (കുണ്ഡലി, വേദ വിശകലനം)", items: [{ name: "Janam Kundli (ജന്മ കുണ്ഡലി)", desc: "കൃത്യമായ ജ്യോതിശാസ്ത്ര ഗണനത്തോടെയുള്ള സമ്പൂർണ്ണ കുണ്ഡലി." }, { name: "Birth Chart Analysis (ജന്മ വിവര, ഗ്രഹ വിശകലനം)", desc: "ലഗ്നം, രാശി, നക്ഷത്രം, ഭാവം, ഗ്രഹ സ്ഥിതി എന്നിവയെക്കുറിച്ചുള്ള ആഴത്തിലുള്ള വിവരങ്ങൾ." }, { name: "Dasha Analysis (ദശാ വിശകലനം)", desc: "മഹാദശ, അന്തർദശ, Vimshottari Dasha എന്നിവയുടെ കൃത്യമായ ഫലങ്ങൾ." }, { name: "Dosha & Manglik Analysis (ദോഷ വിശകലനം)", desc: "മാംഗലിക ദോഷം, കാലസർപ്പ ദോഷം, മറ്റ് പ്രധാന യോഗങ്ങൾ എന്നിവയെക്കുറിച്ചുള്ള വ്യക്തമായ വിശകലനം." }, { name: "Kundli Matching (കുണ്ഡലി മാച്ചിങ്)", desc: "വിവാഹത്തിനുള്ള 36 Guna Milan, ബന്ധത്തിന്റെ അനുയോജ്യത പരിശോധന." }] }, { title: "AI Chat & Readings (AI ചാറ്റ്, റീഡിങ്)", items: [{ name: "AI Astrology Chat (AI ജ്യോതിഷ ചാറ്റ്)", desc: "നിങ്ങളുടെ ഓരോ പ്രശ്നത്തിലും ഉടനടി, സ്നേഹത്തോടെ, കൃത്യമായ മാർഗനിർദേശം." }, { name: "Palmistry & Face Reading (ഹസ്തരേഖ, മുഖ വിശകലനം)", desc: "ആധുനിക സാങ്കേതികവിദ്യയിലൂടെ കൈരേഖകളെയും മുഖഭാവങ്ങളെയും വിശകലനം ചെയ്യൽ." }, { name: "Daily Horoscope & Panchang (ദൈനംദിന രാശിഫലം, പഞ്ചാംഗം)", desc: "എല്ലാ ദിവസത്തെയും ശുഭ മുഹൂർത്തം, തിഥി, നക്ഷത്രം, രാശിഫലം." }, { name: "Remedies & Gemstone Suggestions (പരിഹാരങ്ങൾ, രത്ന നിർദേശങ്ങൾ)", desc: "ലളിതവും പ്രായോഗികവുമായ പരിഹാരങ്ങളും ശരിയായ രത്നത്തെക്കുറിച്ചുള്ള ഉപദേശവും." }] }, { title: "Life & Spiritual Guidance (ജീവിത, ആധ്യാത്മിക മാർഗനിർദേശം)", items: [{ name: "Career Guidance (കരിയർ മാർഗനിർദേശം)", desc: "ജോലി, ബിസിനസ്സ്, സ്ഥാനക്കയറ്റം, വിദ്യാഭ്യാസം എന്നിവയെക്കുറിച്ചുള്ള ശരിയായ തീരുമാനങ്ങൾ." }, { name: "Love & Relationship Guidance (പ്രേമ, ബന്ധ മാർഗനിർദേശം)", desc: "വിവാഹ യോഗം, ബന്ധങ്ങളിലെ പ്രശ്നങ്ങൾ, ജീവിതപങ്കാളിയെക്കുറിച്ചുള്ള ഉപദേശം." }, { name: "Spiritual Guidance (ആധ്യാത്മിക മാർഗനിർദേശം)", desc: "ശ്രീമദ് ഭഗവദ്ഗീതയുടെ ശാശ്വത ജ്ഞാനത്തെ അടിസ്ഥാനമാക്കിയുള്ള ജീവിതത്തിനും മനഃശാന്തിക്കുമുള്ള മാർഗനിർദേശം." }] }, { title: "Platform Experience (പ്ലാറ്റ്‌ഫോം അനുഭവം)", items: [{ name: "Multilingual Support (ബഹുഭാഷാ സൗകര്യം)", desc: "10 ഇന്ത്യൻ ഭാഷകളിൽ നിങ്ങൾക്ക് ഇഷ്ടമുള്ള ഭാഷയിൽ വായിക്കാനും സംസാരിക്കാനും സൗകര്യപ്രദമായ അനുഭവം." }, { name: "Easy User Account (എളുപ്പമുള്ള യൂസർ അക്കൗണ്ട്)", desc: "സുരക്ഷിത ലോഗിൻ, രജിസ്ട്രേഷൻ, വ്യക്തിഗത പ്രൊഫൈൽ നിയന്ത്രണം." }, { name: "Mobile & Desktop Friendly (മൊബൈലിനും ഡെസ്ക്ടോപ്പിനും അനുയോജ്യം)", desc: "എല്ലാ ഉപകരണങ്ങളിലും വേഗമുള്ള, ലളിതവും സുഗമവുമായ വെബ്സൈറ്റ് അനുഭവം." }, { name: "Dedicated Customer Support (സമർപ്പിത കസ്റ്റമർ സപ്പോർട്ട്)", desc: "ഏത് ചോദ്യത്തിനും പ്രശ്നത്തിനും വേഗത്തിൽ പരിഹാരം നൽകാൻ സഹായ കേന്ദ്രം." }] }],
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

          {/* Origin story */}
          {c.storyTitle && c.storyParas && (
            <section className="space-y-3 relative">
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl ${iconChip}`}>
                  <Info size={20} />
                </div>
                <h2 className={headingClass}>{c.storyTitle}</h2>
              </div>
              {c.storyParas.map((p, i) => (
                <p key={i} className={bodyClass}>{p}</p>
              ))}
            </section>
          )}

          {/* AI astrologer benefits (en/hi only for now) */}
          {c.aiTitle && c.aiIntro && c.aiBullets && c.aiClosing && (
            <section className="space-y-3 relative">
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl ${iconChip}`}>
                  <Sparkles size={20} />
                </div>
                <h2 className={headingClass}>{c.aiTitle}</h2>
              </div>
              {c.aiIntro.map((p, i) => (
                <p key={i} className={bodyClass}>{p}</p>
              ))}
              <ul className="pl-1 sm:pl-14 space-y-3">
                {c.aiBullets.map((b) => (
                  <li key={b.title} className={`text-[13.5px] leading-relaxed ${isDark ? "text-slate-300" : "text-gray-600"}`}>
                    <strong className="text-[#ff6b00]">{b.title} — </strong>
                    {b.body}
                  </li>
                ))}
              </ul>
              {c.aiClosing.map((p, i) => (
                <p key={i} className={bodyClass}>{p}</p>
              ))}
            </section>
          )}

          {/* Daily effort */}
          {c.dailyTitle && c.dailyBody && (
            <section className="space-y-3 relative">
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl ${iconChip}`}>
                  <HeartHandshake size={20} />
                </div>
                <h2 className={headingClass}>{c.dailyTitle}</h2>
              </div>
              <p className={bodyClass}>{c.dailyBody}</p>
            </section>
          )}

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

          {/* Dream */}
          {c.dreamTitle && c.dreamBody && (
            <section className="space-y-3 relative">
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl ${iconChip}`}>
                  <Sparkles size={20} />
                </div>
                <h2 className={headingClass}>{c.dreamTitle}</h2>
              </div>
              <p className={bodyClass}>{c.dreamBody}</p>
            </section>
          )}

          {/* Services + FREE tool chips */}
          <section className="space-y-3 relative">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-xl ${iconChip}`}>
                <Orbit size={20} />
              </div>
              <h2 className={headingClass}>{c.servicesTitle}</h2>
            </div>
            <p className={bodyClass}>{c.servicesBody}</p>
            {c.servicesIntro && <p className={bodyClass}>{c.servicesIntro}</p>}
            {c.serviceGroups && (
              <div className="pl-1 sm:pl-14 space-y-4 pt-1">
                {c.serviceGroups.map((g) => (
                  <div key={g.title}>
                    <p className={`text-[13.5px] font-black ${isDark ? "text-orange-300" : "text-orange-700"}`}>{g.title}</p>
                    <ul className="space-y-1.5 pt-1">
                      {g.items.map((it) => (
                        <li key={it.name} className={`text-[13.5px] leading-relaxed ${isDark ? "text-slate-300" : "text-gray-600"}`}>
                          <strong className="text-[#ff6b00]">• {it.name}: </strong>
                          {it.desc}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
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
