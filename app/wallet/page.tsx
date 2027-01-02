// app/wallet/page.tsx
"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import { ArrowLeft, Wallet as WalletIcon, Zap, ShieldCheck, CheckCircle2, ChevronRight, ChevronDown, ChevronUp, Gift, MessageCircle, Loader2, Clock, History } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useApp } from "../Providers";
import SiteHeader from "../../components/SiteHeader";
import SiteBottomNav from "../../components/SiteBottomNav";
import PremiumAutoPayCard from "../../components/PremiumAutoPayCard";
import { trackEvent } from "@/lib/analytics";

declare global {
  interface Window { Razorpay: any; }
}

// 🔥 10 Language Translation Helper
const getUIText = (lang: string, key: string) => {
  const ui: Record<string, Record<string, string>> = {
    hi: { title: "मेरा वॉलेट", total: "कुल बैलेंस", secured: "सुरक्षित", choose: "रिचार्ज चुनें", bonus: "10% एक्स्ट्रा बोनस", noBonus: "कोई बोनस नहीं", totalDakshina: "कुल रिचार्ज", pay: "₹X रिचार्ज करें", processing: "प्रोसेस हो रहा है...", verifying: "पेमेंट वेरिफाई हो रहा है...", recovering: "पेमेंट रिकवर हो रहा है...", success: "रिचार्ज सफल! बैलेंस अपडेट हो गया है।", failMsg: "पेमेंट वेरिफाई नहीं हो पाया। कृपया 1 मिनट बाद रिफ्रेश करें, पैसा सुरक्षित है।", securePay: "100% सुरक्षित भुगतान • UPI / कार्ड", sticky: "ज्योतिषी • 24x7 उपलब्ध", stickySub: "अभी बात करें — पहली चैट FREE", chat: "चैट", history: "लेन-देन इतिहास", showHistory: "लेन-देन इतिहास देखें", hideHistory: "इतिहास छिपाएँ", noHistory: "अभी कोई लेन-देन नहीं है। आपका रिचार्ज और कटौती यहाँ दिखेगी।", loginHistory: "लेन-देन इतिहास देखने के लिए लॉगिन करें।", login: "लॉगिन करें", balanceAfter: "बैलेंस", recharge: "रिचार्ज", kundli: "कुंडली", matching: "कुंडली मिलान", palmistry: "हस्तरेखा", faceReading: "चेहरा वाचन", freeLeftTitle: "मुफ्त जनरेशन बाकी — हर टूल पर 2 फ्री", bonusOn51: "₹51+ पर 10% बोनस", limitTitle: "आपकी 2 फ्री {tool} पूरी हो गईं", limitSub: "आगे बढ़ने के लिए रिचार्ज करें — रिचार्ज होते ही आप वापस उसी टूल पर पहुँच जाएँगे।", backToTool: "{tool} पर वापस जाएँ", returnTitle: "रिचार्ज हो गया! अब {tool} पर वापस चलते हैं", returnNow: "अभी {tool} पर जाएँ", returningIn: "{s} सेकंड में अपने आप वापस ले जाया जाएगा…", dakshinaTitle: "🙏 Guru Dakshina", dakshinaSub: "Kaam ban gaya? Shraddha se dakshina dein.", dakshinaCustom: "अपनी राशि लिखें (₹)", dakshinaInvalid: "कृपया ₹1 से ₹1,00,000 के बीच की राशि लिखें।", autoTitle: "🔁 Auto Recharge", autoSub: "Balance ₹2 से कम होते ही अपने आप रिचार्ज — बार-बार रिचार्ज करना याद नहीं रखना पड़ेगा।", autoOff: "अभी बंद है (default)। सिर्फ वॉलेट रिचार्ज के लिए ON कर सकते हैं।", autoOn: "ON है — बैलेंस ₹2 से कम होते ही ₹{amt} का रिचार्ज होगा।", autoAmount: "हर बार कितना रिचार्ज हो", autoCap: "महीने में ज़्यादा से ज़्यादा ₹500 ही कटेगा — इससे ज़्यादा कभी नहीं।", autoRbi: "RBI नियम: पहले OTP से आपकी permission, हर debit से 24 घंटे पहले notice, और 1 tap में बंद।", autoMandatePending: "Mandate pending — OTP से permission अभी बाकी है। Permission के बिना एक रुपया भी नहीं कटेगा।", autoAuthorize: "OTP/PIN से permission दें — पहला ₹{amt} recharge भी होगा", autoActive: "Mandate active hai — balance ₹2 se kam hote hi 24 ghante notice ke baad recharge hoga।", autoTurnOn: "Auto Recharge ON करें", autoTurnOff: "Auto Recharge बंद करें (1 tap)", autoSaved: "Setting save हो गई।", autoLogin: "Auto Recharge के लिए लॉगिन करें।", autoNotReady: "Setting अभी save नहीं हो रही — थोड़ी देर बाद try करें।", autoDakshinaNote: "गुरु दक्षिणा पर auto-pay कभी नहीं लगता — वो हमेशा आप खुद, अपनी मर्ज़ी से देते हैं।", dakshina: "गुरु दक्षिणा (दान)", dakshinaWarn: "Ye daan hai, recharge nahi.", dakshinaNoBonus: "इस पर कोई बोनस नहीं मिलेगा — ये शुद्ध दान है।", dakshinaRefund: "Refund automatic नहीं है — गलत amount भरने पर support से संपर्क करें।", dakshinaDonate: "₹X दान दें", dakshinaChooseFirst: "पहले amount चुनें — ₹500 / ₹1000 / ₹2000 या अपनी राशि लिखें", dakshinaConfirmTitle: "₹X दान confirm करें?", dakshinaConfirmBody: "ये ₹X शुद्ध DAAN है — इससे आपके वॉलेट में बैलेंस नहीं मिलेगा, कोई बोनस नहीं मिलेगा, और refund automatic नहीं है। आगे बढ़ना है?", dakshinaConfirmYes: "हाँ, ₹X दान देना है", dakshinaCancel: "रद्द करें", dakshinaReceiptTitle: "🙏 धन्यवाद! आपकी दक्षिणा मिल गई।", dakshinaReceiptNote: "ये दान है — आपके वॉलेट बैलेंस में कुछ नहीं जुड़ा।", dakshinaPaymentId: "Payment ID", dakshinaDismiss: "बंद करें", dakshinaFailMsg: "दक्षिणा verify नहीं हो पाई। पैसा सुरक्षित है — 1 मिनट बाद refresh करें या support से संपर्क करें।" },
    hinglish: { title: "My Wallet", total: "Total Balance", secured: "Secured", choose: "Choose Recharge", bonus: "10% Extra Bonus", noBonus: "No Bonus", totalDakshina: "Total Recharge", pay: "Recharge ₹X", processing: "Processing...", verifying: "Verifying payment...", recovering: "Recovering payment...", success: "Recharge successful! Balance updated.", failMsg: "Payment verify failed. Please refresh after 1 min, money is safe.", securePay: "100% Secure Payments • UPI / Card", sticky: "Astrologer • 24x7 Available", stickySub: "Talk Now — First Chat FREE", chat: "Chat", history: "Transaction History", showHistory: "Show transaction history", hideHistory: "Hide transaction history", noHistory: "No transactions yet. Your recharges and deductions will show here.", loginHistory: "Login to see your transaction history.", login: "Login", balanceAfter: "Balance", recharge: "Recharge", kundli: "Kundli", matching: "Kundli Matching", palmistry: "Palmistry", faceReading: "Face Reading", freeLeftTitle: "Free Generations Left — 2 free per tool", bonusOn51: "10% bonus on ₹51+", limitTitle: "Aapki 2 free {tool} poori ho gayi", limitSub: "Aage badhne ke liye recharge karein — recharge hote hi aap wapas usi tool par pahunch jayenge.", backToTool: "{tool} par wapas jayein", returnTitle: "Recharge ho gaya! Ab {tool} par wapas chalte hain", returnNow: "Abhi {tool} par jayein", returningIn: "{s} second mein apne aap wapas le jaya jayega…", dakshinaTitle: "🙏 Guru Dakshina", dakshinaSub: "Kaam ban gaya? Shraddha se dakshina dein.", dakshinaCustom: "Apni amount likhein (₹)", dakshinaInvalid: "Kripya ₹1 se ₹1,00,000 ke beech ki amount likhein.", autoTitle: "🔁 Auto Recharge", autoSub: "Balance ₹2 se kam hote hi apne aap recharge — baar-baar recharge karna yaad nahi rakhna padega.", autoOff: "Abhi band hai (default). Sirf wallet recharge ke liye ON kar sakte hain.", autoOn: "ON hai — balance ₹2 se kam hote hi ₹{amt} ka recharge hoga.", autoAmount: "Har baar kitna recharge ho", autoCap: "Mahine me zyada se zyada ₹500 hi katega — isse zyada kabhi nahi.", autoRbi: "RBI niyam: pehle OTP se aapki permission, har debit se 24 ghante pehle notice, aur 1 tap me band.", autoMandatePending: "Mandate pending — OTP se permission abhi baaki hai. Permission ke bina ek rupaya bhi nahi katega.", autoAuthorize: "OTP/PIN se permission dein — pehla ₹{amt} recharge bhi hoga", autoActive: "Mandate active hai — balance ₹2 se kam hote hi 24 ghante notice ke baad recharge hoga.", autoTurnOn: "Auto Recharge ON karein", autoTurnOff: "Auto Recharge band karein (1 tap)", autoSaved: "Setting save ho gayi.", autoLogin: "Auto Recharge ke liye login karein.", autoNotReady: "Setting abhi save nahi ho rahi — thodi der baad try karein.", autoDakshinaNote: "Guru Dakshina par auto-pay kabhi nahi lagta — wo hamesha aap khud, apni marzi se dete hain.", dakshina: "Guru Dakshina (Donation)", dakshinaWarn: "Ye daan hai, recharge nahi.", dakshinaNoBonus: "Is par koi bonus nahi milega — ye shuddh daan hai.", dakshinaRefund: "Refund automatic nahi hai — galat amount bharne par support se sampark karein.", dakshinaDonate: "Donate ₹X", dakshinaChooseFirst: "Pehle amount chunein — ₹500 / ₹1000 / ₹2000 ya apni amount likhein", dakshinaConfirmTitle: "Confirm donating ₹X?", dakshinaConfirmBody: "Ye ₹X shuddh DONATION hai — isse aapke wallet me balance NAHI milega, koi bonus NAHI milega, aur refund automatic NAHI hai. Aage badhna hai?", dakshinaConfirmYes: "Haan, ₹X daan dena hai", dakshinaCancel: "Cancel karein", dakshinaReceiptTitle: "🙏 Dhanyavaad! Aapki Dakshina mil gayi.", dakshinaReceiptNote: "Ye daan hai — aapke wallet balance me kuch nahi juda.", dakshinaPaymentId: "Payment ID", dakshinaDismiss: "Band karein", dakshinaFailMsg: "Dakshina verify nahi ho payi. Paisa surakshit hai — 1 minute baad refresh karein ya support se sampark karein." },
    en: { title: "My Wallet", total: "Total Balance", secured: "Secured", choose: "Choose Recharge", bonus: "10% Extra Bonus", noBonus: "No Bonus", totalDakshina: "Total Recharge", pay: "Recharge ₹X", processing: "Processing...", verifying: "Verifying payment...", recovering: "Recovering payment...", success: "Recharge successful! Balance updated.", failMsg: "Payment verify failed. Please refresh after 1 min, money is safe.", securePay: "100% Secure Payments • UPI / Card", sticky: "Astrologer • 24x7 Available", stickySub: "Talk Now — First Chat FREE", chat: "Chat", history: "Transaction History", showHistory: "Show transaction history", hideHistory: "Hide transaction history", noHistory: "No transactions yet. Your recharges and deductions will show here.", loginHistory: "Login to see your transaction history.", login: "Login", balanceAfter: "Balance", recharge: "Recharge", kundli: "Kundli", matching: "Kundli Matching", palmistry: "Palmistry", faceReading: "Face Reading", freeLeftTitle: "Free Generations Left — 2 free per tool", bonusOn51: "10% bonus on ₹51+", limitTitle: "Your 2 free {tool} are done", limitSub: "Recharge to continue — right after recharge we will take you back to the same tool.", backToTool: "Back to {tool}", returnTitle: "Recharge done! Taking you back to {tool}", returnNow: "Go to {tool} now", returningIn: "Taking you back automatically in {s} seconds…", dakshinaTitle: "🙏 Guru Dakshina", dakshinaSub: "Kaam ban gaya? Shraddha se dakshina dein.", dakshinaCustom: "Enter your amount (₹)", dakshinaInvalid: "Please enter an amount between ₹1 and ₹1,00,000.", autoTitle: "🔁 Auto Recharge", autoSub: "Auto-recharge when balance falls below ₹2 — no need to remember to recharge.", autoOff: "Currently off (default). You can turn it on for wallet recharge only.", autoOn: "On — when balance falls below ₹2, a ₹{amt} recharge will happen.", autoAmount: "Recharge amount each time", autoCap: "Maximum ₹500 per month — never more than that.", autoRbi: "RBI rules: OTP permission first, 24-hour notice before every debit, and 1-tap cancel.", autoMandatePending: "Mandate pending — OTP permission is still needed. Not a single rupee will be deducted without it.", autoAuthorize: "Give OTP/PIN permission — first ₹{amt} recharge included", autoActive: "Mandate active — recharge happens after 24-hour notice when balance falls below ₹2.", autoTurnOn: "Turn on Auto Recharge", autoTurnOff: "Turn off Auto Recharge (1 tap)", autoSaved: "Setting saved.", autoLogin: "Login to use Auto Recharge.", autoNotReady: "Setting could not be saved right now — please try again later.", autoDakshinaNote: "Auto-pay never applies to Guru Dakshina — that is always given by you, manually, whenever you wish.", dakshina: "Guru Dakshina (Donation)", dakshinaWarn: "Ye daan hai, recharge nahi.", dakshinaNoBonus: "No bonus on this — it is a pure donation.", dakshinaRefund: "No automatic refund — if you enter a wrong amount, please contact support.", dakshinaDonate: "Donate ₹X", dakshinaChooseFirst: "Choose an amount first — ₹500 / ₹1000 / ₹2000 or enter your own", dakshinaConfirmTitle: "Confirm donating ₹X?", dakshinaConfirmBody: "This ₹X is a pure DONATION — you will NOT get wallet balance from it, NO bonus, and NO automatic refund. Continue?", dakshinaConfirmYes: "Yes, donate ₹X", dakshinaCancel: "Cancel", dakshinaReceiptTitle: "🙏 Thank you! Your Dakshina has been received.", dakshinaReceiptNote: "This is a donation — nothing was added to your wallet balance.", dakshinaPaymentId: "Payment ID", dakshinaDismiss: "Dismiss", dakshinaFailMsg: "Dakshina could not be verified. Your money is safe — refresh after 1 minute or contact support." },
    te: { title: "నా వాలెట్", total: "మొత్తం నిల్వ", secured: "సురక్షితం", choose: "రీఛార్జ్ ఎంచుకోండి", bonus: "10% అదనపు బోనస్", noBonus: "బోనస్ లేదు", totalDakshina: "మొత్తం రీఛార్జ్", pay: "₹X రీఛార్జ్ చేయండి", processing: "ప్రాసెస్ అవుతోంది...", verifying: "చెల్లింపు ధృవీకరిస్తోంది...", recovering: "చెల్లింపు రికవరీ అవుతోంది...", success: "రీఛార్జ్ విజయవంతం! బ్యాలెన్స్ అప్‌డేట్ అయింది.", failMsg: "చెల్లింపు ధృవీకరణ విఫలమైంది. దయచేసి 1 నిమిషం తర్వాత రిఫ్రెష్ చేయండి, డబ్బు సురక్షితం.", securePay: "100% సురక్షిత చెల్లింపులు • UPI / కార్డ్", sticky: "జ్యోతిష్యుడు • 24x7 అందుబాటులో", stickySub: "ఇప్పుడే మాట్లాడండి — మొదటి చాట్ ఉచితం", chat: "చాట్" },
    ta: { title: "எனது பணப்பை", total: "மொத்த இருப்பு", secured: "பாதுகாப்பானது", choose: "ரீசார்ஜ் தேர்ந்தெடுக்கவும்", bonus: "10% கூடுதல் போனஸ்", noBonus: "போனஸ் இல்லை", totalDakshina: "மொத்த ரீசார்ஜ்", pay: "₹X ரீசார்ஜ் செய்யுங்கள்", processing: "செயலாக்கப்படுகிறது...", verifying: "பணம் சரிபார்க்கப்படுகிறது...", recovering: "பணம் மீட்டெடுக்கப்படுகிறது...", success: "ரீசார்ஜ் வெற்றி! இருப்பு புதுப்பிக்கப்பட்டது.", failMsg: "பணம் சரிபார்க்க முடியவில்லை. 1 நிமிடம் கழித்து புதுப்பிக்கவும், பணம் பாதுகாப்பானது.", securePay: "100% பாதுகாப்பான பணம் • UPI / கார்டு", sticky: "ஜோதிடர் • 24x7 கிடைக்கும்", stickySub: "இப்போது பேசுங்கள் — முதல் அரட்டை இலவசம்", chat: "அரட்டை" },
    kn: { title: "ನನ್ನ ವಾಲೆಟ್", total: "ಒಟ್ಟು ಬಾಕಿ", secured: "ಸುರಕ್ಷಿತ", choose: "ರೀಚಾರ್ಜ್ ಆಯ್ಕೆಮಾಡಿ", bonus: "10% ಹೆಚ್ಚುವರಿ ಬೋನಸ್", noBonus: "ಬೋನಸ್ ಇಲ್ಲ", totalDakshina: "ಒಟ್ಟು ರೀಚಾರ್ಜ್", pay: "₹X ರೀಚಾರ್ಜ್ ಮಾಡಿ", processing: "ಪ್ರಕ್ರಿಯೆಯಲ್ಲಿದೆ...", verifying: "ಪಾವತಿ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...", recovering: "ಪಾವತಿ ಮರುಪಡೆಯಲಾಗುತ್ತಿದೆ...", success: "ರೀಚಾರ್ಜ್ ಯಶಸ್ವಿ! ಬ್ಯಾಲೆನ್ಸ್ ಅಪ್‌ಡೇಟ್ ಆಗಿದೆ.", failMsg: "ಪಾವತಿ ಪರಿಶೀಲನೆ ವಿಫಲವಾಗಿದೆ. 1 ನಿಮಿಷದ ನಂತರ ರಿಫ್ರೆಶ್ ಮಾಡಿ, ಹಣ ಸುರಕ್ಷಿತವಾಗಿದೆ.", securePay: "100% ಸುರಕ್ಷಿತ ಪಾವತಿಗಳು • UPI / ಕಾರ್ಡ್", sticky: "ಜ್ಯೋತಿಷಿ • 24x7 ಲಭ್ಯವಿದೆ", stickySub: "ಈಗ ಮಾತನಾಡಿ — ಮೊದಲ ಚಾಟ್ ಉಚಿತ", chat: "ಚಾಟ್" },
    bn: { title: "আমার ওয়ালেট", total: "মোট ব্যালেন্স", secured: "সুরক্ষিত", choose: "রিচার্জ চয়ন করুন", bonus: "10% অতিরিক্ত বোনাস", noBonus: "কোনো বোনাস নেই", totalDakshina: "মোট রিচার্জ", pay: "₹X রিচার্জ দিন", processing: "প্রসেস হচ্ছে...", verifying: "পেমেন্ট যাচাই করা হচ্ছে...", recovering: "পেমেন্ট পুনরুদ্ধার করা হচ্ছে...", success: "রিচার্জ সফল! ব্যালেন্স আপডেট হয়েছে।", failMsg: "পেমেন্ট যাচাই ব্যর্থ হয়েছে। 1 মিনিট পরে রিফ্রেশ করুন, টাকা নিরাপদ।", securePay: "100% সুরক্ষিত পেমেন্ট • UPI / কার্ড", sticky: "জ্যোতিষী • 24x7 উপলব্ধ", stickySub: "এখনই কথা বলুন — প্রথম চ্যাট ফ্রি", chat: "চ্যাট" },
    mr: { title: "माझे वॉलेट", total: "एकूण शिल्लक", secured: "सुरक्षित", choose: "रिचार्ज निवडा", bonus: "10% अतिरिक्त बोनस", noBonus: "बोनस नाही", totalDakshina: "एकूण रिचार्ज", pay: "₹X रिचार्ज करा", processing: "प्रक्रिया सुरू आहे...", verifying: "पेमेंट तपासत आहे...", recovering: "पेमेंट रिकव्हर करत आहे...", success: "रिचार्ज यशस्वी! बॅलन्स अपडेट झाला.", failMsg: "पेमेंट पडताळणी अयशस्वी. 1 मिनिटानंतर रिफ्रेश करा, पैसे सुरक्षित आहेत.", securePay: "100% सुरक्षित पेमेंट • UPI / कार्ड", sticky: "ज्योतिषी • 24x7 उपलब्ध", stickySub: "आता बोला — पहिली चॅट मोफत", chat: "चॅट" },
    gu: { title: "મારું વોલેટ", total: "કુલ બેલેન્સ", secured: "સુરક્ષિત", choose: "રિચાર્જ પસંદ કરો", bonus: "10% વધારાનું બોનસ", noBonus: "કોઈ બોનસ નથી", totalDakshina: "કુલ રિચાર્જ", pay: "₹X રિચાર્જ કરો", processing: "પ્રોસેસ થઈ રહ્યું છે...", verifying: "પેમેન્ટ ચકાસી રહ્યું છે...", recovering: "પેમેન્ટ રિકવર થઈ રહ્યું છે...", success: "રિચાર્જ સફળ! બેલેન્સ અપડેટ થયું.", failMsg: "પેમેન્ટ ચકાસણી નિષ્ફળ. 1 મિનિટ પછી રિફ્રેશ કરો, પૈસા સુરક્ષિત છે.", securePay: "100% સુરક્ષિત પેમેન્ટ • UPI / કાર્ડ", sticky: "જ્યોતિષી • 24x7 ઉપલબ્ધ", stickySub: "હમણાં વાત કરો — પ્રથમ ચેટ મફત", chat: "ચેટ" },
    ml: { title: "എന്റെ വാലറ്റ്", total: "മൊത്തം ബാലൻസ്", secured: "സുരക്ഷിതം", choose: "റീചാർജ് തിരഞ്ഞെടുക്കുക", bonus: "10% അധിക ബോണസ്", noBonus: "ബോണസ് ഇല്ല", totalDakshina: "മൊത്തം റീചാർജ്", pay: "₹X റീചാർജ് ചെയ്യുക", processing: "പ്രോസസ്സ് ചെയ്യുന്നു...", verifying: "പേയ്‌മെന്റ് സ്ഥിരീകരിക്കുന്നു...", recovering: "പേയ്‌മെന്റ് വീണ്ടെടുക്കുന്നു...", success: "റീചാർജ് വിജയകരം! ബാലൻസ് അപ്‌ഡേറ്റ് ചെയ്തു.", failMsg: "പേയ്‌മെന്റ് സ്ഥിരീകരണം പരാജയപ്പെട്ടു. 1 മിനിറ്റ് കഴിഞ്ഞ് റിഫ്രെഷ് ചെയ്യുക, പണം സുരക്ഷിതമാണ്.", securePay: "100% സുരക്ഷിത പേയ്‌മെന്റുകൾ • UPI / കാർഡ്", sticky: "ജ്യോതിഷി • 24x7 ലഭ്യമാണ്", stickySub: "ഇപ്പോൾ സംസാരിക്കുക — ആദ്യ ചാറ്റ് സൗജന്യം", chat: "ചാറ്റ്" },
  };
  return ui[lang]?.[key] || ui["en"][key];
};

