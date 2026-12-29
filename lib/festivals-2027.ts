// lib/festivals-2027.ts — 2027 vrat/tyohar tareekhen.
// Delhi panchang parampara; kai panchangon me milan kiya gaya (29 Dec 2026).
// Holi: Drik parampara 22 Mar, sarkari chhutti list me 23 Mar — page par note hai.
export const FESTIVAL_SLUGS=["ekadashi-2027","purnima-2027","amavasya-2027","maha-shivratri-2027","holi-2027","raksha-bandhan-2027","diwali-2027"] as const;
export const EKADASHI_2027:[string,string][] =[["2027-01-03", "Saphala"], ["2027-01-18", "Pausha Putrada"], ["2027-02-02", "Shattila"], ["2027-02-17", "Jaya"], ["2027-03-04", "Vijaya"], ["2027-03-18", "Amalaki"], ["2027-04-02", "Papamochani"], ["2027-04-17", "Kamada"], ["2027-05-02", "Varuthini"], ["2027-05-16", "Mohini"], ["2027-06-01", "Apara"], ["2027-06-14", "Nirjala"], ["2027-06-30", "Yogini"], ["2027-07-14", "Devshayani"], ["2027-07-29", "Kamika"], ["2027-08-12", "Shravana Putrada"], ["2027-08-28", "Aja"], ["2027-09-11", "Parsva"], ["2027-09-26", "Indira"], ["2027-10-11", "Papankusha"], ["2027-10-25", "Rama"], ["2027-11-10", "Devutthana"], ["2027-11-24", "Utpanna"], ["2027-12-09", "Mokshada"], ["2027-12-23", "Saphala"]];
export const PURNIMA_2027:string[]=["2027-01-22", "2027-02-20", "2027-03-22", "2027-04-20", "2027-05-20", "2027-06-18", "2027-07-18", "2027-08-17", "2027-09-15", "2027-10-15", "2027-11-14", "2027-12-13"];
export const AMAVASYA_2027:string[]=["2027-01-07", "2027-02-06", "2027-03-07", "2027-04-06", "2027-05-06", "2027-06-04", "2027-07-03", "2027-08-02", "2027-08-31", "2027-09-29", "2027-10-29", "2027-11-27", "2027-12-27"];
export const FESTIVAL_DATES:Record<string,string>={"maha-shivratri-2027":"2027-03-06","holi-2027":"2027-03-22","raksha-bandhan-2027":"2027-08-17","diwali-2027":"2027-10-29"};
export const FESTIVAL_TITLES:Record<string,Record<string,string>>={
 "en": {
  "ekadashi-2027": "Ekadashi 2027 Dates",
  "purnima-2027": "Purnima 2027 Dates",
  "amavasya-2027": "Amavasya 2027 Dates",
  "maha-shivratri-2027": "Maha Shivratri 2027 — 6 March",
  "holi-2027": "Holi 2027 — 22 March",
  "raksha-bandhan-2027": "Raksha Bandhan 2027 — 17 August",
  "diwali-2027": "Diwali 2027 — 29 October"
 },
 "hi": {
  "ekadashi-2027": "एकादशी 2027 तारीखें",
  "purnima-2027": "पूर्णिमा 2027 तारीखें",
  "amavasya-2027": "अमावस्या 2027 तारीखें",
  "maha-shivratri-2027": "महाशिवरात्रि 2027 — 6 मार्च",
  "holi-2027": "होली 2027 — 22 मार्च",
  "raksha-bandhan-2027": "रक्षाबंधन 2027 — 17 अगस्त",
  "diwali-2027": "दिवाली 2027 — 29 अक्टूबर"
 },
 "hinglish": {
  "ekadashi-2027": "Ekadashi 2027 Dates",
  "purnima-2027": "Purnima 2027 Dates",
  "amavasya-2027": "Amavasya 2027 Dates",
  "maha-shivratri-2027": "Maha Shivratri 2027 — 6 March",
  "holi-2027": "Holi 2027 — 22 March",
  "raksha-bandhan-2027": "Raksha Bandhan 2027 — 17 August",
  "diwali-2027": "Diwali 2027 — 29 October"
 },
 "te": {
  "ekadashi-2027": "ఏకాదశి 2027 తేదీలు",
  "purnima-2027": "పూర్ణిమ 2027 తేదీలు",
  "amavasya-2027": "అమావాస్య 2027 తేదీలు",
  "maha-shivratri-2027": "మహా శివరాత్రి 2027 — మార్చి 6",
  "holi-2027": "హోలీ 2027 — మార్చి 22",
  "raksha-bandhan-2027": "రక్షా బంధన్ 2027 — ఆగస్టు 17",
  "diwali-2027": "దీపావళి 2027 — అక్టోబర్ 29"
 },
 "ta": {
  "ekadashi-2027": "ஏகாதசி 2027 தேதிகள்",
  "purnima-2027": "பௌர்ணமி 2027 தேதிகள்",
  "amavasya-2027": "அமாவாசை 2027 தேதிகள்",
  "maha-shivratri-2027": "மகா சிவராத்திரி 2027 — மார்ச் 6",
  "holi-2027": "ஹோலி 2027 — மார்ச் 22",
  "raksha-bandhan-2027": "ரக்ஷா பந்தன் 2027 — ஆகஸ்ட் 17",
  "diwali-2027": "தீபாவளி 2027 — அக்டோபர் 29"
 },
 "kn": {
  "ekadashi-2027": "ಏಕಾದಶಿ 2027 ದಿನಾಂಕಗಳು",
  "purnima-2027": "ಪೂರ್ಣಿಮಾ 2027 ದಿನಾಂಕಗಳು",
  "amavasya-2027": "ಅಮಾವಾಸ್ಯೆ 2027 ದಿನಾಂಕಗಳು",
  "maha-shivratri-2027": "ಮಹಾ ಶಿವರಾತ್ರಿ 2027 — ಮಾರ್ಚ್ 6",
  "holi-2027": "ಹೋಳಿ 2027 — ಮಾರ್ಚ್ 22",
  "raksha-bandhan-2027": "ರಕ್ಷಾ ಬಂಧನ 2027 — ಆಗಸ್ಟ್ 17",
  "diwali-2027": "ದೀಪಾವಳಿ 2027 — ಅಕ್ಟೋಬರ್ 29"
 },
 "bn": {
  "ekadashi-2027": "একাদশী 2027 তারিখ",
  "purnima-2027": "পূর্ণিমা 2027 তারিখ",
  "amavasya-2027": "অমাবস্যা 2027 তারিখ",
  "maha-shivratri-2027": "মহাশিবরাত্রি 2027 — 6 মার্চ",
  "holi-2027": "হোলি 2027 — 22 মার্চ",
  "raksha-bandhan-2027": "রক্ষাবন্ধন 2027 — 17 আগস্ট",
  "diwali-2027": "দীপাবলি 2027 — 29 অক্টোবর"
 },
 "mr": {
  "ekadashi-2027": "एकादशी 2027 तारखा",
  "purnima-2027": "पौर्णिमा 2027 तारखा",
  "amavasya-2027": "अमावस्या 2027 तारखा",
  "maha-shivratri-2027": "महाशिवरात्रि 2027 — 6 मार्च",
  "holi-2027": "होळी 2027 — 22 मार्च",
  "raksha-bandhan-2027": "रक्षाबंधन 2027 — 17 ऑगस्ट",
  "diwali-2027": "दिवाळी 2027 — 29 ऑक्टोबर"
 },
 "gu": {
  "ekadashi-2027": "એકાદશી 2027 તારીખો",
  "purnima-2027": "પૂર્ણિમા 2027 તારીખો",
  "amavasya-2027": "અમાસ 2027 તારીખો",
  "maha-shivratri-2027": "મહાશિવરાત્રિ 2027 — 6 માર્ચ",
  "holi-2027": "હોળી 2027 — 22 માર્ચ",
  "raksha-bandhan-2027": "રક્ષાબંધન 2027 — 17 ઓગસ્ટ",
  "diwali-2027": "દિવાળી 2027 — 29 ઓક્ટોબર"
 },
 "ml": {
  "ekadashi-2027": "ഏകാദശി 2027 തീയതികൾ",
  "purnima-2027": "പൗർണ്ണമി 2027 തീയതികൾ",
  "amavasya-2027": "അമാവാസി 2027 തീയതികൾ",
  "maha-shivratri-2027": "മഹാശിവരാത്രി 2027 — മാർച്ച് 6",
  "holi-2027": "ഹോളി 2027 — മാർച്ച് 22",
  "raksha-bandhan-2027": "രക്ഷാബന്ധൻ 2027 — ഓഗസ്റ്റ് 17",
  "diwali-2027": "ദീപാവലി 2027 — ഒക്ടോബർ 29"
 }
};
export const FESTIVAL_NOTE:Record<string,string>={
 "en": "Dates for India (Delhi panchang tradition). Regional custom can shift a festival by a day — check your city panchang before puja. First chat FREE.",
 "hi": "तारीखें भारत (दिल्ली पंचांग परंपरा) के अनुसार हैं। क्षेत्रीय परंपरा से त्योहार एक दिन आगे-पीछे हो सकता है — पूजा से पहले अपने शहर का पंचांग देखें। पहली चैट FREE।",
 "hinglish": "Dates India (Delhi panchang) ke hisab se hain. Ilaake ki parampara se tyohar ek din aage-peeche ho sakta hai — puja se pehle apne sheher ka panchang dekho. First Chat FREE.",
 "te": "తేదీలు భారతదేశం (ఢిల్లీ పంచాంగ సంప్రదాయం) ప్రకారం ఉన్నాయి. ప్రాంతీయ ఆచారం వల్ల పండుగ ఒక రోజు ముందు లేదా తర్వాత కావచ్చు — పూజకు ముందు మీ నగర పంచాంగం చూడండి. మొదటి చాట్ FREE.",
 "ta": "தேதிகள் இந்தியா (டெல்லி பஞ்சாங்க மரபு) படி உள்ளன. பிராந்திய வழக்கத்தால் பண்டிகை ஒரு நாள் முன்னதாகவோ பின்னதாகவோ இருக்கலாம் — பூஜைக்கு முன் உங்கள் நகர பஞ்சாங்கத்தைப் பார்க்கவும். முதல் சாட் FREE.",
 "kn": "ದಿನಾಂಕಗಳು ಭಾರತ (ದೆಹಲಿ ಪಂಚಾಂಗ ಸಂಪ್ರದಾಯ) ಪ್ರಕಾರ ಇವೆ. ಪ್ರಾದೇಶಿಕ ಆಚರಣೆಯಿಂದ ಹಬ್ಬ ಒಂದು ದಿನ ಮುಂದೆ ಅಥವಾ ಹಿಂದೆ ಆಗಬಹುದು — ಪೂಜೆಗೆ ಮೊದಲು ನಿಮ್ಮ ನಗರದ ಪಂಚಾಂಗ ನೋಡಿ. ಮೊದಲ ಚಾಟ್ FREE.",
 "bn": "তারিখগুলি ভারত (দিল্লি পঞ্জিকা ঐতিহ্য) অনুযায়ী। আঞ্চলিক রীতির কারণে উৎসব একদিন এগিয়ে বা পিছিয়ে যেতে পারে — পূজার আগে আপনার শহরের পঞ্জিকা দেখুন। প্রথম চ্যাট FREE।",
 "mr": "तारखा भारत (दिल्ली पंचांग परंपरा) नुसार आहेत. प्रादेशिक परंपरेमुळे सण एक दिवस पुढे किंवा मागे होऊ शकतो — पूजेपूर्वी तुमच्या शहराचे पंचांग पहा. पहिला चॅट FREE.",
 "gu": "તારીખો ભારત (દિલ્હી પંચાંગ પરંપરા) મુજબ છે. પ્રાદેશિક પરંપરાને કારણે તહેવાર એક દિવસ આગળ કે પાછળ થઈ શકે છે — પૂજા પહેલાં તમારા શહેરનું પંચાંગ જુઓ. પહેલી ચેટ FREE.",
 "ml": "തീയതികൾ ഇന്ത്യ (ഡൽഹി പഞ്ചാംഗ പാരമ്പര്യം) പ്രകാരമാണ്. പ്രാദേശിക ആചാരം കാരണം ഉത്സവം ഒരു ദിവസം മുന്നോട്ടോ പിന്നോട്ടോ മാറാം — പൂജയ്ക്ക് മുമ്പ് നിങ്ങളുടെ നഗരത്തിലെ പഞ്ചാംഗം നോക്കുക. ആദ്യ ചാറ്റ് FREE."
};
// FAQ — page par dikhne wala section + FAQPage JSON-LD, dono ek hi data se.
export const FESTIVAL_FAQ_HEADING:Record<string,string>={
 "en":"Frequently Asked Questions","hi":"अक्सर पूछे जाने वाले सवाल","hinglish":"Aksar Poochhe Jaane Wale Sawaal",
 "te":"తరచుగా అడిగే ప్రశ్నలు","ta":"அடிக்கடி கேட்கப்படும் கேள்விகள்","kn":"ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು",
 "bn":"প্রায়শই জিজ্ঞাসিত প্রশ্ন","mr":"वारंवार विचारले जाणारे प्रश्न","gu":"વારંવાર પૂછાતા પ્રશ્નો","ml":"പതിവ് ചോദ്യങ്ങൾ"
};
const FESTIVAL_FAQ_TEMPLATES:Record<string,{dateQ:string;dateA:string;regionQ:string;regionA:string;checkQ:string;checkA:string}>={
 "en":{dateQ:"{title} — what are the dates?",dateA:"{title}: {dates}. These dates follow the India (Delhi panchang) tradition.",regionQ:"Can the date be different in my city?",regionA:"Yes. Regional custom can shift a festival by a day, so the observance in your city may fall a day earlier or later.",checkQ:"What should I check before puja?",checkA:"Check the tithi, sunrise and shubh muhurat in your city panchang before puja."},
 "hi":{dateQ:"{title} — तारीखें कौन-कौन सी हैं?",dateA:"{title}: {dates}। ये तारीखें भारत (दिल्ली पंचांग) परंपरा के अनुसार हैं।",regionQ:"क्या मेरे शहर में तारीख अलग हो सकती है?",regionA:"हाँ। क्षेत्रीय परंपरा से त्योहार एक दिन आगे-पीछे हो सकता है, इसलिए आपके शहर में तारीख एक दिन पहले या बाद में पड़ सकती है।",checkQ:"पूजा से पहले क्या देखना चाहिए?",checkA:"पूजा से पहले अपने शहर के पंचांग में तिथि, सूर्योदय और शुभ मुहूर्त देखें।"},
 "hinglish":{dateQ:"{title} — dates kaun-kaun si hain?",dateA:"{title}: {dates}. Ye dates India (Delhi panchang) parampara ke hisab se hain.",regionQ:"Kya mere sheher me date alag ho sakti hai?",regionA:"Haan. Ilaake ki parampara se tyohar ek din aage-peeche ho sakta hai, isliye aapke sheher me date ek din pehle ya baad me pad sakti hai.",checkQ:"Puja se pehle kya dekhna chahiye?",checkA:"Puja se pehle apne sheher ke panchang me tithi, suryoday aur shubh muhurat dekho."},
 "te":{dateQ:"{title} — తేదీలు ఏమిటి?",dateA:"{title}: {dates}. ఈ తేదీలు భారతదేశం (ఢిల్లీ పంచాంగ) సంప్రదాయం ప్రకారం ఉన్నాయి.",regionQ:"నా నగరంలో తేదీ వేరుగా ఉండవచ్చా?",regionA:"అవును. ప్రాంతీయ ఆచారం వల్ల పండుగ ఒక రోజు ముందు లేదా తర్వాత కావచ్చు, కాబట్టి మీ నగరంలో తేదీ ఒక రోజు ముందు లేదా తర్వాత ఉండవచ్చు.",checkQ:"పూజకు ముందు ఏమి చూడాలి?",checkA:"పూజకు ముందు మీ నగర పంచాంగంలో తిథి, సూర్యోదయం మరియు శుభ ముహూర్తం చూడండి."},
 "ta":{dateQ:"{title} — தேதிகள் என்ன?",dateA:"{title}: {dates}. இந்த தேதிகள் இந்தியா (டெல்லி பஞ்சாங்க) மரபுப்படி உள்ளன.",regionQ:"என் நகரில் தேதி வேறுபடலாமா?",regionA:"ஆம். பிராந்திய வழக்கத்தால் பண்டிகை ஒரு நாள் முன்னதாகவோ பின்னதாகவோ இருக்கலாம், எனவே உங்கள் நகரில் தேதி ஒரு நாள் முன்னதாகவோ பின்னதாகவோ இருக்கலாம்.",checkQ:"பூஜைக்கு முன் என்ன பார்க்க வேண்டும்?",checkA:"பூஜைக்கு முன் உங்கள் நகர பஞ்சாங்கத்தில் திதி, சூரிய உதயம் மற்றும் சுப முகூர்த்தத்தைப் பார்க்கவும்."},
 "kn":{dateQ:"{title} — ದಿನಾಂಕಗಳು ಯಾವುವು?",dateA:"{title}: {dates}. ಈ ದಿನಾಂಕಗಳು ಭಾರತ (ದೆಹಲಿ ಪಂಚಾಂಗ) ಸಂಪ್ರದಾಯದ ಪ್ರಕಾರ ಇವೆ.",regionQ:"ನನ್ನ ನಗರದಲ್ಲಿ ದಿನಾಂಕ ಬೇರೆಯಾಗಬಹುದೇ?",regionA:"ಹೌದು. ಪ್ರಾದೇಶಿಕ ಆಚರಣೆಯಿಂದ ಹಬ್ಬ ಒಂದು ದಿನ ಮುಂದೆ ಅಥವಾ ಹಿಂದೆ ಆಗಬಹುದು, ಆದ್ದರಿಂದ ನಿಮ್ಮ ನಗರದಲ್ಲಿ ದಿನಾಂಕ ಒಂದು ದಿನ ಮುಂಚೆ ಅಥವಾ ನಂತರ ಬೀಳಬಹುದು.",checkQ:"ಪೂಜೆಗೆ ಮೊದಲು ಏನು ನೋಡಬೇಕು?",checkA:"ಪೂಜೆಗೆ ಮೊದಲು ನಿಮ್ಮ ನಗರದ ಪಂಚಾಂಗದಲ್ಲಿ ತಿಥಿ, ಸೂರ್ಯೋದಯ ಮತ್ತು ಶುಭ ಮುಹೂರ್ತ ನೋಡಿ."},
 "bn":{dateQ:"{title} — তারিখগুলি কী কী?",dateA:"{title}: {dates}। এই তারিখগুলি ভারত (দিল্লি পঞ্জিকা) ঐতিহ্য অনুযায়ী।",regionQ:"আমার শহরে তারিখ আলাদা হতে পারে কি?",regionA:"হ্যাঁ। আঞ্চলিক রীতির কারণে উৎসব একদিন এগিয়ে বা পিছিয়ে যেতে পারে, তাই আপনার শহরে তারিখ একদিন আগে বা পরে পড়তে পারে।",checkQ:"পূজার আগে কী দেখা উচিত?",checkA:"পূজার আগে আপনার শহরের পঞ্জিকায় তিথি, সূর্যোদয় এবং শুভ মুহূর্ত দেখুন।"},
 "mr":{dateQ:"{title} — तारखा कोणत्या आहेत?",dateA:"{title}: {dates}. या तारखा भारत (दिल्ली पंचांग) परंपरेनुसार आहेत.",regionQ:"माझ्या शहरात तारीख वेगळी असू शकते का?",regionA:"होय. प्रादेशिक परंपरेमुळे सण एक दिवस पुढे किंवा मागे होऊ शकतो, त्यामुळे तुमच्या शहरात तारीख एक दिवस आधी किंवा नंतर येऊ शकते.",checkQ:"पूजेपूर्वी काय पहावे?",checkA:"पूजेपूर्वी तुमच्या शहराच्या पंचांगात तिथी, सूर्योदय आणि शुभ मुहूर्त पहा."},
 "gu":{dateQ:"{title} — તારીખો કઈ છે?",dateA:"{title}: {dates}. આ તારીખો ભારત (દિલ્હી પંચાંગ) પરંપરા મુજબ છે.",regionQ:"શું મારા શહેરમાં તારીખ અલગ હોઈ શકે છે?",regionA:"હા. પ્રાદેશિક પરંપરાને કારણે તહેવાર એક દિવસ આગળ કે પાછળ થઈ શકે છે, તેથી તમારા શહેરમાં તારીખ એક દિવસ વહેલી કે મોડી આવી શકે છે.",checkQ:"પૂજા પહેલાં શું જોવું જોઈએ?",checkA:"પૂજા પહેલાં તમારા શહેરના પંચાંગમાં તિથિ, સૂર્યોદય અને શુભ મુહૂર્ત જુઓ."},
 "ml":{dateQ:"{title} — തീയതികൾ ഏതൊക്കെയാണ്?",dateA:"{title}: {dates}. ഈ തീയതികൾ ഇന്ത്യ (ഡൽഹി പഞ്ചാംഗ) പാരമ്പര്യ പ്രകാരമാണ്.",regionQ:"എന്റെ നഗരത്തിൽ തീയതി വ്യത്യസ്തമാകുമോ?",regionA:"അതെ. പ്രാദേശിക ആചാരം കാരണം ഉത്സവം ഒരു ദിവസം മുന്നോട്ടോ പിന്നോട്ടോ മാറാം, അതിനാൽ നിങ്ങളുടെ നഗരത്തിൽ തീയതി ഒരു ദിവസം മുമ്പോ ശേഷമോ ആകാം.",checkQ:"പൂജയ്ക്ക് മുമ്പ് എന്ത് നോക്കണം?",checkA:"പൂജയ്ക്ക് മുമ്പ് നിങ്ങളുടെ നഗരത്തിലെ പഞ്ചാംഗത്തിൽ തിഥി, സൂര്യോദയം, ശുഭ മുഹൂർത്തം എന്നിവ നോക്കുക."}
};
export function festivalFaqs(lang:string,slug:string,datesText:string):{q:string;a:string}[]{
 const t=FESTIVAL_FAQ_TEMPLATES[lang]||FESTIVAL_FAQ_TEMPLATES.en;
 const title=(FESTIVAL_TITLES[lang]||FESTIVAL_TITLES.en)[slug]||slug;
 const fill=(s:string)=>s.replaceAll("{title}",title).replaceAll("{dates}",datesText);
 return [{q:fill(t.dateQ),a:fill(t.dateA)},{q:t.regionQ,a:t.regionA},{q:t.checkQ,a:t.checkA}];
}
export function festivalRows(slug:string):[string,string][]{
 if(slug==="ekadashi-2027")return EKADASHI_2027.map(([d,n])=>[d,n+" Ekadashi"]);
 if(slug==="purnima-2027")return PURNIMA_2027.map(d=>[d,"Purnima"]);
 if(slug==="amavasya-2027")return AMAVASYA_2027.map(d=>[d,"Amavasya"]);
 const d=FESTIVAL_DATES[slug]; return d?[[d,slug.replace("-2027","").replaceAll("-"," ")]]:[];
}
