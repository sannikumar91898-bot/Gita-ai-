// lib/seo-index-data.ts — SEO Phase 1 ke naye pages ka shared data.
// Ek hi file se aata hai: sitemap.ts, rashi pages, astrologer pages.
// Isliye sitemap aur pages kabhi out-of-sync nahi hote.
// Content GitaTalk ka apna hai — kisi competitor ka text copy nahi kiya gaya.
import { SEO_LOCALES } from "@/lib/seo-meta";

export const SITE_URL = "https://www.gitatalk.in";

// Ek rashi ka "aaj ka margdarshan" — Hindi + Marathi drafts (Google, 2026-12-04).
// 10 ki 10 rashiyon me hai (Dhanu/Sagittarius follow-up me juda).
export type DailyGuidance = {
  mood: string;
  work: string;
  money: string;
  family: string;
  health: string;
  remedy: string;
};

export type ZodiacSign = {
  slug: string;
  hindiName: string;
  apiName: string; // /api/daily ke FALLBACK_DATA ki Roman key (Mesh, Vrishabh...). Devanagari hindiName API ko nahi bhejna.
  dateRange: string;
  element: "Fire" | "Earth" | "Air" | "Water";
  elementHi: string;
  rulingPlanet: string;
  rulingPlanetHi: string;
  metaTitleEn: string;
  metaDescEn: string;
  metaTitleHi: string;
  metaDescHi: string;
  metaTitleMr: string;
  metaDescMr: string;
  introEn: string;
  introHi: string;
  introMr: string;
  strengthsEn: string[];
  strengthsHi: string[];
  strengthsMr: string[];
  careerEn: string;
  careerHi: string;
  careerMr: string;
  loveEn: string;
  loveHi: string;
  loveMr: string;
  healthEn: string;
  healthHi: string;
  healthMr: string;
  dailyHi?: DailyGuidance;
  dailyMr?: DailyGuidance;
};

