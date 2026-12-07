// app/reviews/page.tsx
// Reviews page (SANNI 2026-12-05): REAL user reviews only — rating (stars)
// + apna anubhav, per tool (Kundli / Chat / Matching / Palmistry /
// Face Reading / Daily / Panchang / Remedies).
//
// Honesty rules for this page:
//   - NO fake reviews, NO seed/sample data, NO generated pool. Before the
//     first approved review the list is EMPTY on purpose, with an honest
//     empty state ("pehla review aap likhein").
//   - Only APPROVED reviews from /api/user-reviews are shown (POST is
//     login-gated, one review per user per tool, AUTO-APPROVED on submit —
//     no moderation wait, SANNI 2026-12-05).
//   - This page does NOT touch the old persona reviews on astrologer
//     profiles (/api/reviews) — those are ALSO real-DB-rows-only now
//     (issue #10: generated 1250-review pool deleted, 2026-12-06).
//   - No pricing, no wallet, no AutoPay, no per-minute talk anywhere.
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Star, MessageSquare, ShieldCheck, LogIn } from "lucide-react";
import { useApp } from "../Providers";
import SiteHeader from "../../components/SiteHeader";
import SiteBottomNav from "../../components/SiteBottomNav";
import LanguageChooser from "../../components/LanguageChooser";

const TOOLS = [
  "kundli",
  "chat",
  "matching",
  "palmistry",
  "face-reading",
  "daily",
  "panchang",
  "remedies",
] as const;

type LangKey = "hi" | "hinglish" | "en" | "te" | "ta" | "kn" | "bn" | "mr" | "gu" | "ml";

const TOOL_LABEL: Record<LangKey, Record<string, string>> = {
  hi: { all: "सभी", kundli: "कुंडली", chat: "चैट", matching: "मिलान", palmistry: "हस्तरेखा", "face-reading": "चेहरा पढ़ना", daily: "दैनिक राशिफल", panchang: "पंचांग", remedies: "उपाय" },
  hinglish: { all: "Sabhi", kundli: "Kundli", chat: "Chat", matching: "Matching", palmistry: "Palmistry", "face-reading": "Face Reading", daily: "Daily Rashifal", panchang: "Panchang", remedies: "Remedies" },
  en: { all: "All", kundli: "Kundli", chat: "Chat", matching: "Matching", palmistry: "Palmistry", "face-reading": "Face Reading", daily: "Daily Rashifal", panchang: "Panchang", remedies: "Remedies" },
  te: { all: "అన్నీ", kundli: "జాతకం", chat: "చాట్", matching: "పొంతన", palmistry: "హస్తసాముద్రికం", "face-reading": "ముఖ పఠనం", daily: "దినఫలం", panchang: "పంచాంగం", remedies: "పరిహారాలు" },
  ta: { all: "அனைத்தும்", kundli: "ஜாதகம்", chat: "அரட்டை", matching: "பொருத்தம்", palmistry: "கைரேகை", "face-reading": "முக வாசிப்பு", daily: "தின பலன்", panchang: "பஞ்சாங்கம்", remedies: "பரிகாரங்கள்" },
  kn: { all: "ಎಲ್ಲಾ", kundli: "ಕುಂಡಲಿ", chat: "ಚಾಟ್", matching: "ಹೊಂದಾಣಿಕೆ", palmistry: "ಹಸ್ತಸಾಮುದ್ರಿಕ", "face-reading": "ಮುಖ ಓದು", daily: "ದಿನ ಭವಿಷ್ಯ", panchang: "ಪಂಚಾಂಗ", remedies: "ಪರಿಹಾರಗಳು" },
  bn: { all: "সব", kundli: "কুণ্ডলী", chat: "চ্যাট", matching: "মিলন", palmistry: "হস্তরেখা", "face-reading": "মুখ পড়া", daily: "দৈনিক রাশিফল", panchang: "পঞ্জিকা", remedies: "প্রতিকার" },
  mr: { all: "सर्व", kundli: "कुंडली", chat: "चॅट", matching: "मिलन", palmistry: "हस्तरेखा", "face-reading": "चेहरा वाचन", daily: "दैनिक राशिफळ", panchang: "पंचांग", remedies: "उपाय" },
  gu: { all: "બધા", kundli: "કુંડળી", chat: "ચેટ", matching: "મિલન", palmistry: "હસ્તરેખા", "face-reading": "ચહેરો વાંચન", daily: "દૈનિક રાશિફળ", panchang: "પંચાંગ", remedies: "ઉપાય" },
  ml: { all: "എല്ലാം", kundli: "ജാതകം", chat: "ചാറ്റ്", matching: "പൊരുത്തം", palmistry: "ഹസ്തരേഖ", "face-reading": "മുഖവായന", daily: "ദിനഫലം", panchang: "പഞ്ചാംഗം", remedies: "പരിഹാരങ്ങൾ" },
};

