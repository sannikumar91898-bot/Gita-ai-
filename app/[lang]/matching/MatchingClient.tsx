// app/[lang]/matching/MatchingClient.tsx
// LIVE localized Matching page — /matching redirects here via middleware.
// FAQ + SEO intro + footer live HERE in the Page component, never in the API
// route (app/api/matching/route.ts only calculates). FAQ always renders —
// form ho ya result — kyunki pehle woh {!result ? ... : ...} ke andar tha
// aur result aate hi gayab ho jata tha (dead app/matching/page.tsx wali bug).
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Sparkles, Heart, Loader2, Star, MessageCircle, Download } from "lucide-react";
import { useApp } from "../../Providers";
import CitySearchInput from "@/components/CitySearchInput";
import { paywallCopy } from "@/lib/caring-copy";
import { needsWalletRedirect, walletAllowsPaidUse } from "@/lib/wallet-gate";
import {
  buildChatSummary,
  saveChatContext,
  chatRouteForTool,
} from "@/lib/chat-context";
import {
  displayRashi,
  displayNakshatra,
  displayKoota,
  resolveKundliLang,
} from "@/lib/kundli-i18n";
import { findIndianCity } from "@/lib/indian-cities";
import {
  WORRY_IDS,
  isMatchingWorryId,
  worryLabel,
  matchingHook,
  matchingPdfCredit,
  worryQuestion,
  reassuranceForScore,
  scoreNote,
  kootaPlain,
  nextStepFor,
  loginWarning,
  emptyFormError,
  placeNotFoundError,
  matchingFaq,
} from "@/lib/matching-copy";
import type { MatchingWorryId } from "@/lib/matching-copy";

// API label ("excellent", "very-good", …) → getUIText key, so the result
// label also shows in the user's language, not in English.
const MATCH_LABEL_KEY: Record<string, string> = {
  excellent: "excellent",
  "very-good": "veryGood",
  good: "good",
  average: "average",
  "needs-improvement": "needsImprovement",
};

// Dosha names — 10 bhashaon me poore (te/ta/kn/bn/mr/gu/ml me "Manglik Dosha"
// jaisi English technical terms hi rehti hain, translator ke anusaar).
const DOSHA_LABEL: Record<string, Record<string, string>> = {
  hi: { manglik: "मंगल दोष", nadi: "नाड़ी दोष", bhakoot: "भकूट दोष" },
  hinglish: { manglik: "Manglik Dosh", nadi: "Nadi Dosh", bhakoot: "Bhakoot Dosh" },
  en: { manglik: "Manglik Dosha", nadi: "Nadi Dosha", bhakoot: "Bhakoot Dosha" },
  te: { manglik: "Manglik Dosha", nadi: "Nadi Dosha", bhakoot: "Bhakoot Dosha" },
  ta: { manglik: "Manglik Dosha", nadi: "Nadi Dosha", bhakoot: "Bhakoot Dosha" },
  kn: { manglik: "Manglik Dosha", nadi: "Nadi Dosha", bhakoot: "Bhakoot Dosha" },
  bn: { manglik: "Manglik Dosha", nadi: "Nadi Dosha", bhakoot: "Bhakoot Dosha" },
  mr: { manglik: "Manglik Dosha", nadi: "Nadi Dosha", bhakoot: "Bhakoot Dosha" },
  gu: { manglik: "Manglik Dosha", nadi: "Nadi Dosha", bhakoot: "Bhakoot Dosha" },
  ml: { manglik: "Manglik Dosha", nadi: "Nadi Dosha", bhakoot: "Bhakoot Dosha" },
};