export const ZODIAC_SIGNS: ZodiacSign[] = [
  {
    slug: "aries",
    hindiName: "मेष",
    apiName: "Mesh",
    dateRange: "Mar 21 – Apr 19",
    element: "Fire",
    elementHi: "अग्नि",
    rulingPlanet: "Mars (Mangal)",
    rulingPlanetHi: "मंगल",
    metaTitleEn: "Aries Horoscope Today (Mesh Rashi) | Daily Rashifal – GitaTalk",
    metaDescEn:
      "Free Aries (Mesh) horoscope for today — career, love and health guidance, strengths, lucky element and ruling planet Mars. General guidance, not a prediction.",
    metaTitleHi: "मेष राशिफल आज | Aries Daily Horoscope – GitaTalk",
    metaTitleMr: "मेष राशिभविष्य आज | Aries Daily Horoscope – GitaTalk",
    metaDescHi:
      "मेष राशि का आज का मुफ्त राशिफल — करियर, प्रेम और स्वास्थ्य मार्गदर्शन, खूबियाँ, तत्व और स्वामी ग्रह मंगल। यह सामान्य मार्गदर्शन है, भविष्यवाणी नहीं।",
    metaDescMr:
      "मेष राशीचे आजचे मोफत राशिभविष्य — करिअर, प्रेम आणि आरोग्य मार्गदर्शन, गुणवैशिष्ट्ये, तत्व आणि अधिपती ग्रह मंगळ. हे सामान्य मार्गदर्शन आहे, भाकित नाही.",
    introEn:
      "Aries is the first sign of the zodiac — direct, energetic and quick to act. Ruled by Mars, Aries natives like a clear goal and an open road, and they would rather begin than wait for perfect conditions. Their honesty is their strength: what you see is what you get.",
    introHi:
      "मेष राशि चक्र की पहली राशि है — सीधी, ऊर्जावान और तुरंत काम शुरू करने वाली। इसके स्वामी मंगल हैं, इसलिए मेष राशि वालों को साफ लक्ष्य और खुला रास्ता पसंद होता है; वे सही मौके का इंतज़ार करने के बजाय शुरुआत करना पसंद करते हैं। उनकी ईमानदारी ही उनकी सबसे बड़ी ताकत है।",
    introMr:
      "मेष राशीचे लोक स्वभावानेच उत्साही, धाडसी आणि नेतृत्वगुण असलेले असतात. नवीन कामांची सुरुवात करण्यात ते नेहमीच पुढाकार घेतात.",
    strengthsEn: ["Courage to start first", "Honest, direct communication", "High energy and drive"],
    strengthsHi: ["पहले शुरुआत करने का साहस", "ईमानदार और सीधी बातचीत", "ऊँची ऊर्जा और जोश"],
    strengthsMr: ["आत्मविश्वास", "प्रामाणिकपणा", "वेगाने निर्णय घेण्याची क्षमता", "इतरांना मदत करण्याची वृत्ती"],
    careerEn:
      "You do your best work when the result is visible and the pace is fast. Lead a small task, finish it, and let the result speak. Avoid starting three things at once — one clear win today builds more momentum than three half-finished plans.",
    careerHi:
      "आप तब सबसे अच्छा काम करते हैं जब नतीजा साफ दिखे और गति तेज़ हो। कोई छोटा काम अपने हाथ में लें, उसे पूरा करें और नतीजे को बोलने दें। एक साथ तीन काम शुरू करने से बचें — आज एक साफ जीत, तीन अधूरे कामों से ज़्यादा आगे ले जाती है।",
    careerMr:
      "कामाच्या ठिकाणी तुमच्या नवीन कल्पनांचे कौतुक होईल. शांत डोक्याने नियोजन करून पुढे गेल्यास उत्तम प्रगती साधता येईल.",
    loveEn:
      "You show love by doing, not by long speeches. A small, honest gesture today means more than a grand promise. If something bothers you, say it calmly and early — silence turns a small issue into a big one for Aries.",
    loveHi:
      "आप प्यार लंबे भाषणों से नहीं, काम करके दिखाते हैं। आज एक छोटा और ईमानदार इशारा, बड़े वादे से ज़्यादा मायने रखता है। अगर कोई बात खटक रही है तो उसे शांति से और जल्दी कह दें — चुप्पी मेष राशि में छोटी बात को बड़ा बना देती है।",
    loveMr:
      "जोडीदारासोबत तुमच्या भावना प्रेमाने शेअर करा. परस्पर आदर आणि संयम तुमचे नाते अधिक घट्ट करतील.",
    healthEn:
      "Your energy is high, but it burns fast. Short bursts of exercise suit you better than long, dull routines. Drink enough water, and give your head and eyes rest from screens in the evening.",
    healthHi:
      "आपकी ऊर्जा ऊँची है, लेकिन जल्दी खर्च भी होती है। लंबे और उबाऊ व्यायाम से बेहतर है छोटी-छोटी तेज़ कसरत। पर्याप्त पानी पिएँ और शाम को आँखों व सिर को स्क्रीन से आराम दें।",
    healthMr:
      "सकाळी थोडा वेळ चालणे आणि पुरेसे पाणी पिणे यामुळे दिवसभर ताजेतवाने आणि उत्साही वाटेल.",
  },
  {
    slug: "taurus",
    hindiName: "वृषभ",
    apiName: "Vrishabh",
    dateRange: "Apr 20 – May 20",
    element: "Earth",
    elementHi: "पृथ्वी",
    rulingPlanet: "Venus (Shukra)",
    rulingPlanetHi: "शुक्र",
    metaTitleEn: "Taurus Horoscope Today (Vrishabh Rashi) | Daily Rashifal – GitaTalk",
    metaDescEn:
      "Free Taurus (Vrishabh) horoscope for today — career, love and health guidance, strengths, lucky element and ruling planet Venus. General guidance, not a prediction.",
    metaTitleHi: "वृषभ राशिफल आज | Taurus Daily Horoscope – GitaTalk",
    metaTitleMr: "वृषभ राशिभविष्य आज | Taurus Daily Horoscope – GitaTalk",
    metaDescHi:
      "वृषभ राशि का आज का मुफ्त राशिफल — करियर, प्रेम और स्वास्थ्य मार्गदर्शन, खूबियाँ, तत्व और स्वामी ग्रह शुक्र। यह सामान्य मार्गदर्शन है, भविष्यवाणी नहीं।",
    metaDescMr:
      "वृषभ राशीचे आजचे मोफत राशिभविष्य — करिअर, प्रेम आणि आरोग्य मार्गदर्शन, गुणवैशिष्ट्ये, तत्व आणि अधिपती ग्रह शुक्र. हे सामान्य मार्गदर्शन आहे, भाकित नाही.",
    introEn:
      "Taurus is the steady builder of the zodiac. Ruled by Venus, Taurus natives value comfort, loyalty and things done properly. They move slowly, but once they decide, they rarely turn back — and that patience is exactly what makes their progress last.",
    introHi:
      "वृषभ राशि चक्र की स्थिर और मज़बूत नींव बनाने वाली राशि है। इसके स्वामी शुक्र हैं, इसलिए वृषभ राशि वालों को आराम, वफ़ादारी और काम का सही तरीके से होना पसंद है। वे धीरे चलते हैं, लेकिन एक बार फैसला कर लें तो पीछे नहीं हटते — और यही धैर्य उनकी तरक्की को टिकाऊ बनाता है।",
    introMr:
      "वृषभ राशीचे लोक स्थिर, संयमी आणि कलात्मक दृष्टिकोन असलेले असतात. त्यांना जीवनात शांतता आणि विश्वास अधिक प्रिय असतो.",
    strengthsEn: ["Patience and staying power", "Loyalty you can rely on", "A calm, practical eye for money"],
    strengthsHi: ["धैर्य और टिके रहने की ताकत", "भरोसेमंद वफ़ादारी", "पैसे को लेकर शांत और व्यावहारिक नज़र"],
    strengthsMr: ["सहनशीलता", "विश्वासार्हता", "कठोर परिश्रम", "व्यावहारिक विचार करण्याची पद्धत"],
    careerEn:
      "Slow and steady wins your day. Finish one pending task properly instead of chasing something new. Money matters improve when you write the numbers down — a small budget check today prevents a worry next week.",
    careerHi:
      "धीरे और स्थिर चलना आज आपका दिन बना देगा। कुछ नया शुरू करने के बजाय एक रुका हुआ काम ठीक से पूरा करें। पैसे के मामले तब सुधरते हैं जब आप हिसाब लिखकर रखते हैं — आज एक छोटी बजट जाँच, अगले हफ़्ते की चिंता बचा लेती है।",
    careerMr:
      "तुमच्या सातत्यपूर्ण मेहनतीला योग्य दाद मिळेल. आर्थिक बाबतीत विचारपूर्वक घेतलेले निर्णय स्थिरता देतील.",
    loveEn:
      "You love through consistency — showing up, remembering small things, keeping promises. Today, a quiet meal together or an honest talk does more than a big surprise. If you feel possessive, say what you need instead of holding it in.",
    loveHi:
      "आपका प्यार निरंतरता से दिखता है — साथ निभाना, छोटी बातें याद रखना, वादे पूरे करना। आज साथ बैठकर शांति से खाना या ईमानदार बातचीत, किसी बड़े सरप्राइज़ से ज़्यादा असर करती है। अगर मन में अधिकार की भावना आए तो उसे दबाने के बजाय साफ कह दें कि आपको क्या चाहिए।",
    loveMr:
      "कुटुंबातील सदस्य आणि जोडीदारासोबत आनंदाचा वेळ घालवाल. प्रेमाचे दोन गोड शब्द नात्यात गोडवा आणतील.",
    healthEn:
      "Your body likes routine: regular meals, regular sleep, regular movement. Avoid heavy, late dinners and give your throat and neck some care — warm water and light stretching help more than you expect.",
    healthHi:
      "आपके शरीर को दिनचर्या पसंद है — समय पर खाना, समय पर नींद, नियमित हलचल। देर रात भारी खाना खाने से बचें और गले व गर्दन का ध्यान रखें — गुनगुना पानी और हल्की स्ट्रेचिंग उम्मीद से ज़्यादा मदद करती है।",
    healthMr:
      "वेळेवर सकस आहार घेणे आणि पुरेशी विश्रांती घेणे शारीरिक व मानसिक आरोग्य उत्तम ठेवेल.",
  },
  {
    slug: "gemini",
    hindiName: "मिथुन",
    apiName: "Mithun",
    dateRange: "May 21 – Jun 20",
    element: "Air",
    elementHi: "वायु",
    rulingPlanet: "Mercury (Budh)",
    rulingPlanetHi: "बुध",
    metaTitleEn: "Gemini Horoscope Today (Mithun Rashi) | Daily Rashifal – GitaTalk",
    metaDescEn:
      "Free Gemini (Mithun) horoscope for today — career, love and health guidance, strengths, lucky element and ruling planet Mercury. General guidance, not a prediction.",
    metaTitleHi: "मिथुन राशिफल आज | Gemini Daily Horoscope – GitaTalk",
    metaTitleMr: "मिथुन राशिभविष्य आज | Gemini Daily Horoscope – GitaTalk",
    metaDescHi:
      "मिथुन राशि का आज का मुफ्त राशिफल — करियर, प्रेम और स्वास्थ्य मार्गदर्शन, खूबियाँ, तत्व और स्वामी ग्रह बुध। यह सामान्य मार्गदर्शन है, भविष्यवाणी नहीं।",
    metaDescMr:
      "मिथुन राशीचे आजचे मोफत राशिभविष्य — करिअर, प्रेम आणि आरोग्य मार्गदर्शन, गुणवैशिष्ट्ये, तत्व आणि अधिपती ग्रह बुध. हे सामान्य मार्गदर्शन आहे, भाकित नाही.",
    introEn:
      "Gemini is the curious communicator of the zodiac. Ruled by Mercury, Gemini natives learn fast, talk well and connect people and ideas. Their mind needs variety — the same routine every day feels like a cage, while one new thing to learn makes the whole day lighter.",
    introHi:
      "मिथुन राशि चक्र की जिज्ञासु और बातचीत में माहिर राशि है। इसके स्वामी बुध हैं, इसलिए मिथुन राशि वाले जल्दी सीखते हैं, अच्छा बोलते हैं और लोगों व विचारों को जोड़ते हैं। उनके दिमाग को विविधता चाहिए — हर दिन एक जैसी दिनचर्या उन्हें पिंजरा लगती है, जबकि एक नई चीज़ सीखना पूरा दिन हल्का कर देता है।",
    introMr:
      "मिथुन राशीचे लोक तल्लख बुद्धीचे, जिज्ञासू आणि उत्तम संवादकौशल्य असलेले असतात. नवीन गोष्टी शिकण्याची त्यांना नेहमीच उत्सुकता असते.",
    strengthsEn: ["Quick learning and curiosity", "Clear, lively communication", "Adapting fast to change"],
    strengthsHi: ["तेज़ सीखने की क्षमता और जिज्ञासा", "साफ और जीवंत बातचीत", "बदलाव में जल्दी ढल जाना"],
    strengthsMr: ["हुशारी", "सर्वांशी सहज मिसळण्याचा स्वभाव", "सर्जनशीलता", "परिस्थितीनुसार जुळवून घेण्याची कला"],
    careerEn:
      "Your best work today involves words, people or learning something new. Write the email, make the call, ask the question you have been postponing. Finish one thing before starting the next — your ideas are good, they only need a finish line.",
    careerHi:
      "आज आपका सबसे अच्छा काम शब्दों, लोगों या कुछ नया सीखने से जुड़ा है। वह ईमेल लिखें, वह कॉल करें, वह सवाल पूछें जिसे आप टाल रहे थे। अगला काम शुरू करने से पहले एक काम पूरा करें — आपके विचार अच्छे हैं, उन्हें सिर्फ एक मंज़िल चाहिए।",
    careerMr:
      "तुमची बोलण्याची शैली आणि स्पष्ट विचार नवीन संधी घेऊन येतील. महत्त्वाच्या चर्चांमध्ये यश मिळेल.",
    loveEn:
      "You fall in love with conversation first. Ask a real question today and actually listen to the answer — that is the fastest way to closeness for you. If you feel restless in a relationship, it is usually boredom talking, not the relationship ending.",
    loveHi:
      "आपको पहले बातचीत से प्यार होता है। आज एक सच्चा सवाल पूछें और जवाब को सच में सुनें — यही आपके लिए नज़दीकी का सबसे तेज़ रास्ता है। अगर रिश्ते में बेचैनी लगे तो अक्सर वह ऊब होती है, रिश्ते का अंत नहीं।",
    loveMr:
      "मैत्रीपूर्ण संवाद तुमच्या प्रेमजीवनात नवीन उत्साह भरेल. मोकळेपणाने बोलल्याने गैरसमज दूर होतील.",
    healthEn:
      "Your mind races, so your body needs a way to slow it down. A short walk without your phone, or ten slow breaths before bed, works better than another hour of scrolling. Protect your sleep — a tired Gemini overthinks everything.",
    healthHi:
      "आपका दिमाग तेज़ दौड़ता है, इसलिए शरीर को उसे धीमा करने का तरीका चाहिए। बिना फ़ोन के छोटी सैर, या सोने से पहले दस धीमी साँसें, एक घंटे की स्क्रॉलिंग से ज़्यादा असर करती हैं। नींद की रक्षा करें — थका हुआ मिथुन हर बात पर ज़्यादा सोचता है।",
    healthMr:
      "डोळ्यांना आणि मनाला विश्रांती देण्यासाठी स्क्रीनचा वापर कमी करा आणि निसर्गाच्या सान्निध्यात थोडा वेळ घालवा.",
    dailyHi: {
      mood: "आज आपका मन नए विचारों और उत्साह से भरा रहेगा। दोस्तों या सहकर्मियों से बातचीत करके आपको मानसिक हल्कापन महसूस होगा।",
      work: "कार्यक्षेत्र में आपकी बातचीत करने की कला काम आएगी। कोई रुका हुआ प्रोजेक्ट आज आपकी सूझबूझ से आगे बढ़ सकता है।",
      money: "आर्थिक स्थिति संतुलित रहेगी। किसी भी नए खर्च से पहले थोड़ा विचार करना आपके लिए फायदेमंद रहेगा।",
      family: "घर में हंसी-खुशी का माहौल रहेगा। अपनों के साथ बैठकर दिल की बात साझा करने से रिश्तों में मिठास बढ़ेगी।",
      health: "सेहत सामान्य और ऊर्जावान रहेगी। ताज़ी हवा में थोड़ी देर टहलना आपके मन को तरोताज़ा रखेगा।",
      remedy: "आज किसी पक्षी को दाना डालें या हरी मूंग का दान करें।",
    },
    dailyMr: {
      mood: "आज तुमचे मन नवीन विचारांनी आणि उत्साहाने भरलेले राहील. मित्रांशी किंवा सहकाऱ्यांशी मनमोकळ्या गप्पा मारल्याने तुम्हाला खूप हलके वाटेल.",
      work: "कामाच्या ठिकाणी तुमचे संभाषण कौशल्य उपयोगी पडेल. रखडलेले एखादे काम आज तुमच्या हुशारीने मार्गी लागू शकते.",
      money: "आर्थिक बाजू समाधानी राहील. कोणताही मोठा खर्च करण्यापूर्वी थोडा विचार करणे तुमच्या फायद्याचे ठरेल.",
      family: "घरात आनंदी वातावरण राहील. कुटुंबासोबत बसून संवाद साधल्याने नात्यांमधील जिव्हाळा अधिक वाढेल.",
      health: "तुमची प्रकृती उत्तम आणि उत्साही राहील. मोकळ्या हवेत थोडा वेळ चालण्याने मन प्रसन्न राहील.",
      remedy: "आज पक्ष्यांना दाणे टाका किंवा हिरव्या मुगाचे दान करा.",
    },
  },
  {
    slug: "cancer",
    hindiName: "कर्क",
    apiName: "Karka",
    dateRange: "Jun 21 – Jul 22",
    element: "Water",
    elementHi: "जल",
    rulingPlanet: "Moon (Chandra)",
    rulingPlanetHi: "चंद्रमा",
    metaTitleEn: "Cancer Horoscope Today (Kark Rashi) | Daily Rashifal – GitaTalk",
    metaDescEn:
      "Free Cancer (Kark) horoscope for today — career, love and health guidance, strengths, lucky element and ruling planet Moon. General guidance, not a prediction.",
    metaTitleHi: "कर्क राशिफल आज | Cancer Daily Horoscope – GitaTalk",
    metaTitleMr: "कर्क राशिभविष्य आज | Cancer Daily Horoscope – GitaTalk",
    metaDescHi:
      "कर्क राशि का आज का मुफ्त राशिफल — करियर, प्रेम और स्वास्थ्य मार्गदर्शन, खूबियाँ, तत्व और स्वामी ग्रह चंद्रमा। यह सामान्य मार्गदर्शन है, भविष्यवाणी नहीं।",
    metaDescMr:
      "कर्क राशीचे आजचे मोफत राशिभविष्य — करिअर, प्रेम आणि आरोग्य मार्गदर्शन, गुणवैशिष्ट्ये, तत्व आणि अधिपती ग्रह चंद्र. हे सामान्य मार्गदर्शन आहे, भाकित नाही.",
    introEn:
      "Cancer is the caring protector of the zodiac. Ruled by the Moon, Cancer natives feel deeply and remember everything — especially how people made them feel. Home and family are their anchor, and their intuition is often right long before logic catches up.",
    introHi:
      "कर्क राशि चक्र की देखभाल करने वाली और रक्षा करने वाली राशि है। इसके स्वामी चंद्रमा हैं, इसलिए कर्क राशि वाले गहराई से महसूस करते हैं और सब कुछ याद रखते हैं — खासकर यह कि लोगों ने उन्हें कैसा महसूस कराया। घर और परिवार उनका सहारा हैं, और उनकी अंतर्ज्ञान अक्सर तर्क से पहले ही सही होती है।",
    introMr:
      "कर्क राशीचे लोक संवेदनशील, प्रेमळ आणि कुटुंबाला सर्वोच्च प्राधान्य देणारे असतात. त्यांची अंतःप्रेरणा खूप प्रबळ असते.",
    strengthsEn: ["Deep intuition", "Loyalty to family and home", "A memory that protects others"],
    strengthsHi: ["गहरी अंतर्ज्ञान", "परिवार और घर के प्रति वफ़ादारी", "दूसरों की रक्षा करने वाली याददाश्त"],
    strengthsMr: ["दयाळूपणा", "इतरांच्या भावना समजून घेण्याची वृत्ती", "समर्पण", "काळजी घेणारा स्वभाव"],
    careerEn:
      "You work best when you feel safe and appreciated. Today, protect your focus: say no to one extra demand, and finish the task that actually matters. Quiet, steady effort suits you far more than loud self-promotion.",
    careerHi:
      "आप तब सबसे अच्छा काम करते हैं जब आप सुरक्षित और सराहे हुए महसूस करते हैं। आज अपने ध्यान की रक्षा करें — एक अतिरिक्त माँग को ना कहें, और वह काम पूरा करें जो सच में मायने रखता है। शांत और स्थिर मेहनत आपको ज़ोर-शोर से अपनी तारीफ़ करने से कहीं ज़्यादा सूट करती है।",
    careerMr:
      "कामाच्या ठिकाणी तुमच्या जबाबदार वागणुकीचा आदर केला जाईल. शांतपणे काम केल्याने चांगले परिणाम मिळतील.",
    loveEn:
      "You love by caring in small, daily ways — a cooked meal, a remembered detail, a check-in call. Today, tell your person one thing you appreciate about them. And if you feel hurt, say so gently instead of withdrawing into silence.",
    loveHi:
      "आपका प्यार छोटी-छोटी रोज़ की देखभाल से दिखता है — बना हुआ खाना, याद रखी गई छोटी बात, हाल-चाल पूछने वाला कॉल। आज अपने साथी को एक बात बताएँ जो आपको उनमें अच्छी लगती है। और अगर दुख पहुँचा हो तो चुप्पी में जाने के बजाय धीरे से कह दें।",
    loveMr:
      "प्रियजनांशी भावनिक नाते अधिक दृढ होईल. घरात आनंदी आणि प्रेमळ वातावरण राहील.",
    healthEn:
      "Your mood and your stomach are closely linked, so eat calmly and on time. Warm, simple food and an early night help you more than any supplement. If worry keeps you up, write it down before bed and let the paper hold it.",
    healthHi:
      "आपका मन और पेट गहराई से जुड़े हैं, इसलिए शांति से और समय पर खाएँ। गुनगुना, सादा खाना और जल्दी सोना किसी भी दवा से ज़्यादा मदद करता है। अगर चिंता सोने न दे तो सोने से पहले उसे लिख लें और काग़ज़ को सँभालने दें।",
    healthMr:
      "मन शांत ठेवण्यासाठी आवडते संगीत ऐका आणि पचायला हलका व पौष्टिक आहार घ्या.",
    dailyHi: {
      mood: "आज आपका मन शांत और भावनात्मक रूप से संतुलित रहेगा। खुद पर भरोसा रखें, आपकी अंतरात्मा आपको सही दिशा दिखाएगी।",
      work: "कामकाज में धैर्य से आगे बढ़ें। आपकी शांत कार्यशैली और मेहनत आज वरिष्ठ लोगों को प्रभावित करेगी।",
      money: "पैसों के मामले में दिन सुरक्षित है। बचत करने की आपकी आदत आज आपको मानसिक सुकून देगी।",
      family: "परिवार के साथ बिताया गया समय आज आपकी सबसे बड़ी ताकत बनेगा। घर के बड़ों का आशीर्वाद और स्नेह मिलेगा।",
      health: "सेहत अच्छी रहेगी। पर्याप्त पानी पिएं और रात को समय पर आराम करें ताकि मन शांत रहे।",
      remedy: "आज शिवलिंग पर थोड़ा सा जल अर्पित करें या किसी ज़रूरतमंद को दूध का दान करें।",
    },
    dailyMr: {
      mood: "आज तुमचे मन शांत आणि भावनिकदृष्ट्या स्थिर राहील. स्वतःवर विश्वास ठेवा, तुमचे मन तुम्हाला योग्य मार्ग दाखवेल.",
      work: "कामाच्या ठिकाणी संयमाने पुढे जा. तुमची शांतपणे काम करण्याची पद्धत आज वरिष्ठांना नक्कीच आवडेल.",
      money: "पैशांच्या बाबतीत आजचा दिवस सुरक्षित आहे. बचतीची तुमची सवय तुम्हाला मानसिक समाधान देईल.",
      family: "कुटुंबासोबत घालवलेला वेळ आज तुम्हाला नवी ऊर्जा देईल. घरातील वडीलधाऱ्यांचा आशीर्वाद आणि प्रेम लाभेल.",
      health: "प्रकृती चांगली राहील. दिवसभरात भरपूर पाणी प्या आणि पुरेशी विश्रांती घ्या.",
      remedy: "आज महादेवाला थोडे पाणी अर्पण करा किंवा गरजू व्यक्तीला दूध दान करा.",
    },
  },
  {
    slug: "leo",
    hindiName: "सिंह",
    apiName: "Simha",
    dateRange: "Jul 23 – Aug 22",
    element: "Fire",
    elementHi: "अग्नि",
    rulingPlanet: "Sun (Surya)",
    rulingPlanetHi: "सूर्य",
    metaTitleEn: "Leo Horoscope Today (Singh Rashi) | Daily Rashifal – GitaTalk",
    metaDescEn:
      "Free Leo (Singh) horoscope for today — career, love and health guidance, strengths, lucky element and ruling planet Sun. General guidance, not a prediction.",
    metaTitleHi: "सिंह राशिफल आज | Leo Daily Horoscope – GitaTalk",
    metaTitleMr: "सिंह राशिभविष्य आज | Leo Daily Horoscope – GitaTalk",
    metaDescHi:
      "सिंह राशि का आज का मुफ्त राशिफल — करियर, प्रेम और स्वास्थ्य मार्गदर्शन, खूबियाँ, तत्व और स्वामी ग्रह सूर्य। यह सामान्य मार्गदर्शन है, भविष्यवाणी नहीं।",
    metaDescMr:
      "सिंह राशीचे आजचे मोफत राशिभविष्य — करिअर, प्रेम आणि आरोग्य मार्गदर्शन, गुणवैशिष्ट्ये, तत्व आणि अधिपती ग्रह सूर्य. हे सामान्य मार्गदर्शन आहे, भाकित नाही.",
    introEn:
      "Leo is the warm-hearted leader of the zodiac. Ruled by the Sun, Leo natives shine when they can create, lead and be appreciated for it. Their generosity is real — they love making the people around them feel special, and they expect the same warmth back.",
    introHi:
      "सिंह राशि चक्र की गर्मजोशी से भरी नेतृत्व वाली राशि है। इसके स्वामी सूर्य हैं, इसलिए सिंह राशि वाले तब चमकते हैं जब वे कुछ रच सकें, नेतृत्व कर सकें और उसके लिए सराहे जाएँ। उनकी उदारता सच्ची होती है — वे अपने आसपास के लोगों को खास महसूस कराना पसंद करते हैं, और बदले में वही गर्मजोशी चाहते हैं।",
    introMr:
      "सिंह राशीचे लोक आत्मविश्वासू, उदार मनाचे आणि नैसर्गिक नेतृत्वगुण असलेले असतात. ते जिथे जातात तिथे आपल्या सकारात्मक ऊर्जेने सर्वांना प्रभावित करतात.",
    strengthsEn: ["Natural leadership", "Generosity and warmth", "Courage to stand out"],
    strengthsHi: ["स्वाभाविक नेतृत्व", "उदारता और गर्मजोशी", "आगे आकर खड़े होने का साहस"],
    strengthsMr: ["धैर्य", "सर्जनशीलता", "मोठे मन", "इतरांना प्रोत्साहन देण्याची वृत्ती"],
    careerEn:
      "Take the lead on one thing today — a meeting, a decision, a creative idea. People follow your confidence when it is steady, not loud. Share the credit generously; it comes back to you as trust, and trust is what builds your position.",
    careerHi:
      "आज एक चीज़ में आगे आकर नेतृत्व करें — कोई मीटिंग, कोई फैसला, कोई रचनात्मक विचार। लोग आपके आत्मविश्वास का अनुसरण तब करते हैं जब वह स्थिर हो, शोर भरा नहीं। श्रेय उदारता से बाँटें; वह भरोसे के रूप में लौटता है, और भरोसा ही आपकी जगह बनाता है।",
    careerMr:
      "तुमची कला आणि कौशल्य दाखवण्यासाठी उत्तम संधी मिळतील. सहकाऱ्यांसोबत मिळून काम केल्यास यश सोपे होईल.",
    loveEn:
      "You love big and you love to be loved back visibly. A genuine compliment today — given or received — can change the whole mood. If you feel ignored, ask for attention directly; hinting and hoping only builds frustration.",
    loveHi:
      "आप बड़े दिल से प्यार करते हैं और बदले में साफ तौर पर प्यार पाना चाहते हैं। आज एक सच्ची तारीफ़ — देना या पाना — पूरा माहौल बदल सकती है। अगर अनदेखा महसूस हो तो सीधे ध्यान माँगें; इशारों और उम्मीद में रहना सिर्फ निराशा बढ़ाता है।",
    loveMr:
      "जोडीदाराप्रती दाखवलेले प्रेम आणि आदर नात्यात आनंद निर्माण करतील. एकत्र वेळ घालवल्याने मनाला प्रसन्नता मिळेल.",
    healthEn:
      "Your heart and back ask for attention when you overwork. Stand tall, stretch your spine, and take a real lunch break away from your desk. A little sunshine and movement in the morning sets your energy for the whole day.",
    healthHi:
      "जब आप ज़्यादा काम करते हैं तो दिल और पीठ ध्यान माँगते हैं। सीधे खड़े हों, रीढ़ को स्ट्रेच करें और डेस्क से दूर रहकर असली लंच ब्रेक लें। सुबह थोड़ी धूप और हलचल पूरे दिन की ऊर्जा तय कर देती है।",
    healthMr:
      "सकाळच्या कोवळ्या उन्हात थोडा वेळ चालणे आणि नियमित व्यायाम करणे शरीरात नवीन ऊर्जा निर्माण करेल.",
    dailyHi: {
      mood: "आज आपके अंदर गजब का आत्मविश्वास और सकारात्मक ऊर्जा रहेगी। आप जिस भी काम को हाथ में लेंगे, उसे पूरे उत्साह से पूरा करेंगे।",
      work: "कार्यक्षेत्र में आपकी नेतृत्व क्षमता निखर कर सामने आएगी। टीम के लोग आपकी सलाह और मार्गदर्शन का सम्मान करेंगे।",
      money: "आर्थिक पक्ष मजबूत बना रहेगा। मेहनत का उचित फल मिलने से मन में संतोष और प्रसन्नता रहेगी।",
      family: "परिवार में आपकी बातों को महत्व मिलेगा। अपनों की खुशी के लिए आप कोई छोटा सा सरप्राइज प्लान कर सकते हैं।",
      health: "आप खुद को फिट और ऊर्जावान महसूस करेंगे। सुबह की धूप लेना और हल्का व्यायाम करना आपके लिए लाभकारी रहेगा।",
      remedy: "सुबह उगते सूर्य को तांबे के लोटे से जल अर्पित करें।",
    },
    dailyMr: {
      mood: "आज तुमच्यामध्ये कमालीचा आत्मविश्वास आणि सकारात्मक ऊर्जा राहील. तुम्ही हाती घेतलेले कोणतेही काम पूर्ण उत्साहाने पूर्ण कराल.",
      work: "कामाच्या ठिकाणी तुमचे नेतृत्वगुण उठून दिसतील. सहकारी तुमच्या सल्ल्याचा आणि मार्गदर्शनाचा आदर करतील.",
      money: "आर्थिक बाजू भक्कम राहील. तुमच्या मेहनतीचे योग्य फळ मिळाल्याने मनात समाधान राहील.",
      family: "घरात तुमच्या मताला महत्त्व दिले जाईल. कुटुंबाच्या आनंदासाठी तुम्ही एखादी छान योजना आखू शकता.",
      health: "तुम्ही स्वतःला तंदुरुस्त आणि उत्साही अनुभवाल. सकाळचे कोवळे ऊन घेणे आणि हलका व्यायाम करणे फायदेशीर ठरेल.",
      remedy: "सकाळी उगवत्या सूर्याला तांब्याच्या तांब्यातून पाणी अर्पण करा.",
    },
  },
  {
    slug: "virgo",
    hindiName: "कन्या",
    apiName: "Kanya",
    dateRange: "Aug 23 – Sep 22",
    element: "Earth",
    elementHi: "पृथ्वी",
    rulingPlanet: "Mercury (Budh)",
    rulingPlanetHi: "बुध",
    metaTitleEn: "Virgo Horoscope Today (Kanya Rashi) | Daily Rashifal – GitaTalk",
    metaDescEn:
      "Free Virgo (Kanya) horoscope for today — career, love and health guidance, strengths, lucky element and ruling planet Mercury. General guidance, not a prediction.",
    metaTitleHi: "कन्या राशिफल आज | Virgo Daily Horoscope – GitaTalk",
    metaTitleMr: "कन्या राशिभविष्य आज | Virgo Daily Horoscope – GitaTalk",
    metaDescHi:
      "कन्या राशि का आज का मुफ्त राशिफल — करियर, प्रेम और स्वास्थ्य मार्गदर्शन, खूबियाँ, तत्व और स्वामी ग्रह बुध। यह सामान्य मार्गदर्शन है, भविष्यवाणी नहीं।",
    metaDescMr:
      "कन्या राशीचे आजचे मोफत राशिभविष्य — करिअर, प्रेम आणि आरोग्य मार्गदर्शन, गुणवैशिष्ट्ये, तत्व आणि अधिपती ग्रह बुध. हे सामान्य मार्गदर्शन आहे, भाकित नाही.",
    introEn:
      "Virgo is the careful craftsperson of the zodiac. Ruled by Mercury, Virgo natives notice what others miss and fix what others leave broken. They are not fussy for the sake of it — they genuinely believe that doing a thing well is a form of respect.",
    introHi:
      "कन्या राशि चक्र की सावधानी से काम करने वाली शिल्पकार राशि है। इसके स्वामी बुध हैं, इसलिए कन्या राशि वाले वह देख लेते हैं जो दूसरों से छूट जाता है, और वह ठीक कर देते हैं जो दूसरे टूटा छोड़ देते हैं। वे बेवजह नुक्ताचीनी नहीं करते — वे सच में मानते हैं कि किसी काम को अच्छी तरह करना ही सम्मान है।",
    introMr:
      "कन्या राशीचे लोक शिस्तबद्ध, विश्लेषक विचार करणारे आणि सेवाभावी असतात. प्रत्येक काम अतिशय काळजीपूर्वक आणि अचूकपणे करायला त्यांना आवडते.",
    strengthsEn: ["An eye for detail", "Practical problem-solving", "Reliability — they finish what they start"],
    strengthsHi: ["बारीकियों पर नज़र", "व्यावहारिक समस्या सुलझाना", "भरोसा — जो शुरू करते हैं उसे पूरा करते हैं"],
    strengthsMr: ["सूक्ष्म निरीक्षण शक्ती", "प्रामाणिकपणा", "संयम", "इतरांना मदत करण्याची वृत्ती"],
    careerEn:
      "Your strength today is order: make a short list, do the hardest item first, and clear one small mess that has been slowing you down. Do not rewrite the whole plan — improve one step and move on. Good enough, finished, beats perfect, pending.",
    careerHi:
      "आज आपकी ताकत व्यवस्था है — छोटी सूची बनाएँ, सबसे कठिन काम पहले करें, और एक छोटी गड़बड़ी साफ करें जो आपको धीमा कर रही है। पूरी योजना दोबारा मत लिखें — एक कदम सुधारें और आगे बढ़ें। पूरा हुआ अच्छा काम, रुके हुए परफेक्ट काम से बेहतर है।",
    careerMr:
      "तुमच्या नियोजनबद्ध कार्यपद्धतीमुळे कठीण कामेही सहज पूर्ण होतील. वरिष्ठांकडून तुमच्या कामाचे कौतुक होईल.",
    loveEn:
      "You show love by helping — fixing, organising, remembering. Today, say the caring thing out loud too, because your partner cannot always see the love inside the help. And accept help when it is offered; receiving is also part of closeness.",
    loveHi:
      "आपका प्यार मदद करके दिखता है — ठीक करना, व्यवस्था करना, याद रखना। आज वह देखभाल वाली बात ज़ुबान से भी कह दें, क्योंकि आपका साथी मदद के अंदर छिपा प्यार हमेशा नहीं देख पाता। और जब मदद मिले तो उसे स्वीकार भी करें; लेना भी नज़दीकी का हिस्सा है।",
    loveMr:
      "जोडीदारासोबत लहानसहान गोष्टी शेअर करणे आणि त्यांची काळजी घेणे नाते अधिक मजबूत करेल.",
    healthEn:
      "Your digestion mirrors your mind: when you rush and worry, your stomach complains. Eat slowly, chew properly, and keep one regular walk in your day. Small, consistent habits suit you far better than sudden strict routines.",
    healthHi:
      "आपकी पाचन क्रिया आपके मन का आईना है — जब आप जल्दी करते हैं और चिंता करते हैं, तो पेट शिकायत करता है। धीरे खाएँ, ठीक से चबाएँ और दिन में एक नियमित सैर रखें। अचानक सख्त दिनचर्या से बेहतर हैं छोटी, लगातार आदतें।",
    healthMr:
      "नियमित दिनचर्या, संतुलित आहार आणि पुरेशी झोप तुमचे आरोग्य खूप सुधारेल.",
    dailyHi: {
      mood: "आज आपका मन बिल्कुल साफ और सुलझा हुआ रहेगा। हर काम को सही तरीके और योजना से करने से आपको सुकून मिलेगा।",
      work: "ऑफिस या व्यापार में आपकी बारीकियों पर पकड़ आज आपको बड़ी सफलता दिलाएगी। अधूरे काम समय पर पूरे होंगे।",
      money: "पैसों का हिसाब-किताब बिल्कुल सही रहेगा। फिजूलखर्ची पर नियंत्रण रखने से आपकी बचत बढ़ेगी।",
      family: "परिवार के सदस्यों की छोटी-छोटी ज़रूरतों का ध्यान रखने से घर में शांति और अपनापन बना रहेगा।",
      health: "सेहत सामान्य और अच्छी रहेगी। सादा और घर का बना पौष्टिक भोजन आपको दिन भर सक्रिय रखेगा।",
      remedy: "आज गौ माता को हरा चारा या पालक खिलाएं।",
    },
    dailyMr: {
      mood: "आज तुमचे मन अगदी शांत आणि स्पष्ट राहील. प्रत्येक काम योग्य नियोजनाने केल्यामुळे तुम्हाला समाधान मिळेल.",
      work: "ऑफिसमध्ये किंवा व्यवसायात तुमचे बारकाईने लक्ष देणे आज तुम्हाला चांगले यश मिळवून देईल. अपूर्ण कामे वेळेत पूर्ण होतील.",
      money: "पैशांचे नियोजन अगदी चोख राहील. अनावश्यक खर्च टाळल्यामुळे तुमच्या बचतीत वाढ होईल.",
      family: "घरातील सदस्यांच्या लहान-सहान गरजांकडे लक्ष दिल्याने कुटुंबात आपुलकी आणि शांतता टिकून राहील.",
      health: "प्रकृती उत्तम राहील. घरचे साधे आणि पौष्टिक अन्न तुम्हाला दिवसभर ताजेतवाने ठेवेल.",
      remedy: "आज गाईला हिरवा चारा किंवा पालक खाऊ घाला.",
    },
  },
  {
    slug: "libra",
    hindiName: "तुला",
    apiName: "Tula",
    dateRange: "Sep 23 – Oct 22",
    element: "Air",
    elementHi: "वायु",
    rulingPlanet: "Venus (Shukra)",
    rulingPlanetHi: "शुक्र",
    metaTitleEn: "Libra Horoscope Today (Tula Rashi) | Daily Rashifal – GitaTalk",
    metaDescEn:
      "Free Libra (Tula) horoscope for today — career, love and health guidance, strengths, lucky element and ruling planet Venus. General guidance, not a prediction.",
    metaTitleHi: "तुला राशिफल आज | Libra Daily Horoscope – GitaTalk",
    metaTitleMr: "तूळ राशिभविष्य आज | Libra Daily Horoscope – GitaTalk",
    metaDescHi:
      "तुला राशि का आज का मुफ्त राशिफल — करियर, प्रेम और स्वास्थ्य मार्गदर्शन, खूबियाँ, तत्व और स्वामी ग्रह शुक्र। यह सामान्य मार्गदर्शन है, भविष्यवाणी नहीं।",
    metaDescMr:
      "तूळ राशीचे आजचे मोफत राशिभविष्य — करिअर, प्रेम आणि आरोग्य मार्गदर्शन, गुणवैशिष्ट्ये, तत्व आणि अधिपती ग्रह शुक्र. हे सामान्य मार्गदर्शन आहे, भाकित नाही.",
    introEn:
      "Libra is the peacemaker of the zodiac. Ruled by Venus, Libra natives see both sides of every question and genuinely want things to be fair. They are at their best when they bring people together — and at their worst when they delay their own decision to keep everyone else happy.",
    introHi:
      "तुला राशि चक्र की शांति बनाने वाली राशि है। इसके स्वामी शुक्र हैं, इसलिए तुला राशि वाले हर सवाल के दोनों पहलू देखते हैं और सच में चाहते हैं कि सब कुछ निष्पक्ष हो। वे तब सबसे अच्छे होते हैं जब वे लोगों को जोड़ते हैं — और तब सबसे कमज़ोर जब वे सबको खुश रखने के लिए अपना फैसला टाल देते हैं।",
    introMr:
      "तूळ राशीचे लोक समतोल, न्यायप्रिय आणि सौंदर्यदृष्टी असलेले असतात. त्यांना जीवनात शांतता आणि सामंजस्य अधिक प्रिय असते.",
    strengthsEn: ["Fairness and balance", "Diplomacy that calms rooms", "A good eye for beauty and design"],
    strengthsHi: ["निष्पक्षता और संतुलन", "माहौल शांत करने वाली कूटनीति", "सुंदरता और डिज़ाइन की अच्छी समझ"],
    strengthsMr: ["गोड बोलणे", "सर्वांना सोबत घेऊन चालण्याचा स्वभाव", "सर्जनशीलता", "शांत वृत्ती"],
    careerEn:
      "Partnerships and people-skills are your advantage today. A difficult conversation goes well if you prepare one fair point instead of ten. Decide one thing yourself, without polling everyone — a decision made calmly is better than a perfect decision made too late.",
    careerHi:
      "साझेदारी और लोगों से जुड़ने की कला आज आपकी ताकत है। एक कठिन बातचीत अच्छी जाएगी अगर आप दस बातों के बजाय एक निष्पक्ष बात तैयार करके जाएँ। एक फैसला खुद लें, सबकी राय लिए बिना — शांति से लिया गया फैसला, देर से लिए गए परफेक्ट फैसले से बेहतर है।",
    careerMr:
      "भागीदारीतील व्यवसाय आणि सांघिक कामात चांगली प्रगती होईल. तुमचे संतुलित निर्णय सर्वांना मान्य होतील.",
    loveEn:
      "You love harmony, but harmony is not the same as silence. Say the small uncomfortable truth today — kindly, clearly — and the relationship gets stronger, not weaker. A shared walk or a meal without phones is your best date right now.",
    loveHi:
      "आपको सामंजस्य पसंद है, लेकिन सामंजस्य का मतलब चुप्पी नहीं है। आज वह छोटी असहज सच्चाई कह दें — दयालुता से, साफ तौर पर — और रिश्ता कमज़ोर नहीं, मज़बूत होगा। बिना फ़ोन के साथ सैर या खाना, अभी आपकी सबसे अच्छी डेट है।",
    loveMr:
      "प्रेम आणि वैवाहिक जीवनात सुसंवाद राहील. जोडीदारासोबत आनंददायी संवाद साधाल.",
    healthEn:
      "Balance is physical for you too: too much sitting stiffens your lower back, too much sugar dulls your energy. Gentle movement, enough water and a regular sleep time keep you even. Skip the extra coffee today.",
    healthHi:
      "संतुलन आपके लिए शारीरिक भी है — ज़्यादा बैठने से कमर अकड़ती है, ज़्यादा मीठे से ऊर्जा मंद पड़ती है। हल्की हलचल, पर्याप्त पानी और नियमित नींद आपको संतुलित रखते हैं। आज एक अतिरिक्त कॉफ़ी छोड़ दें।",
    healthMr:
      "योगासने, ध्यान आणि संगीत ऐकल्याने मानसिक शांतता व शारीरिक उत्साह मिळेल.",
    dailyHi: {
      mood: "आज आप मन में एक सुंदर संतुलन और शांति महसूस करेंगे। किसी भी स्थिति को शांत दिमाग से संभालने की आपकी कला आज काम आएगी।",
      work: "कार्यक्षेत्र में सहयोगियों के साथ तालमेल बहुत अच्छा रहेगा। साझेदारी के कामों में आज सकारात्मक नतीजे मिल सकते हैं।",
      money: "आमदनी और खर्च के बीच अच्छा संतुलन बना रहेगा। आज कोई जरूरी खरीदारी सुकून से कर पाएंगे।",
      family: "जीवनसाथी और परिवार के साथ रिश्तों में मधुरता बढ़ेगी। पुरानी गलतफहमी आज प्यार से सुलझ सकती है।",
      health: "सेहत अच्छी रहेगी। मन को प्रसन्न रखने के लिए अपने पसंदीदा संगीत या किताबों के साथ थोड़ा समय बिताएं।",
      remedy: "आज किसी मंदिर में सफेद फूल अर्पित करें या किसी कन्या को मिश्री खिलाएं।",
    },
    dailyMr: {
      mood: "आज तुम्हाला मनात एक छान समतोल आणि शांतता जाणवेल. कोणतीही परिस्थिती शांत डोक्याने हाताळण्याचे तुमचे कौशल्य आज उपयोगी पडेल.",
      work: "कामाच्या ठिकाणी सहकाऱ्यांशी तुमचा ताळमेळ उत्तम राहील. भागीदारीच्या कामात आज सकारात्मक प्रगती दिसून येईल.",
      money: "उत्पन्न आणि खर्च यामध्ये चांगला समतोल राहील. आज एखादी आवश्यक खरेदी तुम्ही आनंदाने करू शकाल.",
      family: "जोडीदार आणि कुटुंबासोबतच्या नात्यात गोडवा वाढेल. जुना एखादा गैरसमज आज प्रेमाने दूर होऊ शकतो.",
      health: "आरोग्य चांगले राहील. मन प्रसन्न ठेवण्यासाठी आवडते संगीत ऐका किंवा थोडा वेळ वाचन करा.",
      remedy: "आज मंदिरात पांढरी फुले अर्पण करा किंवा लहान मुलीला खडीसाखर द्या.",
    },
  },
  {
    slug: "scorpio",
    hindiName: "वृश्चिक",
    apiName: "Vrishchik",
    dateRange: "Oct 23 – Nov 21",
    element: "Water",
    elementHi: "जल",
    rulingPlanet: "Mars (Mangal)",
    rulingPlanetHi: "मंगल",
    metaTitleEn: "Scorpio Horoscope Today (Vrishchik Rashi) | Daily Rashifal – GitaTalk",
    metaDescEn:
      "Free Scorpio (Vrishchik) horoscope for today — career, love and health guidance, strengths, lucky element and ruling planet Mars. General guidance, not a prediction.",
    metaTitleHi: "वृश्चिक राशिफल आज | Scorpio Daily Horoscope – GitaTalk",
    metaTitleMr: "वृश्चिक राशिभविष्य आज | Scorpio Daily Horoscope – GitaTalk",
    metaDescHi:
      "वृश्चिक राशि का आज का मुफ्त राशिफल — करियर, प्रेम और स्वास्थ्य मार्गदर्शन, खूबियाँ, तत्व और स्वामी ग्रह मंगल। यह सामान्य मार्गदर्शन है, भविष्यवाणी नहीं।",
    metaDescMr:
      "वृश्चिक राशीचे आजचे मोफत राशिभविष्य — करिअर, प्रेम आणि आरोग्य मार्गदर्शन, गुणवैशिष्ट्ये, तत्व आणि अधिपती ग्रह मंगळ. हे सामान्य मार्गदर्शन आहे, भाकित नाही.",
    introEn:
      "Scorpio is the most focused sign of the zodiac. Ruled by Mars, Scorpio natives go deep where others stay on the surface — in work, in feelings, in questions. They trust slowly, but once they trust, their loyalty is absolute. Their intensity is not drama; it is concentration.",
    introHi:
      "वृश्चिक राशि चक्र की सबसे केंद्रित राशि है। इसके स्वामी मंगल हैं, इसलिए वृश्चिक राशि वाले वहाँ गहराई तक जाते हैं जहाँ दूसरे सतह पर रहते हैं — काम में, भावनाओं में, सवालों में। वे धीरे भरोसा करते हैं, लेकिन एक बार कर लें तो उनकी वफ़ादारी पूरी होती है। उनकी तीव्रता नाटक नहीं है; वह एकाग्रता है।",
    introMr:
      "वृश्चिक राशीचे लोक दृढनिश्चयी, सखोल विचार करणारे आणि प्रामाणिक असतात. कोणतेही काम हाती घेतल्यास ते पूर्ण निष्ठेने पार पाडतात.",
    strengthsEn: ["Deep focus and determination", "Loyalty that does not bend", "Seeing what others hide"],
    strengthsHi: ["गहरी एकाग्रता और दृढ़ निश्चय", "न झुकने वाली वफ़ादारी", "जो दूसरे छिपाते हैं उसे देख लेना"],
    strengthsMr: ["एकाग्रता", "धैर्य", "विश्वासार्हता", "परिस्थितीचा खोलवर विचार करण्याची क्षमता"],
    careerEn:
      "Your power today is research and depth: the detail everyone skipped is where your advantage sits. Work quietly on the hard part and show the result, not the effort. One honest conversation about what you need changes more than a week of silent frustration.",
    careerHi:
      "आज आपकी ताकत शोध और गहराई है — वह बारीकी जो सबने छोड़ दी, वहीं आपका फायदा है। कठिन हिस्से पर शांति से काम करें और नतीजा दिखाएँ, मेहनत नहीं। अपनी ज़रूरत पर एक ईमानदार बातचीत, एक हफ़्ते की चुप निराशा से ज़्यादा बदल देती है।",
    careerMr:
      "संशोधन, नियोजन आणि महत्त्वाच्या प्रकल्पांमध्ये उत्तम यश मिळेल. तुमची जिद्द तुम्हाला पुढे घेऊन जाईल.",
    loveEn:
      "You love completely or not at all, and half-measures frustrate you. Today, trust one small vulnerability — telling your person what you actually feel. Real closeness for Scorpio comes from being truly seen, and that needs one honest sentence at a time.",
    loveHi:
      "आप या तो पूरी तरह प्यार करते हैं या बिल्कुल नहीं, और आधे-अधूरे रिश्ते आपको निराश करते हैं। आज एक छोटी कमज़ोरी पर भरोसा करें — अपने साथी को बताएँ कि आप सच में क्या महसूस करते हैं। वृश्चिक के लिए असली नज़दीकी सच में देखे जाने से आती है, और उसके लिए एक-एक ईमानदार वाक्य चाहिए।",
    loveMr:
      "नातेसंबंधांत प्रामाणिकपणा आणि सखोल समज वाढेल. जोडीदारावर ठेवलेला विश्वास नात्याला अधिक बळ देईल.",
    healthEn:
      "You hold tension in your body without noticing — jaw, shoulders, stomach. Unclench, stretch, and drink water before you reach for another coffee. Sleep is your reset button; guard it, and your sharp mind stays sharp.",
    healthHi:
      "आप तनाव को बिना जाने शरीर में जमा कर लेते हैं — जबड़ा, कंधे, पेट। ढीला छोड़ें, स्ट्रेच करें और एक और कॉफ़ी से पहले पानी पिएँ। नींद आपका रीसेट बटन है; उसकी रक्षा करें, और आपका तेज़ दिमाग तेज़ बना रहेगा।",
    healthMr:
      "मनातील विचार शांत करण्यासाठी ध्यान करणे आणि पुरेशी विश्रांती घेणे अत्यंत हिताचे ठरेल.",
    dailyHi: {
      mood: "आज आपके अंदर गजब का धैर्य और आत्मबल रहेगा। आप अपनी योजनाओं को शांत रहकर आगे बढ़ाएंगे और मन में स्पष्टता महसूस करेंगे।",
      work: "कार्यक्षेत्र में आपकी एकाग्रता और लगन से कठिन काम भी आसानी से पूरे हो जाएंगे। अपनी बातों को सही समय पर ही साझा करें।",
      money: "आर्थिक स्थिति स्थिर रहेगी। रुका हुआ पैसा वापस मिलने की उम्मीद बन सकती है, धैर्य बनाए रखें।",
      family: "परिवार के प्रति आपकी जिम्मेदारी और प्यार रिश्तों को मजबूती देगा। जीवनसाथी का पूरा सहयोग मिलेगा।",
      health: "सेहत सामान्य और स्थिर रहेगी। गहरी सांस लेने का अभ्यास या थोड़ा ध्यान (Meditation) आपके मन को बहुत सुकून देगा।",
      remedy: "आज हनुमान चालीसा का पाठ करें या गुड़ और चने का दान करें।",
    },
    dailyMr: {
      mood: "आज तुमच्यामध्ये कमालीचा संयम आणि आत्मबळ राहील. तुम्ही तुमच्या योजना शांतपणे पुढे न्याल आणि मनात स्पष्टता अनुभवाल.",
      work: "कामाच्या ठिकाणी तुमच्या एकाग्रतेमुळे कठीण कामेही सहज पूर्ण होतील. आपले विचार योग्य वेळीच इतरांसमोर मांडा.",
      money: "आर्थिक परिस्थिती स्थिर राहील. अडकलेले पैसे परत मिळण्याची आशा निर्माण होऊ शकते, संयम ठेवा.",
      family: "कुटुंबाप्रती असलेली तुमची आपुलकी नात्यांना अधिक घट्ट करेल. जोडीदाराची उत्तम साथ मिळेल.",
      health: "प्रकृती चांगली राहील. थोडा वेळ ध्यान (Meditation) केल्यास मनाला खूप शांतता मिळेल.",
      remedy: "आज हनुमान चालिसाचे पठण करा किंवा गूळ आणि हरभऱ्याचे दान करा.",
    },
  },
  {
    slug: "sagittarius",
    hindiName: "धनु",
    apiName: "Dhanu",
    dateRange: "Nov 22 – Dec 21",
    element: "Fire",
    elementHi: "अग्नि",
    rulingPlanet: "Jupiter (Guru)",
    rulingPlanetHi: "गुरु (बृहस्पति)",
    metaTitleEn: "Sagittarius Horoscope Today (Dhanu Rashi) | Daily Rashifal – GitaTalk",
    metaDescEn:
      "Free Sagittarius (Dhanu) horoscope for today — career, love and health guidance, strengths, lucky element and ruling planet Jupiter. General guidance, not a prediction.",
    metaTitleHi: "धनु राशिफल आज | Sagittarius Daily Horoscope – GitaTalk",
    metaTitleMr: "धनु राशिभविष्य आज | Sagittarius Daily Horoscope – GitaTalk",
    metaDescHi:
      "धनु राशि का आज का मुफ्त राशिफल — करियर, प्रेम और स्वास्थ्य मार्गदर्शन, खूबियाँ, तत्व और स्वामी ग्रह गुरु। यह सामान्य मार्गदर्शन है, भविष्यवाणी नहीं।",
    metaDescMr:
      "धनु राशीचे आजचे मोफत राशिभविष्य — करिअर, प्रेम आणि आरोग्य मार्गदर्शन, गुणवैशिष्ट्ये, तत्व आणि अधिपती ग्रह गुरु. हे सामान्य मार्गदर्शन आहे, भाकित नाही.",
    introEn:
      "Sagittarius is the explorer of the zodiac. Ruled by Jupiter, Sagittarius natives need meaning, movement and something to look forward to. They are honest to a fault and optimistic by habit — they would rather aim high and miss than aim low and stay bored.",
    introHi:
      "धनु राशि चक्र की खोज करने वाली राशि है। इसके स्वामी गुरु हैं, इसलिए धनु राशि वालों को अर्थ, गति और आगे देखने के लिए कुछ चाहिए होता है। वे हद से ज़्यादा ईमानदार और आदत से आशावादी होते हैं — वे नीचे लक्ष्य करके ऊबे रहने के बजाय ऊँचा लक्ष्य करके चूकना पसंद करते हैं।",
    introMr:
      "धनु राशीचे लोक आशावादी, ज्ञानपिपासू आणि स्वतंत्र विचारांचे असतात. नवीन गोष्टी शिकणे आणि जगाचा शोध घेणे त्यांना नेहमीच आवडते.",
    strengthsEn: ["Optimism that lifts others", "Honesty without games", "Love of learning and travel"],
    strengthsHi: ["दूसरों को उठाने वाला आशावाद", "बिना छल की ईमानदारी", "सीखने और यात्रा का प्रेम"],
    strengthsMr: ["सकारात्मक विचार", "प्रामाणिकपणा", "उदारता", "उत्साही स्वभाव"],
    careerEn:
      "Your best work today has a bigger purpose behind it. Connect the boring task to the goal it serves, and it gets easier. Learn one useful thing — a skill, a fact, a contact — and write it down. Small learning compounds into your biggest career advantage.",
    careerHi:
      "आज आपका सबसे अच्छा काम वह है जिसके पीछे कोई बड़ा मकसद हो। उबाऊ काम को उस लक्ष्य से जोड़ें जिसकी वह सेवा करता है, और वह आसान हो जाएगा। एक उपयोगी चीज़ सीखें — कोई हुनर, कोई तथ्य, कोई संपर्क — और उसे लिख लें। छोटी-छोटी सीख जुड़कर आपके करियर का सबसे बड़ा फायदा बनती है।",
    careerMr:
      "नवीन कौशल्ये शिकण्यासाठी आणि भविष्यातील योजना आखण्यासाठी हा अत्यंत अनुकूल काळ आहे.",
    loveEn:
      "You love freedom inside togetherness — space to be yourself, plus someone to come home to. Say that plainly today; it is not rejection, it is your nature. A shared plan, a trip, even a small adventure together, brings you closer than a serious talk.",
    loveHi:
      "आपको साथ में रहते हुए आज़ादी पसंद है — खुद होने की जगह, और लौटने के लिए कोई अपना। आज यह साफ कह दें; यह ठुकराना नहीं, आपकी प्रकृति है। एक साझा योजना, यात्रा, यहाँ तक कि छोटा सा रोमांच भी आपको गंभीर बातचीत से ज़्यादा करीब लाता है।",
    loveMr:
      "जोडीदारासोबत भविष्यातील स्वप्ने शेअर करणे आणि आनंदाने वेळ घालवणे नात्यात नवीन उत्साह आणेल.",
    healthEn:
      "Your hips, thighs and legs carry your restlessness — move them. A brisk walk, a stretch, a game: your body needs play, not punishment. Eat at regular times; skipping meals and then overeating is your usual trap.",
    healthHi:
      "आपके कूल्हे, जाँघें और पैर आपकी बेचैनी को ढोते हैं — उन्हें हिलाएँ। तेज़ सैर, स्ट्रेच, कोई खेल — आपके शरीर को खेल चाहिए, सज़ा नहीं। समय पर खाएँ; खाना छोड़कर फिर ज़्यादा खाना आपकी आम गलती है।",
    healthMr:
      "मोकळ्या मैदानात व्यायाम करणे आणि आनंदी राहणे आरोग्य उत्तम ठेवेल.",
    dailyHi: {
      mood: "आज आपका मन नई उम्मीदों और सकारात्मक सोच से भरा रहेगा। भविष्य को लेकर आपके अंदर एक नया उत्साह और विश्वास जागेगा।",
      work: "कामकाज में कुछ नया सीखने या नई जिम्मेदारी संभालने का मौका मिल सकता है। आपकी मेहनत सही दिशा में आगे बढ़ रही है।",
      money: "आर्थिक रूप से दिन शुभ और संतुलित है। भविष्य के लिए की गई छोटी बचत आज मन को संतोष देगी।",
      family: "घर में सकारात्मक चर्चाएं होंगी। बड़ों के अनुभव और सलाह से आपको किसी उलझन का आसान हल मिल सकता है।",
      health: "आप खुद को तरोताज़ा और सक्रिय महसूस करेंगे। सुबह की सैर आपके पूरे दिन की ऊर्जा को बनाए रखेगी।",
      remedy: "आज केले के वृक्ष या पीपल के पेड़ को जल अर्पित करें और माथे पर हल्दी या केसर का तिलक लगाएं।",
    },
    dailyMr: {
      mood: "आज तुमचे मन नवीन आशेने आणि सकारात्मक विचारांनी भरलेले राहील. भविष्याबद्दल तुमच्या मनात नवा उत्साह आणि विश्वास निर्माण होईल.",
      work: "कामाच्या ठिकाणी काहीतरी नवीन शिकण्याची किंवा नवीन जबाबदारी पार पाडण्याची संधी मिळेल. तुमचे प्रयत्न योग्य दिशेने सुरू आहेत.",
      money: "आर्थिकदृष्ट्या आजचा दिवस शुभ आणि समाधानी आहे. भविष्यासाठी केलेली छोटी बचत मनाला शांतता देईल.",
      family: "घरात आनंदी आणि सकारात्मक चर्चा होतील. वडीलधाऱ्यांच्या सल्ल्यामुळे एखाद्या प्रश्नावर सोपा मार्ग सापडेल.",
      health: "तुम्ही स्वतःला ताजेतवाने आणि उत्साही अनुभवाल. सकाळी थोडा वेळ चालणे दिवसभर ऊर्जा टिकवून ठेवेल.",
      remedy: "आज केळीच्या किंवा पिंपळाच्या झाडाला पाणी अर्पण करा आणि कपाळावर हळदीचा टिळा लावा.",
    },
  },
  {
    slug: "capricorn",
    hindiName: "मकर",
    apiName: "Makar",
    dateRange: "Dec 22 – Jan 19",
    element: "Earth",
    elementHi: "पृथ्वी",
    rulingPlanet: "Saturn (Shani)",
    rulingPlanetHi: "शनि",
    metaTitleEn: "Capricorn Horoscope Today (Makar Rashi) | Daily Rashifal – GitaTalk",
    metaDescEn:
      "Free Capricorn (Makar) horoscope for today — career, love and health guidance, strengths, lucky element and ruling planet Saturn. General guidance, not a prediction.",
    metaTitleHi: "मकर राशिफल आज | Capricorn Daily Horoscope – GitaTalk",
    metaTitleMr: "मकर राशिभविष्य आज | Capricorn Daily Horoscope – GitaTalk",
    metaDescHi:
      "मकर राशि का आज का मुफ्त राशिफल — करियर, प्रेम और स्वास्थ्य मार्गदर्शन, खूबियाँ, तत्व और स्वामी ग्रह शनि। यह सामान्य मार्गदर्शन है, भविष्यवाणी नहीं।",
    metaDescMr:
      "मकर राशीचे आजचे मोफत राशिभविष्य — करिअर, प्रेम आणि आरोग्य मार्गदर्शन, गुणवैशिष्ट्ये, तत्व आणि अधिपती ग्रह शनी. हे सामान्य मार्गदर्शन आहे, भाकित नाही.",
    introEn:
      "Capricorn is the patient mountain-climber of the zodiac. Ruled by Saturn, Capricorn natives build slowly and surely — reputation, savings, skill — and they are not impressed by shortcuts. Their ambition is quiet, but it outlasts almost everyone else's.",
    introHi:
      "मकर राशि चक्र की धैर्यवान पर्वतारोही राशि है। इसके स्वामी शनि हैं, इसलिए मकर राशि वाले धीरे और पक्का बनाते हैं — प्रतिष्ठा, बचत, हुनर — और वे शॉर्टकट से प्रभावित नहीं होते। उनकी महत्वाकांक्षा शांत होती है, लेकिन वह लगभग सबकी महत्वाकांक्षा से ज़्यादा टिकती है।",
    introMr:
      "मकर राशीचे लोक शिस्तबद्ध, जबाबदार आणि स्थिर ध्येय असलेले असतात. संयम आणि कठोर परिश्रमाने ते यशाची शिखरे गाठतात.",
    strengthsEn: ["Patience for the long game", "Discipline that compounds daily", "Responsibility others trust"],
    strengthsHi: ["लंबे खेल के लिए धैर्य", "रोज़ जुड़ने वाला अनुशासन", "दूसरों का भरोसा जीतने वाली ज़िम्मेदारी"],
    strengthsMr: ["सहनशीलता", "कष्टाळू वृत्ती", "व्यावहारिक ज्ञान", "विश्वासू स्वभाव"],
    careerEn:
      "Today rewards the unglamorous work: the file, the follow-up, the plan. Do the important thing before the urgent noise. One honest conversation about your next step — a raise, a role, a skill — is overdue; prepare your points and have it calmly.",
    careerHi:
      "आज बिना चमक-दमक वाला काम फल देता है — फ़ाइल, फॉलो-अप, योजना। ज़रूरी काम को शोर भरी जल्दी से पहले करें। अपने अगले कदम पर एक ईमानदार बातचीत — बढ़ोतरी, भूमिका, हुनर — लंबे समय से बाकी है; अपने बिंदु तैयार करें और शांति से बात करें।",
    careerMr:
      "तुमच्या सातत्यपूर्ण मेहनतीमुळे आणि समर्पणामुळे करिअरमध्ये स्थिर प्रगती होईल. महत्त्वाच्या जबाबदाऱ्या उत्तम प्रकारे पार पाडाल.",
    loveEn:
      "You show love through reliability — being there, providing, keeping your word. Today, add the words too: one warm sentence means as much as a week of quiet care. Let your person in on one worry; sharing the load is not weakness, it is closeness.",
    loveHi:
      "आपका प्यार भरोसे से दिखता है — साथ रहना, देना, वादा निभाना। आज शब्द भी जोड़ दें — एक गर्म वाक्य, एक हफ़्ते की शांत देखभाल जितना मायने रखता है। अपनी एक चिंता अपने साथी को बताएँ; बोझ बाँटना कमज़ोरी नहीं, नज़दीकी है।",
    loveMr:
      "कुटुंब आणि जोडीदाराप्रती असलेली तुमची जबाबदारी आणि प्रेम नातेसंबंध अधिक मजबूत करतील.",
    healthEn:
      "Your knees, bones and teeth ask for steady care, not sudden fixes. Regular meals, calcium-rich food and a short daily walk protect you more than any intense weekend effort. And rest is productive — a tired Capricorn makes slow decisions.",
    healthHi:
      "आपके घुटने, हड्डियाँ और दाँत स्थिर देखभाल माँगते हैं, अचानक उपाय नहीं। नियमित खाना, कैल्शियम वाला भोजन और रोज़ छोटी सैर, हफ़्ते के अंत की ज़ोरदार मेहनत से ज़्यादा रक्षा करते हैं। और आराम भी काम है — थका हुआ मकर धीमे फैसले करता है।",
    healthMr:
      "कामासोबतच विश्रांतीलाही पुरेसा वेळ दिल्याने शारीरिक थकवा कमी होऊन उत्साह टिकून राहील.",
    dailyHi: {
      mood: "आज आपका मन शांत, गंभीर और अपने लक्ष्यों के प्रति पूरी तरह समर्पित रहेगा। आपकी मेहनत ही आपकी सबसे बड़ी ताकत है।",
      work: "कार्यक्षेत्र में आपके धैर्य और अनुशासन की सराहना होगी। धीरे-धीरे ही सही, लेकिन आपके काम ठोस सफलता की ओर बढ़ रहे हैं।",
      money: "आर्थिक मामले स्थिर रहेंगे। सोच-समझकर लिए गए फैसले आपकी आर्थिक सुरक्षा को और मजबूत करेंगे।",
      family: "परिवार के प्रति आपका समर्पण घर में सुरक्षा और भरोसे का माहौल बनाए रखेगा। अपनों के साथ शांत शाम बिताएं।",
      health: "सेहत सामान्य रहेगी। काम के बीच-बीच में थोड़ा आराम जरूर लें ताकि शरीर में थकान महसूस न हो।",
      remedy: "आज किसी ज़रूरतमंद व्यक्ति को भोजन या काले तिल का दान करें।",
    },
    dailyMr: {
      mood: "आज तुमचे मन शांत आणि आपल्या ध्येयाप्रती पूर्णपणे एकनिष्ठ राहील. तुमचे कष्ट हीच तुमची सर्वात मोठी ताकद आहे.",
      work: "कामाच्या ठिकाणी तुमच्या संयमाचे आणि शिस्तीचे कौतुक होईल. हळूहळू का होईना, पण तुमचे काम भक्कम यशाकडे वाटचाल करत आहे.",
      money: "आर्थिक बाबी स्थिर राहतील. विचारपूर्वक घेतलेले निर्णय तुमची आर्थिक बाजू अधिक भक्कम करतील.",
      family: "कुटुंबाप्रती असलेली तुमची काळजी घरात विश्वासाचे वातावरण टिकवून ठेवेल. संध्याकाळचा वेळ घरच्यांसोबत शांतपणे घालवा.",
      health: "प्रकृती चांगली राहील. कामाच्या दरम्यान थोडी विश्रांती घ्या, जेणेकरून थकवा जाणवणार नाही.",
      remedy: "आज एखाद्या गरजू व्यक्तीला अन्न किंवा काळ्या तिळाचे दान करा.",
    },
  },
  {
    slug: "aquarius",
    hindiName: "कुंभ",
    apiName: "Kumbh",
    dateRange: "Jan 20 – Feb 18",
    element: "Air",
    elementHi: "वायु",
    rulingPlanet: "Saturn (Shani)",
    rulingPlanetHi: "शनि",
    metaTitleEn: "Aquarius Horoscope Today (Kumbh Rashi) | Daily Rashifal – GitaTalk",
    metaDescEn:
      "Free Aquarius (Kumbh) horoscope for today — career, love and health guidance, strengths, lucky element and ruling planet Saturn. General guidance, not a prediction.",
    metaTitleHi: "कुंभ राशिफल आज | Aquarius Daily Horoscope – GitaTalk",
    metaTitleMr: "कुंभ राशिभविष्य आज | Aquarius Daily Horoscope – GitaTalk",
    metaDescHi:
      "कुंभ राशि का आज का मुफ्त राशिफल — करियर, प्रेम और स्वास्थ्य मार्गदर्शन, खूबियाँ, तत्व और स्वामी ग्रह शनि। यह सामान्य मार्गदर्शन है, भविष्यवाणी नहीं।",
    metaDescMr:
      "कुंभ राशीचे आजचे मोफत राशिभविष्य — करिअर, प्रेम आणि आरोग्य मार्गदर्शन, गुणवैशिष्ट्ये, तत्व आणि अधिपती ग्रह शनी. हे सामान्य मार्गदर्शन आहे, भाकित नाही.",
    introEn:
      "Aquarius is the original thinker of the zodiac. Ruled by Saturn, Aquarius natives look at the future while others argue about the past. They value friendship, fairness and ideas that help people — and they would rather be right in an unpopular way than wrong in a popular one.",
    introHi:
      "कुंभ राशि चक्र की मौलिक विचारक राशि है। इसके स्वामी शनि हैं, इसलिए कुंभ राशि वाले भविष्य की ओर देखते हैं जबकि दूसरे अतीत पर बहस करते हैं। वे दोस्ती, निष्पक्षता और लोगों की मदद करने वाले विचारों को महत्व देते हैं — और वे लोकप्रिय तरीके से गलत होने के बजाय अलोकप्रिय तरीके से सही होना पसंद करते हैं।",
    introMr:
      "कुंभ राशीचे लोक नाविन्यपूर्ण विचार करणारे, मानवतावादी आणि स्वतंत्र विचारांचे असतात. समाजोपयोगी कामे करायला त्यांना आवडते.",
    strengthsEn: ["Original, future-facing ideas", "Fairness and friendship", "Independence of thought"],
    strengthsHi: ["मौलिक, भविष्य की ओर देखने वाले विचार", "निष्पक्षता और दोस्ती", "सोच की स्वतंत्रता"],
    strengthsMr: ["सर्जनशीलता", "मैत्रीपूर्ण स्वभाव", "व्यापक दृष्टिकोन", "नवीन उपाय शोधण्याची क्षमता"],
    careerEn:
      "Your idea is good — now give it a shape others can use. Write the one-page version, name the first step, and ask one practical person what could go wrong. Teams need your vision, but they follow it only when it comes with a plan.",
    careerHi:
      "आपका विचार अच्छा है — अब उसे ऐसा रूप दें जिसे दूसरे इस्तेमाल कर सकें। एक पेज का संस्करण लिखें, पहला कदम बताएँ और एक व्यावहारिक व्यक्ति से पूछें कि क्या गलत हो सकता है। टीम को आपकी दृष्टि चाहिए, लेकिन वे उसका अनुसरण तभी करते हैं जब उसके साथ योजना हो।",
    careerMr:
      "तुमच्या नवीन कल्पनांना चांगली दाद मिळेल. मित्र आणि सहकाऱ्यांच्या सहकार्याने उद्दिष्टे पूर्ण कराल.",
    loveEn:
      "Friendship is the door to your heart — you fall for people you can talk to for hours. Today, share one real feeling instead of one clever idea; your person wants to know you, not just admire you. Small warmth, shown often, matters more than grand gestures.",
    loveHi:
      "दोस्ती आपके दिल का दरवाज़ा है — आप उन लोगों से प्यार करते हैं जिनसे घंटों बात कर सकें। आज एक चतुर विचार के बजाय एक सच्ची भावना साझा करें; आपका साथी आपको जानना चाहता है, सिर्फ सराहना नहीं। छोटी गर्मजोशी, बार-बार दिखाना, बड़े इशारों से ज़्यादा मायने रखती है।",
    loveMr:
      "मैत्रीपूर्ण समज आणि परस्पर आदर तुमचे प्रेमजीवन आनंददायी बनवतील.",
    healthEn:
      "Your nervous system runs hot — too many tabs open, in your mind and on your screen. Close some. A walk, cold water on your wrists, and a firm bedtime protect your energy better than any supplement. Ankles and circulation like regular movement.",
    healthHi:
      "आपका तंत्रिका तंत्र गरम चलता है — दिमाग में और स्क्रीन पर बहुत सारे टैब खुले हैं। कुछ बंद करें। सैर, कलाई पर ठंडा पानी और पक्का सोने का समय, किसी भी दवा से ज़्यादा आपकी ऊर्जा की रक्षा करते हैं। टखनों और रक्त संचार को नियमित हलचल पसंद है।",
    healthMr:
      "पुरेसे पाणी पिणे, शांत झोप आणि ध्यान यामुळे शरीर व मन संतुलित राहील.",
    dailyHi: {
      mood: "आज आपका दिमाग नए और रचनात्मक विचारों से भरा रहेगा। आप चीज़ों को एक अलग और सकारात्मक नज़रिए से देख पाएंगे।",
      work: "ऑफिस या व्यवसाय में आपके अनोखे आइडियाज़ की तारीफ होगी। दोस्तों और सहकर्मियों से अच्छा सहयोग मिलेगा।",
      money: "पैसों की स्थिति सहज बनी रहेगी। भविष्य की योजनाओं पर शांत मन से विचार करने के लिए आज का दिन अच्छा है।",
      family: "परिवार और मित्रों के साथ खुले विचारों से बातचीत होगी, जिससे आपसी समझ और भरोसा बढ़ेगा।",
      health: "सेहत अच्छी रहेगी। स्क्रीन से थोड़ा समय निकालकर प्रकृति के करीब बैठने से मन को बहुत शांति मिलेगी।",
      remedy: "आज पीपल के पेड़ के नीचे शाम को एक दीपक जलाएं या पक्षियों के लिए पानी रखें।",
    },
    dailyMr: {
      mood: "आज तुमचे मन नवीन आणि सर्जनशील विचारांनी भरलेले राहील. तुम्ही प्रत्येक गोष्टीकडे एका वेगळ्या आणि सकारात्मक दृष्टिकोनातून पाहू शकाल.",
      work: "ऑफिसमध्ये किंवा व्यवसायात तुमच्या नवीन कल्पनांचे कौतुक होईल. मित्र आणि सहकाऱ्यांची उत्तम साथ लाभेल.",
      money: "पैशांची बाजू समाधानी राहील. भविष्याच्या योजनांवर शांतपणे विचार करण्यासाठी आजचा दिवस उत्तम आहे.",
      family: "कुटुंब आणि मित्रांसोबत मनमोकळा संवाद होईल, ज्यामुळे परस्पर विश्वास अधिक वाढेल.",
      health: "आरोग्य चांगले राहील. मोबाईल किंवा स्क्रीनपासून थोडा वेळ दूर राहून निसर्गाच्या सानिध्यात वेळ घालवल्यास मन प्रसन्न राहील.",
      remedy: "आज संध्याकाळी पिंपळाच्या झाडाखाली दिवा लावा किंवा पक्ष्यांसाठी पाणी ठेवा.",
    },
  },
  {
    slug: "pisces",
    hindiName: "मीन",
    apiName: "Meen",
    dateRange: "Feb 19 – Mar 20",
    element: "Water",
    elementHi: "जल",
    rulingPlanet: "Jupiter (Guru)",
    rulingPlanetHi: "गुरु (बृहस्पति)",
    metaTitleEn: "Pisces Horoscope Today (Meen Rashi) | Daily Rashifal – GitaTalk",
    metaDescEn:
      "Free Pisces (Meen) horoscope for today — career, love and health guidance, strengths, lucky element and ruling planet Jupiter. General guidance, not a prediction.",
    metaTitleHi: "मीन राशिफल आज | Pisces Daily Horoscope – GitaTalk",
    metaTitleMr: "मीन राशिभविष्य आज | Pisces Daily Horoscope – GitaTalk",
    metaDescHi:
      "मीन राशि का आज का मुफ्त राशिफल — करियर, प्रेम और स्वास्थ्य मार्गदर्शन, खूबियाँ, तत्व और स्वामी ग्रह गुरु। यह सामान्य मार्गदर्शन है, भविष्यवाणी नहीं।",
    metaDescMr:
      "मीन राशीचे आजचे मोफत राशिभविष्य — करिअर, प्रेम आणि आरोग्य मार्गदर्शन, गुणवैशिष्ट्ये, तत्व आणि अधिपती ग्रह गुरु. हे सामान्य मार्गदर्शन आहे, भाकित नाही.",
    introEn:
      "Pisces is the dreamer and healer of the zodiac. Ruled by Jupiter, Pisces natives feel what others feel, imagine what others cannot, and carry a kindness that is easy to take for granted. Their imagination is not escape — it is how they understand the world.",
    introHi:
      "मीन राशि चक्र की स्वप्नदर्शी और मरहम लगाने वाली राशि है। इसके स्वामी गुरु हैं, इसलिए मीन राशि वाले वह महसूस करते हैं जो दूसरे महसूस करते हैं, वह कल्पना करते हैं जो दूसरे नहीं कर सकते, और ऐसी दयालुता रखते हैं जिसे हल्के में लेना आसान है। उनकी कल्पना भागना नहीं है — वह दुनिया को समझने का उनका तरीका है।",
    introMr:
      "मीन राशीचे लोक दयाळू, कलात्मक हृदय असलेले आणि आध्यात्मिक विचारांचे असतात. त्यांना इतरांबद्दल खूप प्रेम आणि सहानुभूती असते.",
    strengthsEn: ["Deep empathy", "Imagination and creativity", "Kindness without conditions"],
    strengthsHi: ["गहरी सहानुभूति", "कल्पना और रचनात्मकता", "बिना शर्त दयालुता"],
    strengthsMr: ["करुणा", "सर्जनशीलता", "कल्पनाशक्ती", "शांत स्वभाव"],
    careerEn:
      "Your best work today uses imagination: a story, a design, a way of explaining something that helps someone. Write the idea down before it fades. One boundary — saying no to one extra task — protects the energy your good work needs.",
    careerHi:
      "आज आपका सबसे अच्छा काम कल्पना से होता है — कोई कहानी, कोई डिज़ाइन, कुछ समझाने का तरीका जो किसी की मदद करे। विचार को मिटने से पहले लिख लें। एक सीमा — एक अतिरिक्त काम को ना कहना — उस ऊर्जा की रक्षा करती है जो आपके अच्छे काम को चाहिए।",
    careerMr:
      "कला आणि सर्जनशील क्षेत्रात तसेच शांत वातावरणात काम करणाऱ्यांना चांगली प्रगती मिळेल. तुमची अंतःप्रेरणा योग्य दिशा दाखवेल.",
    loveEn:
      "You love with your whole heart, and you notice the smallest kindness. Today, receive as gracefully as you give — let your person do something for you without turning it into a debt. A shared quiet moment, music or a walk, says more than a long talk.",
    loveHi:
      "आप पूरे दिल से प्यार करते हैं और सबसे छोटी दयालुता भी देख लेते हैं। आज उतनी ही शालीनता से लें जितनी आप देते हैं — अपने साथी को अपने लिए कुछ करने दें, उसे कर्ज़ न बनाएँ। साथ बिताया शांत पल, संगीत या सैर, लंबी बातचीत से ज़्यादा कहता है।",
    loveMr:
      "प्रेम आणि आपुलकीचे शब्द जोडीदाराचे मन आनंदाने भरून टाकतील. नात्यात सुसंवाद वाढेल.",
    healthEn:
      "Your feet and your sleep tell the truth about your energy. Rest when you are tired instead of pushing through, and keep one screen-free hour before bed. Gentle water — a bath, a swim, a walk by water — restores you like nothing else.",
    healthHi:
      "आपके पैर और आपकी नींद आपकी ऊर्जा का सच बताते हैं। थके हों तो ज़ोर लगाने के बजाय आराम करें, और सोने से एक घंटा पहले स्क्रीन बंद रखें। हल्का पानी — स्नान, तैराकी, पानी के पास सैर — आपको किसी और चीज़ से ज़्यादा तरोताज़ा करता है।",
    healthMr:
      "पुरेशी विश्रांती, ध्यान आणि निसर्गाशी जवळीक तुम्हाला मानसिक शांती आणि आरोग्य देईल.",
    dailyHi: {
      mood: "आज आपका मन बहुत शांत, सौम्य और सकारात्मक रहेगा। ईश्वर पर भरोसा और आपकी सादगी आज आपके हर काम को आसान बनाएगी।",
      work: "कार्यक्षेत्र में शांति और धैर्य से काम लें। आपकी रचनात्मकता और ईमानदारी आज आपको सही पहचान दिलाएगी।",
      money: "आर्थिक रूप से दिन संतुलित रहेगा। अनावश्यक चिंताओं को छोड़कर अपनी बचत और प्राथमिकताओं पर ध्यान दें।",
      family: "घर में प्रेम और शांति का वातावरण रहेगा। अपनों के साथ बिताया गया समय आपके दिल को सुकून देगा।",
      health: "सेहत सामान्य और अच्छी रहेगी। सुबह या शाम कुछ मिनट शांत बैठकर प्रार्थना करने से मानसिक ऊर्जा बढ़ेगी।",
      remedy: "आज भगवान विष्णु या अपने इष्टदेव को पीले फूल अर्पित करें और चंदन का तिलक लगाएं।",
    },
    dailyMr: {
      mood: "आज तुमचे मन खूप शांत, सौम्य आणि सकारात्मक राहील. देवावरील विश्वास आणि तुमचा साधेपणा आज तुमची कामे सोपी करेल.",
      work: "कामाच्या ठिकाणी शांतपणे आणि संयमाने काम करा. तुमची सर्जनशीलता आणि प्रामाणिकपणा आज तुम्हाला योग्य ओळख मिळवून देईल.",
      money: "आर्थिकदृष्ट्या दिवस समाधानी राहील. अनावश्यक चिंता सोडून आपल्या बचतीवर आणि गरजांवर लक्ष केंद्रित करा.",
      family: "घरात प्रेम आणि शांततेचे वातावरण राहील. कुटुंबासोबत घालवलेला वेळ मनाला खूप समाधान देईल.",
      health: "प्रकृती उत्तम राहील. सकाळी किंवा संध्याकाळी काही मिनिटे शांत बसून प्रार्थना केल्यास मानसिक शांतता मिळेल.",
      remedy: "आज भगवान विष्णूंना किंवा तुमच्या कुलदैवताला पिवळी फुले अर्पण करा आणि चंदनाचा टिळा लावा.",
    },
  },
];