const TEXT: Record<LangKey, Record<string, string>> = {
  hi: {
    title: "यूज़र रिव्यू", subtitle: "लोगों को GitaTalk कैसा लगा — उनकी अपनी ज़ुबानी। यहाँ सिर्फ असली यूज़र्स के रिव्यू दिखते हैं।",
    writeTitle: "अपना अनुभव शेयर करें", yourName: "आपका नाम", namePh: "जैसे — राहुल शर्मा",
    whichTool: "कौन सा टूल इस्तेमाल किया?", yourRating: "आपकी रेटिंग", yourExp: "आपका अनुभव",
    expPh: "अपना अनुभव लिखें — क्या अच्छा लगा, क्या बेहतर हो सकता है? (कम से कम 10 अक्षर)",
    submit: "रिव्यू भेजें", sending: "भेजा जा रहा है...", sent: "धन्यवाद! आपका रिव्यू अब सबको दिख रहा है।",
    loginTitle: "रिव्यू लिखने के लिए लॉगिन करें", loginSub: "सिर्फ लॉगिन किए हुए यूज़र रिव्यू लिख सकते हैं — ताकि हर रिव्यू असली हो।",
    loginBtn: "लॉगिन करें", empty: "अभी तक कोई रिव्यू नहीं है — पहला रिव्यू आप लिखें।",
    moderation: "आपका रिव्यू भेजते ही सबको दिखता है।", onePerTool: "एक टूल पर एक यूज़र का एक ही रिव्यू रहता है — दोबारा भेजने पर वही रिव्यू अपडेट होता है।",
    reviews: "रिव्यू", loadError: "रिव्यू लोड नहीं हो पाए। कृपया पेज रीफ़्रेश करें।",
  },
  hinglish: {
    title: "User Reviews", subtitle: "Logon ko GitaTalk kaisa laga — unki apni zubaani. Yahan sirf asli users ke reviews dikhte hain.",
    writeTitle: "Apna Anubhav Share Karein", yourName: "Aapka Naam", namePh: "Jaise — Rahul Sharma",
    whichTool: "Kaun sa tool use kiya?", yourRating: "Aapki Rating", yourExp: "Aapka Anubhav",
    expPh: "Apna anubhav likhein — kya achha laga, kya behtar ho sakta hai? (Kam se kam 10 akshar)",
    submit: "Review Bhejein", sending: "Bheja ja raha hai...", sent: "Dhanyawad! Aapka review ab sabko dikh raha hai.",
    loginTitle: "Review likhne ke liye login karein", loginSub: "Sirf login kiye hue users review likh sakte hain — taaki har review asli ho.",
    loginBtn: "Login Karein", empty: "Abhi tak koi review nahi hai — pehla review aap likhein.",
    moderation: "Aapka review bhejte hi sabko dikhta hai.", onePerTool: "Ek tool par ek user ka ek hi review rehta hai — dobara bhejne par wahi review update hota hai.",
    reviews: "Reviews", loadError: "Reviews load nahi ho paye. Kripya page refresh karein.",
  },
  en: {
    title: "User Reviews", subtitle: "What people felt about GitaTalk — in their own words. Only genuine user reviews appear here.",
    writeTitle: "Share Your Experience", yourName: "Your Name", namePh: "e.g. Rahul Sharma",
    whichTool: "Which tool did you use?", yourRating: "Your Rating", yourExp: "Your Experience",
    expPh: "Write your experience — what you liked, what could be better? (At least 10 characters)",
    submit: "Submit Review", sending: "Sending...", sent: "Thank you! Your review is now visible to everyone.",
    loginTitle: "Login to write a review", loginSub: "Only logged-in users can write a review — so every review is genuine.",
    loginBtn: "Login", empty: "No reviews yet — be the first to write one.",
    moderation: "Your review appears for everyone as soon as you send it.", onePerTool: "One user has one review per tool — submitting again updates the same review.",
    reviews: "Reviews", loadError: "Reviews could not be loaded. Please refresh the page.",
  },
  te: {
    title: "వినియోగదారు సమీక్షలు", subtitle: "GitaTalk గురించి ప్రజలు ఏమనుకున్నారో — వారి మాటల్లోనే. ఇక్కడ నిజమైన సమీక్షలు మాత్రమే కనిపిస్తాయి.",
    writeTitle: "మీ అనుభవాన్ని పంచుకోండి", yourName: "మీ పేరు", namePh: "ఉదా — రాహుల్ శర్మ",
    whichTool: "ఏ సాధనం వాడారు?", yourRating: "మీ రేటింగ్", yourExp: "మీ అనుభవం",
    expPh: "మీ అనుభవాన్ని రాయండి — ఏది నచ్చింది, ఏది మెరుగుపడాలి? (కనీసం 10 అక్షరాలు)",
    submit: "సమీక్ష పంపండి", sending: "పంపుతోంది...", sent: "ధన్యవాదాలు! మీ సమీక్ష ఇప్పుడు అందరికీ కనిపిస్తోంది.",
    loginTitle: "సమీక్ష రాయడానికి లాగిన్ చేయండి", loginSub: "లాగిన్ చేసిన వినియోగదారులు మాత్రమే సమీక్ష రాయగలరు — ప్రతి సమీక్ష నిజమైనదిగా ఉండటానికి.",
    loginBtn: "లాగిన్", empty: "ఇంకా సమీక్షలు లేవు — మొదటి సమీక్ష మీరే రాయండి.",
    moderation: "మీ సమీక్ష పంపిన వెంటనే అందరికీ కనిపిస్తుంది.", onePerTool: "ఒక సాధనంపై ఒక వినియోగదారునికి ఒకే సమీక్ష ఉంటుంది — మళ్లీ పంపితే అదే సమీక్ష నవీకరించబడుతుంది.",
    reviews: "సమీక్షలు", loadError: "సమీక్షలు లోడ్ కాలేదు. దయచేసి పేజీని రిఫ్రెష్ చేయండి.",
  },
  ta: {
    title: "பயனர் மதிப்புரைகள்", subtitle: "GitaTalk பற்றி மக்கள் என்ன நினைத்தார்கள் — அவர்கள் வார்த்தைகளில். உண்மையான மதிப்புரைகள் மட்டுமே இங்கு தோன்றும்.",
    writeTitle: "உங்கள் அனுபவத்தைப் பகிருங்கள்", yourName: "உங்கள் பெயர்", namePh: "எ.கா — ராகுல் ஷர்மா",
    whichTool: "எந்த கருவியைப் பயன்படுத்தினீர்கள்?", yourRating: "உங்கள் மதிப்பீடு", yourExp: "உங்கள் அனுபவம்",
    expPh: "உங்கள் அனுபவத்தை எழுதுங்கள் — என்ன பிடித்தது, எது மேம்படலாம்? (குறைந்தது 10 எழுத்துகள்)",
    submit: "மதிப்புரையை அனுப்புக", sending: "அனுப்பப்படுகிறது...", sent: "நன்றி! உங்கள் மதிப்புரை இப்போது அனைவருக்கும் தெரிகிறது.",
    loginTitle: "மதிப்புரை எழுத உள்நுழைக", loginSub: "உள்நுழைந்த பயனர்கள் மட்டுமே மதிப்புரை எழுத முடியும் — ஒவ்வொரு மதிப்புரையும் உண்மையானதாக இருக்க.",
    loginBtn: "உள்நுழைக", empty: "இன்னும் மதிப்புரைகள் இல்லை — முதல் மதிப்புரையை நீங்கள் எழுதுங்கள்.",
    moderation: "உங்கள் மதிப்புரை அனுப்பிய உடனே அனைவருக்கும் தெரியும்.", onePerTool: "ஒரு கருவிக்கு ஒரு பயனருக்கு ஒரே மதிப்புரை — மீண்டும் அனுப்பினால் அதே மதிப்புரை புதுப்பிக்கப்படும்.",
    reviews: "மதிப்புரைகள்", loadError: "மதிப்புரைகளை ஏற்ற முடியவில்லை. பக்கத்தைப் புதுப்பிக்கவும்.",
  },
  kn: {
    title: "ಬಳಕೆದಾರರ ವಿಮರ್ಶೆಗಳು", subtitle: "GitaTalk ಬಗ್ಗೆ ಜನರು ಏನು ಭಾವಿಸಿದರು — ಅವರ ಮಾತುಗಳಲ್ಲಿಯೇ. ಇಲ್ಲಿ ನಿಜವಾದ ವಿಮರ್ಶೆಗಳು ಮಾತ್ರ ಕಾಣಿಸುತ್ತವೆ.",
    writeTitle: "ನಿಮ್ಮ ಅನುಭವವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ", yourName: "ನಿಮ್ಮ ಹೆಸರು", namePh: "ಉದಾ — ರಾಹುಲ್ ಶರ್ಮಾ",
    whichTool: "ಯಾವ ಸಾಧನವನ್ನು ಬಳಸಿದ್ದೀರಿ?", yourRating: "ನಿಮ್ಮ ರೇಟಿಂಗ್", yourExp: "ನಿಮ್ಮ ಅನುಭವ",
    expPh: "ನಿಮ್ಮ ಅನುಭವವನ್ನು ಬರೆಯಿರಿ — ಏನು ಇಷ್ಟವಾಯಿತು, ಏನು ಸುಧಾರಿಸಬಹುದು? (ಕನಿಷ್ಠ 10 ಅಕ್ಷರಗಳು)",
    submit: "ವಿಮರ್ಶೆ ಕಳುಹಿಸಿ", sending: "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...", sent: "ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ವಿಮರ್ಶೆ ಈಗ ಎಲ್ಲರಿಗೂ ಕಾಣುತ್ತಿದೆ.",
    loginTitle: "ವಿಮರ್ಶೆ ಬರೆಯಲು ಲಾಗಿನ್ ಮಾಡಿ", loginSub: "ಲಾಗಿನ್ ಮಾಡಿದ ಬಳಕೆದಾರರು ಮಾತ್ರ ವಿಮರ್ಶೆ ಬರೆಯಬಹುದು — ಪ್ರತಿ ವಿಮರ್ಶೆಯೂ ನಿಜವಾಗಿರಲು.",
    loginBtn: "ಲಾಗಿನ್", empty: "ಇನ್ನೂ ಯಾವುದೇ ವಿಮರ್ಶೆಗಳಿಲ್ಲ — ಮೊದಲ ವಿಮರ್ಶೆಯನ್ನು ನೀವೇ ಬರೆಯಿರಿ.",
    moderation: "ನಿಮ್ಮ ವಿಮರ್ಶೆ ಕಳುಹಿಸಿದ ಕೂಡಲೇ ಎಲ್ಲರಿಗೂ ಕಾಣಿಸುತ್ತದೆ.", onePerTool: "ಒಂದು ಸಾಧನಕ್ಕೆ ಒಬ್ಬ ಬಳಕೆದಾರರಿಗೆ ಒಂದೇ ವಿಮರ್ಶೆ — ಮತ್ತೆ ಕಳುಹಿಸಿದರೆ ಅದೇ ವಿಮರ್ಶೆ ನವೀಕರಿಸಲ್ಪಡುತ್ತದೆ.",
    reviews: "ವಿಮರ್ಶೆಗಳು", loadError: "ವಿಮರ್ಶೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಪುಟವನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಿ.",
  },
  bn: {
    title: "ব্যবহারকারীর রিভিউ", subtitle: "GitaTalk সম্পর্কে মানুষ কী ভাবল — তাদের নিজের কথায়। এখানে শুধু আসল রিভিউই দেখা যায়।",
    writeTitle: "আপনার অভিজ্ঞতা শেয়ার করুন", yourName: "আপনার নাম", namePh: "যেমন — রাহুল শর্মা",
    whichTool: "কোন টুল ব্যবহার করেছেন?", yourRating: "আপনার রেটিং", yourExp: "আপনার অভিজ্ঞতা",
    expPh: "আপনার অভিজ্ঞতা লিখুন — কী ভালো লেগেছে, কী আরও ভালো হতে পারে? (কমপক্ষে ১০ অক্ষর)",
    submit: "রিভিউ পাঠান", sending: "পাঠানো হচ্ছে...", sent: "ধন্যবাদ! আপনার রিভিউ এখন সবাই দেখতে পাচ্ছে।",
    loginTitle: "রিভিউ লিখতে লগইন করুন", loginSub: "শুধু লগইন করা ব্যবহারকারীরাই রিভিউ লিখতে পারেন — যাতে প্রতিটি রিভিউ আসল হয়।",
    loginBtn: "লগইন", empty: "এখনও কোনও রিভিউ নেই — প্রথম রিভিউটি আপনিই লিখুন।",
    moderation: "আপনার রিভিউ পাঠানোর সঙ্গে সঙ্গেই সবাই দেখতে পায়।", onePerTool: "একটি টুলে একজন ব্যবহারকারীর একটি রিভিউই থাকে — আবার পাঠালে সেই রিভিউটিই আপডেট হয়।",
    reviews: "রিভিউ", loadError: "রিভিউ লোড করা যায়নি। অনুগ্রহ করে পেজ রিফ্রেশ করুন।",
  },
  mr: {
    title: "वापरकर्ता अभिप्राय", subtitle: "लोकांना GitaTalk कसे वाटले — त्यांच्याच शब्दांत. इथे फक्त खरे अभिप्राय दिसतात.",
    writeTitle: "तुमचा अनुभव शेअर करा", yourName: "तुमचे नाव", namePh: "उदा — राहुल शर्मा",
    whichTool: "कोणते टूल वापरले?", yourRating: "तुमचे रेटिंग", yourExp: "तुमचा अनुभव",
    expPh: "तुमचा अनुभव लिहा — काय आवडले, काय सुधारू शकते? (किमान 10 अक्षरे)",
    submit: "अभिप्राय पाठवा", sending: "पाठवत आहे...", sent: "धन्यवाद! तुमचा अभिप्राय आता सर्वांना दिसत आहे.",
    loginTitle: "अभिप्राय लिहिण्यासाठी लॉगिन करा", loginSub: "फक्त लॉगिन केलेले वापरकर्तेच अभिप्राय लिहू शकतात — जेणेकरून प्रत्येक अभिप्राय खरा असेल.",
    loginBtn: "लॉगिन", empty: "अजून कोणताही अभिप्राय नाही — पहिला अभिप्राय तुम्हीच लिहा.",
    moderation: "तुमचा अभिप्राय पाठवताच सर्वांना दिसतो.", onePerTool: "एका टूलवर एका वापरकर्त्याचा एकच अभिप्राय असतो — पुन्हा पाठवल्यास तोच अभिप्राय अपडेट होतो.",
    reviews: "अभिप्राय", loadError: "अभिप्राय लोड होऊ शकले नाहीत. कृपया पेज रिफ्रेश करा.",
  },
  gu: {
    title: "વપરાશકર્તા સમીક્ષાઓ", subtitle: "લોકોને GitaTalk કેવું લાગ્યું — તેમના જ શબ્દોમાં. અહીં માત્ર સાચી સમીક્ષાઓ જ દેખાય છે.",
    writeTitle: "તમારો અનુભવ શેર કરો", yourName: "તમારું નામ", namePh: "જેમ કે — રાહુલ શર્મા",
    whichTool: "કયું ટૂલ વાપર્યું?", yourRating: "તમારું રેટિંગ", yourExp: "તમારો અનુભવ",
    expPh: "તમારો અનુભવ લખો — શું ગમ્યું, શું સુધરી શકે? (ઓછામાં ઓછા 10 અક્ષરો)",
    submit: "સમીક્ષા મોકલો", sending: "મોકલાઈ રહ્યું છે...", sent: "આભાર! તમારી સમીક્ષા હવે બધાને દેખાય છે.",
    loginTitle: "સમીક્ષા લખવા માટે લોગિન કરો", loginSub: "માત્ર લોગિન કરેલા વપરાશકર્તાઓ જ સમીક્ષા લખી શકે છે — જેથી દરેક સમીક્ષા સાચી હોય.",
    loginBtn: "લોગિન", empty: "હજુ કોઈ સમીક્ષા નથી — પહેલી સમીક્ષા તમે લખો.",
    moderation: "તમારી સમીક્ષા મોકલતાં જ બધાને દેખાય છે.", onePerTool: "એક ટૂલ પર એક વપરાશકર્તાની એક જ સમીક્ષા રહે છે — ફરી મોકલવાથી એ જ સમીક્ષા અપડેટ થાય છે.",
    reviews: "સમીક્ષાઓ", loadError: "સમીક્ષાઓ લોડ થઈ શકી નથી. કૃપા કરીને પેજ રિફ્રેશ કરો.",
  },
  ml: {
    title: "ഉപയോക്തൃ അവലോകനങ്ങൾ", subtitle: "GitaTalk-നെക്കുറിച്ച് ആളുകൾക്ക് എന്ത് തോന്നി — അവരുടെ വാക്കുകളിൽ. യഥാർത്ഥ അവലോകനങ്ങൾ മാത്രമേ ഇവിടെ കാണിക്കൂ.",
    writeTitle: "നിങ്ങളുടെ അനുഭവം പങ്കുവെക്കൂ", yourName: "നിങ്ങളുടെ പേര്", namePh: "ഉദാ — രാഹുൽ ശർമ്മ",
    whichTool: "ഏത് ഉപകരണമാണ് ഉപയോഗിച്ചത്?", yourRating: "നിങ്ങളുടെ റേറ്റിംഗ്", yourExp: "നിങ്ങളുടെ അനുഭവം",
    expPh: "നിങ്ങളുടെ അനുഭവം എഴുതൂ — എന്താണ് ഇഷ്ടപ്പെട്ടത്, എന്ത് മെച്ചപ്പെടാം? (കുറഞ്ഞത് 10 അക്ഷരങ്ങൾ)",
    submit: "അവലോകനം അയക്കൂ", sending: "അയക്കുന്നു...", sent: "നന്ദി! നിങ്ങളുടെ അവലോകനം ഇപ്പോൾ എല്ലാവർക്കും കാണാം.",
    loginTitle: "അവലോകനം എഴുതാൻ ലോഗിൻ ചെയ്യൂ", loginSub: "ലോഗിൻ ചെയ്ത ഉപയോക്താക്കൾക്ക് മാത്രമേ അവലോകനം എഴുതാനാകൂ — ഓരോ അവലോകനവും യഥാർത്ഥമാകാൻ.",
    loginBtn: "ലോഗിൻ", empty: "ഇതുവരെ അവലോകനങ്ങളില്ല — ആദ്യ അവലോകനം നിങ്ങൾ എഴുതൂ.",
    moderation: "നിങ്ങളുടെ അവലോകനം അയച്ച ഉടൻ എല്ലാവർക്കും കാണാം.", onePerTool: "ഒരു ഉപകരണത്തിൽ ഒരു ഉപയോക്താവിന് ഒരു അവലോകനം മാത്രം — വീണ്ടും അയച്ചാൽ അതേ അവലോകനം അപ്‌ഡേറ്റ് ആകും.",
    reviews: "അവലോകനങ്ങൾ", loadError: "അവലോകനങ്ങൾ ലോഡ് ചെയ്യാനായില്ല. ദയവായി പേജ് റിഫ്രെഷ് ചെയ്യൂ.",
  },
};

