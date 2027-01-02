// components/ToolGuideSection.tsx — tool pages ke neeche server-rendered
// guide + FAQ + FAQPage JSON-LD (SEO). Tool UI same rehta hai, ye section
// below-the-fold aata hai. hi/en/hinglish sab tools me hai; bn/te abhi
// sirf palmistry me hai, baaki locales/tools me language purity ke liye
// kuch nahi dikhta (anuvaad alag kadam hai).
import Link from "next/link";

type GuideLang = "hi" | "en" | "hinglish" | "bn" | "te";
export type ToolGuideId = "kundli" | "matching" | "palmistry" | "face-reading" | "panchang";

type Guide = {
  title: string;
  intro: string[];
  sections: Array<{ heading: string; body: string[]; list?: string[] }>;
  freeLine: string;
  faqs: Array<{ q: string; a: string }>;
};

const GUIDES: Record<ToolGuideId, Partial<Record<GuideLang, Guide>>> = {
  kundli: {
    hi: {
      title: "जन्म कुंडली क्या होती है और इसे कैसे समझें",
      intro: [
        "जन्म कुंडली आपके जन्म के ठीक उस पल की आकाश की तस्वीर है। जिस समय आपने पहली सांस ली, उस समय सूर्य, चंद्रमा और बाकी ग्रह आकाश में जहां थे, वही स्थिति आपकी कुंडली में दर्ज हो जाती है। इसीलिए दो लोगों की कुंडली कभी पूरी तरह एक जैसी नहीं होती — हर कुंडली उतनी ही अलग है जितना हर इंसान।",
        "कुंडली को डर की चीज मत समझिए। यह कोई फैसला नहीं सुनाती, यह बस आपके स्वभाव, आपकी ताकत और जीवन के उन क्षेत्रों की ओर इशारा करती है जहां थोड़ी समझदारी से रास्ता आसान हो जाता है। सही तरीके से पढ़ी गई कुंडली हिम्मत देती है, बोझ नहीं बनती।",
      ],
      sections: [
        {
          heading: "कुंडली के 12 भाव क्या बताते हैं",
          body: [
            "कुंडली 12 भावों (घरों) में बंटी होती है और हर भाव जीवन के एक क्षेत्र से जुड़ा है। पहला भाव आपका स्वभाव और शरीर, दूसरा धन और परिवार, चौथा घर और मां का सुख, पांचवां शिक्षा और संतान, सातवां विवाह और साझेदारी, दसवां करियर और पहचान, और बारहवां खर्च और विदेश से जुड़ा माना जाता है। किसी भाव में कौन-सा ग्रह बैठा है और उस भाव का स्वामी कहां है — यही मिलकर उस क्षेत्र की कहानी कहते हैं।",
            "शुरुआत में सिर्फ तीन चीजें देखिए: लग्न (पहला भाव) जो आपका स्वभाव बताता है, चंद्र राशि जो आपके मन की स्थिति दिखाती है, और दसवां भाव जो करियर की दिशा देता है। इतना समझ आ जाए तो कुंडली अजनबी नहीं लगती, अपनी लगने लगती है।",
          ],
        },
        {
          heading: "दशा क्या होती है",
          body: [
            "विंशोत्तरी दशा कुंडली का समय-चक्र है। हर ग्रह की एक निश्चित अवधि होती है जिसमें उसका प्रभाव जीवन में आगे रहता है — जैसे किसी मौसम में एक हवा ज्यादा चलती है। इसीलिए कभी मेहनत का फल जल्दी मिलता है और कभी सही काम भी देर से रंग लाता है। दशा जानने से आप समय से लड़ना छोड़कर समय के साथ चलना सीखते हैं।",
          ],
        },
        {
          heading: "सही कुंडली के लिए क्या चाहिए",
          body: [
            "तीन चीजें सबसे जरूरी हैं: जन्म तारीख, जन्म समय और जन्म स्थान। समय जितना सही होगा, लग्न उतना ही सही बनेगा — कभी-कभी कुछ मिनट का फर्क लग्न बदल देता है। अगर समय पक्का याद नहीं है तो घबराइए मत, घर के बड़ों से पूछकर अंदाज़ा समय भी काम आता है, और चंद्र राशि से भी बहुत कुछ समझा जा सकता है। आपकी जानकारी पूरी तरह निजी रहती है।",
          ],
          list: [
            "जन्म तारीख और समय सही-सही डालें",
            "जन्म स्थान का शहर चुनें, ताकि अक्षांश-देशांतर सही लगे",
            "कुंडली बनने के बाद PDF डाउनलोड करके संभाल लें",
          ],
        },
      ],
      freeLine: "अपनी जन्म कुंडली पहले दो बार बिल्कुल मुफ्त बनाएं।",
      faqs: [
        { q: "क्या जन्म समय गलत होने से कुंडली गलत हो जाती है?", a: "समय में थोड़ा फर्क हो तो लग्न बदल सकता है, इसलिए समय जितना सही हो उतना अच्छा। समय बिल्कुल याद न हो तो चंद्र राशि और ग्रह स्थिति से भी मार्गदर्शन मिलता है।" },
        { q: "कुंडली में सबसे पहले क्या देखना चाहिए?", a: "लग्न, चंद्र राशि और दसवां भाव — स्वभाव, मन और करियर की दिशा इन तीनों से साफ समझ आती है।" },
        { q: "क्या कुंडली भविष्य पक्का बता देती है?", a: "कुंडली प्रवृत्ति और समय की दिशा दिखाती है, फैसला हमेशा आपके कर्म और चुनाव का होता है। इसे मार्गदर्शन की तरह लें, डर की तरह नहीं।" },
        { q: "क्या मेरी जन्म जानकारी सुरक्षित रहती है?", a: "हां, आपकी जानकारी पूरी तरह निजी रहती है और किसी के साथ साझा नहीं की जाती।" },
      ],
    },
    en: {
      title: "What a Janam Kundli Is and How to Read It",
      intro: [
        "Your janam kundli is a picture of the sky at the exact moment you took your first breath. Where the Sun, Moon and the other planets stood at that moment is recorded in your chart forever. That is why no two kundlis are ever fully alike — every chart is as unique as the person it belongs to.",
        "Please do not treat a kundli as something to fear. It does not pass judgement on you. It simply points to your nature, your strengths, and the areas of life where a little understanding makes the road easier. A kundli read with care gives courage; it never becomes a burden.",
      ],
      sections: [
        {
          heading: "What the 12 houses of a kundli mean",
          body: [
            "A kundli is divided into 12 houses, and each house speaks about one area of life. The first house is your nature and body, the second wealth and family, the fourth home and comfort, the fifth education and children, the seventh marriage and partnership, the tenth career and recognition, and the twelfth expenses and foreign connections. Which planet sits in a house, and where that house's lord has gone — together they tell the story of that area.",
            "When you are starting out, look at just three things: your lagna (first house), which shows your nature; your Moon sign, which shows the state of your mind; and the tenth house, which shows the direction of your career. Once these three make sense, the chart stops feeling like a stranger and starts feeling like your own.",
          ],
        },
        {
          heading: "What dasha means",
          body: [
            "Vimshottari dasha is the time-cycle of your kundli. Each planet gets a fixed period in which its influence leads your life, the way one wind blows stronger in a particular season. That is why sometimes hard work pays off quickly, and sometimes even the right effort takes time to show colour. Knowing your dasha teaches you to walk with time instead of fighting it.",
          ],
        },
        {
          heading: "What you need for an accurate kundli",
          body: [
            "Three things matter most: your date of birth, time of birth and place of birth. The more accurate the time, the more accurate your lagna — sometimes a few minutes change it. If you do not remember the exact time, do not worry; an approximate time from your elders still helps, and a great deal can be understood from your Moon sign alone. Your details stay completely private.",
          ],
          list: [
            "Enter your birth date and time as accurately as you can",
            "Choose your birth city so latitude and longitude are correct",
            "Download the kundli PDF and keep it safe",
          ],
        },
      ],
      freeLine: "Make your janam kundli free for the first two uses.",
      faqs: [
        { q: "Does a wrong birth time make the kundli wrong?", a: "A small difference in time can change the lagna, so accuracy helps. If you do not know the time at all, your Moon sign and planetary positions still give useful guidance." },
        { q: "What should I look at first in my kundli?", a: "Your lagna, Moon sign and tenth house — nature, mind and career direction become clear from these three." },
        { q: "Does a kundli fix my future for certain?", a: "A kundli shows tendencies and timing, not a fixed verdict. Your actions and choices always matter most. Take it as guidance, never as fear." },
        { q: "Are my birth details kept private?", a: "Yes, your details stay completely private and are never shared with anyone." },
      ],
    },
    hinglish: {
      title: "Janam Kundli kya hoti hai aur ise kaise samjhein",
      intro: [
        "Janam kundli aapke janm ke theek us pal ki aakash ki tasveer hai. Jis samay aapne pehli saans li, us samay Surya, Chandra aur baaki grah aakash me jahan the, wahi sthiti aapki kundli me darj ho jati hai. Isiliye do logon ki kundli kabhi poori tarah ek jaisi nahi hoti — har kundli utni hi alag hai jitna har insaan.",
        "Kundli ko darr ki cheez mat samjhiye. Yeh koi faisla nahi sunati, yeh bas aapke swabhav, aapki taakat aur jeevan ke un kshetron ki taraf ishara karti hai jahan thodi samajhdari se raasta aasaan ho jata hai. Sahi tareeke se padhi gayi kundli himmat deti hai, bojh nahi banti.",
      ],
      sections: [
        {
          heading: "Kundli ke 12 bhaav kya batate hain",
          body: [
            "Kundli 12 bhaavon (gharon) me banti hoti hai aur har bhaav jeevan ke ek kshetra se juda hai. Pehla bhaav aapka swabhav aur shareer, dusra dhan aur parivaar, chautha ghar aur sukh, paanchva shiksha aur santan, saatva vivaah aur saajhedari, dasva career aur pehchan, aur baarahva kharch aur videsh se juda maana jata hai. Kisi bhaav me kaun-sa grah baitha hai aur us bhaav ka swami kahan hai — yahi milkar us kshetra ki kahaani kehte hain.",
            "Shuruaat me sirf teen cheezein dekhiye: lagna (pehla bhaav) jo aapka swabhav batata hai, Chandra rashi jo aapke man ki sthiti dikhati hai, aur dasva bhaav jo career ki disha deta hai. Itna samajh aa jaye to kundli ajnabi nahi lagti, apni lagne lagti hai.",
          ],
        },
        {
          heading: "Dasha kya hoti hai",
          body: [
            "Vimshottari dasha kundli ka samay-chakra hai. Har grah ki ek nishchit avadhi hoti hai jisme uska prabhav jeevan me aage rehta hai — jaise kisi mausam me ek hawa zyada chalti hai. Isiliye kabhi mehnat ka phal jaldi milta hai aur kabhi sahi kaam bhi der se rang lata hai. Dasha jaanne se aap samay se ladna chhodkar samay ke saath chalna seekhte hain.",
          ],
        },
        {
          heading: "Sahi kundli ke liye kya chahiye",
          body: [
            "Teen cheezein sabse zaroori hain: janm tareekh, janm samay aur janm sthan. Samay jitna sahi hoga, lagna utna hi sahi banega — kabhi-kabhi kuch minute ka farq lagna badal deta hai. Agar samay pakka yaad nahi hai to ghabraiye mat, ghar ke badon se poochkar andaaza samay bhi kaam aata hai, aur Chandra rashi se bhi bahut kuch samjha ja sakta hai. Aapki jaankari poori tarah niji rehti hai.",
          ],
          list: [
            "Janm tareekh aur samay sahi-sahi daalein",
            "Janm sthan ka sheher chunein, taaki sthiti sahi lage",
            "Kundli banne ke baad PDF download karke sambhaal lein",
          ],
        },
      ],
      freeLine: "Apni janam kundli pehle do baar bilkul free banayein.",
      faqs: [
        { q: "Kya janm samay galat hone se kundli galat ho jati hai?", a: "Samay me thoda farq ho to lagna badal sakta hai, isliye samay jitna sahi ho utna achha. Samay bilkul yaad na ho to Chandra rashi aur grah sthiti se bhi margdarshan milta hai." },
        { q: "Kundli me sabse pehle kya dekhna chahiye?", a: "Lagna, Chandra rashi aur dasva bhaav — swabhav, man aur career ki disha in teenon se saaf samajh aati hai." },
        { q: "Kya kundli bhavishya pakka bata deti hai?", a: "Kundli pravritti aur samay ki disha dikhati hai, faisla hamesha aapke karm aur chunav ka hota hai. Ise margdarshan ki tarah lein, darr ki tarah nahi." },
        { q: "Kya meri janm jaankari surakshit rehti hai?", a: "Haan, aapki jaankari poori tarah niji rehti hai aur kisi ke saath saajha nahi ki jati." },
      ],
    },
  },
  matching: {
    hi: {
      title: "कुंडली मिलान और 36 गुणों का असली मतलब",
      intro: [
        "शादी सिर्फ दो लोगों का साथ नहीं है, दो परिवारों, दो स्वभावों और दो जीवन-शैलियों का मेल है। इसीलिए हमारे यहां सदियों से विवाह से पहले कुंडली मिलान की परंपरा रही है — ताकि रिश्ता आंख बंद करके नहीं, समझ के साथ शुरू हो।",
        "मिलान का मतलब यह नहीं कि कम गुण आए तो रिश्ता गलत है। गुण एक संकेत हैं, पूरी कहानी नहीं। असली समझ तब आती है जब गुणों के साथ दोष, उनके परिहार और दोनों की कुंडली की ताकत भी देखी जाए।",
      ],
      sections: [
        {
          heading: "36 गुण यानी अष्टकूट क्या है",
          body: [
            "अष्टकूट मिलान में आठ पहलू देखे जाते हैं और हर पहलू के गुण तय हैं: वर्ण 1, वश्य 2, तारा 3, योनि 4, ग्रह मैत्री 5, गण 6, भकूट 7 और नाड़ी 8 — कुल 36। आमतौर पर 18 या उससे अधिक गुण मिलना अच्छा माना जाता है, 25 से ऊपर बहुत अच्छा। लेकिन सिर्फ संख्या देखकर फैसला न करें — यह भी देखें कि गुण कहां कटे हैं।",
            "उदाहरण के लिए, अगर 28 गुण मिले हैं पर 8 गुण सिर्फ नाड़ी के कटे हैं, तो बात अलग है; और अगर गुण कई छोटे पहलुओं में कटे हैं तो बात अलग। यही फर्क एक अच्छे मिलान को सिर्फ नंबर वाले मिलान से अलग करता है।",
          ],
        },
        {
          heading: "नाड़ी, भकूट और मांगलिक दोष — डरें नहीं, समझें",
          body: [
            "नाड़ी दोष संतान और स्वास्थ्य से, भकूट दोष विचारों के मेल और आर्थिक स्थिरता से जोड़ा जाता है। मांगलिक दोष गुण मिलान में नहीं जुड़ता, वह दोनों की कुंडली में मंगल की स्थिति से अलग देखा जाता है। अच्छी बात यह है कि इन दोषों के परिहार भी शास्त्र में बताए गए हैं — कई स्थितियों में दोष अपने आप कट जाता है, जैसे दोनों की राशि एक हो पर नक्षत्र अलग हो, या दोनों ही मांगलिक हों।",
            "इसलिए दोष का नाम सुनकर रिश्ता तोड़ना जल्दबाजी है। पहले पूरी तस्वीर देखिए — गुण, दोष, परिहार और दोनों के सातवें भाव की ताकत।",
          ],
        },
        {
          heading: "मिलान करते समय क्या ध्यान रखें",
          body: [
            "दोनों की जन्म तारीख, समय और स्थान सही डालें, क्योंकि चंद्र राशि और नक्षत्र इन्हीं से तय होते हैं। परिणाम आने पर सिर्फ कुल गुण न देखें — हर कूट का विवरण पढ़ें और जहां गुण कटे हैं वहां का कारण समझें। फिर भी मन में सवाल रह जाए तो ज्योतिषी से अपनी स्थिति बताकर पूछिए, क्योंकि हर जोड़े की कहानी अलग होती है।",
          ],
          list: [
            "दोनों की जन्म जानकारी सही-सही डालें",
            "कुल गुण के साथ हर कूट का विवरण देखें",
            "दोष दिखे तो उसका परिहार जरूर जांचें",
          ],
        },
      ],
      freeLine: "अपना 36 गुण कुंडली मिलान पहले दो बार बिल्कुल मुफ्त जांचें।",
      faqs: [
        { q: "कितने गुण मिलना शादी के लिए अच्छा माना जाता है?", a: "आमतौर पर 18 या उससे अधिक गुण अच्छे और 25 से ऊपर बहुत अच्छे माने जाते हैं, लेकिन गुण कहां कटे हैं यह भी उतना ही जरूरी है।" },
        { q: "नाड़ी दोष हो तो क्या शादी नहीं करनी चाहिए?", a: "जरूरी नहीं। नाड़ी दोष के कई परिहार होते हैं और कई सुखी विवाहों में यह दोष परिहार के कारण शांत रहता है। पूरी कुंडली देखकर ही फैसला करें।" },
        { q: "क्या मांगलिक दोष गुण मिलान में जुड़ता है?", a: "नहीं, मांगलिक दोष दोनों की कुंडली में मंगल की स्थिति से अलग से देखा जाता है।" },
        { q: "मिलान के लिए क्या जानकारी चाहिए?", a: "दोनों की जन्म तारीख, जन्म समय और जन्म स्थान। जानकारी पूरी तरह निजी रहती है।" },
      ],
    },
    en: {
      title: "Kundli Matching and What the 36 Gunas Really Mean",
      intro: [
        "Marriage is not just two people coming together; it is two families, two temperaments and two ways of life meeting. That is why kundli matching before marriage has been our tradition for centuries — so a relationship begins with understanding, not with closed eyes.",
        "Matching does not mean a low score makes a relationship wrong. The gunas are a signal, not the whole story. Real understanding comes when you look at the score together with doshas, their cancellations, and the strength of both charts.",
      ],
      sections: [
        {
          heading: "What the 36 gunas, or Ashtakoot, are",
          body: [
            "Ashtakoot matching looks at eight aspects, each with fixed points: Varna 1, Vashya 2, Tara 3, Yoni 4, Grah Maitri 5, Gana 6, Bhakoot 7 and Nadi 8 — 36 in total. Generally 18 or more is considered good, and above 25 very good. But never decide on the number alone; also see where the points were lost.",
            "For example, if 28 gunas match but all 8 lost points are Nadi, that is one story; if points are lost across several small aspects, that is another. This difference is what separates a real matching from a mere number.",
          ],
        },
        {
          heading: "Nadi, Bhakoot and Manglik dosha — understand, do not fear",
          body: [
            "Nadi dosha is linked with children and health, Bhakoot dosha with harmony of thought and financial steadiness. Manglik dosha is not part of guna matching at all; it is seen separately from Mars in both charts. The good news is that classical texts also give cancellations for these doshas — in many situations a dosha cancels itself, such as when both share a rashi but different nakshatras, or when both partners are Manglik.",
            "So hearing the name of a dosha is no reason to break a relationship in haste. See the full picture first — gunas, doshas, cancellations, and the strength of the seventh house in both charts.",
          ],
        },
        {
          heading: "What to keep in mind while matching",
          body: [
            "Enter both birth dates, times and places correctly, because Moon sign and nakshatra depend on them. When the result comes, do not stop at the total — read each koota and understand why points were lost where they were. If questions remain, ask the astrologer with your situation, because every couple's story is different.",
          ],
          list: [
            "Enter both partners' birth details correctly",
            "Read every koota, not just the total score",
            "If a dosha appears, always check its cancellation",
          ],
        },
      ],
      freeLine: "Check your 36 guna kundli matching free for the first two uses.",
      faqs: [
        { q: "How many gunas are considered good for marriage?", a: "Generally 18 or more is good and above 25 is very good, but where the points were lost matters just as much." },
        { q: "If there is Nadi dosha, should we not marry?", a: "Not necessarily. Nadi dosha has several cancellations, and in many happy marriages it stays quiet because of them. Decide only after seeing both full charts." },
        { q: "Is Manglik dosha counted in guna matching?", a: "No, Manglik dosha is checked separately from the position of Mars in both kundlis." },
        { q: "What details are needed for matching?", a: "Both partners' date, time and place of birth. Your details stay completely private." },
      ],
    },
    hinglish: {
      title: "Kundli Milan aur 36 gunon ka asli matlab",
      intro: [
        "Shadi sirf do logon ka saath nahi hai, do parivaaron, do swabhavon aur do jeevan-shailiyon ka mel hai. Isiliye humare yahan sadiyon se vivaah se pehle kundli milan ki parampara rahi hai — taaki rishta aankh band karke nahi, samajh ke saath shuru ho.",
        "Milan ka matlab yeh nahi ki kam gun aaye to rishta galat hai. Gun ek sanket hain, poori kahaani nahi. Asli samajh tab aati hai jab gunon ke saath dosh, unke parihar aur dono ki kundli ki taakat bhi dekhi jaye.",
      ],
      sections: [
        {
          heading: "36 gun yani Ashtakoot kya hai",
          body: [
            "Ashtakoot milan me aath pehlu dekhe jate hain aur har pehlu ke gun tay hain: Varna 1, Vashya 2, Tara 3, Yoni 4, Grah Maitri 5, Gana 6, Bhakoot 7 aur Nadi 8 — kul 36. Aam taur par 18 ya usse adhik gun milna achha maana jata hai, 25 se upar bahut achha. Lekin sirf sankhya dekhkar faisla na karein — yeh bhi dekhein ki gun kahan kate hain.",
            "Udaharan ke liye, agar 28 gun mile hain par 8 gun sirf Nadi ke kate hain, to baat alag hai; aur agar gun kai chhote pehluon me kate hain to baat alag. Yahi farq ek achhe milan ko sirf number wale milan se alag karta hai.",
          ],
        },
        {
          heading: "Nadi, Bhakoot aur Manglik dosh — darein nahi, samjhein",
          body: [
            "Nadi dosh santan aur swasthya se, Bhakoot dosh vicharon ke mel aur arthik sthirata se joda jata hai. Manglik dosh gun milan me nahi judta, woh dono ki kundli me Mangal ki sthiti se alag dekha jata hai. Achhi baat yeh hai ki in doshon ke parihar bhi shastra me bataye gaye hain — kai sthitiyon me dosh apne aap kat jata hai, jaise dono ki rashi ek ho par nakshatra alag ho, ya dono hi Manglik hon.",
            "Isliye dosh ka naam sunkar rishta todna jaldbaazi hai. Pehle poori tasveer dekhiye — gun, dosh, parihar aur dono ke saatve bhaav ki taakat.",
          ],
        },
        {
          heading: "Milan karte samay kya dhyaan rakhein",
          body: [
            "Dono ki janm tareekh, samay aur sthan sahi daalein, kyunki Chandra rashi aur nakshatra inhi se tay hote hain. Parinaam aane par sirf kul gun na dekhein — har koot ka vivaran padhein aur jahan gun kate hain wahan ka kaaran samjhein. Phir bhi man me sawal reh jaye to jyotishi se apni sthiti batakar poochiye, kyunki har jode ki kahaani alag hoti hai.",
          ],
          list: [
            "Dono ki janm jaankari sahi-sahi daalein",
            "Kul gun ke saath har koot ka vivaran dekhein",
            "Dosh dikhe to uska parihar zaroor jaanchein",
          ],
        },
      ],
      freeLine: "Apna 36 gun kundli milan pehle do baar bilkul free jaanchein.",
      faqs: [
        { q: "Kitne gun milna shadi ke liye achha maana jata hai?", a: "Aam taur par 18 ya usse adhik gun achhe aur 25 se upar bahut achhe maane jate hain, lekin gun kahan kate hain yeh bhi utna hi zaroori hai." },
        { q: "Nadi dosh ho to kya shadi nahi karni chahiye?", a: "Zaroori nahi. Nadi dosh ke kai parihar hote hain aur kai sukhi vivaahon me yeh dosh parihar ke kaaran shaant rehta hai. Poori kundli dekhkar hi faisla karein." },
        { q: "Kya Manglik dosh gun milan me judta hai?", a: "Nahi, Manglik dosh dono ki kundli me Mangal ki sthiti se alag se dekha jata hai." },
        { q: "Milan ke liye kya jaankari chahiye?", a: "Dono ki janm tareekh, janm samay aur janm sthan. Jaankari poori tarah niji rehti hai." },
      ],
    },
  },
  palmistry: {
    hi: {
      title: "हस्तरेखा विज्ञान: आपकी हथेली की रेखाएं क्या कहती हैं",
      intro: [
        "कभी अपनी हथेली को ध्यान से देखा है? उन रेखाओं में सिर्फ लकीरें नहीं होतीं, उनमें आपके स्वभाव, आपके फैसलों और आपकी मेहनत की कहानी छिपी होती है। हस्तरेखा विज्ञान सदियों से यही कहता आया है — हाथ वह आईना है जिसमें मन की आदतें दिखती हैं।",
        "एक बात पहले साफ कर दें: रेखाएं पत्थर पर लिखी किस्मत नहीं हैं। रेखाएं समय के साथ बदलती भी हैं, क्योंकि आपके फैसले और आपकी आदतें बदलती हैं। इसलिए हस्तरेखा को डर से नहीं, खुद को समझने के एक तरीके से देखें।",
      ],
      sections: [
        {
          heading: "चार मुख्य रेखाएं और उनका मतलब",
          body: [
            "जीवन रेखा अंगूठे के पास से घूमती हुई जाती है — यह उम्र की लंबाई नहीं, जीवन की ऊर्जा और सेहत के प्रति आपका रवैया दिखाती है। मस्तिष्क रेखा आपके सोचने के तरीके को बताती है: सीधी रेखा व्यावहारिक सोच, झुकी हुई रेखा कल्पनाशील मन। हृदय रेखा भावनाओं और रिश्तों की भाषा है — आप कितनी गहराई से जुड़ते हैं, यह इससे झलकता है। भाग्य रेखा कलाई से बीच की उंगली की ओर जाती है और करियर की दिशा व मेहनत के उतार-चढ़ाव दिखाती है।",
            "रेखा का गहरा और साफ होना आमतौर पर उस क्षेत्र में स्थिरता का संकेत माना जाता है, जबकि टूटी या हल्की रेखा बदलाव के दौर की ओर इशारा करती है — बुरा होने का नहीं, बदलने का संकेत।",
          ],
        },
        {
          heading: "पर्वत और उंगलियां भी बोलती हैं",
          body: [
            "हथेली के उभरे हिस्सों को पर्वत कहते हैं — अंगूठे के नीचे शुक्र पर्वत प्रेम और आराम से, तर्जनी के नीचे गुरु पर्वत महत्वाकांक्षा से, और कनिष्ठा के नीचे बुध पर्वत बुद्धि और व्यापार से जोड़ा जाता है। उंगलियों की लंबाई और आकार भी स्वभाव की छोटी-छोटी बातें बताते हैं। पूरी तस्वीर रेखाओं, पर्वतों और हाथ के आकार को मिलाकर बनती है।",
          ],
        },
        {
          heading: "अच्छी फोटो कैसे लें ताकि पढ़ना सही हो",
          body: [
            "दिन की रोशनी में, हथेली खुली और उंगलियां स्वाभाविक रखकर फोटो लें। हथेली पर छाया न पड़े और रेखाएं साफ दिखें। आमतौर पर जो हाथ आप ज्यादा इस्तेमाल करते हैं, वही वर्तमान जीवन की स्थिति ज्यादा दिखाता है। फोटो आपकी निजी जानकारी है और पूरी तरह सुरक्षित रहती है।",
          ],
          list: [
            "दिन की रोशनी में साफ फोटो लें",
            "हथेली पूरी खुली रखें, उंगलियां सटाएं नहीं",
            "कैमरा हथेली के ठीक ऊपर रखें",
          ],
        },
      ],
      freeLine: "अपनी हस्तरेखा पहले दो बार बिल्कुल मुफ्त पढ़ें।",
      faqs: [
        { q: "कौन-सा हाथ दिखाना चाहिए?", a: "आमतौर पर जो हाथ आप ज्यादा इस्तेमाल करते हैं वही वर्तमान स्थिति दिखाता है। दोनों हाथों की तुलना से जन्मजात स्वभाव और वर्तमान जीवन का फर्क भी समझ आता है।" },
        { q: "क्या जीवन रेखा छोटी होना बुरा है?", a: "नहीं। जीवन रेखा उम्र की लंबाई नहीं बताती, वह ऊर्जा और जीवन के प्रति रवैया दिखाती है। छोटी रेखा से डरने की कोई बात नहीं है।" },
        { q: "क्या रेखाएं बदलती हैं?", a: "हां, समय और आदतों के साथ रेखाओं में हल्का बदलाव आता है। यही इस बात का संकेत है कि भविष्य आपके हाथ में है, सिर्फ हाथ पर नहीं।" },
        { q: "क्या मेरी फोटो सुरक्षित रहती है?", a: "हां, आपकी फोटो और जानकारी पूरी तरह निजी रहती है।" },
      ],
    },
    en: {
      title: "Palmistry: What the Lines on Your Palm Say",
      intro: [
        "Have you ever looked closely at your own palm? Those lines are not just marks; they carry the story of your nature, your decisions and your effort. Palmistry has said this for centuries — the hand is a mirror in which the habits of the mind become visible.",
        "One thing should be clear from the start: lines are not fate carved in stone. Lines change with time, because your decisions and habits change. So look at palmistry not with fear, but as one way of understanding yourself better.",
      ],
      sections: [
        {
          heading: "The four main lines and what they mean",
          body: [
            "The Life Line curves around the thumb — it shows not the length of your life, but your energy and attitude towards health. The Head Line shows how you think: a straight line suggests practical thinking, a sloping one an imaginative mind. The Heart Line is the language of feelings and relationships — how deeply you connect shows here. The Fate Line runs from the wrist towards the middle finger and reflects career direction and the ups and downs of effort.",
            "A deep, clear line is generally read as steadiness in that area, while a broken or faint line points to a phase of change — not something bad, simply something shifting.",
          ],
        },
        {
          heading: "The mounts and fingers speak too",
          body: [
            "The raised areas of the palm are called mounts — the Venus mount below the thumb is linked with love and comfort, the Jupiter mount below the index finger with ambition, and the Mercury mount below the little finger with intellect and business. The length and shape of fingers also reveal small traits of nature. The full picture comes from lines, mounts and the shape of the hand together.",
          ],
        },
        {
          heading: "How to take a photo that reads well",
          body: [
            "Take the photo in daylight, palm open and fingers natural. Avoid shadows on the palm so the lines are clearly visible. Generally, the hand you use more shows your present life more clearly. Your photo is your private information and stays completely safe.",
          ],
          list: [
            "Take a clear photo in daylight",
            "Keep the palm fully open, fingers not pressed together",
            "Hold the camera directly above the palm",
          ],
        },
      ],
      freeLine: "Read your palm free for the first two uses.",
      faqs: [
        { q: "Which hand should I show?", a: "Generally the hand you use more shows your present situation. Comparing both hands also reveals the difference between inborn nature and current life." },
        { q: "Is a short Life Line bad?", a: "No. The Life Line does not measure the length of life; it reflects energy and attitude. There is nothing to fear from a short line." },
        { q: "Do palm lines change?", a: "Yes, lines shift slightly with time and habits. That itself is a sign that your future is in your hands, not only on them." },
        { q: "Is my photo kept safe?", a: "Yes, your photo and details stay completely private." },
      ],
    },
    hinglish: {
      title: "Hastrekha Vigyan: Aapki hatheli ki rekhaein kya kehti hain",
      intro: [
        "Kabhi apni hatheli ko dhyaan se dekha hai? Un rekhaon me sirf lakeerein nahi hotin, unme aapke swabhav, aapke faislon aur aapki mehnat ki kahaani chhupi hoti hai. Hastrekha vigyan sadiyon se yahi kehta aaya hai — haath woh aaina hai jisme man ki aadatein dikhti hain.",
        "Ek baat pehle saaf kar dein: rekhaein patthar par likhi kismat nahi hain. Rekhaein samay ke saath badalti bhi hain, kyunki aapke faisle aur aapki aadatein badalti hain. Isliye hastrekha ko darr se nahi, khud ko samajhne ke ek tareeke se dekhein.",
      ],
      sections: [
        {
          heading: "Chaar mukhya rekhaein aur unka matlab",
          body: [
            "Jeevan rekha angoothe ke paas se ghoomti hui jati hai — yeh umar ki lambai nahi, jeevan ki urja aur sehat ke prati aapka ravaiya dikhati hai. Mastishk rekha aapke sochne ke tareeke ko batati hai: seedhi rekha vyavaharik soch, jhuki hui rekha kalpanashil man. Hriday rekha bhavnaon aur rishton ki bhasha hai — aap kitni gehrai se judte hain, yeh isse jhalakta hai. Bhagya rekha kalai se beech ki ungli ki taraf jati hai aur career ki disha va mehnat ke utaar-chadhav dikhati hai.",
            "Rekha ka gehra aur saaf hona aam taur par us kshetra me sthirata ka sanket maana jata hai, jabki tooti ya halki rekha badlav ke daur ki taraf ishara karti hai — bura hone ka nahi, badalne ka sanket.",
          ],
        },
        {
          heading: "Parvat aur ungliyan bhi bolti hain",
          body: [
            "Hatheli ke ubhre hisson ko parvat kehte hain — angoothe ke neeche Shukra parvat prem aur aaram se, tarjani ke neeche Guru parvat mahatvakanksha se, aur kanishtha ke neeche Budh parvat buddhi aur vyapaar se joda jata hai. Ungliyon ki lambai aur aakar bhi swabhav ki chhoti-chhoti baatein batate hain. Poori tasveer rekhaon, parvaton aur haath ke aakar ko milakar banti hai.",
          ],
        },
        {
          heading: "Achhi photo kaise lein taaki padhna sahi ho",
          body: [
            "Din ki roshni me, hatheli khuli aur ungliyan swabhavik rakhkar photo lein. Hatheli par chhaya na pade aur rekhaein saaf dikhein. Aam taur par jo haath aap zyada istemal karte hain, wahi vartamaan jeevan ki sthiti zyada dikhata hai. Photo aapki niji jaankari hai aur poori tarah surakshit rehti hai.",
          ],
          list: [
            "Din ki roshni me saaf photo lein",
            "Hatheli poori khuli rakhein, ungliyan satayein nahi",
            "Camera hatheli ke theek upar rakhein",
          ],
        },
      ],
      freeLine: "Apni hastrekha pehle do baar bilkul free padhein.",
      faqs: [
        { q: "Kaun-sa haath dikhana chahiye?", a: "Aam taur par jo haath aap zyada istemal karte hain wahi vartamaan sthiti dikhata hai. Dono haathon ki tulna se janmajaat swabhav aur vartamaan jeevan ka farq bhi samajh aata hai." },
        { q: "Kya jeevan rekha chhoti hona bura hai?", a: "Nahi. Jeevan rekha umar ki lambai nahi batati, woh urja aur jeevan ke prati ravaiya dikhati hai. Chhoti rekha se darne ki koi baat nahi hai." },
        { q: "Kya rekhaein badalti hain?", a: "Haan, samay aur aadaton ke saath rekhaon me halka badlav aata hai. Yahi is baat ka sanket hai ki bhavishya aapke haath me hai, sirf haath par nahi." },
        { q: "Kya meri photo surakshit rehti hai?", a: "Haan, aapki photo aur jaankari poori tarah niji rehti hai." },
      ],
    },
    bn: {
      title: "হস্তরেখা: আপনার হাতের রেখা কী বলে",
      intro: [
        "কখনো নিজের হাতের তালুর দিকে মন দিয়ে তাকিয়েছেন? এই রেখাগুলো শুধু দাগ নয়, এতে আপনার স্বভাব, সিদ্ধান্ত আর পরিশ্রমের গল্প লুকিয়ে থাকে। হস্তরেখা শাস্ত্র বহু শতাব্দী ধরে এটাই বলে এসেছে — হাত হলো সেই আয়না, যেখানে মনের অভ্যাস দেখা যায়।",
        "শুরুতেই একটা কথা পরিষ্কার করে দিই: রেখা পাথরে লেখা ভাগ্য নয়। সময়ের সঙ্গে রেখা বদলায়, কারণ আপনার সিদ্ধান্ত আর অভ্যাস বদলায়। তাই হস্তরেখাকে ভয় দিয়ে নয়, নিজেকে বোঝার একটি উপায় হিসেবে দেখুন।",
      ],
      sections: [
        {
          heading: "বিবাহ রেখা ও প্রেমের জীবন",
          body: [
            "কনিষ্ঠা আঙুলের নিচে, হৃদয় রেখার ওপরে ছোট ছোট অনুভূমিক রেখাগুলোকে বিবাহ রেখা বলা হয়। এগুলো সম্পর্কের গভীরতা ও মনের টান বোঝায়, বিয়ের নির্দিষ্ট তারিখ নয়। রেখা পরিষ্কার ও গভীর হলে সাধারণত সম্পর্কে স্থিরতার ইঙ্গিত ধরা হয়, আর হালকা রেখা মানে মন এখনো নিজের পথ খুঁজছে — এতে ভয়ের কিছু নেই।",
          ],
        },
        {
          heading: "ধন রেখা ও আর্থিক উন্নতি",
          body: [
            "বুধ আঙুলের নিচে ওঠা ছোট রেখাগুলোকে ধন রেখার সঙ্গে জোড়া হয়। এগুলো উপার্জনের চেষ্টা, সঞ্চয়ের অভ্যাস আর ব্যবসায়িক বুদ্ধির দিকে ইঙ্গিত করে। শুধু রেখা দেখে টাকা আসে না — নিয়মিত পরিশ্রম আর বুদ্ধিমান খরচই আসল পথ, রেখা শুধু সেই অভ্যাসের ছবি দেখায়।",
          ],
        },
        {
          heading: "ভাগ্য রেখা ও কর্মজীবন",
          body: [
            "কবজি থেকে মধ্যমা আঙুলের দিকে ওঠা রেখাটি ভাগ্য রেখা। এটি কর্মজীবনের দিক, পরিশ্রমের ওঠানামা আর নিজের পায়ে দাঁড়ানোর যাত্রা দেখায়। রেখা মাঝপথে ভাঙা থাকলে তা খারাপ নয়, প্রায়ই তা পেশা বা জীবনের দিক বদলের সময়কে বোঝায়।",
          ],
        },
        {
          heading: "আয়ু রেখা ও স্বাস্থ্য",
          body: [
            "বুড়ো আঙুলের পাশ দিয়ে ঘুরে যাওয়া রেখাটি আয়ু রেখা। এটি আয়ুর দৈর্ঘ্য মাপে না, এটি আপনার শক্তি, উদ্যম আর স্বাস্থ্যের প্রতি মনোভাব দেখায়। রেখা ছোট হলেও ভয়ের কোনো কারণ নেই — ভালো ঘুম, পরিষ্কার খাবার আর শান্ত মনই সুস্থ জীবনের ভিত্তি।",
          ],
        },
        {
          heading: "হাতের তালুতে শুভ চিহ্ন",
          body: [
            "তালুতে ত্রিভুজ, তারা বা ক্রসের মতো চিহ্ন অনেকের হাতেই দেখা যায়। ঐতিহ্যে ত্রিভুজকে বুদ্ধি ও সুরক্ষার, তারাকে সাফল্যের ঝলকের ইঙ্গিত ধরা হয়। তবে একটি চিহ্ন দিয়েই পুরো বিচার হয় না — সব রেখা, পর্বত আর হাতের গড়ন মিলিয়েই ছবিটা তৈরি হয়।",
          ],
        },
        {
          heading: "বিনা খরচে সহজ প্রতিকার",
          body: [
            "দামি রত্ন বা বড় পূজার দরকার নেই। প্রতিদিন সকালে সূর্যের দিকে তাকিয়ে কৃতজ্ঞতা জানানো, মা-বাবার সেবা, সত্য কথা বলা আর নিজের কাজে মন দেওয়া — এই ছোট অভ্যাসগুলোই মনকে শান্ত করে আর পথ পরিষ্কার করে।",
          ],
          list: [
            "দিনের আলোয় পরিষ্কার ছবি তুলুন",
            "তালু পুরো খোলা রাখুন, আঙুল জড়িয়ে রাখবেন না",
            "ক্যামেরা তালুর ঠিক ওপরে ধরুন",
          ],
        },
      ],
      freeLine: "আপনার হস্তরেখা প্রথম দুইবার একদম বিনামূল্যে পড়ুন।",
      faqs: [
        { q: "কোন হাত দেখানো উচিত?", a: "সাধারণত যে হাত আপনি বেশি ব্যবহার করেন, সেটাই বর্তমান অবস্থা বেশি দেখায়। দুই হাত মিলিয়ে দেখলে জন্মগত স্বভাব আর বর্তমান জীবনের পার্থক্যও বোঝা যায়।" },
        { q: "আয়ু রেখা ছোট হওয়া কি খারাপ?", a: "না। আয়ু রেখা আয়ুর দৈর্ঘ্য বলে না, এটি শক্তি আর জীবনের প্রতি মনোভাব দেখায়। ছোট রেখা নিয়ে ভয়ের কিছু নেই।" },
        { q: "বিবাহ রেখা দেখে কি বিয়ের সময় জানা যায়?", a: "বিবাহ রেখা সম্পর্কের গভীরতা বোঝায়, নির্দিষ্ট তারিখ নয়। সঠিক সময় আপনার সিদ্ধান্ত আর পরিস্থিতির ওপর নির্ভর করে।" },
        { q: "আমার ছবি কি নিরাপদ থাকে?", a: "হ্যাঁ, আপনার ছবি ও তথ্য সম্পূর্ণ ব্যক্তিগত থাকে।" },
      ],
    },
    te: {
      title: "హస్తరేఖ: మీ అరచేతి రేఖలు ఏం చెబుతాయి",
      intro: [
        "ఎప్పుడైనా మీ అరచేతిని శ్రద్ధగా చూశారా? ఈ రేఖలు కేవలం గీతలు కావు, వాటిలో మీ స్వభావం, మీ నిర్ణయాలు, మీ శ్రమ కథ దాగి ఉంటుంది. హస్తరేఖ శాస్త్రం శతాబ్దాలుగా ఇదే చెబుతోంది — చేయి అనేది మనసు అలవాట్లు కనిపించే అద్దం.",
        "మొదటే ఒక విషయం స్పష్టం చేద్దాం: రేఖలు రాయిపై చెక్కిన అదృష్టం కాదు. కాలంతో పాటు రేఖలు మారుతాయి, ఎందుకంటే మీ నిర్ణయాలు, అలవాట్లు మారుతాయి. కాబట్టి హస్తరేఖను భయంతో కాదు, మిమ్మల్ని మీరు అర్థం చేసుకునే ఒక మార్గంగా చూడండి.",
      ],
      sections: [
        {
          heading: "వివాహ రేఖ మరియు ప్రేమ జీవితం",
          body: [
            "చిటికెన వేలు కింద, హృదయ రేఖ పైన ఉండే చిన్న అడ్డ రేఖలను వివాహ రేఖలు అంటారు. ఇవి సంబంధం లోతును, మనసు అనుబంధాన్ని సూచిస్తాయి, పెళ్లి ఖచ్చితమైన తేదీని కాదు. రేఖ స్పష్టంగా, లోతుగా ఉంటే సాధారణంగా సంబంధంలో స్థిరత్వానికి సంకేతంగా భావిస్తారు, తేలికైన రేఖ అంటే మనసు ఇంకా తన దారిని వెతుకుతోందని అర్థం — భయపడాల్సినదేమీ లేదు.",
          ],
        },
        {
          heading: "ధన రేఖ మరియు ఆర్థిక అభివృద్ధి",
          body: [
            "చిటికెన వేలు కింద పైకి లేచే చిన్న రేఖలను ధన రేఖతో ముడిపెడతారు. ఇవి సంపాదన ప్రయత్నం, పొదుపు అలవాటు, వ్యాపార తెలివిని సూచిస్తాయి. కేవలం రేఖ చూసి డబ్బు రాదు — క్రమమైన శ్రమ, తెలివైన ఖర్చే అసలు దారి, రేఖ ఆ అలవాటు చిత్రాన్ని మాత్రమే చూపుతుంది.",
          ],
        },
        {
          heading: "భాగ్య రేఖ మరియు కెరీర్",
          body: [
            "మణికట్టు నుండి మధ్య వేలు వైపు పైకి వెళ్లే రేఖ భాగ్య రేఖ. ఇది కెరీర్ దిశను, శ్రమలో ఎత్తుపల్లాలను, సొంత కాళ్లపై నిలబడే ప్రయాణాన్ని చూపుతుంది. రేఖ మధ్యలో విరిగి ఉంటే అది చెడు కాదు, చాలాసార్లు అది వృత్తి లేదా జీవిత దిశ మారే సమయాన్ని సూచిస్తుంది.",
          ],
        },
        {
          heading: "ఆయుష్షు రేఖ మరియు ఆరోగ్యం",
          body: [
            "బొటనవేలు పక్కగా వంపు తిరిగి వెళ్లే రేఖ ఆయుష్షు రేఖ. ఇది ఆయుష్షు పొడవును కొలవదు, ఇది మీ శక్తిని, ఉత్సాహాన్ని, ఆరోగ్యం పట్ల మీ వైఖరిని చూపుతుంది. రేఖ చిన్నదైనా భయపడాల్సిన అవసరం లేదు — మంచి నిద్ర, శుభ్రమైన ఆహారం, ప్రశాంతమైన మనసే ఆరోగ్యకరమైన జీవితానికి పునాది.",
          ],
        },
        {
          heading: "అరచేతిలో శుభ చిహ్నాలు",
          body: [
            "అరచేతిలో త్రిభుజం, నక్షత్రం, క్రాస్ వంటి చిహ్నాలు చాలామంది చేతుల్లో కనిపిస్తాయి. సంప్రదాయంలో త్రిభుజాన్ని తెలివి, రక్షణకు, నక్షత్రాన్ని విజయ మెరుపుకు సంకేతంగా భావిస్తారు. అయితే ఒకే చిహ్నంతో పూర్తి నిర్ణయం తీసుకోరు — అన్ని రేఖలు, పర్వతాలు, చేయి ఆకారం కలిసే పూర్తి చిత్రం ఏర్పడుతుంది.",
          ],
        },
        {
          heading: "ఖర్చు లేని సులభమైన పరిహారాలు",
          body: [
            "ఖరీదైన రత్నాలు లేదా పెద్ద పూజలు అవసరం లేదు. ప్రతిరోజూ ఉదయం సూర్యుని వైపు చూసి కృతజ్ఞత చెప్పడం, తల్లిదండ్రుల సేవ, నిజం మాట్లాడటం, మీ పనిపై మనసు పెట్టడం — ఈ చిన్న అలవాట్లే మనసును ప్రశాంతం చేసి దారిని స్పష్టం చేస్తాయి.",
          ],
          list: [
            "పగటి వెలుగులో స్పష్టమైన ఫోటో తీయండి",
            "అరచేయి పూర్తిగా తెరిచి ఉంచండి, వేళ్లు ముడుచుకోకండి",
            "కెమెరాను అరచేతికి సరిగ్గా పైన పట్టుకోండి",
          ],
        },
      ],
      freeLine: "మీ హస్తరేఖను మొదటి రెండు సార్లు పూర్తిగా ఉచితంగా చదవండి.",
      faqs: [
        { q: "ఏ చేయి చూపించాలి?", a: "సాధారణంగా మీరు ఎక్కువగా వాడే చేయి ప్రస్తుత స్థితిని ఎక్కువగా చూపుతుంది. రెండు చేతులను పోల్చి చూస్తే పుట్టుకతో వచ్చిన స్వభావానికి, ప్రస్తుత జీవితానికి తేడా కూడా తెలుస్తుంది." },
        { q: "ఆయుష్షు రేఖ చిన్నది కావడం చెడ్డదా?", a: "కాదు. ఆయుష్షు రేఖ ఆయుష్షు పొడవును చెప్పదు, అది శక్తిని, జీవితం పట్ల వైఖరిని చూపుతుంది. చిన్న రేఖ గురించి భయపడాల్సినదేమీ లేదు." },
        { q: "వివాహ రేఖ చూసి పెళ్లి సమయం తెలుస్తుందా?", a: "వివాహ రేఖ సంబంధం లోతును సూచిస్తుంది, ఖచ్చితమైన తేదీని కాదు. సరైన సమయం మీ నిర్ణయం, పరిస్థితులపై ఆధారపడి ఉంటుంది." },
        { q: "నా ఫోటో సురక్షితంగా ఉంటుందా?", a: "అవును, మీ ఫోటో, వివరాలు పూర్తిగా వ్యక్తిగతంగా ఉంటాయి." },
      ],
    },
  },
  "face-reading": {
    hi: {
      title: "चेहरा पढ़ना: आपका चेहरा आपके स्वभाव के बारे में क्या कहता है",
      intro: [
        "हम सब किसी को पहली बार देखकर उसके बारे में कुछ महसूस कर लेते हैं — यह इंसान शांत लगता है, यह आत्मविश्वासी है, इसके चेहरे पर थकान है। सामुद्रिक शास्त्र, यानी चेहरा पढ़ने की पुरानी विद्या, इसी अनुभव को एक व्यवस्था देती है: माथा, आंखें, नाक, होंठ और ठुड्डी — हर हिस्सा स्वभाव की एक परत खोलता है।",
        "चेहरा पढ़ना किसी को जज करना नहीं है। यह खुद को आईने में थोड़ी और समझ के साथ देखने जैसा है — अपनी ताकत पहचानना और उन आदतों को देखना जो चेहरे पर लिखी दिखती हैं।",
      ],
      sections: [
        {
          heading: "चेहरे के तीन हिस्से",
          body: [
            "पारंपरिक विद्या चेहरे को तीन हिस्सों में बांटती है। माथे से भौंहों तक का ऊपरी हिस्सा सोच और शुरुआती जीवन से, आंखों से नाक तक का मध्य हिस्सा करियर और महत्वाकांक्षा से, और नाक के नीचे से ठुड्डी तक का निचला हिस्सा रिश्तों और बाद के जीवन से जोड़ा जाता है। चौड़ा माथा गहरी सोच, साफ और स्थिर आंखें सच्चाई और ध्यान, और संतुलित ठुड्डी धैर्य का संकेत मानी जाती है।",
            "आंखों को सबसे ज्यादा महत्व दिया जाता है, क्योंकि भाव सबसे पहले वहीं दिखता है। मुस्कान में आंखों का साथ देना दिल की गर्माहट बताता है, और यह बात कोई भी इंसान बिना शास्त्र पढ़े महसूस कर लेता है।",
          ],
        },
        {
          heading: "आकार और अनुपात क्या बताते हैं",
          body: [
            "गोल चेहरा मिलनसार स्वभाव से, लंबा चेहरा गंभीर सोच से, और चौकोर जबड़ा दृढ़ इच्छाशक्ति से जोड़ा जाता है। लेकिन याद रखिए, ये सामान्य संकेत हैं — असली इंसान हमेशा इन श्रेणियों से बड़ा होता है। चेहरा पढ़ना शुरुआत है, आखिरी फैसला नहीं।",
          ],
        },
        {
          heading: "माथा: सोच और शुरुआती जीवन",
          body: [
            "चौड़ा और साफ माथा गहरी सोच, याददाश्त और आगे की योजना बनाने की आदत से जोड़ा जाता है। माथे पर हल्की रेखाएं अनुभव और जिम्मेदारी का संकेत मानी जाती हैं, चिंता का नहीं। अगर माथा छोटा या ढलान वाला हो तो स्वभाव जल्दी फैसला लेने वाला और व्यावहारिक हो सकता है। याद रखिए, माथा सिर्फ एक संकेत है — असली ताकत आपकी मेहनत और आदतों से बनती है।",
          ],
        },
        {
          heading: "आंखें: दिल की सबसे साफ खिड़की",
          body: [
            "बड़ी और साफ आंखें भावुकता, कल्पना और लोगों से जुड़ने की चाह बताती हैं। स्थिर नजर आत्मविश्वास और सच्चाई का संकेत है, जबकि बार-बार नजर चुराना थकान या झिझक भी हो सकती है — किसी को एक नजर से जज न करें। भौंहें घनी हों तो स्वभाव में जोश, और पतली हों तो नाजुक संवेदनशीलता मानी जाती है।",
          ],
        },
        {
          heading: "नाक: आत्मसम्मान और कमाई की समझ",
          body: [
            "पारंपरिक विद्या में नाक को आत्मसम्मान और धन संभालने की समझ से जोड़ा जाता है। सीधी और संतुलित नाक स्थिर सोच, लंबी नाक महत्वाकांक्षा, और चौड़ी नाक मेहनत से कमाने की आदत का संकेत मानी जाती है। नाक के आकार से किसी की किस्मत तय नहीं होती — पैसा हमेशा सही काम और बचत की आदत से टिकता है।",
          ],
        },
        {
          heading: "होंठ: बोलने का अंदाज़ और रिश्ते",
          body: [
            "भरे हुए होंठ गर्माहट, खुलकर बोलने और रिश्तों में मिठास से जोड़े जाते हैं। पतले होंठ संभलकर बोलने और सोचकर फैसला लेने का संकेत हैं। होंठों के कोने ऊपर उठे हों तो स्वभाव आशावादी, और नीचे झुके हों तो मन में कोई पुरानी थकान हो सकती है। मीठी वाणी ही सबसे बड़ा उपाय है — बिना खर्च, रोज़ काम आने वाला।",
          ],
        },
        {
          heading: "ठुड्डी और जबड़ा: धैर्य और इच्छाशक्ति",
          body: [
            "मजबूत ठुड्डी धैर्य, टिककर काम करने और मुश्किल में न घबराने का संकेत मानी जाती है। चौकोर जबड़ा दृढ़ इच्छाशक्ति और नेतृत्व से, गोल ठुड्डी नरम स्वभाव और समझौते की आदत से जोड़ी जाती है। चेहरे का निचला हिस्सा बाद के जीवन और रिश्तों से जुड़ा माना जाता है, इसलिए यहां संतुलन शुभ संकेत है।",
          ],
        },
        {
          heading: "बिना खर्च के आसान उपाय",
          body: [
            "चेहरे पर कोई संकेत कमजोर लगे तो डरने की जरूरत नहीं है और न ही महंगे रत्न की। गीता का सार यही है — कर्म ही असली भाग्य है। रोज़ दस मिनट शांत बैठकर सांस पर ध्यान दें, मीठा बोलें, बड़ों का सम्मान करें और किसी जरूरतमंद को पानी पिलाएं या छोटी मदद करें। नींद पूरी लें और चेहरा साफ रखें — मन शांत होगा तो चेहरा खुद चमकेगा।",
          ],
          list: [
            "रोज़ 10 मिनट ध्यान और गहरी सांस",
            "मीठी वाणी, गुस्से में फैसला न लें",
            "जरूरतमंद की छोटी मदद, बिना दिखावे के",
          ],
        },
        {
          heading: "अच्छी फोटो के लिए ध्यान दें",
          body: [
            "सामने से, दिन की रोशनी में, बिना फिल्टर के फोटो लें ताकि चेहरे की असली बनावट दिखे। चश्मा उतारकर और बाल चेहरे से हटाकर फोटो लेना बेहतर रहता है। आपकी फोटो पूरी तरह निजी रहती है।",
          ],
          list: [
            "दिन की रोशनी में सामने से फोटो लें",
            "फिल्टर न लगाएं, असली बनावट दिखने दें",
            "चेहरा कैमरे के बीच में रखें",
          ],
        },
      ],
      freeLine: "अपना चेहरा पहले दो बार बिल्कुल मुफ्त पढ़ें।",
      faqs: [
        { q: "क्या चेहरा देखकर स्वभाव सच में पता चलता है?", a: "चेहरा स्वभाव के संकेत देता है, पक्का फैसला नहीं। इसे खुद को समझने की शुरुआत मानें, किसी को जज करने का तरीका नहीं।" },
        { q: "फोटो में फिल्टर लगाना चाहिए?", a: "नहीं, बिना फिल्टर की असली फोटो से बनावट साफ दिखती है और पढ़ना सही होता है।" },
        { q: "क्या मेरी फोटो सुरक्षित रहती है?", a: "हां, आपकी फोटो और जानकारी पूरी तरह निजी रहती है।" },
        { q: "चेहरे का कौन-सा हिस्सा सबसे जरूरी है?", a: "आंखें सबसे ज्यादा भाव दिखाती हैं, इसलिए पारंपरिक विद्या में उन्हें सबसे अधिक महत्व दिया जाता है।" },
        { q: "क्या चेहरे के संकेत बदल सकते हैं?", a: "हां, आदतें, नींद, मन की शांति और उम्र के साथ चेहरे के भाव बदलते हैं। इसीलिए कर्म और अच्छी आदतें सबसे बड़ा उपाय हैं।" },
        { q: "माथा चौड़ा होना क्या बताता है?", a: "चौड़ा माथा गहरी सोच और योजना बनाने की आदत का संकेत माना जाता है, लेकिन असली सफलता मेहनत से ही मिलती है।" },
      ],
    },
    en: {
      title: "Face Reading: What Your Face Says About Your Nature",
      intro: [
        "We all sense something about a person at first sight — this person seems calm, that one confident, another face carries tiredness. Samudrik Shastra, the old art of face reading, gives this instinct a structure: forehead, eyes, nose, lips and chin — each part opens one layer of nature.",
        "Face reading is not about judging anyone. It is like looking at yourself in a mirror with a little more understanding — recognising your strengths and noticing the habits written on your face.",
      ],
      sections: [
        {
          heading: "The three parts of the face",
          body: [
            "Traditional teaching divides the face into three parts. The upper part, forehead to brows, is linked with thinking and early life; the middle part, eyes to nose, with career and ambition; and the lower part, below the nose to the chin, with relationships and later life. A broad forehead suggests deep thought, clear steady eyes honesty and focus, and a balanced chin patience.",
            "The eyes are given the most importance, because feeling shows there first. When the eyes join the smile, it speaks of warmth of heart — something anyone can sense without studying any text.",
          ],
        },
        {
          heading: "What shape and proportion suggest",
          body: [
            "A round face is linked with a friendly nature, a long face with serious thinking, and a square jaw with strong willpower. But remember, these are general signs — a real person is always larger than these categories. Face reading is a beginning, never a final verdict.",
          ],
        },
        {
          heading: "Forehead: thinking and early life",
          body: [
            "A broad, clear forehead is linked with deep thought, memory and planning ahead. Light lines on the forehead are read as experience and responsibility, not worry. A smaller or sloping forehead may suggest quick, practical decisions. Remember, the forehead is only a sign — real strength is built by your effort and habits.",
          ],
        },
        {
          heading: "Eyes: the clearest window to the heart",
          body: [
            "Large, clear eyes suggest feeling, imagination and a wish to connect with people. A steady gaze signals confidence and honesty, while a wandering gaze may simply be tiredness or shyness — never judge anyone by one look. Thick brows are read as energy, fine brows as gentle sensitivity.",
          ],
        },
        {
          heading: "Nose: self-respect and money sense",
          body: [
            "Traditional teaching links the nose with self-respect and how wisely money is handled. A straight, balanced nose suggests steady thinking, a long nose ambition, and a broad nose the habit of earning through hard work. The shape of a nose never fixes anyone's fortune — money stays through right work and the habit of saving.",
          ],
        },
        {
          heading: "Lips: how you speak and relate",
          body: [
            "Full lips are linked with warmth, open speech and sweetness in relationships. Thin lips suggest careful words and thoughtful decisions. Mouth corners turned up suggest a hopeful nature; turned down, they may carry old tiredness. Sweet speech is the greatest remedy — free, and useful every day.",
          ],
        },
        {
          heading: "Chin and jaw: patience and willpower",
          body: [
            "A strong chin is read as patience, staying power and calm in difficulty. A square jaw is linked with firm willpower and leadership, a round chin with a soft nature and readiness to compromise. The lower face is linked with later life and relationships, so balance here is a good sign.",
          ],
        },
        {
          heading: "Simple remedies that cost nothing",
          body: [
            "If any sign on your face feels weak, there is no need to fear and no need for costly gems. The heart of the Gita is simple — karma is real fortune. Sit quietly for ten minutes daily and watch your breath, speak sweetly, respect elders, and offer water or small help to someone in need. Sleep well and keep your face clean — a calm mind makes the face shine on its own.",
          ],
          list: [
            "10 minutes of meditation and deep breathing daily",
            "Sweet speech; never decide in anger",
            "Small help to someone in need, without show",
          ],
        },
        {
          heading: "For a photo that reads well",
          body: [
            "Take the photo from the front, in daylight, without filters, so the real structure of your face shows. Removing glasses and keeping hair away from the face helps. Your photo stays completely private.",
          ],
          list: [
            "Take a front photo in daylight",
            "No filters — let the real structure show",
            "Keep your face in the centre of the frame",
          ],
        },
      ],
      freeLine: "Read your face free for the first two uses.",
      faqs: [
        { q: "Can nature really be known from the face?", a: "The face gives signs of nature, not a fixed verdict. Treat it as a beginning for self-understanding, not a way to judge anyone." },
        { q: "Should I use a filter in the photo?", a: "No, a natural photo without filters shows the structure clearly and reads correctly." },
        { q: "Is my photo kept safe?", a: "Yes, your photo and details stay completely private." },
        { q: "Which part of the face matters most?", a: "The eyes show feeling first, so traditional teaching gives them the most importance." },
        { q: "Can the signs on a face change?", a: "Yes, habits, sleep, peace of mind and age change the expressions of a face. That is why karma and good habits are the greatest remedy." },
        { q: "What does a broad forehead suggest?", a: "A broad forehead is read as deep thought and a planning nature, but real success always comes through effort." },
      ],
    },
    hinglish: {
      title: "Chehra Padhna: Aapka chehra aapke swabhav ke baare me kya kehta hai",
      intro: [
        "Hum sab kisi ko pehli baar dekhkar uske baare me kuch mehsoos kar lete hain — yeh insaan shaant lagta hai, yeh aatmavishwasi hai, iske chehre par thakan hai. Samudrik Shastra, yani chehra padhne ki purani vidya, isi anubhav ko ek vyavastha deti hai: maatha, aankhein, naak, honth aur thuddi — har hissa swabhav ki ek parat kholta hai.",
        "Chehra padhna kisi ko judge karna nahi hai. Yeh khud ko aaine me thodi aur samajh ke saath dekhne jaisa hai — apni taakat pehchanna aur un aadaton ko dekhna jo chehre par likhi dikhti hain.",
      ],
      sections: [
        {
          heading: "Chehre ke teen hisse",
          body: [
            "Paramparik vidya chehre ko teen hisson me baantti hai. Maathe se bhauhon tak ka upari hissa soch aur shuruaati jeevan se, aankhon se naak tak ka madhya hissa career aur mahatvakanksha se, aur naak ke neeche se thuddi tak ka nichla hissa rishton aur baad ke jeevan se joda jata hai. Chauda maatha gehri soch, saaf aur sthir aankhein sachchai aur dhyaan, aur santulit thuddi dhairya ka sanket maani jati hai.",
            "Aankhon ko sabse zyada mahatva diya jata hai, kyunki bhaav sabse pehle wahin dikhta hai. Muskaan me aankhon ka saath dena dil ki garmahat batata hai, aur yeh baat koi bhi insaan bina shastra padhe mehsoos kar leta hai.",
          ],
        },
        {
          heading: "Aakar aur anupaat kya batate hain",
          body: [
            "Gol chehra milansar swabhav se, lamba chehra gambhir soch se, aur chaukor jabda dridh ichhashakti se joda jata hai. Lekin yaad rakhiye, yeh samanya sanket hain — asli insaan hamesha in shreniyon se bada hota hai. Chehra padhna shuruaat hai, aakhiri faisla nahi.",
          ],
        },
        {
          heading: "Maatha: soch aur shuruaati jeevan",
          body: [
            "Chauda aur saaf maatha gehri soch, yaaddasht aur aage ki yojana banane ki aadat se joda jata hai. Maathe par halki rekhaayein anubhav aur zimmedari ka sanket maani jati hain, chinta ka nahi. Maatha chhota ya dhalaan wala ho to swabhav jaldi faisla lene wala aur vyavaharik ho sakta hai. Yaad rakhiye, maatha sirf ek sanket hai — asli taakat aapki mehnat aur aadaton se banti hai.",
          ],
        },
        {
          heading: "Aankhein: dil ki sabse saaf khidki",
          body: [
            "Badi aur saaf aankhein bhavukta, kalpana aur logon se judne ki chaah batati hain. Sthir nazar aatmavishwas aur sachchai ka sanket hai, jabki baar-baar nazar churana thakan ya jhijhak bhi ho sakti hai — kisi ko ek nazar se judge na karein. Bhauhein ghani hon to swabhav me josh, aur patli hon to nazuk samvedansheelta maani jati hai.",
          ],
        },
        {
          heading: "Naak: aatmasamman aur kamaai ki samajh",
          body: [
            "Paramparik vidya me naak ko aatmasamman aur dhan sambhalne ki samajh se joda jata hai. Seedhi aur santulit naak sthir soch, lambi naak mahatvakanksha, aur chaudi naak mehnat se kamaane ki aadat ka sanket maani jati hai. Naak ke aakar se kisi ki kismat tay nahi hoti — paisa hamesha sahi kaam aur bachat ki aadat se tikta hai.",
          ],
        },
        {
          heading: "Honth: bolne ka andaaz aur rishte",
          body: [
            "Bhare hue honth garmahat, khulkar bolne aur rishton me mithaas se jode jate hain. Patle honth sambhalkar bolne aur sochkar faisla lene ka sanket hain. Honthon ke kone upar uthe hon to swabhav aashavadi, aur neeche jhuke hon to man me koi purani thakan ho sakti hai. Meethi vaani hi sabse bada upay hai — bina kharch, roz kaam aane wala.",
          ],
        },
        {
          heading: "Thuddi aur jabda: dhairya aur ichhashakti",
          body: [
            "Majboot thuddi dhairya, tikkar kaam karne aur mushkil me na ghabrane ka sanket maani jati hai. Chaukor jabda dridh ichhashakti aur netritva se, gol thuddi naram swabhav aur samjhote ki aadat se jodi jati hai. Chehre ka nichla hissa baad ke jeevan aur rishton se juda mana jata hai, isliye yahan santulan shubh sanket hai.",
          ],
        },
        {
          heading: "Bina kharch ke aasaan upay",
          body: [
            "Chehre par koi sanket kamzor lage to darne ki zaroorat nahi hai aur na hi mahange ratna ki. Geeta ka saar yahi hai — karma hi asli bhagya hai. Roz dus minute shaant baithkar saans par dhyaan dein, meetha bolein, badon ka samman karein aur kisi zarooratmand ko paani pilayein ya chhoti madad karein. Neend poori lein aur chehra saaf rakhein — man shaant hoga to chehra khud chamkega.",
          ],
          list: [
            "Roz 10 minute dhyaan aur gehri saans",
            "Meethi vaani, gusse me faisla na lein",
            "Zarooratmand ki chhoti madad, bina dikhave ke",
          ],
        },
        {
          heading: "Achhi photo ke liye dhyaan dein",
          body: [
            "Saamne se, din ki roshni me, bina filter ke photo lein taaki chehre ki asli banavat dikhe. Chashma utaarkar aur baal chehre se hatakar photo lena behtar rehta hai. Aapki photo poori tarah niji rehti hai.",
          ],
          list: [
            "Din ki roshni me saamne se photo lein",
            "Filter na lagayein, asli banavat dikhne dein",
            "Chehra camera ke beech me rakhein",
          ],
        },
      ],
      freeLine: "Apna chehra pehle do baar bilkul free padhein.",
      faqs: [
        { q: "Kya chehra dekhkar swabhav sach me pata chalta hai?", a: "Chehra swabhav ke sanket deta hai, pakka faisla nahi. Ise khud ko samajhne ki shuruaat maanein, kisi ko judge karne ka tareeka nahi." },
        { q: "Photo me filter lagana chahiye?", a: "Nahi, bina filter ki asli photo se banavat saaf dikhti hai aur padhna sahi hota hai." },
        { q: "Kya meri photo surakshit rehti hai?", a: "Haan, aapki photo aur jaankari poori tarah niji rehti hai." },
        { q: "Chehre ka kaun-sa hissa sabse zaroori hai?", a: "Aankhein sabse zyada bhaav dikhati hain, isliye paramparik vidya me unhein sabse adhik mahatva diya jata hai." },
        { q: "Kya chehre ke sanket badal sakte hain?", a: "Haan, aadatein, neend, man ki shaanti aur umr ke saath chehre ke bhaav badalte hain. Isiliye karma aur achhi aadatein sabse bada upay hain." },
        { q: "Maatha chauda hona kya batata hai?", a: "Chauda maatha gehri soch aur yojana banane ki aadat ka sanket mana jata hai, lekin asli safalta mehnat se hi milti hai." },
      ],
    },
  },
  panchang: {
    hi: {
      title: "पंचांग क्या होता है और रोज़ इसे क्यों देखें",
      intro: [
        "पंचांग का मतलब है पांच अंग — तिथि, वार, नक्षत्र, योग और करण। हमारे बुजुर्ग सुबह उठकर पहले पंचांग देखते थे, क्योंकि दिन की शुरुआत समय की समझ से होती थी। आज भी शादी, गृह प्रवेश या नया काम शुरू करने से पहले शुभ मुहूर्त देखना इसी परंपरा का हिस्सा है।",
        "पंचांग कोई डराने वाली चीज नहीं है। यह बस दिन का नक्शा है — कब समय अनुकूल है, कब थोड़ा संभलकर चलना है। जैसे यात्रा से पहले मौसम देख लेते हैं, वैसे ही बड़े काम से पहले पंचांग देख लेना समझदारी है।",
      ],
      sections: [
        {
          heading: "पंचांग के पांच अंग",
          body: [
            "तिथि चंद्रमा की स्थिति से बनती है और महीने को शुक्ल व कृष्ण पक्ष में बांटती है। वार सप्ताह का दिन है, हर वार का एक स्वामी ग्रह होता है — सोमवार के चंद्रमा, मंगलवार के मंगल। नक्षत्र चंद्रमा का उस दिन का ठिकाना है, 27 नक्षत्रों में से एक। योग सूर्य और चंद्रमा के संबंध से, और करण तिथि के आधे भाग से बनता है। ये पांचों मिलकर दिन का स्वभाव बताते हैं।",
            "इसके साथ सूर्योदय, सूर्यास्त, राहुकाल और शुभ मुहूर्त भी पंचांग में मिलते हैं। राहुकाल में नया शुभ काम शुरू करना आमतौर पर टाला जाता है, जबकि अभिजीत मुहूर्त दिन का सबसे शुभ समय माना जाता है।",
          ],
        },
        {
          heading: "शुभ मुहूर्त कैसे चुनें",
          body: [
            "हर काम के लिए अलग मुहूर्त देखा जाता है — विवाह, गृह प्रवेश, वाहन खरीद, नया व्यवसाय। सामान्य नियम यह है कि तिथि, वार और नक्षत्र तीनों अनुकूल हों और राहुकाल टला हो। अगर किसी दिन मुहूर्त न मिले तो घबराएं नहीं; सच्चे मन से किया गया काम और बड़ों का आशीर्वाद भी उतना ही महत्व रखता है।",
          ],
        },
        {
          heading: "रोज़ पंचांग देखने की आदत",
          body: [
            "रोज़ सुबह एक मिनट पंचांग देखना दिन को दिशा देता है — आज का नक्षत्र क्या है, शुभ समय कब है, राहुकाल कब है। धीरे-धीरे आपको चंद्रमा के चक्र और अपने मन के उतार-चढ़ाव का संबंध भी समझ आने लगता है।",
          ],
          list: [
            "सुबह तिथि और नक्षत्र देखें",
            "बड़ा काम शुभ मुहूर्त में रखें, राहुकाल टालें",
            "एकादशी, पूर्णिमा जैसे व्रत-पर्व पहले से नोट करें",
          ],
        },
      ],
      freeLine: "आज का पंचांग और शुभ मुहूर्त बिल्कुल मुफ्त देखें।",
      faqs: [
        { q: "पंचांग के पांच अंग कौन-से हैं?", a: "तिथि, वार, नक्षत्र, योग और करण — इन्हीं पांचों से पंचांग नाम पड़ा है।" },
        { q: "राहुकाल में क्या नहीं करना चाहिए?", a: "राहुकाल में नया शुभ काम शुरू करना आमतौर पर टाला जाता है। रोज़ के सामान्य कामों पर इसका कोई रोक नहीं है।" },
        { q: "शुभ मुहूर्त न मिले तो क्या करें?", a: "घबराएं नहीं। अभिजीत मुहूर्त या बड़ों के आशीर्वाद के साथ सच्चे मन से किया काम भी शुभ होता है।" },
        { q: "क्या पंचांग देखने के लिए लॉगिन चाहिए?", a: "नहीं, आज का पंचांग आप बिना लॉगिन के मुफ्त देख सकते हैं।" },
      ],
    },
    en: {
      title: "What Panchang Is and Why to Check It Every Day",
      intro: [
        "Panchang means five limbs — tithi, vaar, nakshatra, yoga and karana. Our elders would look at the panchang first thing in the morning, because the day began with an understanding of time. Even today, checking an auspicious muhurat before marriage, griha pravesh or a new beginning is part of this tradition.",
        "Panchang is nothing to fear. It is simply a map of the day — when time is favourable and when it is wise to move a little carefully. Just as you check the weather before a journey, checking the panchang before a big step is plain wisdom.",
      ],
      sections: [
        {
          heading: "The five limbs of panchang",
          body: [
            "Tithi comes from the Moon's position and divides the month into Shukla and Krishna paksha. Vaar is the day of the week, each ruled by a planet — Monday by the Moon, Tuesday by Mars. Nakshatra is the Moon's resting place that day, one of 27. Yoga comes from the relation of Sun and Moon, and karana from half of a tithi. Together these five describe the nature of the day.",
            "Along with them, panchang also gives sunrise, sunset, Rahukaal and auspicious muhurats. Starting a new auspicious work in Rahukaal is generally avoided, while Abhijit muhurat is considered the most auspicious time of the day.",
          ],
        },
        {
          heading: "How to choose a shubh muhurat",
          body: [
            "Different works have different muhurats — marriage, griha pravesh, buying a vehicle, starting a business. The general rule is that tithi, vaar and nakshatra should all be favourable and Rahukaal avoided. If no muhurat is found on a day, do not worry; work done with a sincere heart and the blessings of elders carries just as much weight.",
          ],
        },
        {
          heading: "The habit of checking panchang daily",
          body: [
            "One minute with the panchang every morning gives the day direction — today's nakshatra, the auspicious time, and Rahukaal. Slowly you also begin to notice the connection between the Moon's cycle and the ups and downs of your own mind.",
          ],
          list: [
            "Check tithi and nakshatra in the morning",
            "Keep big steps in shubh muhurat, avoid Rahukaal",
            "Note vrat and festivals like Ekadashi and Purnima ahead",
          ],
        },
      ],
      freeLine: "See today's panchang and shubh muhurat completely free.",
      faqs: [
        { q: "What are the five limbs of panchang?", a: "Tithi, vaar, nakshatra, yoga and karana — the name panchang comes from these five." },
        { q: "What should be avoided in Rahukaal?", a: "Starting a new auspicious work is generally avoided in Rahukaal. Ordinary daily work has no such restriction." },
        { q: "What if no shubh muhurat is available?", a: "Do not worry. Work begun in Abhijit muhurat, or with elders' blessings and a sincere heart, is also auspicious." },
        { q: "Do I need to log in to see panchang?", a: "No, you can see today's panchang free without logging in." },
      ],
    },
    hinglish: {
      title: "Panchang kya hota hai aur roz ise kyun dekhein",
      intro: [
        "Panchang ka matlab hai paanch ang — tithi, vaar, nakshatra, yoga aur karana. Humare bujurg subah uthkar pehle panchang dekhte the, kyunki din ki shuruaat samay ki samajh se hoti thi. Aaj bhi shadi, griha pravesh ya naya kaam shuru karne se pehle shubh muhurat dekhna isi parampara ka hissa hai.",
        "Panchang koi darane wali cheez nahi hai. Yeh bas din ka naksha hai — kab samay anukool hai, kab thoda sambhalkar chalna hai. Jaise yatra se pehle mausam dekh lete hain, waise hi bade kaam se pehle panchang dekh lena samajhdari hai.",
      ],
      sections: [
        {
          heading: "Panchang ke paanch ang",
          body: [
            "Tithi Chandra ki sthiti se banti hai aur mahine ko Shukla va Krishna paksha me baantti hai. Vaar saptah ka din hai, har vaar ka ek swami grah hota hai — Somvar ke Chandra, Mangalvar ke Mangal. Nakshatra Chandra ka us din ka thikana hai, 27 nakshatron me se ek. Yoga Surya aur Chandra ke sambandh se, aur karana tithi ke aadhe bhaag se banta hai. Yeh paanchon milkar din ka swabhav batate hain.",
            "Iske saath suryoday, suryaast, Rahukaal aur shubh muhurat bhi panchang me milte hain. Rahukaal me naya shubh kaam shuru karna aam taur par tala jata hai, jabki Abhijit muhurat din ka sabse shubh samay maana jata hai.",
          ],
        },
        {
          heading: "Shubh muhurat kaise chunein",
          body: [
            "Har kaam ke liye alag muhurat dekha jata hai — vivaah, griha pravesh, vahan khareed, naya vyapaar. Samanya niyam yeh hai ki tithi, vaar aur nakshatra teenon anukool hon aur Rahukaal tala ho. Agar kisi din muhurat na mile to ghabrayein nahi; sacche man se kiya gaya kaam aur badon ka aashirvaad bhi utna hi mahatva rakhta hai.",
          ],
        },
        {
          heading: "Roz panchang dekhne ki aadat",
          body: [
            "Roz subah ek minute panchang dekhna din ko disha deta hai — aaj ka nakshatra kya hai, shubh samay kab hai, Rahukaal kab hai. Dheere-dheere aapko Chandra ke chakra aur apne man ke utaar-chadhav ka sambandh bhi samajh aane lagta hai.",
          ],
          list: [
            "Subah tithi aur nakshatra dekhein",
            "Bada kaam shubh muhurat me rakhein, Rahukaal talein",
            "Ekadashi, Purnima jaise vrat-parv pehle se note karein",
          ],
        },
      ],
      freeLine: "Aaj ka panchang aur shubh muhurat bilkul free dekhein.",
      faqs: [
        { q: "Panchang ke paanch ang kaun-se hain?", a: "Tithi, vaar, nakshatra, yoga aur karana — inhi paanchon se panchang naam pada hai." },
        { q: "Rahukaal me kya nahi karna chahiye?", a: "Rahukaal me naya shubh kaam shuru karna aam taur par tala jata hai. Roz ke samanya kaamon par iski koi rok nahi hai." },
        { q: "Shubh muhurat na mile to kya karein?", a: "Ghabrayein nahi. Abhijit muhurat ya badon ke aashirvaad ke saath sacche man se kiya kaam bhi shubh hota hai." },
        { q: "Kya panchang dekhne ke liye login chahiye?", a: "Nahi, aaj ka panchang aap bina login ke free dekh sakte hain." },
      ],
    },
  },
};