export type Astrologer = {
  slug: string;
  /** Homepage chat id (app/[lang]/chat/[id]) — profile slug se alag hai. */
  chatId: string;
  name: string;
  specialty: string;
  specialtyHi: string;
  rating: number;
  experience: string;
  experienceHi: string;
  isCelebrity?: boolean;
  metaTitleEn: string;
  metaDescEn: string;
  metaTitleHi: string;
  metaDescHi: string;
  introEn: string;
  introHi: string;
  expertiseEn: string[];
  expertiseHi: string[];
  bestForEn: string[];
  bestForHi: string[];
  faqEn: { q: string; a: string }[];
  faqHi: { q: string; a: string }[];
  // Kannada (kn) — abhi sirf Gita page poora Kannada hai, baaki queue me.
  specialtyKn?: string;
  experienceKn?: string;
  metaTitleKn?: string;
  metaDescKn?: string;
  introKn?: string;
  expertiseKn?: string[];
  bestForKn?: string[];
  faqKn?: { q: string; a: string }[];
};

// Sirf 4 real personas — facts homepage (components/HomePage.tsx) se verified.
// Koi fake review, rating ya online-count nahi likha gaya.
export const ASTROLOGERS: Astrologer[] = [
  {
    slug: "gita",
    chatId: "gita",
    name: "Gita",
    specialty: "Tarot • Love & Relationship",
    specialtyHi: "टैरो • प्रेम और रिश्ते",
    specialtyKn: "ಟ್ಯಾರೋ • ಪ್ರೀತಿ ಮತ್ತು ಸಂಬಂಧಗಳು",
    rating: 4.9,
    experience: "5 Years",
    experienceHi: "5 साल",
    metaTitleEn: "Gita — Tarot & Love Astrologer | Chat Free – GitaTalk",
    metaDescEn:
      "Chat with Gita, GitaTalk's AI tarot astrologer for love and relationships. First chat FREE. Calm, honest guidance — no per-minute meter, 100% private.",
    metaTitleHi: "गीता — टैरो और प्रेम ज्योतिषी | पहली चैट FREE – GitaTalk",
    metaDescHi:
      "गीता से चैट करें — प्रेम और रिश्तों के लिए GitaTalk की AI टैरो ज्योतिषी। पहली चैट FREE। शांत, ईमानदार मार्गदर्शन — कोई प्रति-मिनट चार्ज नहीं, 100% प्राइवेट।",
    introEn:
      "Gita is GitaTalk's AI tarot astrologer for love and relationships. She reads the cards calmly and explains what they mean in simple words — no fear, no confusion, and no pressure. People come to her when a relationship feels uncertain and they want an honest, gentle conversation about it.",
    introHi:
      "गीता प्रेम और रिश्तों के लिए GitaTalk की AI टैरो ज्योतिषी हैं। वे कार्डों को शांति से पढ़ती हैं और उनका मतलब आसान शब्दों में समझाती हैं — न डर, न उलझन, न दबाव। लोग उनके पास तब आते हैं जब रिश्ता अनिश्चित लगे और वे उस पर ईमानदार, सौम्य बातचीत चाहते हों।",
    expertiseEn: ["Tarot card reading", "Love and relationship guidance", "Clarity after a breakup", "Daily guidance for the heart"],
    expertiseHi: ["टैरो कार्ड रीडिंग", "प्रेम और रिश्ते का मार्गदर्शन", "ब्रेकअप के बाद स्पष्टता", "दिल के लिए रोज़ का मार्गदर्शन"],
    bestForEn: [
      "Will my relationship survive?",
      "Should I wait or move on?",
      "What is my partner really feeling?",
      "How do I heal after a breakup?",
    ],
    bestForHi: [
      "क्या मेरा रिश्ता बचेगा?",
      "क्या मुझे इंतज़ार करना चाहिए या आगे बढ़ना चाहिए?",
      "मेरा साथी सच में क्या महसूस कर रहा है?",
      "ब्रेकअप के बाद मैं कैसे ठीक होऊँ?",
    ],
    faqEn: [
      {
        q: "Is Gita a real person?",
        a: "No. Gita is one of GitaTalk's AI astrologer personas — a tarot specialist designed to talk like a calm, caring human astrologer. She gives guidance, not predictions, and she never asks for your private details beyond what you choose to share in chat.",
      },
      {
        q: "Is the first chat with Gita really free?",
        a: "Yes. Your first chat on GitaTalk is free. You only need to log in first, so your chat stays saved and private to you.",
      },
      {
        q: "What should I ask Gita?",
        a: "Anything about love and relationships — a confusing situation, a decision you are avoiding, or simply how to feel calmer about it. The clearer your question, the more useful her answer.",
      },
    ],
    faqHi: [
      {
        q: "क्या गीता एक असली इंसान हैं?",
        a: "नहीं। गीता GitaTalk की AI ज्योतिषी पर्सोना में से एक हैं — टैरो विशेषज्ञ, जो शांत और देखभाल करने वाली मानव ज्योतिषी की तरह बात करने के लिए बनाई गई हैं। वे मार्गदर्शन देती हैं, भविष्यवाणी नहीं, और चैट में आप जो साझा करना चुनें उसके अलावा आपकी निजी जानकारी कभी नहीं माँगतीं।",
      },
      {
        q: "क्या गीता से पहली चैट सच में मुफ्त है?",
        a: "हाँ। GitaTalk पर आपकी पहली चैट मुफ्त है। बस पहले लॉगिन करना होता है, ताकि आपकी चैट सहेजी रहे और सिर्फ आपकी रहे।",
      },
      {
        q: "गीता से मुझे क्या पूछना चाहिए?",
        a: "प्रेम और रिश्तों के बारे में कुछ भी — कोई उलझी हुई स्थिति, कोई फैसला जिससे आप बच रहे हैं, या बस उसे लेकर शांत कैसे महसूस करें। आपका सवाल जितना साफ होगा, उनका जवाब उतना उपयोगी होगा।",
      },
    ],
    experienceKn: "5 ವರ್ಷಗಳು",
    metaTitleKn: "ಗೀತಾ — ಟ್ಯಾರೋ ಮತ್ತು ಪ್ರೀತಿ ಜ್ಯೋತಿಷಿ | ಮೊದಲ ಚಾಟ್ FREE – GitaTalk",
    metaDescKn:
      "ಗೀತಾ ಅವರೊಂದಿಗೆ ಚಾಟ್ ಮಾಡಿ — ಪ್ರೀತಿ ಮತ್ತು ಸಂಬಂಧಗಳಿಗಾಗಿ GitaTalk ನ AI ಟ್ಯಾರೋ ಜ್ಯೋತಿಷಿ. ಮೊದಲ ಚಾಟ್ FREE. ಶಾಂತ, ಪ್ರಾಮಾಣಿಕ ಮಾರ್ಗದರ್ಶನ — ನಿಮಿಷಕ್ಕೆ ಶುಲ್ಕವಿಲ್ಲ, 100% ಖಾಸಗಿ.",
    introKn:
      "ಗೀತಾ ಅವರು ಪ್ರೀತಿ ಮತ್ತು ಸಂಬಂಧಗಳಿಗಾಗಿ GitaTalk ನ AI ಟ್ಯಾರೋ ಜ್ಯೋತಿಷಿ. ಅವರು ಕಾರ್ಡ್‌ಗಳನ್ನು ಶಾಂತವಾಗಿ ಓದಿ, ಅವುಗಳ ಅರ್ಥವನ್ನು ಸರಳ ಮಾತುಗಳಲ್ಲಿ ವಿವರಿಸುತ್ತಾರೆ — ಭಯವಿಲ್ಲ, ಗೊಂದಲವಿಲ್ಲ, ಒತ್ತಡವಿಲ್ಲ. ಸಂಬಂಧ ಅನಿಶ್ಚಿತವೆನಿಸಿದಾಗ ಮತ್ತು ಅದರ ಬಗ್ಗೆ ಪ್ರಾಮಾಣಿಕ, ಮೃದುವಾದ ಮಾತುಕತೆ ಬೇಕಾದಾಗ ಜನರು ಅವರ ಬಳಿ ಬರುತ್ತಾರೆ.",
    expertiseKn: ["ಟ್ಯಾರೋ ಕಾರ್ಡ್ ಓದುವಿಕೆ", "ಪ್ರೀತಿ ಮತ್ತು ಸಂಬಂಧದ ಮಾರ್ಗದರ್ಶನ", "ಬ್ರೇಕಪ್ ನಂತರ ಸ್ಪಷ್ಟತೆ", "ಹೃದಯಕ್ಕಾಗಿ ದಿನದ ಮಾರ್ಗದರ್ಶನ"],
    bestForKn: [
      "ನನ್ನ ಸಂಬಂಧ ಉಳಿಯುತ್ತದೆಯೇ?",
      "ನಾನು ಕಾಯಬೇಕೇ ಅಥವಾ ಮುಂದುವರಿಯಬೇಕೇ?",
      "ನನ್ನ ಸಂಗಾತಿ ನಿಜವಾಗಿಯೂ ಏನು ಅನುಭವಿಸುತ್ತಿದ್ದಾರೆ?",
      "ಬ್ರೇಕಪ್ ನಂತರ ನಾನು ಹೇಗೆ ಗುಣವಾಗಲಿ?",
    ],
    faqKn: [
      {
        q: "ಗೀತಾ ಅವರು ನಿಜವಾದ ವ್ಯಕ್ತಿಯೇ?",
        a: "ಇಲ್ಲ. ಗೀತಾ ಅವರು GitaTalk ನ AI ಜ್ಯೋತಿಷಿ ವ್ಯಕ್ತಿತ್ವಗಳಲ್ಲಿ ಒಬ್ಬರು — ಶಾಂತ, ಕಾಳಜಿಯುಳ್ಳ ಮಾನವ ಜ್ಯೋತಿಷಿಯಂತೆ ಮಾತನಾಡಲು ರೂಪಿಸಲಾದ ಟ್ಯಾರೋ ತಜ್ಞೆ. ಅವರು ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತಾರೆ, ಭವಿಷ್ಯವಾಣಿ ಅಲ್ಲ, ಮತ್ತು ಚಾಟ್‌ನಲ್ಲಿ ನೀವು ಹಂಚಿಕೊಳ್ಳಲು ಆಯ್ಕೆ ಮಾಡುವುದಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಖಾಸಗಿ ಮಾಹಿತಿಯನ್ನು ಎಂದಿಗೂ ಕೇಳುವುದಿಲ್ಲ.",
      },
      {
        q: "ಗೀತಾ ಅವರೊಂದಿಗೆ ಮೊದಲ ಚಾಟ್ ನಿಜವಾಗಿಯೂ ಉಚಿತವೇ?",
        a: "ಹೌದು. GitaTalk ನಲ್ಲಿ ನಿಮ್ಮ ಮೊದಲ ಚಾಟ್ ಉಚಿತ. ಮೊದಲು ಲಾಗಿನ್ ಮಾಡಿದರೆ ಸಾಕು, ಇದರಿಂದ ನಿಮ್ಮ ಚಾಟ್ ಉಳಿಯುತ್ತದೆ ಮತ್ತು ನಿಮಗೆ ಮಾತ್ರ ಖಾಸಗಿಯಾಗಿರುತ್ತದೆ.",
      },
      {
        q: "ಗೀತಾ ಅವರನ್ನು ನಾನು ಏನು ಕೇಳಬೇಕು?",
        a: "ಪ್ರೀತಿ ಮತ್ತು ಸಂಬಂಧಗಳ ಬಗ್ಗೆ ಏನಾದರೂ — ಗೊಂದಲದ ಪರಿಸ್ಥಿತಿ, ನೀವು ತಪ್ಪಿಸುತ್ತಿರುವ ನಿರ್ಧಾರ, ಅಥವಾ ಅದರ ಬಗ್ಗೆ ಶಾಂತವಾಗಿ ಅನುಭವಿಸುವುದು ಹೇಗೆ ಎಂಬುದು. ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಎಷ್ಟು ಸ್ಪಷ್ಟವೋ, ಅವರ ಉತ್ತರ ಅಷ್ಟು ಉಪಯುಕ್ತ.",
      },
    ],
  },
  {
    slug: "acharya-kriti",
    chatId: "kriti",
    name: "Acharya Kriti",
    specialty: "Vedic • Kundli",
    specialtyHi: "वैदिक • कुंडली",
    specialtyKn: "ವೈದಿಕ • ಕುಂಡಲಿ",
    rating: 4.8,
    experience: "7 Years",
    experienceHi: "7 साल",
    metaTitleEn: "Acharya Kriti — Vedic Kundli Astrologer | Chat Free – GitaTalk",
    metaDescEn:
      "Chat with Acharya Kriti, GitaTalk's AI Vedic astrologer for kundli, dasha and career timing. First chat FREE. No per-minute meter, 100% private.",
    metaTitleHi: "आचार्य कृति — वैदिक कुंडली ज्योतिषी | पहली चैट FREE – GitaTalk",
    metaDescHi:
      "आचार्य कृति से चैट करें — कुंडली, दशा और करियर के समय के लिए GitaTalk की AI वैदिक ज्योतिषी। पहली चैट FREE। कोई प्रति-मिनट चार्ज नहीं, 100% प्राइवेट।",
    introEn:
      "Acharya Kriti is GitaTalk's AI Vedic astrologer for kundli. She explains your birth chart in plain language — lagna, planet positions and Vimshottari Dasha — and connects it to the question you actually asked, whether it is about career, marriage or the right time for a decision.",
    introHi:
      "आचार्य कृति कुंडली के लिए GitaTalk की AI वैदिक ज्योतिषी हैं। वे आपकी जन्म कुंडली को आसान भाषा में समझाती हैं — लग्न, ग्रहों की स्थिति और विंशोत्तरी दशा — और उसे आपके असली सवाल से जोड़ती हैं, चाहे वह करियर, विवाह या किसी फैसले के सही समय के बारे में हो।",
    expertiseEn: ["Kundli (birth chart) analysis", "Vimshottari Dasha timing", "Career and job guidance", "Marriage and matching basics"],
    expertiseHi: ["कुंडली (जन्म कुंडली) विश्लेषण", "विंशोत्तरी दशा का समय", "करियर और नौकरी का मार्गदर्शन", "विवाह और मिलान की बुनियादी जानकारी"],
    bestForEn: [
      "What does my kundli say about my career?",
      "When is a good time for a job change?",
      "Is this a good time for marriage?",
      "Which dasha am I in, and what does it mean?",
    ],
    bestForHi: [
      "मेरी कुंडली करियर के बारे में क्या कहती है?",
      "नौकरी बदलने का अच्छा समय कब है?",
      "क्या विवाह के लिए यह अच्छा समय है?",
      "मैं किस दशा में हूँ, और इसका क्या मतलब है?",
    ],
    faqEn: [
      {
        q: "Is Acharya Kriti a real person?",
        a: "No. Acharya Kriti is one of GitaTalk's AI astrologer personas — a Vedic kundli specialist. She explains Vedic astrology in simple words and never claims a guaranteed prediction.",
      },
      {
        q: "Do I need my kundli ready before chatting?",
        a: "It helps, but it is not required. You can make a free kundli first on GitaTalk (name, birth date, time and place), or simply describe your question and she will guide you from there.",
      },
      {
        q: "Is the first chat really free?",
        a: "Yes. Your first chat on GitaTalk is free. You only need to log in first, so your chat stays saved and private to you.",
      },
    ],
    faqHi: [
      {
        q: "क्या आचार्य कृति एक असली इंसान हैं?",
        a: "नहीं। आचार्य कृति GitaTalk की AI ज्योतिषी पर्सोना में से एक हैं — वैदिक कुंडली विशेषज्ञ। वे वैदिक ज्योतिष को आसान शब्दों में समझाती हैं और कभी पक्की भविष्यवाणी का दावा नहीं करतीं।",
      },
      {
        q: "क्या चैट से पहले मेरी कुंडली तैयार होनी चाहिए?",
        a: "हो तो मदद मिलती है, पर ज़रूरी नहीं है। आप पहले GitaTalk पर मुफ्त कुंडली बना सकते हैं (नाम, जन्म तिथि, समय और स्थान), या बस अपना सवाल बताएँ और वे वहीं से मार्गदर्शन करेंगी।",
      },
      {
        q: "क्या पहली चैट सच में मुफ्त है?",
        a: "हाँ। GitaTalk पर आपकी पहली चैट मुफ्त है। बस पहले लॉगिन करना होता है, ताकि आपकी चैट सहेजी रहे और सिर्फ आपकी रहे।",
      },
    ],
  },
  {
    slug: "dr-devaki-shastri",
    chatId: "devaki",
    name: "Dr Devaki Shastri",
    specialty: "Vedic • KP System • Celebrity",
    specialtyHi: "वैदिक • केपी पद्धति • सेलिब्रिटी",
    specialtyKn: "ವೈದಿಕ • ಕೆಪಿ ಪದ್ಧತಿ • ಸೆಲೆಬ್ರಿಟಿ",
    rating: 4.9,
    experience: "15 Years",
    experienceHi: "15 साल",
    isCelebrity: true,
    metaTitleEn: "Dr Devaki Shastri — Vedic & KP Astrologer | Chat Free – GitaTalk",
    metaDescEn:
      "Chat with Dr Devaki Shastri, GitaTalk's senior AI astrologer for Vedic and KP astrology, detailed readings and marriage timing. First chat FREE, 100% private.",
    metaTitleHi: "डॉ. देवकी शास्त्री — वैदिक और केपी ज्योतिषी | पहली चैट FREE – GitaTalk",
    metaDescHi:
      "डॉ. देवकी शास्त्री से चैट करें — वैदिक और केपी ज्योतिष, विस्तृत रीडिंग और विवाह के समय के लिए GitaTalk की वरिष्ठ AI ज्योतिषी। पहली चैट FREE, 100% प्राइवेट।",
    introEn:
      "Dr Devaki Shastri is GitaTalk's senior AI astrologer for Vedic and KP astrology. With the depth of a 15-year practice behind her persona, she is the one to ask when the question is detailed — a marriage decision, a long-running problem, or a reading that needs patience and precision.",
    introHi:
      "डॉ. देवकी शास्त्री वैदिक और केपी ज्योतिष के लिए GitaTalk की वरिष्ठ AI ज्योतिषी हैं। उनके पर्सोना के पीछे 15 साल के अभ्यास की गहराई है — वे उन सवालों के लिए हैं जो विस्तृत हों, जैसे विवाह का फैसला, लंबे समय से चली आ रही समस्या, या धैर्य व सटीकता वाली रीडिंग।",
    expertiseEn: ["KP (Krishnamurti Paddhati) astrology", "Detailed Vedic readings", "Marriage and relationship timing", "Remedies explained simply"],
    expertiseHi: ["केपी (कृष्णमूर्ति पद्धति) ज्योतिष", "विस्तृत वैदिक रीडिंग", "विवाह और रिश्ते का समय", "आसान भाषा में समझाए गए उपाय"],
    bestForEn: [
      "When will I get married?",
      "My relationship keeps breaking — why?",
      "What does KP astrology say about my question?",
      "Which remedy actually suits me?",
    ],
    bestForHi: [
      "मेरा विवाह कब होगा?",
      "मेरा रिश्ता बार-बार क्यों टूटता है?",
      "केपी ज्योतिष मेरे सवाल के बारे में क्या कहता है?",
      "कौन सा उपाय सच में मेरे लिए सही है?",
    ],
    faqEn: [
      {
        q: "Is Dr Devaki Shastri a real person?",
        a: "No. Dr Devaki Shastri is one of GitaTalk's AI astrologer personas — a senior Vedic and KP specialist. She gives detailed, patient guidance, not guaranteed predictions.",
      },
      {
        q: "What is KP astrology?",
        a: "KP (Krishnamurti Paddhati) is a system of Vedic astrology that uses star-lords and sub-lords to time events precisely. You do not need to understand it — ask your question, and she explains the answer in simple words.",
      },
      {
        q: "Is the first chat really free?",
        a: "Yes. Your first chat on GitaTalk is free. You only need to log in first, so your chat stays saved and private to you.",
      },
      {
        q: "Will she tell me exact dates?",
        a: "She can discuss favourable periods from your chart, but no astrologer — human or AI — can guarantee an exact date. Treat timing as guidance for planning, not as a promise.",
      },
    ],
    faqHi: [
      {
        q: "क्या डॉ. देवकी शास्त्री एक असली इंसान हैं?",
        a: "नहीं। डॉ. देवकी शास्त्री GitaTalk की AI ज्योतिषी पर्सोना में से एक हैं — वरिष्ठ वैदिक और केपी विशेषज्ञ। वे विस्तृत, धैर्यपूर्ण मार्गदर्शन देती हैं, पक्की भविष्यवाणी नहीं।",
      },
      {
        q: "केपी ज्योतिष क्या है?",
        a: "केपी (कृष्णमूर्ति पद्धति) वैदिक ज्योतिष की एक पद्धति है जो घटनाओं का समय बताने के लिए नक्षत्र-स्वामी और उप-स्वामी का उपयोग करती है। आपको इसे समझने की ज़रूरत नहीं है — अपना सवाल पूछें, और वे जवाब आसान शब्दों में समझाएँगी।",
      },
      {
        q: "क्या पहली चैट सच में मुफ्त है?",
        a: "हाँ। GitaTalk पर आपकी पहली चैट मुफ्त है। बस पहले लॉगिन करना होता है, ताकि आपकी चैट सहेजी रहे और सिर्फ आपकी रहे।",
      },
      {
        q: "क्या वे मुझे सटीक तारीख बताएँगी?",
        a: "वे आपकी कुंडली से अनुकूल समय पर चर्चा कर सकती हैं, लेकिन कोई भी ज्योतिषी — मानव हो या AI — सटीक तारीख की गारंटी नहीं दे सकता। समय को योजना के लिए मार्गदर्शन मानें, वादा नहीं।",
      },
    ],
  },
  {
    slug: "gargi-maa",
    chatId: "gargi",
    name: "Gargi Maa",
    specialty: "Spiritual Healing • Vastu",
    specialtyHi: "आध्यात्मिक उपचार • वास्तु",
    specialtyKn: "ಆಧ್ಯಾತ್ಮಿಕ ಚಿಕಿತ್ಸೆ • ವಾಸ್ತು",
    rating: 4.9,
    experience: "25+ Years",
    experienceHi: "25+ साल",
    metaTitleEn: "Gargi Maa — Spiritual Healing & Vastu | Chat Free – GitaTalk",
    metaDescEn:
      "Chat with Gargi Maa, GitaTalk's AI astrologer for spiritual healing, vastu and peace of mind. First chat FREE. No per-minute meter, 100% private.",
    metaTitleHi: "गार्गी माँ — आध्यात्मिक उपचार और वास्तु | पहली चैट FREE – GitaTalk",
    metaDescHi:
      "गार्गी माँ से चैट करें — आध्यात्मिक उपचार, वास्तु और मन की शांति के लिए GitaTalk की AI ज्योतिषी। पहली चैट FREE। कोई प्रति-मिनट चार्ज नहीं, 100% प्राइवेट।",
    introEn:
      "Gargi Maa is GitaTalk's AI astrologer for spiritual healing and vastu. She speaks like a wise elder of the family — calm, warm and practical. People come to her when the house feels heavy, the mind feels restless, or life needs a simple, honest direction.",
    introHi:
      "गार्गी माँ आध्यात्मिक उपचार और वास्तु के लिए GitaTalk की AI ज्योतिषी हैं। वे परिवार की बुद्धिमान बुज़ुर्ग की तरह बोलती हैं — शांत, गर्मजोशी भरी और व्यावहारिक। लोग उनके पास तब आते हैं जब घर भारी लगे, मन बेचैन हो, या जीवन को सरल, ईमानदार दिशा चाहिए हो।",
    expertiseEn: ["Spiritual guidance and healing", "Vastu for home and peace", "Simple, practical remedies", "Calm for stress and worry"],
    expertiseHi: ["आध्यात्मिक मार्गदर्शन और उपचार", "घर और शांति के लिए वास्तु", "सरल, व्यावहारिक उपाय", "तनाव और चिंता में शांति"],
    bestForEn: [
      "There is constant tension at home — what can I do?",
      "What does vastu say about my home?",
      "I feel restless and worried all the time.",
      "Give me a simple daily practice for peace.",
    ],
    bestForHi: [
      "घर में लगातार तनाव रहता है — मैं क्या करूँ?",
      "वास्तु मेरे घर के बारे में क्या कहता है?",
      "मैं हर समय बेचैन और चिंतित रहता हूँ।",
      "शांति के लिए मुझे कोई सरल रोज़ का अभ्यास बताएँ।",
    ],
    faqEn: [
      {
        q: "Is Gargi Maa a real person?",
        a: "No. Gargi Maa is one of GitaTalk's AI astrologer personas — a spiritual healing and vastu specialist. She speaks with the warmth of an elder, but she is an AI guide, not a human guru.",
      },
      {
        q: "Can vastu really change my home's energy?",
        a: "Vastu gives practical suggestions about direction, light and arrangement. Treat them as small, doable changes that make a home feel calmer — not as magic that guarantees results.",
      },
      {
        q: "Is the first chat really free?",
        a: "Yes. Your first chat on GitaTalk is free. You only need to log in first, so your chat stays saved and private to you.",
      },
    ],
    faqHi: [
      {
        q: "क्या गार्गी माँ एक असली इंसान हैं?",
        a: "नहीं। गार्गी माँ GitaTalk की AI ज्योतिषी पर्सोना में से एक हैं — आध्यात्मिक उपचार और वास्तु विशेषज्ञ। वे एक बुज़ुर्ग की गर्मजोशी से बोलती हैं, लेकिन वे AI मार्गदर्शक हैं, मानव गुरु नहीं।",
      },
      {
        q: "क्या वास्तु सच में मेरे घर की ऊर्जा बदल सकता है?",
        a: "वास्तु दिशा, रोशनी और व्यवस्था के बारे में व्यावहारिक सुझाव देता है। उन्हें छोटे, किए जा सकने वाले बदलाव मानें जो घर को शांत महसूस कराते हैं — नतीजों की गारंटी देने वाला जादू नहीं।",
      },
      {
        q: "क्या पहली चैट सच में मुफ्त है?",
        a: "हाँ। GitaTalk पर आपकी पहली चैट मुफ्त है। बस पहले लॉगिन करना होता है, ताकि आपकी चैट सहेजी रहे और सिर्फ आपकी रहे।",
      },
    ],
  },
];