type PublicReview = {
  id: string;
  tool: string;
  displayName: string;
  stars: number;
  comment: string;
  createdAt: string;
};

function Stars({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${value} / 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={size}
          className={n <= value ? "fill-[#ff8a00] text-[#ff8a00]" : "text-slate-300"}
        />
      ))}
    </span>
  );
}

export default function ReviewsPage() {
  const { lang, me, theme } = useApp();
  const safeLang: LangKey = (TEXT[lang as LangKey] ? lang : "en") as LangKey;
  const t = (key: string) => TEXT[safeLang][key] ?? TEXT.en[key] ?? key;
  const toolLabel = (tool: string) => TOOL_LABEL[safeLang][tool] ?? TOOL_LABEL.en[tool] ?? tool;
  const isDark = theme === "dark";
  const isLoggedIn = !!me?.user && !me.user.isGuest;

  const [filter, setFilter] = useState("all");
  const [reviews, setReviews] = useState<PublicReview[]>([]);
  const [average, setAverage] = useState<number | null>(null);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  const [tool, setTool] = useState<string>("kundli");
  const [stars, setStars] = useState(5);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState("");
  const [sent, setSent] = useState(false);

  // ?tool=kundli jaisa link (result ke neeche wale prompt se) tool preselect karta hai.
  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search).get("tool");
      if (q && (TOOLS as readonly string[]).includes(q)) {
        setTool(q);
        setFilter(q);
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (me?.user?.name && !name) setName(me.user.name);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [me]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError(false);
    fetch(`/api/user-reviews?tool=${filter}&limit=20`, { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (cancelled) return;
        if (!d?.success) throw new Error("load failed");
        setReviews(d.reviews || []);
        setAverage(d.metrics?.averageRating ?? null);
        setTotal(d.metrics?.totalReviewsCount ?? 0);
      })
      .catch(() => {
        if (!cancelled) setLoadError(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [filter]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    if (comment.trim().length < 10) {
      setFormError(t("expPh"));
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/user-reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tool, stars, comment: comment.trim(), displayName: name.trim() }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.error || t("loadError"));
      setSent(true);
      setComment("");
    } catch (err: unknown) {
      setFormError(err instanceof Error ? err.message : t("loadError"));
    } finally {
      setBusy(false);
    }
  };

  const pageClass = isDark ? "bg-[#0B0F19] text-slate-100" : "bg-[#FEF8EF] text-slate-900";
  const cardClass = isDark ? "border-slate-800 bg-[#151E2E]" : "border-orange-100 bg-white";
  const inputClass = `w-full rounded-xl border px-4 py-3 text-sm outline-none ${isDark ? "border-slate-700 bg-slate-800 text-white focus:border-orange-500" : "border-gray-200 bg-gray-50 text-slate-900 focus:border-orange-400"}`;
  const muted = isDark ? "text-slate-400" : "text-gray-500";

  return (
    <div className={`min-h-screen ${pageClass}`}>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-4 pb-28 pt-6">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black">{t("title")}</h1>
            <p className={`mt-1 text-sm leading-relaxed ${muted}`}>{t("subtitle")}</p>
          </div>
          <LanguageChooser />
        </div>

        {/* Summary — average sirf tab dikhta hai jab kam se kam ek approved review ho */}
        <div className={`mb-5 rounded-2xl border p-4 ${cardClass}`}>
          {loading ? (
            <p className={`text-sm ${muted}`}>…</p>
          ) : total > 0 && average !== null ? (
            <div className="flex items-center gap-3">
              <span className="text-3xl font-black">{average.toFixed(1)}</span>
              <div>
                <Stars value={Math.round(average)} />
                <p className={`text-xs ${muted}`}>
                  {total} {t("reviews")}
                </p>
              </div>
            </div>
          ) : (
            <p className={`flex items-start gap-2 text-sm ${muted}`}>
              <MessageSquare className="mt-0.5 h-4 w-4 shrink-0" />
              {t("empty")}
            </p>
          )}
          <p className={`mt-3 flex items-start gap-1.5 text-xs ${muted}`}>
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
            {t("moderation")} {t("onePerTool")}
          </p>
        </div>

        {/* Write a review — login-gated */}
        <section className={`mb-6 rounded-2xl border p-5 ${cardClass}`}>
          <h2 className="text-base font-bold">{t("writeTitle")}</h2>
          {!isLoggedIn ? (
            <div className="mt-3 rounded-xl border border-orange-200 bg-orange-50 p-4 text-center dark:border-orange-500/30 dark:bg-orange-500/10">
              <p className="text-sm font-semibold">{t("loginTitle")}</p>
              <p className={`mt-1 text-xs ${muted}`}>{t("loginSub")}</p>
              <Link
                href="/login"
                className="mt-3 inline-flex items-center gap-2 rounded-xl bg-[#ff6b00] px-5 py-2.5 text-sm font-bold text-white"
              >
                <LogIn className="h-4 w-4" />
                {t("loginBtn")}
              </Link>
            </div>
          ) : sent ? (
            <p className="mt-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm font-semibold text-emerald-600">
              {t("sent")}
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-bold">{t("whichTool")}</label>
                <select value={tool} onChange={(e) => setTool(e.target.value)} className={inputClass}>
                  {TOOLS.map((x) => (
                    <option key={x} value={x}>
                      {toolLabel(x)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold">{t("yourRating")}</label>
                <div className="flex gap-1" role="radiogroup" aria-label={t("yourRating")}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setStars(n)}
                      aria-label={`${n} star`}
                      className="p-1"
                    >
                      <Star
                        size={28}
                        className={n <= stars ? "fill-[#ff8a00] text-[#ff8a00]" : "text-slate-300"}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold">{t("yourName")}</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t("namePh")}
                  maxLength={50}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold">{t("yourExp")}</label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={t("expPh")}
                  rows={4}
                  maxLength={500}
                  className={inputClass}
                />
                <p className={`mt-1 text-right text-xs ${muted}`}>{comment.length}/500</p>
              </div>
              {formError && <p className="text-sm font-semibold text-red-500">{formError}</p>}
              <button
                type="submit"
                disabled={busy}
                className="w-full rounded-xl bg-[#ff6b00] py-3 text-sm font-bold text-white disabled:opacity-60"
              >
                {busy ? t("sending") : t("submit")}
              </button>
            </form>
          )}
        </section>

        {/* Filter chips */}
        <div className="mb-4 flex flex-wrap gap-2">
          {["all", ...TOOLS].map((x) => (
            <button
              key={x}
              type="button"
              onClick={() => setFilter(x)}
              className={`rounded-full border px-3 py-1.5 text-xs font-bold ${
                filter === x
                  ? "border-[#ff6b00] bg-[#ff6b00] text-white"
                  : isDark
                    ? "border-slate-700 bg-slate-800 text-slate-200"
                    : "border-orange-200 bg-white text-slate-700"
              }`}
            >
              {x === "all" ? toolLabel("all") : toolLabel(x)}
            </button>
          ))}
        </div>

        {/* Review list — sirf approved, asli reviews */}
        {loadError ? (
          <p className={`rounded-2xl border p-4 text-sm ${cardClass}`}>{t("loadError")}</p>
        ) : loading ? (
          <p className={`text-sm ${muted}`}>…</p>
        ) : reviews.length === 0 ? (
          <p className={`rounded-2xl border p-4 text-sm ${cardClass}`}>{t("empty")}</p>
        ) : (
          <div className="space-y-3">
            {reviews.map((r) => (
              <article key={r.id} className={`rounded-2xl border p-4 ${cardClass}`}>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold">{r.displayName}</p>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                      isDark ? "bg-slate-800 text-slate-300" : "bg-orange-50 text-orange-600"
                    }`}
                  >
                    {toolLabel(r.tool)}
                  </span>
                </div>
                <div className="mt-1.5">
                  <Stars value={r.stars} />
                </div>
                <p className="mt-2 text-sm leading-relaxed">{r.comment}</p>
                <p className={`mt-2 text-xs ${muted}`}>
                  {new Date(r.createdAt).toLocaleDateString()}
                </p>
              </article>
            ))}
          </div>
        )}
      </main>
      <SiteBottomNav />
    </div>
  );
}