// Pack value line: what the pack is REALLY worth in chat. Chat costs
// ₹2/message (app/api/chat/route.ts COST_PER_MESSAGE_PAISE = 200), and
// packs of ₹51+ get a 10% bonus — the same math as the payment verify
// route (amount >= 51 → +Math.floor(amount * 0.1)). So the CREDITED
// amount, not the paid amount, decides the message count. The old
// labels (₹11 as a single question, ₹21 as a 5-minute chat) were
// false: there is no per-question or per-minute billing, only ₹2/message.
// Counts: ₹11 → ~5, ₹21 → ~10, ₹51 → ~28, ₹101 → ~55, ₹121 → ~66, ₹151 → ~83.
const getOfferDesc = (lang: string, price: number) => {
  const credit = price + (price >= 51 ? Math.floor(price * 0.1) : 0);
  const messages = Math.floor(credit / 2);
  const word: Record<string, string> = {
    hi: "मैसेज", hinglish: "messages", en: "messages", te: "మెసేజ్‌లు",
    ta: "செய்திகள்", kn: "ಸಂದೇಶಗಳು", bn: "মেসেজ", mr: "मेसेज",
    gu: "મેસેજ", ml: "സന്ദേശങ്ങൾ",
  };
  return `~${messages} ${word[lang] || word["en"]}`;
};