export function getAstrologer(slug: string): Astrologer | undefined {
  return ASTROLOGERS.find((a) => a.slug === slug);
}

// ---- 10-locale localized facts (PR-1 language rule) ----
// Rashi ke naam, tatva aur swami grah — har locale me standard naam.
// Ye proper nouns / standard jyotish shabd hain, machine translation nahi.
// en + hi me upar poora asli content hai (intro, strengths, career/love/health).
// Baaki 8 locale me: naam + facts + "Aaj ka Rashifal" heading usi bhasha me,
// daily reading /api/daily se usi bhasha me aati hai, aur guidance sections
// English fallback hain — saaf label ke saath (FALLBACK_NOTE).
export const SIGN_NAMES: Record<string, Record<string, string>> = {
  aries: { en: "Aries", hi: "मेष", hinglish: "Mesh", te: "మేషం", ta: "மேஷம்", kn: "ಮೇಷ", bn: "মেষ", mr: "मेष", gu: "મેષ", ml: "മേടം" },
  taurus: { en: "Taurus", hi: "वृषभ", hinglish: "Vrishabh", te: "వృషభం", ta: "ரிஷபம்", kn: "ವೃಷಭ", bn: "বৃষ", mr: "वृषभ", gu: "વૃષભ", ml: "ഇടവം" },
  gemini: { en: "Gemini", hi: "मिथुन", hinglish: "Mithun", te: "మిథునం", ta: "மிதுனம்", kn: "ಮಿಥುನ", bn: "মিথুন", mr: "मिथुन", gu: "મિથુન", ml: "മിഥുനം" },
  cancer: { en: "Cancer", hi: "कर्क", hinglish: "Kark", te: "కర్కాటకం", ta: "கடகம்", kn: "ಕಟಕ", bn: "কর্কট", mr: "कर्क", gu: "કર્ક", ml: "കർക്കടകം" },
  leo: { en: "Leo", hi: "सिंह", hinglish: "Singh", te: "సింహం", ta: "சிம்மம்", kn: "ಸಿಂಹ", bn: "সিংহ", mr: "सिंह", gu: "સિંહ", ml: "ചിങ്ങം" },
  virgo: { en: "Virgo", hi: "कन्या", hinglish: "Kanya", te: "కన్య", ta: "கன்னி", kn: "ಕನ್ಯಾ", bn: "কন্যা", mr: "कन्या", gu: "કન્યા", ml: "കന്നി" },
  libra: { en: "Libra", hi: "तुला", hinglish: "Tula", te: "తుల", ta: "துலாம்", kn: "ತುಲಾ", bn: "তুলা", mr: "तूळ", gu: "તુલા", ml: "തുലാം" },
  scorpio: { en: "Scorpio", hi: "वृश्चिक", hinglish: "Vrishchik", te: "వృశ్చికం", ta: "விருச்சிகம்", kn: "ವೃಶ್ಚಿಕ", bn: "বৃশ্চিক", mr: "वृश्चिक", gu: "વૃશ્ચિક", ml: "വൃശ്ചികം" },
  sagittarius: { en: "Sagittarius", hi: "धनु", hinglish: "Dhanu", te: "ధనుస్సు", ta: "தனுசு", kn: "ಧನು", bn: "ধনু", mr: "धनु", gu: "ધનુ", ml: "ധനു" },
  capricorn: { en: "Capricorn", hi: "मकर", hinglish: "Makar", te: "మకరం", ta: "மகரம்", kn: "ಮಕರ", bn: "মকর", mr: "मकर", gu: "મકર", ml: "മകരം" },
  aquarius: { en: "Aquarius", hi: "कुंभ", hinglish: "Kumbh", te: "కుంభం", ta: "கும்பம்", kn: "ಕುಂಭ", bn: "কুম্ভ", mr: "कुंभ", gu: "કુંભ", ml: "കുംഭം" },
  pisces: { en: "Pisces", hi: "मीन", hinglish: "Meen", te: "మీనం", ta: "மீனம்", kn: "ಮೀನ", bn: "মীন", mr: "मीन", gu: "મીન", ml: "മീനം" },
};