const getUIText = (lang: string, key: string) => {
  const ui: Record<string, Record<string, string>> = {
    hi: {
      title: "कुंडली मिलान", subtitle: "अपनी और साथी की कुंडली मिलाएं", boy: "वर (लड़के) का विवरण", girl: "वधू (लड़की) का विवरण", name: "पूरा नाम", dob: "जन्म तिथि", time: "जन्म समय", place: "जन्म स्थान", matchBtn: "मिलान करें", loading: "मिलान हो रहा है...", resultTitle: "मिलान परिणाम", score: "मिलान अंक", findingLoc: "स्थान खोजा जा रहा है...", chatCTA: "ज्योतिषी से बात करें — पहली चैट FREE", excellent: "उत्तम", veryGood: "बहुत अच्छा", good: "अच्छा", average: "औसत", needsImprovement: "सुधार की जरूरत",
      navHome: "होम", navKundli: "कुंडली", navPanchang: "पंचांग", navRashifal: "राशिफल", navChat: "चैट",
      doAgain: "दोबारा करें", downloadPdf: "PDF डाउनलोड करें", goodTitle: "क्या अच्छा है", careTitle: "ध्यान देने वाली बात", doshaTitle: "दोष और निवारण", nextStepTitle: "आज का एक कदम", kootaTitle: "पूरे 8 गुणों का विवरण",
      worryOptional: "चिंता चुनना optional है — बिना चुने भी मिलान होगा।", loginTitle: "पहले जान लें", loginCta: "लॉगिन करें",
      cancelledBadge: "निवारित", presentBadge: "उपस्थित", noDoshaBadge: "कोई दोष नहीं",
      goWallet: "वॉलेट में रिचार्ज करें", loginMethods: "Google • Email • Phone OTP",
    },
    hinglish: {
      title: "Kundli Matching", subtitle: "Match your Kundli with your partner", boy: "Boy's Details", girl: "Girl's Details", name: "Full Name", dob: "Date of Birth", time: "Time of Birth", place: "Place of Birth", matchBtn: "Match Kundli", loading: "Matching...", resultTitle: "Match Result", score: "Match Score", findingLoc: "Finding location...", chatCTA: "Jyotishi se baat karein — First chat FREE", excellent: "Excellent", veryGood: "Bahut Achha", good: "Achha", average: "Average", needsImprovement: "Sudhar ki zaroorat",
      navHome: "Home", navKundli: "Kundli", navPanchang: "Panchang", navRashifal: "Rashifal", navChat: "Chat",
      doAgain: "Do again", downloadPdf: "Download PDF", goodTitle: "Kya achha hai", careTitle: "Dhyaan dene wali baat", doshaTitle: "Dosha aur nivaran", nextStepTitle: "Aaj ka ek step", kootaTitle: "Poore 8 gunon ka vivran",
      worryOptional: "Chinta chunna optional hai — bina chune bhi milan hoga.", loginTitle: "Pehle jaan lein", loginCta: "Login karein",
      cancelledBadge: "Nivarit", presentBadge: "Upasthit", noDoshaBadge: "Koi dosh nahi",
      goWallet: "Wallet mein recharge karein", loginMethods: "Google • Email • Phone OTP",
    },
    en: {
      title: "Kundli Matching", subtitle: "Match your Kundli with your partner", boy: "Boy's Details", girl: "Girl's Details", name: "Full Name", dob: "Date of Birth", time: "Time of Birth", place: "Place of Birth", matchBtn: "Match Kundli", loading: "Matching...", resultTitle: "Match Result", score: "Match Score", findingLoc: "Finding location...", chatCTA: "Talk to Jyotishi — First chat FREE", excellent: "Excellent", veryGood: "Very Good", good: "Good", average: "Average", needsImprovement: "Needs Improvement",
      navHome: "Home", navKundli: "Kundli", navPanchang: "Panchang", navRashifal: "Horoscope", navChat: "Chat",
      doAgain: "Do again", downloadPdf: "Download PDF", goodTitle: "What is good", careTitle: "What needs care", doshaTitle: "Dosha and cancellation", nextStepTitle: "One step for today", kootaTitle: "Full 8-koota details",
      worryOptional: "Picking a worry is optional — you can match without it.", loginTitle: "Good to know first", loginCta: "Login",
      cancelledBadge: "Cancelled", presentBadge: "Present", noDoshaBadge: "No dosha",
      goWallet: "Recharge in Wallet", loginMethods: "Google • Email • Phone OTP",
    },
    te: {
      title: "కుండలి మిలనం", subtitle: "మీ మరియు మీ భాగస్వామి కుండలిలను సరిపోల్చండి", boy: "వరుని వివరాలు", girl: "వధువు వివరాలు", name: "పూర్తి పేరు", dob: "పుట్టిన తేదీ", time: "పుట్టిన సమయం", place: "పుట్టిన స్థలం", matchBtn: "కుండలిలను సరిపోల్చండి", loading: "మిలనం జరుగుతోంది...", resultTitle: "మిలనం ఫలితం", score: "మిలనం స్కోరు", findingLoc: "స్థలం వెతుకుతున్నాము...", chatCTA: "జ్యోతిష్యుడితో మాట్లాడండి — మొదటి చాట్ ఉచితం", excellent: "అద్భుతం", veryGood: "చాలా బాగుంది", good: "బాగుంది", average: "సగటు", needsImprovement: "మెరుగుపడాలి",
      navHome: "Home", navKundli: "Kundli", navPanchang: "Panchang", navRashifal: "Horoscope", navChat: "Chat",
      doAgain: "మళ్ళీ చేయండి", downloadPdf: "PDF డౌన్‌లోడ్ చేయండి", goodTitle: "ఏది బాగుంది", careTitle: "దేనికి జాగ్రత్త అవసరం", doshaTitle: "Dosha, రద్దు", nextStepTitle: "ఈ రోజు ఒక అడుగు", kootaTitle: "పూర్తి 8-koota వివరాలు",
      worryOptional: "చింతను ఎంచుకోవడం ఐచ్ఛికం — దాని లేకుండా కూడా match చేయవచ్చు.", loginTitle: "ముందు తెలుసుకోవడం మంచిది", loginCta: "Login",
      cancelledBadge: "రద్దు అయింది", presentBadge: "ఉంది", noDoshaBadge: "Dosha లేదు",
      goWallet: "Wallet లో Recharge చేయండి", loginMethods: "Google • Email • Phone OTP",
    },
    ta: {
      title: "ஜாதகப் பொருத்தம்", subtitle: "உங்கள் ஜாதகத்தையும் துணையின் ஜாதகத்தையும் பொருத்துங்கள்", boy: "மணமகன் விவரங்கள்", girl: "மணமகள் விவரங்கள்", name: "முழு பெயர்", dob: "பிறந்த தேதி", time: "பிறந்த நேரம்", place: "பிறந்த இடம்", matchBtn: "ஜாதகத்தைப் பொருத்து", loading: "பொருத்தம் பார்க்கப்படுகிறது...", resultTitle: "பொருத்த முடிவு", score: "பொருத்த மதிப்பெண்", findingLoc: "இடம் தேடப்படுகிறது...", chatCTA: "ஜோதிடரிடம் பேசுங்கள் — முதல் அரட்டை இலவசம்", excellent: "சிறப்பு", veryGood: "மிக நல்லது", good: "நல்லது", average: "சராசரி", needsImprovement: "மேம்பட வேண்டும்",
      navHome: "Home", navKundli: "Kundli", navPanchang: "Panchang", navRashifal: "Horoscope", navChat: "Chat",
      doAgain: "மீண்டும் செய்யுங்கள்", downloadPdf: "PDF பதிவிறக்கம்", goodTitle: "எது நல்லது", careTitle: "எதில் கவனம் தேவை", doshaTitle: "Dosha, நீக்கம்", nextStepTitle: "இன்று ஒரு படி", kootaTitle: "முழு 8-koota விவரங்கள்",
      worryOptional: "கவலையை தேர்ந்தெடுப்பது விருப்பம் — அது இல்லாமலும் match செய்யலாம்.", loginTitle: "முதலில் தெரிந்துகொள்வது நல்லது", loginCta: "Login",
      cancelledBadge: "நீங்கியது", presentBadge: "உள்ளது", noDoshaBadge: "Dosha இல்லை",
      goWallet: "Wallet இல் Recharge செய்யுங்கள்", loginMethods: "Google • Email • Phone OTP",
    },
    kn: {
      title: "ಕುಂಡಲಿ ಹೊಂದಾಣಿಕೆ", subtitle: "ನಿಮ್ಮ ಮತ್ತು ನಿಮ್ಮ ಸಂಗಾತಿಯ ಕುಂಡಲಿಗಳನ್ನು ಹೊಂದಿಸಿ", boy: "ವರನ ವಿವರಗಳು", girl: "ವಧುವಿನ ವಿವರಗಳು", name: "ಪೂರ್ಣ ಹೆಸರು", dob: "ಜನ್ಮ ದಿನಾಂಕ", time: "ಜನ್ಮ ಸಮಯ", place: "ಜನ್ಮ ಸ್ಥಳ", matchBtn: "ಕುಂಡಲಿ ಹೊಂದಿಸಿ", loading: "ಹೊಂದಾಣಿಕೆ ನಡೆಯುತ್ತಿದೆ...", resultTitle: "ಹೊಂದಾಣಿಕೆ ಫಲಿತಾಂಶ", score: "ಹೊಂದಾಣಿಕೆ ಅಂಕ", findingLoc: "ಸ್ಥಳ ಹುಡುಕಲಾಗುತ್ತಿದೆ...", chatCTA: "ಜ್ಯೋತಿಷಿಯೊಂದಿಗೆ ಮಾತನಾಡಿ — ಮೊದಲ ಚಾಟ್ ಉಚಿತ", excellent: "ಅತ್ಯುತ್ತಮ", veryGood: "ತುಂಬಾ ಚೆನ್ನಾಗಿದೆ", good: "ಚೆನ್ನಾಗಿದೆ", average: "ಸರಾಸರಿ", needsImprovement: "ಸುಧಾರಣೆ ಬೇಕು",
      navHome: "Home", navKundli: "Kundli", navPanchang: "Panchang", navRashifal: "Horoscope", navChat: "Chat",
      doAgain: "ಮತ್ತೆ ಮಾಡಿ", downloadPdf: "PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ", goodTitle: "ಯಾವುದು ಚೆನ್ನಾಗಿದೆ", careTitle: "ಯಾವುದಕ್ಕೆ ಕಾಳಜಿ ಬೇಕು", doshaTitle: "Dosha, ರದ್ದು", nextStepTitle: "ಇಂದು ಒಂದು ಹೆಜ್ಜೆ", kootaTitle: "ಪೂರ್ಣ 8-koota ವಿವರಗಳು",
      worryOptional: "ಚಿಂತೆ ಆಯ್ಕೆ ಮಾಡುವುದು ಐಚ್ಛಿಕ — ಅದಿಲ್ಲದೆಯೂ match ಮಾಡಬಹುದು.", loginTitle: "ಮೊದಲು ತಿಳಿದುಕೊಳ್ಳುವುದು ಒಳ್ಳೆಯದು", loginCta: "Login",
      cancelledBadge: "ರದ್ದಾಗಿದೆ", presentBadge: "ಇದೆ", noDoshaBadge: "Dosha ಇಲ್ಲ",
      goWallet: "Wallet ನಲ್ಲಿ Recharge ಮಾಡಿ", loginMethods: "Google • Email • Phone OTP",
    },
    bn: {
      title: "কুণ্ডলী মিলন", subtitle: "আপনার ও সঙ্গীর কুণ্ডলী মেলান", boy: "বরের বিবরণ", girl: "কনের বিবরণ", name: "পুরো নাম", dob: "জন্ম তারিখ", time: "জন্ম সময়", place: "জন্মস্থান", matchBtn: "কুণ্ডলী মেলান", loading: "মিলন চলছে...", resultTitle: "মিলন ফলাফল", score: "মিলন নম্বর", findingLoc: "স্থান খোঁজা হচ্ছে...", chatCTA: "জ্যোতিষীর সাথে কথা বলুন — প্রথম চ্যাট ফ্রি", excellent: "চমৎকার", veryGood: "খুব ভালো", good: "ভালো", average: "গড়", needsImprovement: "উন্নতি দরকার",
      navHome: "Home", navKundli: "Kundli", navPanchang: "Panchang", navRashifal: "Horoscope", navChat: "Chat",
      doAgain: "আবার করুন", downloadPdf: "PDF ডাউনলোড করুন", goodTitle: "কী ভালো", careTitle: "কীসে যত্ন দরকার", doshaTitle: "Dosha ও বাতিল", nextStepTitle: "আজকের একটি ধাপ", kootaTitle: "সম্পূর্ণ 8-koota বিবরণ",
      worryOptional: "চিন্তা বেছে নেওয়া ঐচ্ছিক — তা ছাড়াও match করতে পারেন।", loginTitle: "আগে জেনে রাখা ভালো", loginCta: "Login",
      cancelledBadge: "বাতিল হয়েছে", presentBadge: "আছে", noDoshaBadge: "কোনো dosha নেই",
      goWallet: "Wallet-এ Recharge করুন", loginMethods: "Google • Email • Phone OTP",
    },
    mr: {
      title: "कुंडली मिलन", subtitle: "तुमची आणि जोडीदाराची कुंडली जुळवा", boy: "वराचे तपशील", girl: "वधूचे तपशील", name: "पूर्ण नाव", dob: "जन्म तारीख", time: "जन्म वेळ", place: "जन्म ठिकाण", matchBtn: "कुंडली जुळवा", loading: "मिलन सुरू आहे...", resultTitle: "मिलन निकाल", score: "मिलन गुण", findingLoc: "ठिकाण शोधत आहे...", chatCTA: "ज्योतिषाशी बोला — पहिली चॅट मोफत", excellent: "उत्तम", veryGood: "खूप चांगले", good: "चांगले", average: "सरासरी", needsImprovement: "सुधारणा हवी",
      navHome: "Home", navKundli: "Kundli", navPanchang: "Panchang", navRashifal: "Horoscope", navChat: "Chat",
      doAgain: "पुन्हा करा", downloadPdf: "PDF डाउनलोड करा", goodTitle: "काय चांगले आहे", careTitle: "कशाची काळजी घ्यायची आहे", doshaTitle: "Dosha आणि रद्द होणे", nextStepTitle: "आजची एक पायरी", kootaTitle: "पूर्ण 8-koota तपशील",
      worryOptional: "चिंता निवडणे ऐच्छिक आहे — त्याशिवायही match करू शकता.", loginTitle: "आधी जाणून घेणे चांगले", loginCta: "Login",
      cancelledBadge: "रद्द झाले", presentBadge: "आहे", noDoshaBadge: "Dosha नाही",
      goWallet: "Wallet मध्ये Recharge करा", loginMethods: "Google • Email • Phone OTP",
    },
    gu: {
      title: "કુંડળી મિલન", subtitle: "તમારી અને જીવનસાથીની કુંડળી મેળવો", boy: "વરની વિગતો", girl: "વધૂની વિગતો", name: "પૂરું નામ", dob: "જન્મ તારીખ", time: "જન્મ સમય", place: "જન્મ સ્થળ", matchBtn: "કુંડળી મેળવો", loading: "મિલન થઈ રહ્યું છે...", resultTitle: "મિલન પરિણામ", score: "મિલન સ્કોર", findingLoc: "સ્થળ શોધી રહ્યા છીએ...", chatCTA: "જ્યોતિષી સાથે વાત કરો — પ્રથમ ચેટ મફત", excellent: "ઉત્તમ", veryGood: "ખૂબ સારું", good: "સારું", average: "સરેરાશ", needsImprovement: "સુધારો જરૂરી",
      navHome: "Home", navKundli: "Kundli", navPanchang: "Panchang", navRashifal: "Horoscope", navChat: "Chat",
      doAgain: "ફરી કરો", downloadPdf: "PDF ડાઉનલોડ કરો", goodTitle: "શું સારું છે", careTitle: "શાની કાળજી જોઈએ છે", doshaTitle: "Dosha અને રદ", nextStepTitle: "આજે એક પગલું", kootaTitle: "સંપૂર્ણ 8-koota વિગતો",
      worryOptional: "ચિંતા પસંદ કરવી વૈકલ્પિક છે — તેના વિના પણ match કરી શકો છો.", loginTitle: "પહેલા જાણવું સારું", loginCta: "Login",
      cancelledBadge: "રદ થયું", presentBadge: "છે", noDoshaBadge: "Dosha નથી",
      goWallet: "Wallet માં Recharge કરો", loginMethods: "Google • Email • Phone OTP",
    },
    ml: {
      title: "കുണ്ഡലി പൊരുത്തം", subtitle: "നിങ്ങളുടെയും പങ്കാളിയുടെയും കുണ്ഡലികൾ പൊരുത്തപ്പെടുത്തൂ", boy: "വരന്റെ വിവരങ്ങൾ", girl: "വധുവിന്റെ വിവരങ്ങൾ", name: "മുഴുവൻ പേര്", dob: "ജനന തീയതി", time: "ജനന സമയം", place: "ജനന സ്ഥലം", matchBtn: "കുണ്ഡലി പൊരുത്തപ്പെടുത്തൂ", loading: "പൊരുത്തം നോക്കുന്നു...", resultTitle: "പൊരുത്ത ഫലം", score: "പൊരുത്ത സ്കോർ", findingLoc: "സ്ഥലം തിരയുന്നു...", chatCTA: "ജ്യോതിഷിയുമായി സംസാരിക്കൂ — ആദ്യ ചാറ്റ് സൗജന്യം", excellent: "മികച്ചത്", veryGood: "വളരെ നല്ലത്", good: "നല്ലത്", average: "ശരാശരി", needsImprovement: "മെച്ചപ്പെടണം",
      navHome: "Home", navKundli: "Kundli", navPanchang: "Panchang", navRashifal: "Horoscope", navChat: "Chat",
      doAgain: "വീണ്ടും ചെയ്യൂ", downloadPdf: "PDF ഡൗൺലോഡ് ചെയ്യൂ", goodTitle: "എന്താണ് നല്ലത്", careTitle: "എന്തിന് ശ്രദ്ധ വേണം", doshaTitle: "Dosha, റദ്ദ്", nextStepTitle: "ഇന്ന് ഒരു ചുവട്", kootaTitle: "മുഴുവൻ 8-koota വിശദാംശങ്ങൾ",
      worryOptional: "വിഷമം തിരഞ്ഞെടുക്കുന്നത് ഓപ്ഷണൽ ആണ് — അതില്ലാതെയും match ചെയ്യാം.", loginTitle: "ആദ്യം അറിയുന്നത് നല്ലത്", loginCta: "Login",
      cancelledBadge: "റദ്ദ് ആയി", presentBadge: "ഉണ്ട്", noDoshaBadge: "Dosha ഇല്ല",
      goWallet: "Wallet ൽ Recharge ചെയ്യൂ", loginMethods: "Google • Email • Phone OTP",
    },
  };
  return ui[lang]?.[key] || ui["en"][key] || ui["hi"][key] || "";
};