function FaqJsonLd({ faqs }: { faqs: Array<{ q: string; a: string }> }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function ToolGuideSection({
  tool,
  lang,
}: {
  tool: ToolGuideId;
  lang: string;
}) {
  if (lang !== "hi" && lang !== "en" && lang !== "hinglish" && lang !== "bn" && lang !== "te") return null;
  const guide = GUIDES[tool][lang];
  if (!guide) return null;
  const faqTitle =
    lang === "hi"
      ? "अक्सर पूछे जाने वाले प्रश्न"
      : lang === "hinglish"
        ? "Aksar poochhe jane wale sawal"
        : lang === "bn"
          ? "প্রায়ই জিজ্ঞাসিত প্রশ্ন"
          : lang === "te"
            ? "తరచుగా అడిగే ప్రశ్నలు"
            : "Frequently asked questions";
  return (
    <section className="border-t border-[#FED7AA] bg-[#FFFBF5] px-5 py-10 text-[#1F2937]">
      <FaqJsonLd faqs={guide.faqs} />
      <div className="mx-auto max-w-3xl rounded-2xl border border-[#FED7AA] bg-white px-5 py-6 shadow-sm sm:px-7">
        <h2 className="text-xl font-black text-[#9A3412]">{guide.title}</h2>
        {guide.intro.map((p, i) => (
          <p key={i} className="mt-3 text-[15px] leading-relaxed">{p}</p>
        ))}
        {guide.sections.map((s) => (
          <div key={s.heading}>
            <h3 className="mt-6 text-base font-bold text-[#9A3412]">{s.heading}</h3>
            {s.body.map((p, i) => (
              <p key={i} className="mt-2 text-[15px] leading-relaxed">{p}</p>
            ))}
            {s.list && (
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed">
                {s.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
        <p className="mt-6 text-[15px] font-semibold text-[#C2410C]">{guide.freeLine}</p>
        <h3 className="mt-8 text-base font-bold text-[#9A3412]">{faqTitle}</h3>
        <div className="mt-3 space-y-4">
          {guide.faqs.map((f) => (
            <div key={f.q}>
              <p className="text-[15px] font-semibold text-[#1F2937]">{f.q}</p>
              <p className="mt-1 text-[15px] leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Tool pages ka footer — guide/FAQ ke BAAD, page ke sabse neeche.
// Client components ke andar footer nahi hai (wo guide se pehle aa jata tha).
export function ToolPageFooter({ lang }: { lang: string }) {
  return (
    <footer className="border-t border-[#FED7AA] bg-[#FFFBF5] px-5 py-6 text-center">
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[13px] font-semibold">
        <Link href={`/${lang}/privacy-policy`} className="text-[#C2410C] hover:underline">Privacy Policy</Link>
        <Link href={`/${lang}/terms`} className="text-[#C2410C] hover:underline">Terms &amp; Refund Policy</Link>
        <Link href={`/${lang}/contact`} className="text-[#C2410C] hover:underline">Contact Us</Link>
      </div>
      <p className="mt-3 text-[12px] text-[#57534E]">© 2026 GitaTalk (gitatalk.in). All rights reserved.</p>
    </footer>
  );
}