export const ELEMENT_NAMES: Record<string, Record<string, string>> = {
  Fire: { en: "Fire", hi: "अग्नि", hinglish: "Agni", te: "అగ్ని", ta: "நெருப்பு", kn: "ಅಗ್ನಿ", bn: "অগ্নি", mr: "अग्नी", gu: "અગ્નિ", ml: "അഗ്നി" },
  Earth: { en: "Earth", hi: "पृथ्वी", hinglish: "Prithvi", te: "భూమి", ta: "நிலம்", kn: "ಭೂಮಿ", bn: "পৃথিবী", mr: "पृथ्वी", gu: "પૃથ્વી", ml: "ഭൂമി" },
  Air: { en: "Air", hi: "वायु", hinglish: "Vayu", te: "వాయువు", ta: "காற்று", kn: "ವಾಯು", bn: "বায়ু", mr: "वायू", gu: "વાયુ", ml: "വായു" },
  Water: { en: "Water", hi: "जल", hinglish: "Jal", te: "నీరు", ta: "நீர்", kn: "ನೀರು", bn: "জল", mr: "जल", gu: "જળ", ml: "ജലം" },
};

export const PLANET_NAMES: Record<string, Record<string, string>> = {
  Mars: { en: "Mars", hi: "मंगल", hinglish: "Mangal", te: "కుజుడు", ta: "செவ்வாய்", kn: "ಮಂಗಳ", bn: "মঙ্গল", mr: "मंगळ", gu: "મંગળ", ml: "ചൊവ്വ" },
  Venus: { en: "Venus", hi: "शुक्र", hinglish: "Shukra", te: "శుక్రుడు", ta: "சுக்கிரன்", kn: "ಶುಕ್ರ", bn: "শুক্র", mr: "शुक्र", gu: "શુક્ર", ml: "ശുക്രൻ" },
  Mercury: { en: "Mercury", hi: "बुध", hinglish: "Budh", te: "బుధుడు", ta: "புதன்", kn: "ಬುಧ", bn: "বুধ", mr: "बुध", gu: "બુધ", ml: "ബുധൻ" },
  Moon: { en: "Moon", hi: "चंद्रमा", hinglish: "Chandra", te: "చంద్రుడు", ta: "சந்திரன்", kn: "ಚಂದ್ರ", bn: "চন্দ্র", mr: "चंद्र", gu: "ચંદ્ર", ml: "ചന്ദ്രൻ" },
  Sun: { en: "Sun", hi: "सूर्य", hinglish: "Surya", te: "సూర్యుడు", ta: "சூரியன்", kn: "ಸೂರ್ಯ", bn: "সূর্য", mr: "सूर्य", gu: "સૂર્ય", ml: "സൂര്യൻ" },
  Jupiter: { en: "Jupiter", hi: "गुरु", hinglish: "Guru", te: "గురువు", ta: "குரு", kn: "ಗುರು", bn: "বৃহস্পতি", mr: "गुरु", gu: "ગુરુ", ml: "വ്യാഴം" },
  Saturn: { en: "Saturn", hi: "शनि", hinglish: "Shani", te: "శని", ta: "சனி", kn: "ಶನಿ", bn: "শনি", mr: "शनी", gu: "શનિ", ml: "ശനി" },
};