export default function MatchingClient() {
  const { lang, theme, me } = useApp();
  const router = useRouter();
  const isDark = theme === "dark";
  const isGuest = !me || !me.user || me.user.isGuest;

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");
  // Paywall badge (server is the source of truth — see /api/matching):
  // "Free 2/2" before the 1st free matching, "Free 1/2" after it.
  const [freeLeft, setFreeLeft] = useState<number | "unlimited" | null>(null);

  // Worry pehle, score baad me — SANNI's rule. Session me save hoti hai
  // taaki login ke baad bhi wapas mile, aur chat draft me context ban kar jaye.
  const [worry, setWorry] = useState<MatchingWorryId | null>(null);

  // Boy Form State
  const [boyName, setBoyName] = useState("");
  const [boyDob, setBoyDob] = useState("");
  const [boyTime, setBoyTime] = useState("");
  const [boyPlace, setBoyPlace] = useState("");

  // Girl Form State
  const [girlName, setGirlName] = useState("");
  const [girlDob, setGirlDob] = useState("");
  const [girlTime, setGirlTime] = useState("");
  const [girlPlace, setGirlPlace] = useState("");

  // Geo State (Added as per change 2)
  const [boyGeo, setBoyGeo] = useState<any>(null);
  const [girlGeo, setGirlGeo] = useState<any>(null);

  // PDF ke liye result area ka ref
  const resultRef = useRef<HTMLDivElement | null>(null);

  // 🔥 FIX 1: Login ke baad data wapas form mein bharna
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedData = sessionStorage.getItem("matching_form_data");
      if (savedData) {
        try {
          const d = JSON.parse(savedData);
          if (d.boyName) setBoyName(d.boyName);
          if (d.boyDob) setBoyDob(d.boyDob);
          if (d.boyTime) setBoyTime(d.boyTime);
          if (d.boyPlace) setBoyPlace(d.boyPlace);
          if (d.girlName) setGirlName(d.girlName);
          if (d.girlDob) setGirlDob(d.girlDob);
          if (d.girlTime) setGirlTime(d.girlTime);
          if (d.girlPlace) setGirlPlace(d.girlPlace);
          if (d.worry && isMatchingWorryId(d.worry)) setWorry(d.worry);
          sessionStorage.removeItem("matching_form_data");
        } catch (e) {
          console.error("Error restoring data", e);
        }
      }
      const savedWorry = sessionStorage.getItem("matching_worry");
      if (savedWorry && isMatchingWorryId(savedWorry)) setWorry(savedWorry);
    }
    // Free-count badge on load (server is the source of truth — same
    // pattern as Palmistry / Face Reading). Before this, freeLeft was
    // only set from a POST response, so the "Free 2/2" badge and the
    // paywall box never showed until after the first generation.
    fetch("/api/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const left = (data as any)?.user?.freeLeft?.matching;
        if (typeof left === "number" || left === "unlimited") setFreeLeft(left);
      })
      .catch(() => {});
  }, []);

  // Worry badle to turant save karo — reload/login par bhi na khoye
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (worry) sessionStorage.setItem("matching_worry", worry);
    else sessionStorage.removeItem("matching_worry");
  }, [worry]);

  const t = (key: string) => getUIText(lang, key);
  const hook = matchingHook(lang);
  const faq = matchingFaq(lang);
  const kLang = resolveKundliLang(lang);
  const doshaLabel = (k: string) => (DOSHA_LABEL[lang] || DOSHA_LABEL.en)[k] || k;

  const pageClass = isDark ? "bg-[#0A0F19] text-slate-100" : "bg-[#FEF8EF] text-slate-900";
  const cardClass = isDark ? "border-slate-800 bg-[#151d2c] shadow-lg" : "border-orange-100 bg-white shadow-md";
  const inputClass = isDark ? "w-full rounded-xl border border-slate-700 bg-[#0A0F19] p-3 text-[14px] focus:border-[#ff6b00] focus:outline-none text-white" : "w-full rounded-xl border border-gray-300 bg-white p-3 text-[14px] focus:border-[#ff6b00] focus:outline-none text-gray-900";

  // Helper function to get Lat/Lon from Place — first our own /api/places
  // (Nominatim + Open-Meteo + pincode, so small towns/villages resolve),
  // then direct Open-Meteo as a last resort.
  const getCoordinates = async (place: string) => {
    const term = place.split(",")[0].trim();
    try {
      const res = await fetch("/api/places?q=" + encodeURIComponent(term));
      const data = await res.json();
      if (Array.isArray(data?.results) && data.results.length > 0) {
        const first = data.results[0];
        return { lat: first.lat, lon: first.lon, tz: first.tz };
      }
    } catch {
      // fall through to Open-Meteo below
    }
    try {
      const res = await fetch("https://geocoding-api.open-meteo.com/v1/search?count=1&format=json&name=" + encodeURIComponent(term));
      const data = await res.json();
      if (data.results && data.results.length > 0) {
        return { lat: data.results[0].latitude, lon: data.results[0].longitude, tz: data.results[0].timezone };
      }
      return null;
    } catch {
      return null;
    }
  };

  // Coordinates: pehle dropdown se chuna hua geo (manual entry me lat/lon
  // null hote hain — tab geo ko ignore karo, warna null coords save hote),
  // phir local fallback list (Delhi/Mumbai bina network ke), aakhir me
  // live /api/places (Nominatim + Open-Meteo).
  const resolveCoords = async (place: string, geo: any) => {
    if (geo && geo.lat != null && geo.lon != null) return { lat: geo.lat, lon: geo.lon, tz: geo.tz };
    const local = findIndianCity(place);
    if (local) return { lat: local.lat, lon: local.lng, tz: local.timeZone };
    return getCoordinates(place);
  };

  const saveFormData = () => {
    const formData = {
      boyName, boyDob, boyTime, boyPlace,
      girlName, girlDob, girlTime, girlPlace,
      worry,
    };
    sessionStorage.setItem("matching_form_data", JSON.stringify(formData));
  };

  const goLogin = () => {
    saveFormData();
    router.push(`/login?redirect=/${lang}/matching`);
  };

  // Limit over (freeLeft === 0): save the form first, then wallet —
  // the user comes back to a filled form, not an empty one.
  const goWallet = () => {
    saveFormData();
    router.push("/wallet?reason=matching_limit");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Manual validation — khaali form par on-page error, browser popup nahi.
    // (Pehle required attribute par browser rokta tha, koi on-page message nahi tha.)
    if (!boyName.trim() || !boyDob || !boyTime || !boyPlace.trim() ||
        !girlName.trim() || !girlDob || !girlTime || !girlPlace.trim()) {
      setError(emptyFormError(lang));
      return;
    }

    // Guest: pehle se bata diya gaya tha (login warning upar) — ab login par bhejo, form save karke.
    if (isGuest) {
      goLogin();
      return;
    }

    // SANNI rule (2026-12-03): Submit par pehle WALLET check karo
    // (fresh /api/me) — free 0 + balance charge se kam ho, tabhi Wallet;
    // balance hai to seedha API call. /api/me fail ho to bhi aage badho —
    // server 402 se faisla karega, button kabhi dead nahi hoga.
    if (freeLeft === 0) {
      const canProceed = await walletAllowsPaidUse("matching");
      if (!canProceed) {
        goWallet();
        return;
      }
    }

    setLoading(true);
    setError("");

    try {
      // Step 1: Get Coordinates for both places
      const boyCoords = await resolveCoords(boyPlace, boyGeo);
      const girlCoords = await resolveCoords(girlPlace, girlGeo);

      if (!boyCoords || !girlCoords) {
        throw new Error(placeNotFoundError(lang));
      }

      // Step 2: Call API
      const res = await fetch("/api/matching", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language: lang,
          boy: { name: boyName, dob: boyDob, time: boyTime, lat: boyCoords.lat, lon: boyCoords.lon, tz: boyCoords.tz },
          girl: { name: girlName, dob: girlDob, time: girlTime, lat: girlCoords.lat, lon: girlCoords.lon, tz: girlCoords.tz }
        }),
      });

      const data = await res.json().catch(() => null);

      // 🔥 FIX 3: 401 Error par login par bhejo (Data ke saath)
      if (res.status === 401) {
        goLogin();
        return;
      }

      // 🔥 FIX 4: 402 Error (Wallet Empty) par recharge page par bhejo
      // Form is saved first (see goWallet), so nothing is lost.
      if (res.status === 402 || data?.code === "INSUFFICIENT_BALANCE") {
        goWallet();
        return;
      }

      if (!res.ok) {
        throw new Error(data?.error || "Matching failed. Please check details.");
      }

      setResult(data);
      if (typeof data?.freeLeft === "number" || data?.freeLeft === "unlimited") setFreeLeft(data.freeLeft);

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setResult(null);
    setBoyName(""); setBoyDob(""); setBoyTime(""); setBoyPlace(""); setBoyGeo(null);
    setGirlName(""); setGirlDob(""); setGirlTime(""); setGirlPlace(""); setGirlGeo(null);
  };

  // Matching → Chat handoff (lib/chat-context.ts): worry FIRST, phir 36-gun
  // score, 8 koota scores, dosha notes aur dono ki details Gita ji ki chat me
  // editable draft ke roop me jaati hain, user ki bhasha me. Never auto-sent.
  const handleChatNow = () => {
    if (!result) return;
    const labelKey = MATCH_LABEL_KEY[displayLabel];
    const summaryText = buildChatSummary(
      "matching",
      {
        boyName,
        girlName,
        boyDob,
        girlDob,
        worry: worry ? worryLabel(worry, lang) : undefined,
        totalScore: displayScore,
        label: labelKey ? t(labelKey) : result.label,
        doshaNotes: result.messages?.doshaNotes,
        details: Array.isArray(result.details)
          ? result.details.map((d: any) => ({
              name: displayKoota(d?.name, kLang),
              score: d?.score,
              max: d?.max,
            }))
          : [],
        boyRashi: displayRashi(result.boy?.rashi, kLang),
        boyNakshatra: displayNakshatra(result.boy?.nakshatra, kLang),
        girlRashi: displayRashi(result.girl?.rashi, kLang),
        girlNakshatra: displayNakshatra(result.girl?.nakshatra, kLang),
      },
      lang,
    );
    if (summaryText) saveChatContext("matching", summaryText, lang);
    router.push(chatRouteForTool("matching"));
  };

  // Result helpers — order: reassurance → score → GOOD → CARE → dosha → 1 step → chat
  const details = Array.isArray(result?.details) ? result.details : [];
  // Score guard (SANNI, 2026-12-05): the number in the circle must ALWAYS
  // show — never a bare "/ 36". If the API ever sends no usable score,
  // rebuild it from the 8 koota scores (they always add up to /36).
  const displayScore: number = (() => {
    if (typeof result?.totalScore === "number" && Number.isFinite(result.totalScore))
      return Math.min(36, Math.max(0, result.totalScore));
    const sum = details.reduce((a: number, d: any) => a + (Number(d?.score) || 0), 0);
    return Math.min(36, Math.max(0, sum));
  })();
  // Label guard: if the API label is ever missing, derive it from the
  // score with the same bands the API uses — the band word must never
  // disappear either.
  const displayLabel: string = result?.label || (
    displayScore >= 32 ? "excellent"
      : displayScore >= 25 ? "very-good"
        : displayScore >= 18 ? "good"
          : displayScore >= 12 ? "average"
            : "needs-improvement"
  );
  const weakestKoota: string | null = (() => {
    let w: any = null;
    for (const d of details) {
      if (!d || typeof d.score !== "number" || typeof d.max !== "number" || d.max === 0) continue;
      if (!w || d.score / d.max < w.score / w.max) w = d;
    }
    return w && w.score < w.max ? w.name : null;
  })();
  const goodPoints: string[] =
    Array.isArray(result?.messages?.strengths) && result.messages.strengths.length > 0
      ? result.messages.strengths
      : [...details]
          .sort((a: any, b: any) => b.score / b.max - a.score / a.max)
          .filter((d: any) => d.score > 0)
          .slice(0, 3)
          .map((d: any) => `${displayKoota(d.name, kLang)} — ${kootaPlain(d.name, lang)}`);
  const carePoints: string[] =
    Array.isArray(result?.messages?.attentionAreas) && result.messages.attentionAreas.length > 0
      ? result.messages.attentionAreas
      : [...details]
          .sort((a: any, b: any) => a.score / a.max - b.score / b.max)
          .filter((d: any) => d.score < d.max)
          .slice(0, 2)
          .map((d: any) => `${displayKoota(d.name, kLang)} — ${kootaPlain(d.name, lang)}`);
  const doshaRows = result?.doshas
    ? ["manglik", "nadi", "bhakoot"].map((k) => ({ key: k, ...result.doshas[k] }))
    : [];

  const handleDownloadPdf = async () => {
    const el = resultRef.current;
    if (!el) return;
    try {
      const html2pdf = (await import("html2pdf.js")).default;
      await html2pdf()
        .set({
          margin: 10,
          filename: `GitaTalk-Kundli-Milan-${boyName || "boy"}-${girlName || "girl"}.pdf`,
          image: { type: "jpeg", quality: 0.95 },
          html2canvas: { scale: 2 },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        })
        .from(el)
        .save();
    } catch {
      window.print();
    }
  };

  return (
    <main id="matching-page-root" className={`min-h-[100dvh] w-full pb-36 ${pageClass} font-sans`}>
      {/* Full-screen width, homepage jaisi — pehle max-w-4xl narrow tha. */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 pt-4 space-y-5">

        {/* TOP NAV — sirf woh links jo live site par kaam karte hain.
            /{lang}, /{lang}/kundli, /{lang}/panchang locale routes hain;
            /daily aur /chat middleware MAIN_ROUTES hain. /en/settings jaisi
            404 links yahan nahi hain. */}
        <nav className={`flex flex-wrap items-center gap-1 rounded-2xl border p-2 text-[13px] font-bold no-print ${cardClass}`}>
          <Link href={`/${lang}`} className="rounded-xl px-3 py-2 hover:bg-[#ff6b00]/10 text-[#ff6b00]">{t("navHome")}</Link>
          <span className={isDark ? "text-slate-600" : "text-gray-300"}>|</span>
          <Link href={`/${lang}/kundli`} className="rounded-xl px-3 py-2 hover:bg-[#ff6b00]/10">{t("navKundli")}</Link>
          <span className={isDark ? "text-slate-600" : "text-gray-300"}>|</span>
          <Link href={`/${lang}/panchang`} className="rounded-xl px-3 py-2 hover:bg-[#ff6b00]/10">{t("navPanchang")}</Link>
          <span className={isDark ? "text-slate-600" : "text-gray-300"}>|</span>
          <Link href={`/${lang}/daily`} className="rounded-xl px-3 py-2 hover:bg-[#ff6b00]/10">{t("navRashifal")}</Link>
          <span className={isDark ? "text-slate-600" : "text-gray-300"}>|</span>
          <Link href={`/${lang}/chat`} className="rounded-xl px-3 py-2 hover:bg-[#ff6b00]/10">{t("navChat")}</Link>
        </nav>

        {/* HEADER — look unchanged */}
        <header className={`flex items-center gap-3 rounded-2xl border p-4 no-print ${cardClass}`}>
          <Link href={`/${lang}`} className={`rounded-xl p-2.5 ${isDark ? "bg-[#0A0F19] text-slate-300" : "bg-orange-50 text-[#ff6b00]"}`}>
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-[17px] sm:text-[20px] font-black uppercase tracking-tight text-[#ff6b00]">{t("title")}</h1>
            <p className={`text-[11px] font-bold ${isDark ? "text-slate-400" : "text-gray-500"}`}>{t("subtitle")}</p>
          </div>
        </header>

        {/* HOOK — form screen par upar; result par reassurance iski jagah leti hai */}
        {!result && (
          <section className={`rounded-2xl border p-5 sm:p-6 ${cardClass}`}>
            <h2 className="text-[17px] sm:text-[20px] font-black leading-snug">{hook.title}</h2>
            <p className={`mt-2 text-[13.5px] font-medium ${isDark ? "text-slate-300" : "text-gray-700"}`}>{hook.sub}</p>
            <p className={`mt-3 flex items-start gap-2 text-[12.5px] font-bold ${isDark ? "text-emerald-400" : "text-emerald-600"}`}>
              <Sparkles size={15} className="mt-0.5 shrink-0" /> {hook.trust}
            </p>
          </section>
        )}

        {/* FORM */}
        {!result ? (
          <form noValidate onSubmit={handleSubmit} className={`space-y-6 rounded-[1.5rem] border p-6 sm:p-8 ${cardClass}`}>
            {/* WORRY PICKER — birth details se PEHLE */}
            <div>
              <p className="text-[14px] font-black mb-3">{worryQuestion(lang)}</p>
              <div className="flex flex-wrap gap-2">
                {WORRY_IDS.map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setWorry(worry === id ? null : id)}
                    className={`rounded-full border px-4 py-2.5 text-[13px] font-bold transition-all ${
                      worry === id
                        ? "border-[#ff6b00] bg-[#ff6b00] text-white shadow-lg"
                        : isDark
                          ? "border-slate-600 bg-transparent text-slate-200 hover:border-[#ff6b00]"
                          : "border-gray-300 bg-white text-gray-800 hover:border-[#ff6b00]"
                    }`}
                  >
                    {worryLabel(id, lang)}
                  </button>
                ))}
              </div>
              <p className={`mt-2 text-[11.5px] font-medium ${isDark ? "text-slate-400" : "text-gray-500"}`}>{t("worryOptional")}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* BOY DETAILS */}
              <div className={`space-y-4 p-4 rounded-xl border ${isDark ? "border-slate-700 bg-slate-800/20" : "border-orange-100 bg-orange-50/30"}`}>
                <h3 className="text-[14px] font-black text-[#ff6b00] uppercase tracking-wider">{t("boy")}</h3>
                <div className="space-y-3">
                  <input value={boyName} onChange={e => setBoyName(e.target.value)} className={inputClass} placeholder={t("name")} />
                  <input type="date" value={boyDob} onChange={e => setBoyDob(e.target.value)} className={inputClass} />
                  <input type="time" value={boyTime} onChange={e => setBoyTime(e.target.value)} className={inputClass} />
                  <CitySearchInput value={boyPlace} onChange={(v: string) => { setBoyPlace(v); setBoyGeo(null); }} onSelect={(g: any) => setBoyGeo(g)} placeholder={t("place")} className={inputClass} />
                </div>
              </div>

              {/* GIRL DETAILS */}
              <div className={`space-y-4 p-4 rounded-xl border ${isDark ? "border-slate-700 bg-slate-800/20" : "border-pink-100 bg-pink-50/30"}`}>
                <h3 className="text-[14px] font-black text-pink-500 uppercase tracking-wider">{t("girl")}</h3>
                <div className="space-y-3">
                  <input value={girlName} onChange={e => setGirlName(e.target.value)} className={inputClass} placeholder={t("name")} />
                  <input type="date" value={girlDob} onChange={e => setGirlDob(e.target.value)} className={inputClass} />
                  <input type="time" value={girlTime} onChange={e => setGirlTime(e.target.value)} className={inputClass} />
                  <CitySearchInput value={girlPlace} onChange={(v: string) => { setGirlPlace(v); setGirlGeo(null); }} onSelect={(g: any) => setGirlGeo(g)} placeholder={t("place")} className={inputClass} />
                </div>
              </div>

            </div>

            {error && <p className="text-red-500 text-[13px] font-bold text-center bg-red-500/10 p-3 rounded-lg">{error}</p>}

            {/* LOGIN WARNING — submit se PEHLE, warm advance warning.
                Login rule and price unchanged: 2 free, 3rd onwards paid (wallet). */}
            {isGuest && (
              <div className={`rounded-xl border p-4 space-y-2 ${isDark ? "border-amber-500/40 bg-amber-500/10" : "border-amber-300 bg-amber-50"}`}>
                <p className="text-[14px] font-black text-amber-600">{t("loginTitle")}</p>
                <p className={`text-[13px] font-medium ${isDark ? "text-slate-200" : "text-gray-700"}`}>{loginWarning(lang)}</p>
                <p className="text-[12px] font-bold text-amber-600">{t("loginMethods")}</p>
                <button type="button" onClick={goLogin} className="rounded-xl bg-[#ff6b00] px-4 py-2.5 text-[13px] font-black text-white hover:bg-[#e65c00]">
                  {t("loginCta")}
                </button>
              </div>
            )}

            {/* Paywall: 2 free matchings per user, 3rd onwards paid (wallet). */}
            {freeLeft !== null && freeLeft !== 0 && (
              <p className="text-center text-[13px] font-bold text-emerald-500">
                {freeLeft === "unlimited" ? "Premium: Unlimited" : `Free ${freeLeft}/2`}
              </p>
            )}
            {/* Paywall box — sirf tabhi dikhao jab free 0 AUR wallet
                balance bhi charge se kam ho (balance hai to ye box nahi —
                user seedha Match kar sakta hai). */}
            {needsWalletRedirect(freeLeft, me?.user?.walletBalancePaise, "matching", me?.user?.premiumUntil) && (
              <div className={`rounded-xl border p-4 text-center space-y-2 ${isDark ? "border-[#ff6b00]/40 bg-[#ff6b00]/10" : "border-orange-200 bg-orange-50"}`}>
                <p className="text-[14px] font-black text-[#ff6b00]">{paywallCopy("matching", lang).title}</p>
                <p className={`text-[13px] font-medium ${isDark ? "text-slate-300" : "text-gray-700"}`}>{paywallCopy("matching", lang).sub}</p>
                <ul className={`text-left text-[13px] font-medium space-y-1 ${isDark ? "text-slate-300" : "text-gray-700"}`}>
                  {paywallCopy("matching", lang).whatYouGet.map((item) => (
                    <li key={item}>✓ {item}</li>
                  ))}
                </ul>
                <p className="text-[12px] font-bold text-emerald-500">{paywallCopy("matching", lang).trust}</p>
                <button type="button" onClick={goWallet} className="w-full rounded-xl bg-[#ff6b00] px-4 py-3 text-[14px] font-black text-white hover:bg-[#e65c00] transition-colors">
                  {t("goWallet")}
                </button>
              </div>
            )}

            <button type="submit" disabled={loading} className="w-full bg-[#ff6b00] hover:bg-[#e65c00] text-white font-black text-[16px] uppercase tracking-wider py-4 rounded-xl shadow-lg transition-all flex justify-center items-center gap-2">
              {loading ? <><Loader2 className="animate-spin" size={20} /> {t("loading")}</> : <><Heart size={20} /> {t("matchBtn")}</>}
            </button>
          </form>
        ) : (
          /* RESULT SCREEN — order: reassurance → score → GOOD → CARE → dosha
             (cancellation FIRST) → ONE next step → chat button → below fold:
             8-koota table, Download PDF, Do again. */
          <div ref={resultRef} id="matching-result" className="space-y-5">
            <div className={`p-6 sm:p-8 rounded-[1.5rem] border text-center animate-in fade-in slide-in-from-bottom-4 ${cardClass}`}>
              <h2 className="text-xl font-black text-[#ff6b00] mb-4">{t("resultTitle")}</h2>

              {/* (1) One-line reassurance */}
              <p className={`text-[14.5px] font-bold leading-relaxed mb-6 ${isDark ? "text-slate-200" : "text-gray-800"}`}>
                {reassuranceForScore(displayScore, lang)}
              </p>

              {/* (2) Score big + words */}
              <div className="flex flex-col items-center justify-center mb-6">
                <div className="w-32 h-32 rounded-full border-4 border-[#ff6b00] flex items-center justify-center flex-col mb-4 shadow-[0_0_20px_rgba(255,107,0,0.3)]">
                  {/* Circle number — SANNI, 2026-12-05, 22:13 screenshot:
                      number DOM me tha (PDF me "28" dikha) par screen par
                      GAYAB tha. Wajah: `dark:text-white` — Tailwind v4 me
                      `dark:` OS ke prefers-color-scheme se chalta hai, app
                      ke `theme` (isDark) se nahi. Raat ko phone dark mode
                      me tha par app theme light thi, to number safed
                      (white-on-white) ho gaya aur "/ 36" (jo `dark:` use
                      nahi karta) dikhta raha. Isiliye number ka rang bhi
                      baaki screen ki tarah isDark se lo — `dark:` yahan
                      kabhi mat lagao. */}
                  <span className={`text-4xl font-black ${isDark ? "text-white" : "text-slate-800"}`}>{displayScore}</span>
                  <span className="text-[12px] font-bold text-gray-500 uppercase tracking-widest">/ 36</span>
                </div>
                <p className="text-xl font-black text-green-500 uppercase tracking-wide">
                  {t(MATCH_LABEL_KEY[displayLabel])}
                </p>
                <p className={`mt-1 text-[12.5px] font-bold ${isDark ? "text-slate-400" : "text-gray-500"}`}>{scoreNote(lang)}</p>
                {result.boy?.rashi && result.girl?.rashi && (
                  <p className={`mt-3 text-[13px] font-medium ${isDark ? "text-slate-300" : "text-gray-700"}`}>
                    {boyName || t("boy")}: {displayRashi(result.boy.rashi, kLang)}{result.boy.nakshatra ? `, ${displayNakshatra(result.boy.nakshatra, kLang)}` : ""}
                    {"  •  "}
                    {girlName || t("girl")}: {displayRashi(result.girl.rashi, kLang)}{result.girl.nakshatra ? `, ${displayNakshatra(result.girl.nakshatra, kLang)}` : ""}
                  </p>
                )}
                {worry && (
                  <p className={`mt-2 inline-block rounded-full px-3 py-1 text-[12px] font-bold ${isDark ? "bg-[#ff6b00]/15 text-orange-300" : "bg-orange-100 text-[#ff6b00]"}`}>
                    {worryLabel(worry, lang)}
                  </p>
                )}
              </div>

              {/* (3) What is GOOD — pehle */}
              {goodPoints.length > 0 && (
                <div className="text-left mb-5">
                  <h3 className="text-[14px] font-black text-emerald-500 uppercase tracking-wider mb-2">{t("goodTitle")}</h3>
                  <ul className="space-y-2">
                    {goodPoints.map((s: string, i: number) => (
                      <li key={i} className={`text-[13.5px] p-3 rounded-xl border ${isDark ? "bg-emerald-500/10 border-emerald-500/30 text-slate-200" : "bg-emerald-50 border-emerald-100 text-gray-700"}`}>
                        ✓ {s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* (4) What needs CARE — narmi se, "dhyaan dene wali baat" */}
              {carePoints.length > 0 && (
                <div className="text-left mb-5">
                  <h3 className="text-[14px] font-black text-amber-500 uppercase tracking-wider mb-2">{t("careTitle")}</h3>
                  <ul className="space-y-2">
                    {carePoints.map((s: string, i: number) => (
                      <li key={i} className={`text-[13.5px] p-3 rounded-xl border ${isDark ? "bg-amber-500/10 border-amber-500/30 text-slate-200" : "bg-amber-50 border-amber-100 text-gray-700"}`}>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* (5) Dosha — cancellation FIRST, phir present, phir absent */}
              {doshaRows.length > 0 && (
                <div className="text-left mb-5">
                  <h3 className="text-[14px] font-black uppercase tracking-wider mb-2">{t("doshaTitle")}</h3>
                  <ul className="space-y-2">
                    {doshaRows.map((d: any) => {
                      const cancelled = d.present && d.cancelled;
                      const present = d.present && !d.cancelled;
                      return (
                        <li key={d.key} className={`text-[13.5px] p-3 rounded-xl border ${isDark ? "bg-slate-800/50 border-slate-700 text-slate-300" : "bg-orange-50 border-orange-100 text-gray-700"}`}>
                          <span className="font-black">{doshaLabel(d.key)}: </span>
                          <span className={`font-bold ${cancelled ? "text-emerald-500" : present ? "text-amber-500" : "text-slate-400"}`}>
                            {cancelled ? `✓ ${t("cancelledBadge")}` : present ? t("presentBadge") : t("noDoshaBadge")}
                          </span>
                          {d.reason ? <span> — {d.reason}</span> : null}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {/* (6) Only ONE clear next step */}
              <div className={`text-left mb-6 rounded-xl border p-4 ${isDark ? "border-[#ff6b00]/40 bg-[#ff6b00]/10" : "border-orange-200 bg-orange-50"}`}>
                <h3 className="text-[14px] font-black text-[#ff6b00] uppercase tracking-wider mb-1">{t("nextStepTitle")}</h3>
                <p className={`text-[13.5px] font-medium ${isDark ? "text-slate-200" : "text-gray-800"}`}>
                  {nextStepFor(worry, weakestKoota, lang)}
                </p>
              </div>

              {/* (7) Talk to astrologer + Do again */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button onClick={handleChatNow} className="flex-1 bg-gradient-to-r from-[#FF6B00] to-[#FF8A00] hover:opacity-90 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2">
                  <MessageCircle size={18} /> {t("chatCTA")}
                </button>
                <button onClick={resetForm} className="flex-1 bg-[#FFF8EB] hover:bg-[#FFEDD5] border border-[#FED7AA] text-[#9A3412] font-bold py-4 rounded-xl transition-all">
                  {t("doAgain")}
                </button>
              </div>
            </div>

            {/* (8) Below fold: full 8-koota table + Download PDF */}
            <div className={`p-6 sm:p-8 rounded-[1.5rem] border ${cardClass}`}>
              <h3 className="text-[15px] font-black text-[#ff6b00] uppercase tracking-wider mb-4">{t("kootaTitle")}</h3>
              <ul className="space-y-2 mb-6">
                {details.map((d: any, i: number) => (
                  <li key={i} className={`flex items-start justify-between gap-3 rounded-xl border p-3 text-[13.5px] ${isDark ? "border-slate-700 bg-slate-800/40" : "border-orange-100 bg-orange-50/50"}`}>
                    <span className="font-bold">
                      {displayKoota(d?.name, kLang)}
                      <span className={`block text-[12px] font-medium ${isDark ? "text-slate-400" : "text-gray-500"}`}>{kootaPlain(d?.name, lang)}</span>
                    </span>
                    <span className="font-black whitespace-nowrap">{d?.score}/{d?.max}</span>
                  </li>
                ))}
              </ul>
              <button onClick={handleDownloadPdf} className="w-full bg-[#FFF8EB] hover:bg-[#FFEDD5] border border-[#FED7AA] text-[#9A3412] font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2">
                <Download size={18} /> {t("downloadPdf")}
              </button>
            </div>

            {/* PDF branding — #matching-result ke ANDAR, isliye html2pdf
                PDF aur window.print() dono me aata hai (print CSS sirf
                #matching-result dikhata hai). Screen par halki line. */}
            <p className="text-center text-xs text-gray-500 pt-2">
              {matchingPdfCredit(lang)}
            </p>
          </div>
        )}

        {/* SEO INTRO + (FAQ ya Kundli/Chat link) — ALWAYS render, form ho ya result.
            (Pehle yeh sirf dead app/matching/page.tsx me tha, aur {!result}
            ke andar hone se result aate hi gayab ho jata tha.) */}
        <section className={`rounded-2xl border p-5 sm:p-6 ${cardClass}`}>
          <h2 className="text-[16px] sm:text-[18px] font-black mb-2">{faq.introTitle}</h2>
          <p className={`text-[13.5px] leading-relaxed ${isDark ? "text-slate-300" : "text-gray-700"}`}>{faq.introBody}</p>
        </section>

        {/* hi/en/hinglish me neeche ToolGuideSection ka guide + FAQ
            (FAQPage schema ke saath) pehle se hai — yahan wahi FAQ dohra
            tha. Un 3 bhashaon me yahan sirf Kundli + Chat link; baaki
            7 bhashaon me guide nahi hai, isliye wahan ye FAQ bacha hai. */}
        {lang === "hi" || lang === "en" || lang === "hinglish" ? (
          <section className={`rounded-2xl border p-5 sm:p-6 ${cardClass}`}>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] font-bold">
              <Link href={`/${lang}/kundli`} className="text-[#C2410C] hover:underline">
                {lang === "hi" ? "अपनी कुंडली बनाएं" : lang === "hinglish" ? "Apni kundli banayein" : "Make your kundli"}
              </Link>
              <Link href={`/${lang}/chat`} className="text-[#C2410C] hover:underline">
                {t("chatCTA")}
              </Link>
            </div>
          </section>
        ) : (
          <section className={`rounded-2xl border p-5 sm:p-6 ${cardClass}`}>
            <h2 className="text-[16px] sm:text-[18px] font-black mb-4">{faq.faqTitle}</h2>
            <div className="space-y-4">
              {faq.faqs.map((f, i) => (
                <div key={i}>
                  <p className="text-[14px] font-black">{f.q}</p>
                  <p className={`mt-1 text-[13.5px] leading-relaxed ${isDark ? "text-slate-300" : "text-gray-700"}`}>{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <p className={`text-center text-[12px] ${isDark ? "text-slate-400" : "text-gray-500"}`}>{faq.disclaimer}</p>
      </div>
    </main>
  );
}