// ?reason= — the tool that sent the user here when their 2 free
// generations were over (Kundli / Matching / Palmistry / Face Reading
// send ?reason=<tool>_limit). The wallet shows WHY the user is here and
// where to go back after recharge. Unknown values are ignored.
const REASON_TOOLS: Record<string, { key: string; path: (lang: string) => string }> = {
  kundli_limit: { key: "kundli", path: (lang) => `/${lang}/kundli` },
  matching_limit: { key: "matching", path: (lang) => `/${lang}/matching` },
  palmistry_limit: { key: "palmistry", path: (lang) => `/${lang}/palmistry` },
  face_limit: { key: "faceReading", path: (lang) => `/${lang}/face-reading` },
  chat_limit: { key: "chat", path: () => "/chat" },
};

function WalletContent() {
  const { lang, theme, refresh } = useApp();
  const router = useRouter();
  const searchParams = useSearchParams();
  const isDark = theme === "dark";

  const reason = searchParams.get("reason") || "";
  const reasonTool = REASON_TOOLS[reason] || null;
  // Chat persona page se aaya user recharge ke baad wahi persona par
  // wapas jaye. Sirf /chat/<persona> wala rasta allowed hai.
  const returnParam = searchParams.get("return") || "";
  const safeChatReturn = /^\/chat\/[a-z]+$/.test(returnParam) ? returnParam : null;
  const returnPath = safeChatReturn || (reasonTool ? reasonTool.path(lang) : null);

  const [amount, setAmount] = useState(11);
  // Guru Dakshina — REAL donation (SANNI 2026-12-05): apna ALAG state.
  // Recharge packs se bilkul alag — pack chunne se Dakshina amount nahi
  // badalta, Dakshina likhne se pack nahi badalta. Default 0 = kuch nahi
  // chuna (daan me default amount thopna nahi chahiye).
  const [dakshinaAmount, setDakshinaAmount] = useState(0);
  // Input text alag rakha hai taaki typing / deleting numeric amount
  // se na ladhe (wahi pattern jo pehle custom amount me tha).
  const [dakshinaText, setDakshinaText] = useState("");
  const [dakshinaError, setDakshinaError] = useState(false);
  const [dakshinaLoading, setDakshinaLoading] = useState(false);
  const [dakshinaVerifying, setDakshinaVerifying] = useState(false);
  const [showDakshinaConfirm, setShowDakshinaConfirm] = useState(false);
  const [dakshinaReceipt, setDakshinaReceipt] = useState<{ amountRupees: number; paymentId: string | null; paidAt: string | null } | null>(null);
  const [loading, setLoading] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [success, setSuccess] = useState(false);
  const [walletBalance, setWalletBalance] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [freeLeft, setFreeLeft] = useState<{ kundli: number; matching: number; palmistry: number; faceReading: number } | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [history, setHistory] = useState<{ id: string; kind: string; amountPaise: number; balanceAfterPaise: number | null; createdAt: string }[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyLoaded, setHistoryLoaded] = useState(false);
  // Countdown back to the tool after a successful recharge (3 → 0).
  const [returnIn, setReturnIn] = useState<number | null>(null);

  // SANNI 2026-12-29: Auto Recharge card hidden until backend + OTP
  // mandate is 100% live and tested. Code kept; flip to true to show.
  const SHOW_AUTO_RECHARGE = false;
  // Auto Recharge (SANNI 2026-12-03 10:52 IST): DEFAULT OFF, opt-in
  // only, wallet recharge only. Gurudakshina is never auto-pay.
  // `mandateStatus: "pending"` means the user turned it ON but has not
  // given OTP permission yet — no debit can happen in that state.
  const [autoPay, setAutoPay] = useState<{ enabled: boolean; amountPaise: number; thresholdPaise: number; monthlyCapPaise: number; mandateStatus: string; dbReady: boolean } | null>(null);
  const [autoPayAmount, setAutoPayAmount] = useState(51);
  const [autoPaySaving, setAutoPaySaving] = useState(false);
  const [autoPayMsg, setAutoPayMsg] = useState("");

  const t = (key: string) => getUIText(lang, key);

  // History kind -> display label (same i18n dict as the rest of the page).
  const historyLabel = (kind: string) => t(kind === "face-reading" ? "faceReading" : kind);

  const formatHistoryDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
    } catch {
      return iso;
    }
  };

  const fetchHistory = useCallback(async () => {
    setHistoryLoading(true);
    try {
      const res = await fetch("/api/wallet/transactions", { cache: "no-store" });
      if (res.status === 401) { setIsLoggedIn(false); setHistory([]); return; }
      const data = await res.json();
      if (Array.isArray(data.transactions)) setHistory(data.transactions);
    } catch (e) {
      console.error("Failed to fetch transaction history", e);
    } finally {
      setHistoryLoading(false);
      setHistoryLoaded(true);
    }
  }, []);

  const toggleHistory = () => {
    setShowHistory((v) => !v);
    // Fetching is handled by the effect below, so a #history deep link
    // (Profile/Settings "Wallet Transactions") loads history too.
  };

  // Deep link from Profile/Settings "Wallet Transactions": open history directly.
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash === "#history") {
      setShowHistory(true);
    }
  }, []);

  useEffect(() => {
    if (showHistory && isLoggedIn && !historyLoaded && !historyLoading) void fetchHistory();
  }, [showHistory, isLoggedIn, historyLoaded, historyLoading, fetchHistory]);

  // Auto Recharge preference load (logged-in users only).
  useEffect(() => {
    if (!SHOW_AUTO_RECHARGE || !isLoggedIn) return;
    (async () => {
      try {
        const res = await fetch("/api/wallet/autopay", { cache: "no-store" });
        const data = await res.json();
        void fetch("/api/wallet/autopay/check", { method: "POST" }).catch(() => {});
        if (data && typeof data.enabled === "boolean") {
          setAutoPay(data);
          if (typeof data.amountPaise === "number") setAutoPayAmount(Math.round(data.amountPaise / 100));
        }
      } catch {}
    })();
  }, [isLoggedIn]);

  // Save the Auto Recharge preference. This only records the choice —
  // it never debits anything. Turning ON leaves mandateStatus
  // "pending" until OTP permission is given (separate mandate step).
  const saveAutoPay = async (enabled: boolean, amount: number) => {
    setAutoPaySaving(true);
    setAutoPayMsg("");
    try {
      const res = await fetch("/api/wallet/autopay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enabled, amountPaise: amount * 100 }),
      });
      const data = await res.json();
      if (!res.ok) { setAutoPayMsg(t("autoNotReady")); return; }
      setAutoPay(data);
      setAutoPayMsg(t("autoSaved"));
    } catch {
      setAutoPayMsg(t("autoNotReady"));
    } finally {
      setAutoPaySaving(false);
    }
  };

  // Mandate authorisation: Razorpay Checkout recurring flow me user
  // UPI PIN/OTP se permission deta hai. Pehla debit chuna pack hai,
  // wallet recharge ban jata hai. Uske baad debit apne aap hota hai
  // (24h notice Razorpay bhejta hai).
  const startMandate = async (amount: number) => {
    if (typeof window === "undefined" || !window.Razorpay) {
      alert("Razorpay is loading. Please wait 2 seconds.");
      return;
    }
    setAutoPaySaving(true);
    setAutoPayMsg("");
    try {
      const res = await fetch("/api/wallet/autopay/mandate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amountPaise: amount * 100 }),
      });
      const data = await res.json();
      if (!res.ok) { setAutoPayMsg(t("autoNotReady")); return; }
      const rzp = new window.Razorpay({
        key: data.key,
        amount: data.amountPaise,
        currency: "INR",
        name: "GitaTalk",
        description: "Wallet Auto Recharge permission",
        order_id: data.orderId,
        customer_id: data.customerId,
        recurring: true,
        prefill: { name: userName, email: userEmail },
        theme: { color: "#FF6B00" },
        handler: async (response: any) => {
          try {
            const v = await fetch("/api/wallet/autopay/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(response),
            });
            const vd = await v.json();
            if (v.ok && vd.mandateStatus === "active") {
              setAutoPay((prev: any) => prev ? { ...prev, enabled: true, mandateStatus: "active" } : prev);
              setAutoPayMsg(t("autoActive"));
              void fetchProfile();
            } else {
              setAutoPayMsg(t("autoMandatePending"));
            }
          } catch { setAutoPayMsg(t("autoMandatePending")); }
        },
        modal: { ondismiss: () => setAutoPayMsg(t("autoMandatePending")) },
      });
      rzp.open();
    } catch {
      setAutoPayMsg(t("autoNotReady"));
    } finally {
      setAutoPaySaving(false);
    }
  };

  const pageClass = isDark ? "bg-[#0B0F19] text-slate-100" : "bg-[#FEF8EF] text-slate-900";

  const fetchProfile = useCallback(async () => {
    try {
      const res = await fetch("/api/me", { cache: "no-store" });
      const data = await res.json();
      if (data.user) {
        setWalletBalance(data.user.walletBalancePaise || 0);
        setIsLoggedIn(true);
        setUserName(data.user.name || "");
        setUserEmail(data.user.email || "");
        if (data.user.freeLeft) setFreeLeft(data.user.freeLeft);
      }
      else { setIsLoggedIn(false); setFreeLeft(null); }
    } catch (e) {
      console.error("Failed to fetch wallet balance", e);
    }
  }, []);

  useEffect(() => { void fetchProfile(); }, [fetchProfile]);

  // After a successful recharge, count down 3 → 0 and take the user back
  // to the tool they came from (only when ?reason= named one).
  useEffect(() => {
    if (!success || !returnPath || returnIn !== null) return;
    setReturnIn(3);
  }, [success, returnPath, returnIn]);

  useEffect(() => {
    if (returnIn === null) return;
    if (returnIn <= 0) {
      router.push(returnPath as string);
      return;
    }
    const id = setTimeout(() => setReturnIn((v) => (v === null ? null : v - 1)), 1000);
    return () => clearTimeout(id);
  }, [returnIn, returnPath, router]);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
    return () => { if (document.body.contains(script)) document.body.removeChild(script); };
  }, []);

  // 🔥 NAYA FUNCTION: Verify fail hone par Reconcile call karega
  const reconcilePayment = async () => {
    try {
      setVerifying(true);
      const res = await fetch("/api/wallet/reconcile", { method: "POST" });
      const data = await res.json();
      
      if (res.ok && data.success && (data.recoveredCount ?? 0) > 0) {
        await refresh();
        await fetchProfile();
        if (showHistory) void fetchHistory();
        setSuccess(true);
        setTimeout(() => setSuccess(false), 6000);
      } else {
        // success:true with recoveredCount 0 means no pending payment was
        // found — showing "Dakshina successful" then would lie to a user
        // whose money is stuck. Tell them to refresh / contact support.
        alert(t("failMsg"));
      }
    } catch (err) {
      console.error("Reconcile error:", err);
      alert(t("failMsg"));
    } finally {
      setVerifying(false);
    }
  };

  // Dakshina verify fail hone par reconcile: captured donation ho to
  // receipt dikhao (wahi amount wali), nahi to fail message — paisa
  // surakshit hai, user ko jhootha "successful" kabhi mat dikhao.
  const reconcileDakshina = async () => {
    try {
      setDakshinaVerifying(true);
      const res = await fetch("/api/dakshina/reconcile", { method: "POST" });
      const data = await res.json();
      const receipts = Array.isArray(data.receipts) ? data.receipts : [];
      const mine = receipts.find((r: any) => r.amountRupees === dakshinaAmount) || receipts[0];
      if (res.ok && data.success && (data.recoveredCount ?? 0) > 0 && mine) {
        setDakshinaReceipt(mine);
        if (showHistory) void fetchHistory();
      } else {
        alert(t("dakshinaFailMsg"));
      }
    } catch (err) {
      console.error("Dakshina reconcile error:", err);
      alert(t("dakshinaFailMsg"));
    } finally {
      setDakshinaVerifying(false);
    }
  };

  // Guru Dakshina custom amount: whole rupees, ₹1–₹1,00,000.
  // Recharge `amount` se bilkul alag state — pack selection nahi badalti.
  const applyDakshinaAmount = (raw: string) => {
    setDakshinaText(raw);
    if (raw.trim() === "") { setDakshinaError(false); setDakshinaAmount(0); return; }
    const n = Number(raw);
    if (!Number.isInteger(n) || n < 1 || n > 100000) { setDakshinaError(true); return; }
    setDakshinaError(false);
    setDakshinaAmount(n);
  };

  const handlePayment = async () => {
    trackEvent("recharge_click");
    // Guests cannot pay: /api/payment/create-order returns 401 for them,
    // so send them to login first (and back here after) instead of
    // showing a cryptic "Unauthorized" alert after they pick a pack.
    // The ?reason= is kept, so after login the banner is still shown.
    if (!isLoggedIn) {
      const backTo = returnPath ? `/wallet?reason=${reason}` : "/wallet";
      router.push(`/login?redirect=${encodeURIComponent(backTo)}`);
      return;
    }

    if (typeof window === "undefined" || !window.Razorpay) {
      alert("Razorpay is loading. Please wait 2 seconds.");
      return;
    }

    setLoading(true);
    setSuccess(false);
    setVerifying(false);

    try {
      const bonusAmount = amount >= 51 ? Math.floor(amount * 0.1) : 0;
      const totalCredit = amount + bonusAmount;

      const orderRes = await fetch("/api/payment/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, bonusAmount, totalCredit }),
      });
      const orderData = await orderRes.json();

      if (!orderRes.ok || !orderData.orderId) throw new Error(orderData.error || "Order creation failed");

      const options = {
        key: orderData.key,
        amount: orderData.amount,
        currency: "INR",
        name: "Gita AI Astrologer",
        description: `Wallet Recharge - ₹${amount}`,
        order_id: orderData.orderId,
        image: "/icon-192.png",
        handler: async function (response: any) {
          setVerifying(true);
          setLoading(false);

          try {
            const verifyRes = await fetch("/api/payment/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });
            const verifyData = await verifyRes.json();

            if (verifyRes.ok && verifyData.success) {
              await refresh();
              await fetchProfile();
              if (showHistory) void fetchHistory();
              setSuccess(true);
              setVerifying(false);
              setTimeout(() => setSuccess(false), 6000);
            } else {
              // 🔥 FIX: Verify fail hone par automatic Reconcile call karein
              console.log("Verify failed, trying Reconcile...");
              await reconcilePayment();
            }
          } catch (error) {
            console.error("Verify error:", error);
            // 🔥 FIX: Network error par bhi automatic Reconcile call karein
            await reconcilePayment();
          }
        },
        prefill: { name: userName || "GitaTalk User", email: userEmail || "" },
        theme: { color: "#ff6b00" },
        modal: { 
          ondismiss: function () { 
            setLoading(false); 
            setVerifying(false);
          } 
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", function () {
        alert("Payment failed. Please try again.");
        setLoading(false);
        setVerifying(false);
      });
      rzp.open();
    } catch (err: any) {
      console.error("Payment error:", err);
      alert(err.message || "Payment failed.");
      setLoading(false);
      setVerifying(false);
    }
  };

  // Guru Dakshina — REAL donation flow (alag API/ledger, wallet se alag).
  // Step 1: amount chunein → Step 2: confirm karein (bina confirm ke
  // Razorpay nahi khulta) → Step 3: Razorpay → receipt.
  const handleDakshinaPay = () => {
    if (!isLoggedIn) {
      const backTo = returnPath ? `/wallet?reason=${reason}` : "/wallet";
      router.push(`/login?redirect=${encodeURIComponent(backTo)}`);
      return;
    }
    if (dakshinaAmount < 1 || dakshinaAmount > 100000) { setDakshinaError(true); return; }
    setShowDakshinaConfirm(true);
  };

  const confirmDakshinaPay = async () => {
    setShowDakshinaConfirm(false);

    if (typeof window === "undefined" || !window.Razorpay) {
      alert("Razorpay is loading. Please wait 2 seconds.");
      return;
    }

    setDakshinaLoading(true);
    setDakshinaVerifying(false);
    setDakshinaReceipt(null);

    try {
      const orderRes = await fetch("/api/dakshina/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: dakshinaAmount }),
      });
      const orderData = await orderRes.json();

      if (!orderRes.ok || !orderData.orderId) throw new Error(orderData.error || "Order creation failed");

      const options = {
        key: orderData.key,
        amount: orderData.amount,
        currency: "INR",
        name: "GitaTalk",
        description: `Guru Dakshina (donation) - ₹${dakshinaAmount}`,
        order_id: orderData.orderId,
        image: "/icon-192.png",
        handler: async function (response: any) {
          setDakshinaVerifying(true);
          setDakshinaLoading(false);

          try {
            const verifyRes = await fetch("/api/dakshina/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });
            const verifyData = await verifyRes.json();

            if (verifyRes.ok && verifyData.success && verifyData.receipt) {
              setDakshinaReceipt(verifyData.receipt);
              setDakshinaVerifying(false);
              if (showHistory) void fetchHistory();
            } else {
              // Verify fail hone par automatic Reconcile (recharge jaisa hi).
              console.log("Dakshina verify failed, trying Reconcile...");
              await reconcileDakshina();
            }
          } catch (error) {
            console.error("Dakshina verify error:", error);
            await reconcileDakshina();
          }
        },
        prefill: { name: userName || "GitaTalk User", email: userEmail || "" },
        theme: { color: "#B45309" },
        modal: {
          ondismiss: function () {
            setDakshinaLoading(false);
            setDakshinaVerifying(false);
          }
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", function () {
        alert("Payment failed. Please try again.");
        setDakshinaLoading(false);
        setDakshinaVerifying(false);
      });
      rzp.open();
    } catch (err: any) {
      console.error("Dakshina payment error:", err);
      alert(err.message || "Payment failed.");
      setDakshinaLoading(false);
      setDakshinaVerifying(false);
    }
  };

  const offers = [
    { price: 11, tag: "Trial" },
    { price: 21, tag: "Budget" },
    { price: 51, tag: "Popular" },
    { price: 101, tag: "Value" },
    { price: 121, tag: "Premium" },
    { price: 151, tag: "Best" },
  ];

  // Ek pack card — saare pack ek hi barabar 3-column grid me
  // (pricing bilkul nahi badla).
  const renderOffer = (offer: { price: number; tag: string }) => {
    const isSelected = amount === offer.price;
    return (
      <button
        key={offer.price}
        onClick={() => { setAmount(offer.price); }}
        disabled={verifying || loading}
        className={`relative flex flex-col items-center justify-center rounded-2xl border-2 px-2 py-4 sm:p-4 transition-all duration-200 disabled:opacity-60 ${
          isSelected
            ? `border-[#ff6b00] shadow-lg shadow-[#ff6b00]/10 scale-[1.02] ${isDark ? "bg-[#1e293b]" : "bg-orange-50"}`
            : isDark ? "border-slate-700/50 bg-[#151E2E] hover:border-slate-600" : "border-gray-200 bg-white hover:border-orange-300 hover:shadow-md"
        }`}
      >
        {offer.tag && (
          <span className={`absolute -top-2.5 rounded-full px-2.5 py-0.5 text-[9px] font-black uppercase tracking-widest text-white shadow-sm ${
            offer.tag === "Popular" || offer.tag === "Best" ? "bg-gradient-to-r from-[#FF6B00] to-[#FF8A00]" : 
            offer.tag === "Premium" ? "bg-gradient-to-r from-[#ff8a00] to-[#ff6b00]" : 
            "bg-slate-700"
          }`}>
            {offer.tag}
          </span>
        )}

        <span className={`text-xl sm:text-2xl font-black ${isSelected ? (isDark ? "text-[#ff8a00]" : "text-[#ff6b00]") : isDark ? "text-white" : "text-gray-800"}`}>
          ₹{offer.price}
        </span>

        <div className={`mt-1.5 w-full flex items-center justify-center rounded-md py-1 ${offer.price >= 51 ? "bg-emerald-500/10" : isDark ? "bg-slate-700/50" : "bg-slate-100"}`}>
          <span className={`text-[10px] font-black ${offer.price >= 51 ? "text-emerald-500" : isDark ? "text-slate-400" : "text-gray-500"}`}>
            {offer.price >= 51 ? `+₹${Math.floor(offer.price * 0.1)} Bonus` : t("noBonus")}
          </span>
        </div>

        <span className={`text-[10px] font-bold mt-2 ${isDark ? "text-slate-400" : "text-gray-500"}`}>
          {getOfferDesc(lang, offer.price)}
        </span>
      </button>
    );
  };

  return (
    <>
      <SiteHeader />
      <main className={`min-h-screen w-full px-4 pb-32 pt-5 ${pageClass}`}>
      <div className="mx-auto flex max-w-xl flex-col gap-5">
        
        {/* HEADER */}
        <header className={`order-1 flex items-center justify-between rounded-2xl border p-4 ${isDark ? "border-slate-800 bg-[#151E2E]" : "border-orange-100 bg-white shadow-sm"}`}>
          <div className="flex items-center gap-3">
            <Link href={`/${lang}`} className={`rounded-xl p-2 ${isDark ? "bg-slate-800 text-[#ff8a00]" : "bg-orange-50 text-[#ff6b00]"}`}>
              <ArrowLeft size={18} />
            </Link>
            <h1 className="text-base font-black uppercase tracking-tight text-[#ff6b00]">{t("title")}</h1>
          </div>
          <WalletIcon className="text-[#ff6b00]" size={22} />
        </header>

        {/* LIMIT BANNER — only when a tool sent the user here because
            their 2 free generations were over (?reason=<tool>_limit).
            Before this, the user landed here with no explanation at all. */}
        {reasonTool && returnPath && (
          <section role="alert" className={`order-2 rounded-2xl border p-4 ${isDark ? "border-[#ff6b00]/50 bg-[#ff6b00]/10" : "border-orange-300 bg-orange-50"}`}>
            <p className="text-sm font-black text-[#ff6b00]">{t("limitTitle").replace("{tool}", t(reasonTool.key))}</p>
            <p className={`mt-1 text-[13px] font-medium leading-relaxed ${isDark ? "text-slate-200" : "text-gray-700"}`}>{t("limitSub")}</p>
            <Link href={returnPath} className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FF6B00] to-[#FF8A00] px-4 py-2.5 text-[13px] font-black text-white shadow-md transition-transform active:scale-95">
              {t("backToTool").replace("{tool}", t(reasonTool.key))}
              <ChevronRight size={16} />
            </Link>
          </section>
        )}

        {/* BALANCE CARD */}
        <section className="order-3 relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#ff6b00] to-[#ff8a00] p-6 text-white shadow-2xl shadow-[#ff6b00]/20">
          <div className="absolute top-0 right-0 p-4 opacity-20"><WalletIcon size={140} /></div>
          <div className="relative z-10">
            <p className="text-xs font-black uppercase tracking-widest text-orange-100">{t("total")}</p>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-5xl font-black drop-shadow-lg">₹{walletBalance / 100}</span>
              <span className="text-sm font-bold text-orange-200">INR</span>
            </div>
            <div className="mt-4 flex gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 backdrop-blur-md px-3 py-1 text-xs font-black text-white border border-white/30">
                <ShieldCheck size={12} /> {t("secured")}
              </span>
            </div>
          </div>
        </section>

        {/* FREE GENERATIONS LEFT — from /api/me (server is the source of truth:
            2 free per paid tool). Guests see nothing here until they log in. */}
        {isLoggedIn && freeLeft && (
          <section className={`order-9 rounded-2xl border p-4 ${isDark ? "border-slate-800 bg-[#151E2E]" : "border-orange-100 bg-white shadow-sm"}`}>
            <h2 className={`text-sm font-bold ${isDark ? "text-slate-200" : "text-gray-700"}`}>{t("freeLeftTitle")}</h2>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {(["kundli", "matching", "palmistry", "faceReading"] as const).map((tool) => (
                <div key={tool} className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm ${isDark ? "bg-slate-800/60" : "bg-orange-50"}`}>
                  <span className={`font-semibold ${isDark ? "text-slate-300" : "text-gray-600"}`}>{t(tool)}</span>
                  <span className={`font-black ${freeLeft[tool] > 0 ? "text-emerald-500" : "text-rose-500"}`}>{freeLeft[tool]}/2</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* TRANSACTION HISTORY */}
        <section className="order-10 space-y-3">
          <button
            onClick={toggleHistory}
            className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition-all ${isDark ? "border-slate-800 bg-[#151E2E] hover:border-slate-600" : "border-orange-100 bg-white shadow-sm hover:border-orange-300"}`}
          >
            <span className={`flex items-center gap-2 text-sm font-bold ${isDark ? "text-slate-200" : "text-gray-700"}`}>
              <History size={16} className="text-[#ff6b00]" />
              {showHistory ? t("hideHistory") : t("showHistory")}
            </span>
            {showHistory ? <ChevronUp size={18} className="text-[#ff6b00]" /> : <ChevronDown size={18} className="text-[#ff6b00]" />}
          </button>

          {showHistory && (
            <div className={`rounded-2xl border p-4 ${isDark ? "border-slate-800 bg-[#151E2E]" : "border-orange-100 bg-white shadow-sm"}`}>
              <h2 className={`mb-3 flex items-center gap-1.5 text-sm font-bold ${isDark ? "text-slate-300" : "text-gray-700"}`}>
                <History size={16} className="text-[#ff6b00]" /> {t("history")}
              </h2>

              {!isLoggedIn ? (
                <div className="space-y-3 py-2 text-center">
                  <p className={`text-sm ${isDark ? "text-slate-400" : "text-gray-500"}`}>{t("loginHistory")}</p>
                  <Link href={`/${lang}/login`} className="inline-block rounded-full bg-gradient-to-r from-[#ff6b00] to-[#ff8a00] px-5 py-2 text-xs font-black text-white shadow-md">
                    {t("login")}
                  </Link>
                </div>
              ) : historyLoading ? (
                <p className={`flex items-center justify-center gap-2 py-4 text-sm ${isDark ? "text-slate-400" : "text-gray-500"}`}>
                  <Loader2 size={16} className="animate-spin" /> {t("processing")}
                </p>
              ) : history.length === 0 ? (
                <p className={`py-2 text-center text-sm ${isDark ? "text-slate-400" : "text-gray-500"}`}>{t("noHistory")}</p>
              ) : (
                <ul className="divide-y divide-orange-100/70 dark:divide-slate-800">
                  {history.map((item) => {
                    const isCredit = item.amountPaise > 0;
                    return (
                      <li key={item.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                        <div className="min-w-0">
                          <p className={`truncate text-sm font-bold ${isDark ? "text-slate-100" : "text-gray-800"}`}>{historyLabel(item.kind)}</p>
                          <p className={`mt-0.5 text-xs ${isDark ? "text-slate-500" : "text-gray-400"}`}>{formatHistoryDate(item.createdAt)}</p>
                          {item.balanceAfterPaise !== null && item.balanceAfterPaise !== undefined && (
                            <p className={`mt-0.5 text-xs ${isDark ? "text-slate-500" : "text-gray-400"}`}>{t("balanceAfter")}: ₹{item.balanceAfterPaise / 100}</p>
                          )}
                        </div>
                        <span className={`shrink-0 text-base font-black ${isCredit ? "text-emerald-500" : "text-rose-500"}`}>
                          {isCredit ? "+" : "−"}₹{Math.abs(item.amountPaise) / 100}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          )}
        </section>

        {/* RECHARGE PLANS GRID */}
        <section className="order-4 space-y-3">
          <div className="flex items-center justify-between px-1">
            <h2 className={`text-sm font-bold flex items-center gap-1.5 ${isDark ? "text-slate-300" : "text-gray-700"}`}>
              <Zap size={16} className="text-[#ff6b00]" /> {t("choose")}
            </h2>
            <span className="flex items-center gap-1 text-[10px] font-black text-emerald-600 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
              <Gift size={12} /> {amount >= 51 ? t("bonus") : t("bonusOn51")}
            </span>
          </div>

          {/* Saare 6 pack ek hi barabar grid me — 3 upar, 3 neeche.
              Pay button grid ke turant neeche hai. */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {offers.map(renderOffer)}
          </div>

          {/* PAYMENT BUTTON — pack grid ke turant neeche; pack badalne
              par amount yahi update hota hai.
              Pricing/logic bilkul nahi badla. */}
          <div className={`rounded-2xl border p-5 ${isDark ? "border-slate-800 bg-[#151E2E]" : "border-orange-100 bg-white shadow-lg"}`}>
            <div className="flex items-center justify-between mb-4">
              <span className={`text-sm font-semibold ${isDark ? "text-slate-300" : "text-gray-600"}`}>{t("totalDakshina")}</span>
              <span className="text-2xl font-black text-[#ff6b00]">₹{amount}</span>
            </div>

            <button
              onClick={handlePayment}
              disabled={loading || verifying}
              className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-[#ff6b00] to-[#ff8a00] px-4 py-4 text-sm font-black text-white shadow-[0_0_20px_rgba(255,107,0,0.4)] transition-all hover:shadow-[0_0_30px_rgba(255,107,0,0.6)] active:scale-95 disabled:opacity-70"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    {t("processing")}
                  </>
                ) : verifying ? (
                  <>
                    <Clock size={18} className="animate-pulse" />
                    {t("verifying")}
                  </>
                ) : (
                  <>
                    {t("pay").replace("₹X", `₹${amount}`)}
                    <ChevronRight size={18} className="transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </span>
            </button>

            {success && (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm font-bold text-emerald-500 animate-in fade-in slide-in-from-bottom-2">
                <CheckCircle2 size={18} />
                {t("success")}
              </div>
            )}

            {/* RETURN TO TOOL — after a successful recharge, take the user
                back to the tool they came from (3s countdown + a tap-now
                button). Before this, the user was left on the wallet page
                with no way back to their half-finished generation. */}
            {success && returnPath && reasonTool && (
              <div className="mt-4 rounded-xl border border-[#ff6b00]/40 bg-[#ff6b00]/10 p-4 text-center">
                <p className="text-sm font-black text-[#ff6b00]">{t("returnTitle").replace("{tool}", t(reasonTool.key))}</p>
                <p className={`mt-1 text-xs font-medium ${isDark ? "text-slate-300" : "text-gray-600"}`}>{t("returningIn").replace("{s}", String(returnIn ?? 3))}</p>
                <Link href={returnPath} className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FF6B00] to-[#FF8A00] px-5 py-2.5 text-[13px] font-black text-white shadow-md transition-transform active:scale-95">
                  {t("returnNow").replace("{tool}", t(reasonTool.key))}
                  <ChevronRight size={16} />
                </Link>
              </div>
            )}

            <p className={`mt-4 text-center text-[10px] font-medium ${isDark ? "text-slate-500" : "text-gray-400"}`}>
              {t("securePay")}
            </p>
          </div>

        </section>

        {/* GitaTalk Premium ₹499/month AutoPay (SANNI 2026-12-05) —
            ALAG section, recharge packs se neeche. Recharge packs /
            Dakshina / Auto Recharge ko chheda nahi gaya — ye card
            apna state, apni API, apna copy khud sambhalta hai. */}
        <div className="order-6"><PremiumAutoPayCard lang={lang} isDark={isDark} isLoggedIn={isLoggedIn} /></div>

        {/* GURU DAKSHINA — REAL DONATION (SANNI 2026-12-05). Shuddh daan:
            paisa seedha GitaTalk ko jata hai, user ko wallet balance ya
            bonus KUCH nahi milta. Recharge se alag dikhta hai (amber/gold,
            orange recharge se alag), alag state, payment se pehle confirm
            step, payment ke baad receipt. Refund automatic nahi hai. */}
        <section className={`order-7 rounded-2xl border-2 p-5 space-y-3 ${isDark ? "border-amber-500/60 bg-[#1C1507]" : "border-amber-300 bg-amber-50 shadow-lg"}`}>
          <div>
            <h2 className={`text-sm font-bold ${isDark ? "text-amber-200" : "text-amber-900"}`}>{t("dakshinaTitle")}</h2>
            <p className={`mt-1 text-xs leading-relaxed ${isDark ? "text-amber-200/70" : "text-amber-800/80"}`}>{t("dakshinaSub")}</p>
          </div>
          <p className={`text-[11px] ${isDark ? "text-amber-200/70" : "text-amber-800/80"}`}>{t("dakshinaWarn")}</p>
          <div className="grid grid-cols-4 gap-2">
            {[500, 1000, 2000, 5000].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => { setDakshinaAmount(v); setDakshinaText(String(v)); setDakshinaError(false); }}
                disabled={dakshinaVerifying || dakshinaLoading}
                className={`rounded-xl border-2 py-2.5 text-sm font-black transition-all disabled:opacity-60 ${dakshinaAmount === v ? "border-[#B45309] bg-[#B45309]/15 text-[#B45309] shadow-md" : isDark ? "border-amber-500/30 bg-[#0B0F19] text-amber-100/90 hover:border-amber-500/60" : "border-amber-200 bg-white text-amber-900 hover:border-amber-400"}`}
              >
                ₹{v}
              </button>
            ))}
          </div>
          <div className={`flex items-center gap-2 rounded-xl border-2 px-4 py-1 ${isDark ? "border-amber-500/40 bg-[#0B0F19]" : "border-amber-200 bg-white"} focus-within:border-[#B45309]`}>
            <span className="text-lg font-black text-[#B45309]">₹</span>
            <input
              type="number"
              inputMode="numeric"
              min={1}
              max={100000}
              value={dakshinaText}
              onChange={(e) => applyDakshinaAmount(e.target.value)}
              placeholder={t("dakshinaCustom")}
              disabled={dakshinaVerifying || dakshinaLoading}
              className={`w-full bg-transparent py-3 text-[15px] font-bold outline-none disabled:opacity-60 ${isDark ? "text-white placeholder-slate-500" : "text-gray-900 placeholder-gray-400"}`}
            />
          </div>
          {dakshinaError && (
            <p className="text-xs font-semibold text-rose-500">{t("dakshinaInvalid")}</p>
          )}

          {/* CONFIRM STEP — bina confirm ke Razorpay nahi khulta. */}
          {showDakshinaConfirm ? (
            <div className={`rounded-xl border-2 p-4 space-y-3 ${isDark ? "border-amber-500 bg-amber-500/10" : "border-amber-400 bg-white"}`}>
              <p className={`text-sm font-black ${isDark ? "text-amber-200" : "text-amber-900"}`}>{t("dakshinaConfirmTitle").replace("₹X", `₹${dakshinaAmount}`)}</p>
              <p className={`text-xs font-semibold leading-relaxed ${isDark ? "text-amber-200/80" : "text-amber-800"}`}>{t("dakshinaConfirmBody").replace("₹X", `₹${dakshinaAmount}`)}</p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={confirmDakshinaPay}
                  disabled={dakshinaLoading || dakshinaVerifying}
                  className="flex-1 rounded-xl bg-gradient-to-r from-[#B45309] to-[#D97706] px-4 py-3 text-sm font-black text-white shadow-md transition-all active:scale-95 disabled:opacity-60"
                >
                  {t("dakshinaConfirmYes").replace("₹X", `₹${dakshinaAmount}`)}
                </button>
                <button
                  type="button"
                  onClick={() => setShowDakshinaConfirm(false)}
                  disabled={dakshinaLoading || dakshinaVerifying}
                  className={`rounded-xl border-2 px-4 py-3 text-sm font-black transition-all disabled:opacity-60 ${isDark ? "border-slate-600 text-slate-200" : "border-gray-300 text-gray-700"}`}
                >
                  {t("dakshinaCancel")}
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleDakshinaPay}
              disabled={dakshinaLoading || dakshinaVerifying || dakshinaAmount < 1}
              className="w-full rounded-xl bg-gradient-to-r from-[#B45309] to-[#D97706] px-4 py-3.5 text-sm font-black text-white shadow-md transition-all active:scale-95 disabled:opacity-60"
            >
              {dakshinaLoading ? (
                <span className="inline-flex items-center justify-center gap-2"><Loader2 size={18} className="animate-spin" />{t("processing")}</span>
              ) : dakshinaVerifying ? (
                <span className="inline-flex items-center justify-center gap-2"><Clock size={18} className="animate-pulse" />{t("verifying")}</span>
              ) : dakshinaAmount >= 1 ? (
                t("dakshinaDonate").replace("₹X", `₹${dakshinaAmount}`)
              ) : (
                t("dakshinaChooseFirst")
              )}
            </button>
          )}

          {/* RECEIPT — payment ke baad, user khud band kare tabhi gayab. */}
          {dakshinaReceipt && (
            <div className={`rounded-xl border p-4 space-y-1.5 ${isDark ? "border-emerald-500/40 bg-emerald-500/10" : "border-emerald-300 bg-emerald-50"}`}>
              <p className="flex items-center gap-2 text-sm font-black text-emerald-600">
                <CheckCircle2 size={18} />
                {t("dakshinaReceiptTitle")}
              </p>
              <p className={`text-sm font-bold ${isDark ? "text-slate-100" : "text-gray-800"}`}>₹{dakshinaReceipt.amountRupees} — {t("dakshina")}</p>
              {dakshinaReceipt.paymentId && (
                <p className={`text-xs ${isDark ? "text-slate-400" : "text-gray-500"}`}>{t("dakshinaPaymentId")}: {dakshinaReceipt.paymentId}</p>
              )}
              {dakshinaReceipt.paidAt && (
                <p className={`text-xs ${isDark ? "text-slate-400" : "text-gray-500"}`}>{formatHistoryDate(dakshinaReceipt.paidAt)}</p>
              )}
              <p className={`text-[11px] leading-relaxed ${isDark ? "text-slate-400" : "text-gray-500"}`}>{t("dakshinaReceiptNote")}</p>
              <button
                type="button"
                onClick={() => setDakshinaReceipt(null)}
                className={`text-xs font-bold underline ${isDark ? "text-slate-300" : "text-gray-600"}`}
              >
                {t("dakshinaDismiss")}
              </button>
            </div>
          )}
        </section>

        {/* AUTO RECHARGE — SANNI decision 2026-12-03 10:52 IST: DEFAULT
            OFF, opt-in only, wallet recharge only, never Gurudakshina.
            RBI: OTP permission, 24h pre-debit notice, 1-tap cancel,
            ₹500/month cap. Turning ON only saves the preference
            (mandate pending) — no debit happens without OTP permission. */}
        {SHOW_AUTO_RECHARGE && (
        <section id="auto-recharge" className={`order-8 rounded-2xl border p-5 space-y-3 ${isDark ? "border-slate-800 bg-[#151E2E]" : "border-orange-100 bg-white shadow-lg"}`}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className={`text-sm font-bold ${isDark ? "text-slate-100" : "text-gray-800"}`}>{t("autoTitle")}</h2>
              <p className={`mt-1 text-xs leading-relaxed ${isDark ? "text-slate-400" : "text-gray-500"}`}>{t("autoSub")}</p>
            </div>
            {isLoggedIn && autoPay && autoPay.dbReady && (
              <button
                type="button"
                role="switch"
                aria-checked={autoPay.enabled}
                aria-label={t("autoTitle")}
                disabled={autoPaySaving}
                onClick={() => { if (!autoPay.enabled && autoPay.mandateStatus !== "active") { void startMandate(autoPayAmount); } else { saveAutoPay(!autoPay.enabled, autoPayAmount); } }}
                className={`relative h-7 w-12 shrink-0 rounded-full transition-colors disabled:opacity-60 ${autoPay.enabled ? "bg-[#ff6b00]" : isDark ? "bg-slate-700" : "bg-gray-300"}`}
              >
                <span className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-all ${autoPay.enabled ? "left-6" : "left-0.5"}`} />
              </button>
            )}
          </div>
          {!isLoggedIn ? (
            <p className={`text-xs font-semibold ${isDark ? "text-slate-400" : "text-gray-500"}`}>{t("autoLogin")}</p>
          ) : !autoPay ? (
            <p className={`text-xs font-semibold ${isDark ? "text-slate-400" : "text-gray-500"}`}>Loading…</p>
          ) : !autoPay.dbReady ? (
            <p className="text-xs font-semibold text-rose-500">{t("autoNotReady")}</p>
          ) : (
            <>
              <p className={`text-xs font-bold ${autoPay.enabled ? "text-[#ff6b00]" : isDark ? "text-slate-300" : "text-gray-700"}`}>
                {autoPay.enabled ? t("autoOn").replace("{amt}", String(autoPayAmount)) : t("autoOff")}
              </p>
              {autoPay.enabled && (
                <>
                  <div>
                    <p className={`mb-2 text-xs font-bold ${isDark ? "text-slate-300" : "text-gray-700"}`}>{t("autoAmount")}</p>
                    <div className="grid grid-cols-6 gap-2">
                      {[11, 21, 51, 101, 121, 151].map((v) => (
                        <button
                          key={v}
                          type="button"
                          disabled={autoPaySaving}
                          onClick={() => { setAutoPayAmount(v); saveAutoPay(true, v); }}
                          className={`rounded-xl border-2 py-2.5 text-sm font-black transition-all disabled:opacity-60 ${autoPayAmount === v ? "border-[#ff6b00] bg-[#ff6b00]/10 text-[#ff6b00] shadow-md" : isDark ? "border-slate-700/50 bg-[#0B0F19] text-slate-200 hover:border-slate-600" : "border-gray-200 bg-white text-gray-800 hover:border-orange-300"}`}
                        >
                          ₹{v}
                        </button>
                      ))}
                    </div>
                  </div>
                  <p className={`text-[11px] leading-relaxed ${isDark ? "text-slate-400" : "text-gray-500"}`}>{t("autoCap")}</p>
                  <p className={`text-[11px] leading-relaxed ${isDark ? "text-slate-400" : "text-gray-500"}`}>{t("autoRbi")}</p>
                  {autoPay.mandateStatus === "pending" && (
                    <>
                      <p className={`rounded-xl border px-3 py-2 text-[11px] font-bold leading-relaxed ${isDark ? "border-amber-500/40 bg-amber-500/10 text-amber-300" : "border-amber-200 bg-amber-50 text-amber-700"}`}>{t("autoMandatePending")}</p>
                      <button
                        type="button"
                        disabled={autoPaySaving}
                        onClick={() => startMandate(autoPayAmount)}
                        className="w-full rounded-xl bg-[#ff6b00] py-2.5 text-sm font-black text-white transition-all disabled:opacity-60"
                      >
                        {t("autoAuthorize").replace("{amt}", String(autoPayAmount))}
                      </button>
                    </>
                  )}
                  {autoPay.mandateStatus === "active" && (
                    <p className={`rounded-xl border px-3 py-2 text-[11px] font-bold leading-relaxed ${isDark ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300" : "border-emerald-200 bg-emerald-50 text-emerald-700"}`}>{t("autoActive")}</p>
                  )}
                  <button
                    type="button"
                    disabled={autoPaySaving}
                    onClick={() => saveAutoPay(false, autoPayAmount)}
                    className="w-full rounded-xl border-2 border-rose-500/40 py-2.5 text-sm font-black text-rose-500 transition-all disabled:opacity-60 hover:bg-rose-500/10"
                  >
                    {t("autoTurnOff")}
                  </button>
                </>
              )}
              {autoPayMsg && (
                <p className={`text-xs font-semibold ${isDark ? "text-slate-300" : "text-gray-600"}`}>{autoPayMsg}</p>
              )}
            </>
          )}
        </section>
        )}
      </div>

      {/* FIXED BOTTOM BANNER (orange) above the shared bottom nav */}
      <Link href={`/${lang}/chat`} className="fixed bottom-14 left-0 right-0 z-40 flex items-center justify-between gap-3 bg-gradient-to-r from-[#FF6B00] via-[#FF8A00] to-[#FF6B00] px-4 py-3.5 text-white shadow-2xl">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20"><MessageCircle size={18} /></span>
          <div className="leading-tight">
            <p className="text-[10px] font-black uppercase tracking-wider text-orange-100">{t("sticky")}</p>
            <p className="text-sm font-black">{t("stickySub")}</p>
          </div>
        </div>
        <span className="rounded-full bg-white px-3 py-1.5 text-xs font-black text-[#ff6b00]">{t("chat")}</span>
      </Link>
    </main>
      <SiteBottomNav />
    </>
  );
}

// useSearchParams needs a Suspense boundary (same pattern as /login).
export default function WalletPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen flex items-center justify-center bg-[#0B0F19]">
          <Loader2 className="animate-spin text-[#ff6b00]" size={36} />
        </main>
      }
    >
      <WalletContent />
    </Suspense>
  );
}