// "Aaj ka Rashifal" heading — lib/seo-meta.ts ke daily titles se liya gaya.
export const TODAY_HEADING: Record<string, string> = {
  en: "Today's Horoscope",
  hi: "आज का राशिफल",
  hinglish: "Aaj Ka Rashifal",
  te: "నేటి రాశిఫలం",
  ta: "இன்றைய ராசிபலன்",
  kn: "ಇಂದಿನ ರಾಶಿಫಲ",
  bn: "আজকের রাশিফল",
  mr: "आजचे राशिभविष्य",
  gu: "આજનું રાશિફળ",
  ml: "ഇന്നത്തെ രാശിഫലം",
};

// Facts ke labels — "Element / Ruling planet" usi bhasha me.
export const FACT_LABELS: Record<string, { element: string; ruler: string; dates: string }> = {
  en: { element: "Element", ruler: "Ruling planet", dates: "Dates" },
  hi: { element: "तत्व", ruler: "स्वामी ग्रह", dates: "तारीख" },
  hinglish: { element: "Tatva", ruler: "Swami Grah", dates: "Dates" },
  te: { element: "తత్వం", ruler: "అధిపతి", dates: "తేదీలు" },
  ta: { element: "தத்துவம்", ruler: "அதிபதி", dates: "தேதிகள்" },
  kn: { element: "ತತ್ವ", ruler: "ಅಧಿಪತಿ", dates: "ದಿನಾಂಕಗಳು" },
  bn: { element: "তত্ত্ব", ruler: "অধিপতি", dates: "তারিখ" },
  mr: { element: "तत्व", ruler: "अधिपती", dates: "तारीख" },
  gu: { element: "તત્વ", ruler: "અધિપતિ", dates: "તારીખ" },
  ml: { element: "തത്വം", ruler: "അധിപൻ", dates: "തീയതികൾ" },
};

// English-fallback guidance ke upar dikhne wala saaf label (usi bhasha me).
export const FALLBACK_NOTE: Record<string, string> = {
  hinglish: "Neeche diya gaya margdarshan English mein hai. Poora Hindi content yahan padhein.",
  te: "క్రింది మార్గదర్శకం ఆంగ్లంలో ఉంది. పూర్తి హిందీ కంటెంట్ ఇక్కడ చదవండి.",
  ta: "கீழே உள்ள வழிகாட்டுதல் ஆங்கிலத்தில் உள்ளது. முழு இந்தி உள்ளடக்கத்தையும் இங்கே படியுங்கள்.",
  kn: "ಕೆಳಗಿನ ಮಾರ್ಗದರ್ಶನವು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿದೆ. ಪೂರ್ಣ ಹಿಂದಿ ವಿಷಯವನ್ನು ಇಲ್ಲಿ ಓದಿ.",
  bn: "নিচের নির্দেশনা ইংরেজিতে আছে। সম্পূর্ণ হিন্দি কন্টেন্ট এখানে পড়ুন।",
  mr: "खालील मार्गदर्शन इंग्रजीत आहे. संपूर्ण हिंदी मजकूर येथे वाचा.",
  gu: "નીચેનું માર્ગદર્શન અંગ્રેજીમાં છે. સંપૂર્ણ હિન્દી સામગ્રી અહીં વાંચો.",
  ml: "താഴെയുള്ള മാർഗനിർദേശം ഇംഗ്ലീഷിലാണ്. പൂർണ്ണമായ ഹിന്ദി ഉള്ളടക്കം ഇവിടെ വായിക്കൂ.",
};

// Har sign ke liye 2 FAQ — en + hi + mr me asli content.
export const SIGN_FAQ: Record<string, { en: { q: string; a: string }[]; hi: { q: string; a: string }[]; mr: { q: string; a: string }[] }> = {
  aries: {
    en: [
      { q: "What is Aries best at?", a: "Starting things. Aries is the sign of initiative — first to act, first to speak up, first to try. That courage is their biggest asset when it is aimed at one clear goal." },
      { q: "What should Aries be careful about today?", a: "Impatience. Rushing a decision or a conversation can undo a good morning. Pause, say it once calmly, and let the other person answer." },
    ],
    hi: [
      { q: "मेष राशि सबसे अच्छा किसमें है?", a: "शुरुआत करने में। मेष पहल की राशि है — पहले काम करना, पहले बोलना, पहले कोशिश करना। यही साहस उनकी सबसे बड़ी पूँजी है, जब वह एक साफ लक्ष्य की ओर हो।" },
      { q: "मेष राशि वालों को आज किस बात से सावधान रहना चाहिए?", a: "अधीरता से। किसी फैसले या बातचीत में जल्दबाज़ी एक अच्छी सुबह को बिगाड़ सकती है। रुकें, एक बार शांति से कहें, और दूसरे को जवाब देने दें।" },
    ],
    mr: [
      { q: "आज मेष राशीच्या लोकांनी कोणत्या गोष्टीची काळजी घ्यावी?", a: "घाईघाईत कोणतेही निर्णय न घेता शांतपणे विचार करून पाऊल उचलणे अत्यंत फायदेशीर ठरेल." },
      { q: "आज मन शांत राहण्यासाठी काय करावे?", a: "थोडा वेळ ध्यान करणे आणि कृतज्ञतेच्या भावनेने दिवसाची सुरुवात करणे मनाला शांती देईल." },
    ],
  },
  taurus: {
    en: [
      { q: "What is Taurus best at?", a: "Staying power. Taurus finishes what others abandon — slowly, steadily, and properly. That patience is why their work, money and relationships last." },
      { q: "What should Taurus be careful about today?", a: "Stubbornness. Holding one position too tightly can cost more than it saves. Listen once fully before deciding that you are right." },
    ],
    hi: [
      { q: "वृषभ राशि सबसे अच्छी किसमें है?", a: "टिके रहने में। वृषभ वह पूरा करता है जिसे दूसरे छोड़ देते हैं — धीरे, स्थिरता से और ठीक से। यही धैर्य उनकी मेहनत, पैसे और रिश्तों को टिकाऊ बनाता है।" },
      { q: "वृषभ राशि वालों को आज किस बात से सावधान रहना चाहिए?", a: "हठ से। एक बात पर ज़्यादा अड़ने से बचत से ज़्यादा नुकसान हो सकता है। यह तय करने से पहले एक बार पूरी बात सुन लें कि आप सही हैं।" },
    ],
    mr: [
      { q: "वृषभ राशीच्या लोकांसाठी आज करिअर कसे राहील?", a: "सहकाऱ्यांच्या मदतीने महत्त्वाची कामे सहज आणि वेळेवर पूर्ण होतील." },
      { q: "नातेसंबंधांत गोडवा वाढवण्यासाठी काय करावे?", a: "जोडीदाराचे म्हणणे शांतपणे ऐकून घेणे आणि त्यांच्या छोट्या प्रयत्नांचे कौतुक करणे खूप लाभदायक ठरेल." },
    ],
  },
  gemini: {
    en: [
      { q: "What is Gemini best at?", a: "Learning and connecting. Gemini picks up new ideas fast and explains them well — the sign of curiosity, conversation and quick thinking." },
      { q: "What should Gemini be careful about today?", a: "Scattering attention. Five half-started tasks feel busy but finish nothing. Pick one, finish it, then enjoy the next." },
    ],
    hi: [
      { q: "मिथुन राशि सबसे अच्छी किसमें है?", a: "सीखने और जोड़ने में। मिथुन नए विचार जल्दी पकड़ता है और उन्हें अच्छी तरह समझाता है — जिज्ञासा, बातचीत और तेज़ सोच की राशि।" },
      { q: "मिथुन राशि वालों को आज किस बात से सावधान रहना चाहिए?", a: "ध्यान बिखेरने से। पाँच आधे शुरू किए काम व्यस्त लगते हैं पर कुछ पूरा नहीं करते। एक चुनें, उसे पूरा करें, फिर अगले का आनंद लें।" },
    ],
    mr: [
      { q: "मिथुन राशीच्या लोकांनी आज कोणत्या गोष्टीवर लक्ष केंद्रित करावे?", a: "एकाच वेळी अनेक कामे न करता एका महत्त्वाच्या कामावर लक्ष केंद्रित केल्यास उत्तम यश मिळेल." },
      { q: "मानसिक शांततेसाठी कोणती सवय उत्तम आहे?", a: "दीर्घ श्वसनाचे व्यायाम (प्राणायाम) केल्याने विचारांमध्ये स्पष्टता आणि शांतता येते." },
    ],
  },
  cancer: {
    en: [
      { q: "What is Cancer best at?", a: "Caring and remembering. Cancer notices how people feel and holds the family together — the sign of intuition, home and loyalty." },
      { q: "What should Cancer be careful about today?", a: "Taking everything personally. Not every short reply is a rejection. Ask once, gently, before assuming the worst." },
    ],
    hi: [
      { q: "कर्क राशि सबसे अच्छी किसमें है?", a: "देखभाल और याद रखने में। कर्क जानता है कि लोग कैसा महसूस करते हैं और परिवार को जोड़े रखता है — अंतर्ज्ञान, घर और वफ़ादारी की राशि।" },
      { q: "कर्क राशि वालों को आज किस बात से सावधान रहना चाहिए?", a: "हर बात को दिल पर लेने से। हर छोटा जवाब ठुकराना नहीं होता। सबसे बुरा मानने से पहले एक बार धीरे से पूछ लें।" },
    ],
    mr: [
      { q: "कर्क राशीच्या लोकांसाठी आजचा दिवस कसा जाईल?", a: "कुटुंबाचे प्रेम आणि आंतरिक शांततेमुळे संपूर्ण दिवस अतिशय समाधानात जाईल." },
      { q: "भावनिक समतोल राखण्यासाठी काय करावे?", a: "भूतकाळाचा विचार न करता वर्तमान क्षणातील चांगल्या गोष्टींवर लक्ष केंद्रित करणे फायदेशीर ठरेल." },
    ],
  },
  leo: {
    en: [
      { q: "What is Leo best at?", a: "Leading with warmth. Leo lifts a room — confident, generous and encouraging. People follow Leo because Leo believes in them first." },
      { q: "What should Leo be careful about today?", a: "Needing applause for everything. Do one good thing quietly today; the respect it earns lasts longer than praise." },
    ],
    hi: [
      { q: "सिंह राशि सबसे अच्छी किसमें है?", a: "गर्मजोशी से नेतृत्व करने में। सिंह माहौल को उठाता है — आत्मविश्वासी, उदार और प्रोत्साहित करने वाला। लोग सिंह का अनुसरण इसलिए करते हैं क्योंकि सिंह पहले उन पर विश्वास करता है।" },
      { q: "सिंह राशि वालों को आज किस बात से सावधान रहना चाहिए?", a: "हर काम के लिए ताली चाहने से। आज एक अच्छा काम चुपचाप करें; उससे मिलने वाला सम्मान तारीफ़ से ज़्यादा टिकता है।" },
    ],
    mr: [
      { q: "सिंह राशीच्या लोकांसाठी आज यशाचे गमक काय आहे?", a: "नम्रतेसह असलेला आत्मविश्वास आणि सर्वांच्या मतांचा आदर केल्यास मोठे यश मिळेल." },
      { q: "दिवसाची उत्साही सुरुवात करण्यासाठी काय करावे?", a: "सकाळी सूर्यनमस्कार घालणे किंवा कृतज्ञतेने प्रार्थना करणे दिवसभर सकारात्मक ऊर्जा देईल." },
    ],
  },
  virgo: {
    en: [
      { q: "What is Virgo best at?", a: "Making things work better. Virgo sees the detail, fixes the flaw and leaves everything tidier than it found it — the sign of craft and care." },
      { q: "What should Virgo be careful about today?", a: "Perfectionism. A finished good version beats a perfect version that never ships. Improve one step, then stop and move on." },
    ],
    hi: [
      { q: "कन्या राशि सबसे अच्छी किसमें है?", a: "चीज़ों को बेहतर बनाने में। कन्या बारीकी देखती है, खामी ठीक करती है और सब कुछ पहले से साफ-सुथरा छोड़ती है — हुनर और देखभाल की राशि।" },
      { q: "कन्या राशि वालों को आज किस बात से सावधान रहना चाहिए?", a: "परफेक्शन से। पूरा हुआ अच्छा संस्करण, कभी न आने वाले परफेक्ट संस्करण से बेहतर है। एक कदम सुधारें, फिर रुकें और आगे बढ़ें।" },
    ],
    mr: [
      { q: "कन्या राशीच्या लोकांनी आज तणावमुक्त राहण्यासाठी काय करावे?", a: "प्रत्येक गोष्टीत परिपूर्णतेचा अट्टाहास न धरता आपल्या प्रामाणिक प्रयत्नांवर विश्वास ठेवावा." },
      { q: "कामात एकाग्रता वाढवण्यासाठी कोणती सवय लावावी?", a: "कामाची जागा स्वच्छ आणि नीटनेटकी ठेवल्याने मन शांत आणि एकाग्र राहते." },
    ],
  },
  libra: {
    en: [
      { q: "What is Libra best at?", a: "Bringing balance. Libra sees every side, calms arguments and makes people feel heard — the sign of fairness and partnership." },
      { q: "What should Libra be careful about today?", a: "Delaying decisions to please everyone. A kind, clear no today is better than a resentful yes tomorrow." },
    ],
    hi: [
      { q: "तुला राशि सबसे अच्छी किसमें है?", a: "संतुलन लाने में। तुला हर पहलू देखती है, बहस शांत करती है और लोगों को सुना हुआ महसूस कराती है — निष्पक्षता और साझेदारी की राशि।" },
      { q: "तुला राशि वालों को आज किस बात से सावधान रहना चाहिए?", a: "सबको खुश करने के लिए फैसले टालने से। आज एक दयालु, साफ ना, कल के नाराज़ हाँ से बेहतर है।" },
    ],
    mr: [
      { q: "तूळ राशीच्या लोकांना आज कोणती गोष्ट अनुकूल ठरेल?", a: "तुमचा शांत स्वभाव आणि मधुर संभाषण नवीन मैत्री व प्रगतीच्या संधी मिळवून देईल." },
      { q: "निर्णय घेताना स्पष्टता येण्यासाठी काय करावे?", a: "मन शांत असताना सखोल विचार करावा आणि आपल्या अंतर्मनाचे ऐकावे." },
    ],
  },
  scorpio: {
    en: [
      { q: "What is Scorpio best at?", a: "Going deep. Scorpio focuses completely, sees what others miss, and stays loyal through hard times — the sign of depth and determination." },
      { q: "What should Scorpio be careful about today?", a: "Holding a grudge. Carrying it costs you more than the other person. Say the honest sentence once, then put it down." },
    ],
    hi: [
      { q: "वृश्चिक राशि सबसे अच्छी किसमें है?", a: "गहराई में जाने में। वृश्चिक पूरी तरह केंद्रित रहता है, जो दूसरे नहीं देखते वह देखता है, और कठिन समय में वफ़ादार रहता है — गहराई और दृढ़ता की राशि।" },
      { q: "वृश्चिक राशि वालों को आज किस बात से सावधान रहना चाहिए?", a: "द्वेष पालने से। उसे ढोने की कीमत दूसरे से ज़्यादा आपको चुकानी पड़ती है। एक बार ईमानदार वाक्य कहें, फिर उसे छोड़ दें।" },
    ],
    mr: [
      { q: "वृश्चिक राशीच्या लोकांसाठी आज सकारात्मक बदल कसा घडेल?", a: "जुन्या चिंता सोडून नवीन आशेने पुढे गेल्यास मनाला मोठी शांतता लाभेल." },
      { q: "दैनंदिन ऊर्जा वाढवण्यासाठी काय करावे?", a: "सकाळी मोकळ्या हवेत थोडा वेळ चालणे आणि कृतज्ञ राहणे खूप उपयुक्त ठरेल." },
    ],
  },
  sagittarius: {
    en: [
      { q: "What is Sagittarius best at?", a: "Aiming high and staying hopeful. Sagittarius learns fast, travels far in mind and body, and reminds everyone that the future can be bigger than the present." },
      { q: "What should Sagittarius be careful about today?", a: "Over-promising. Say yes only to what you can actually do today — a kept small promise builds more trust than a grand one." },
    ],
    hi: [
      { q: "धनु राशि सबसे अच्छी किसमें है?", a: "ऊँचा लक्ष्य और आशावाद में। धनु जल्दी सीखता है, मन और शरीर से दूर तक जाता है, और सबको याद दिलाता है कि भविष्य वर्तमान से बड़ा हो सकता है।" },
      { q: "धनु राशि वालों को आज किस बात से सावधान रहना चाहिए?", a: "ज़्यादा वादा करने से। आज सिर्फ उतना हाँ कहें जितना आप सच में कर सकें — निभाया गया छोटा वादा, बड़े वादे से ज़्यादा भरोसा बनाता है।" },
    ],
    mr: [
      { q: "धनु राशीच्या लोकांना आज कशामुळे आनंद मिळेल?", a: "नवीन गोष्टी शिकल्याने आणि वडीलधाऱ्यांकडून मिळालेल्या उत्तम मार्गदर्शनामुळे आनंद मिळेल." },
      { q: "मन नेहमी सकारात्मक राहण्यासाठी काय करावे?", a: "दररोज चांगली पुस्तके वाचणे आणि इतरांना मदत करणे मनाचा आनंद वाढवते." },
    ],
  },
  capricorn: {
    en: [
      { q: "What is Capricorn best at?", a: "Building slowly and surely. Capricorn plans, works and waits — and the result stands when faster efforts have faded. The sign of patience and responsibility." },
      { q: "What should Capricorn be careful about today?", a: "Working without rest. A break is not laziness; it is part of the plan. Stop on time today and let tomorrow's work be better for it." },
    ],
    hi: [
      { q: "मकर राशि सबसे अच्छी किसमें है?", a: "धीरे और पक्का बनाने में। मकर योजना बनाता है, काम करता है और इंतज़ार करता है — और नतीजा तब भी खड़ा रहता है जब तेज़ कोशिशें फीकी पड़ जाती हैं। धैर्य और ज़िम्मेदारी की राशि।" },
      { q: "मकर राशि वालों को आज किस बात से सावधान रहना चाहिए?", a: "बिना आराम के काम करने से। ब्रेक आलस नहीं है; वह योजना का हिस्सा है। आज समय पर रुकें और कल का काम उसके कारण बेहतर होने दें।" },
    ],
    mr: [
      { q: "मकर राशीच्या लोकांना आज यश कसे मिळेल?", a: "तुमची नैसर्गिक शिस्त आणि शांत नियोजनाने पाऊल टाकल्यास उत्तम यश मिळेल." },
      { q: "काम आणि वैयक्तिक आयुष्यात समतोल कसा राखावा?", a: "संध्याकाळी कामाचे विचार बाजूला ठेवून कुटुंबासोबत शांत वेळ घालवणे उत्तम ठरेल." },
    ],
  },
  aquarius: {
    en: [
      { q: "What is Aquarius best at?", a: "Thinking differently. Aquarius sees the future first and cares about fairness for everyone — the sign of ideas, friendship and independence." },
      { q: "What should Aquarius be careful about today?", a: "Living only in ideas. One small practical step — a message sent, a page written — turns a good idea into something real." },
    ],
    hi: [
      { q: "कुंभ राशि सबसे अच्छी किसमें है?", a: "अलग सोचने में। कुंभ भविष्य को पहले देखता है और सबके लिए निष्पक्षता की परवाह करता है — विचारों, दोस्ती और स्वतंत्रता की राशि।" },
      { q: "कुंभ राशि वालों को आज किस बात से सावधान रहना चाहिए?", a: "सिर्फ विचारों में रहने से। एक छोटा व्यावहारिक कदम — भेजा गया संदेश, लिखा गया पेज — अच्छे विचार को हकीकत बना देता है।" },
    ],
    mr: [
      { q: "कुंभ राशीच्या लोकांसाठी आज कोणती गोष्ट लाभदायक ठरेल?", a: "नवीन कल्पना कृतीत आणणे आणि चांगल्या मित्रांशी चर्चा करणे अत्यंत उपयुक्त ठरेल." },
      { q: "मन शांत राहण्यासाठी काय करावे?", a: "थोडा वेळ शांत बसून दीर्घ श्वास घेतल्याने विचारांमध्ये स्पष्टता येते." },
    ],
  },
  pisces: {
    en: [
      { q: "What is Pisces best at?", a: "Feeling and imagining. Pisces understands people without words and creates beauty from feelings — the sign of empathy, dreams and kindness." },
      { q: "What should Pisces be careful about today?", a: "Saying yes to everything. Protect one hour for yourself today; your kindness works best when you are not exhausted." },
    ],
    hi: [
      { q: "मीन राशि सबसे अच्छी किसमें है?", a: "महसूस करने और कल्पना करने में। मीन बिना शब्दों के लोगों को समझता है और भावनाओं से सुंदरता रचता है — सहानुभूति, सपनों और दयालुता की राशि।" },
      { q: "मीन राशि वालों को आज किस बात से सावधान रहना चाहिए?", a: "हर बात पर हाँ कहने से। आज अपने लिए एक घंटा बचाएँ; आपकी दयालुता तब सबसे अच्छी काम करती है जब आप थके नहीं होते।" },
    ],
    mr: [
      { q: "मीन राशीच्या लोकांसाठी आजचा दिवस कसा अनुकूल असेल?", a: "सर्जनशील कामांमध्ये यश मिळेल आणि मन अत्यंत शांत व आनंदी राहील." },
      { q: "दैनंदिन जीवनात आनंद वाढवण्यासाठी काय करावे?", a: "कृतज्ञतेने प्रार्थना करणे आणि इतरांना प्रेमाच्या शब्दांनी धीर देणे खूप चांगले ठरेल." },
    ],
  },
};

// ---- Language rule (SEO Phase 1, user decision 2026-12-04) ----
// Poora asli static content sirf en + hi me hai. Baaki 8 locale me:
// naam + facts + heading usi bhasha me, daily reading /api/daily se usi
// bhasha me, guidance sections English fallback (saaf label ke saath).
// Punjabi (pa) locale hai hi nahi — uske liye locale + middleware +
// seo-meta + sitemap me alag se add karna padega (is Phase me nahi).
// Note: sitemap me URL hona = Google par dikhna nahi hai (indexed sirf 17,
// avg position 32.8). Isliye unique poori-bhasha content + internal links.
// Update 2026-12-05: daily pages par mr bhi full-content locale hai
// (intro/strengths/career/love/health/FAQ Marathi me); baaki pages
// (blog/astrologers) ke liye upar wala en/hi rule hi hai.
export const FULL_CONTENT_LOCALES = ["en", "hi"] as const;

export function isFullContentLocale(lang: string): boolean {
  return lang === "en" || lang === "hi";
}

/** Static guidance ki bhasha: hi ho to hi, baaki sab me English fallback. */
export function contentLangFor(lang: string): "en" | "hi" {
  return lang === "hi" ? "hi" : "en";
}

// "Aaj ka margdarshan" section ke labels (hi + mr) — funnel line draft
// ki hai, ek hi clean FREE line per rashi. Rashifal FREE, bina login;
// rashi janne ke liye login + astrologer (site ka existing funnel).
export const DAILY_LABELS: Record<
  "hi" | "mr",
  { heading: string; mood: string; work: string; money: string; family: string; health: string; remedy: string; funnel: string }
> = {
  hi: {
    heading: "आज का मार्गदर्शन",
    mood: "मन",
    work: "काम",
    money: "पैसा",
    family: "परिवार",
    health: "सेहत",
    remedy: "आसान उपाय",
    funnel: "आज का राशिफल बिल्कुल FREE है—अपनी सही जन्म राशि जानने के लिए लॉगिन करें और हमारे 24x7 उपलब्ध human-like AI एस्ट्रोलॉजर्स से पूछें।",
  },
  mr: {
    heading: "आजचे मार्गदर्शन",
    mood: "मन",
    work: "काम",
    money: "पैसा",
    family: "कुटुंब",
    health: "आरोग्य",
    remedy: "सोपा उपाय",
    funnel: "आजचे राशीभविष्य पूर्णपणे FREE आहे—तुमची अचूक जन्म रास जाणून घेण्यासाठी लॉगिन करा आणि आमच्या 24x7 उपलब्ध असलेल्या human-like AI ज्योतिषांना विचारा.",
  },
};
/** Daily pages ki bhasha: hi ho to hi, mr ho to mr, baaki sab me English fallback.
 *  Sirf daily pages ke liye — blog/astrologers pages contentLangFor (en/hi) hi
 *  use karte hain, kyunki unka poora content mr me nahi hai. */
export type DailyContentLang = "en" | "hi" | "mr";
export function dailyContentLangFor(lang: string): DailyContentLang {
  return lang === "hi" ? "hi" : lang === "mr" ? "mr" : "en";
}

/** Daily pages par poora asli content kin locales me hai (mr sahit). */
export function isDailyFullContentLocale(lang: string): boolean {
  return lang === "en" || lang === "hi" || lang === "mr";
}

export function getSign(slug: string): ZodiacSign | undefined {
  return ZODIAC_SIGNS.find((s) => s.slug === slug);
}

export function signIndex(slug: string): number {
  return ZODIAC_SIGNS.findIndex((s) => s.slug === slug);
}

/** Padosi rashiyan — internal links ke liye (circular). */
export function neighbourSigns(slug: string): { prev: ZodiacSign; next: ZodiacSign } {
  const i = signIndex(slug);
  const prev = ZODIAC_SIGNS[(i - 1 + ZODIAC_SIGNS.length) % ZODIAC_SIGNS.length];
  const next = ZODIAC_SIGNS[(i + 1) % ZODIAC_SIGNS.length];
  return { prev, next };
}

export function signNameFor(slug: string, lang: string): string {
  return SIGN_NAMES[slug]?.[lang] || SIGN_NAMES[slug]?.en || slug;
}

export function planetKeyFor(sign: ZodiacSign): string {
  // rulingPlanet "Mars (Mangal)" jaisa hai — key pehla shabd hai.
  return sign.rulingPlanet.split(" ")[0];
}
