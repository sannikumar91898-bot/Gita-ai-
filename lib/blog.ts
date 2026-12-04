// lib/blog.ts — GitaTalk blog posts ka shared data (SEO Phase 1, Kundli article).
// Ek hi file se aata hai: blog list page, article page, sitemap.
// Isliye sitemap aur pages kabhi out-of-sync nahi hote.
// Content GitaTalk ka apna hai — kisi competitor ka text copy nahi kiya gaya.
// Language rule: poora asli content sirf en + hi me hai (jaise rashi pages).
// Koi accuracy guarantee ka daava nahi; koi price / plan ka zikr nahi —
// sirf homepage par pehle se likhe free-use vaade.

export const SITE_URL = "https://www.gitatalk.in";

export type BlogLocale = "en" | "hi";
export const BLOG_LOCALES: BlogLocale[] = ["en", "hi"];

export type BlogSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type BlogComparisonRow = {
  aspect: string;
  aiKundli: string;
  pandit: string;
  sunSign: string;
};

export type BlogFaq = { q: string; a: string };

export type BlogPostContent = {
  title: string;
  description: string;
  intro: string[];
  sections: BlogSection[];
  comparison?: { heading: string; intro: string; headers: [string, string, string, string]; rows: BlogComparisonRow[] };
  faqs: BlogFaq[];
  ctaTitle: string;
  ctaText: string;
};

export type BlogPost = {
  slug: string;
  datePublished: string;
  content: Record<BlogLocale, BlogPostContent>;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "free-ai-kundli-online",
    datePublished: "2026-12-04",
    content: {
      en: {
        title: "Free AI Kundli Online — Make Your Janam Kundli Free | GitaTalk",
        description:
          "Make your free AI Kundli online on GitaTalk — Lagna, 9 planets, Nakshatra and Vimshottari Dasha, calculated with Swiss Ephemeris and Lahiri ayanamsha. First 2 uses free, no per-minute meter, 100% private.",
        intro: [
          "A free AI Kundli is your Vedic birth chart, made in seconds from your birth details — no waiting for an appointment, no fee for the first look, and no per-minute meter running while you read it. On GitaTalk you enter your name, date of birth, birth time and birthplace, and you get a full Janam Kundli: your Lagna, the position of all nine planets, your Nakshatra, and your Vimshottari Dasha timeline.",
          "This article explains what an AI Kundli really is, how to make one free on GitaTalk in three steps, what exactly you get in your chart, how the calculation works, and what to do when you do not know your birth time. It also answers the five questions people ask most — including whether an AI Kundli can be trusted, and what Mangal Dosha or Sade Sati in a chart actually means.",
        ],
        sections: [
          {
            heading: "What is an AI Kundli?",
            paragraphs: [
              "A Kundli — also called a Janam Kundli or birth chart — is a map of the sky at the exact moment you were born. It records your Lagna (the ascendant, the sign rising on the eastern horizon at your birth), the twelve houses (bhavas) of life, the nine planets (grahas) and where each one stood, your Moon sign (Chandra Rashi) and your Nakshatra, the lunar mansion the Moon was passing through.",
              "Vedic astrology, which GitaTalk follows, is sidereal: it measures the planets against the fixed stars, using the Lahiri ayanamsha to correct for the slow shift of the equinoxes. Western astrology is tropical and measures against the seasons, so the two systems give different signs for the same birth date. That is why a Vedic Kundli can look different from a newspaper Sun-sign horoscope — it is not a mistake, it is a different, older system.",
              "So what does the “AI” add? The calculation itself never changes — the planets were where they were, and any correct ephemeris will put them in the same place. What AI does is make the reading personal: instead of a generic paragraph written for everyone born in the same month, it explains your chart — your Lagna, your running Dasha, the houses your question is about — in plain language, and it answers follow-up questions about your own chart. The maths is astronomy; the explanation is traditional Jyotish, written as guidance and possibility, never as a guaranteed prediction.",
            ],
          },
          {
            heading: "How to make your free AI Kundli in 3 steps",
            paragraphs: [
              "Step 1 — Enter your birth details. GitaTalk asks for four things: your name, your date of birth, your birth time, and your birthplace. It also asks for your consent to use these details to generate your Kundli — the chart cannot be made without it, because your birth details are personal information and GitaTalk only uses them for your chart.",
              "Step 2 — Generate your chart. Press generate and your Kundli is calculated in a few seconds. You will see your Lagna chart with all nine planets placed in their houses, along with your Rashi, Nakshatra and Dasha. Nothing is charged for this — your first two uses of every tool on GitaTalk are free, and there is no per-minute meter and no card asked for.",
              "Step 3 — Read it, then ask about it. Read the summary first — Lagna, Moon sign, current Dasha — and then take your questions to the free chat. “My Dasha is changing next year — what should I prepare for?” is a much better question than “tell me everything”, because the astrologer can answer from your actual chart instead of guessing what matters to you.",
            ],
          },
          {
            heading: "What you get in your free Kundli",
            paragraphs: [
              "A GitaTalk Kundli is not a one-line Sun-sign result. It is a full chart, and every part of it answers a different kind of question:",
            ],
            bullets: [
              "Lagna and its lord — your ascendant and the planet that rules it, the starting point of the whole chart.",
              "All 9 planets — Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu and Ketu — with their sign, house, Nakshatra, and whether each one is retrograde (vakri).",
              "Rashi and Nakshatra — your Moon sign and the lunar mansion of your birth, the basis of most name and nature readings.",
              "Vimshottari Dasha timeline — which planetary period is running now, and which Antardasha is inside it, so you can see what phase of life you are in.",
              "Yoga and Dosha check — only the combinations actually present in your chart, such as Mangal Dosha, Kaal Sarp or Sade Sati — shown so you can understand them, not to frighten you.",
              "A 12-house summary — career, marriage, money, health, education and family, house by house, so you know where to look first.",
            ],
          },
          {
            heading: "How GitaTalk calculates your Kundli",
            paragraphs: [
              "Trust in a Kundli starts with the calculation, so here it is in full. GitaTalk uses the Swiss Ephemeris — a real astronomical ephemeris used by professional astrologers and researchers worldwide — to find the exact positions of the planets at your birth moment. The sidereal positions are then corrected with the Lahiri ayanamsha, the standard used in Indian Vedic astrology, and the Dasha timeline is calculated with the Vimshottari system.",
              "Because the calculation is deterministic, it can be checked: the same birth details fed into any correct ephemeris should give the same planetary positions. If a chart ever disagrees with another good calculator, the first thing to check is the birth time and the time zone of the birthplace — a wrong time moves the Lagna, and a wrong place moves everything slightly.",
              "The interpretation is a different matter. Traditional Jyotish describes tendencies, timings and themes; it does not fix your future. GitaTalk writes every reading that way — as guidance you can use to prepare and decide, not as a certainty. Any astrologer, human or AI, who promises a guaranteed outcome is not doing astrology; they are selling certainty.",
            ],
          },
          {
            heading: "How to read your Kundli — 5 easy ways for beginners",
            paragraphs: [
              "A full chart looks complicated at first. Read it in this order and it becomes simple:",
            ],
            bullets: [
              "Start with your Lagna — it sets the whole chart. The sign on the ascendant is the lens through which the rest of the chart is read.",
              "Then look at your Moon sign (Chandra Rashi) and Nakshatra — this is your emotional nature, and it is what most daily rashifal is loosely based on.",
              "Then check your current Dasha — the planetary period running now. A good time in a hard Dasha and a hard time in a good Dasha feel very different, and the Dasha explains why.",
              "Then go to the house of your question — the 7th house for marriage, the 10th for career, the 2nd for money, the 5th for education and children.",
              "Finally, look at any Yoga or Dosha in context — a single Dosha never decides a life. Check whether it is cancelled (parihar), which house it sits in, and what Dasha is running before you worry about it.",
            ],
          },
          {
            heading: "Common mistakes to avoid when reading a Kundli",
            paragraphs: [
              "Most Kundli anxiety comes not from the chart, but from reading it the wrong way. These four mistakes cause most of it:",
            ],
            bullets: [
              "Judging a whole life by one planet. A single planet in a bad house does not cancel nine other placements — always read the chart as a whole.",
              "Getting scared by a Dosha name. Mangal Dosha, Kaal Sarp and Sade Sati have rules, exceptions and cancellations. First check whether the Dosha is actually present in your chart, then ask what it means for you.",
              "Rushing to buy a gemstone or remedy. A remedy that does not match your chart is at best useless. Understand the chart first; decide on remedies slowly, and only if they make sense to you.",
              "Entering the wrong birth time. Even a 10-minute error can change the Lagna. If your time is approximate, say so — the chart will say which parts are certain and which are not.",
            ],
          },
        ],
        comparison: {
          heading: "AI Kundli vs a Pandit ji's Kundli vs Sun-sign horoscope",
          intro:
            "All three have a place. The honest difference is what they are based on, how long they take, and how personal they are:",
          headers: ["", "Free AI Kundli (GitaTalk)", "Pandit ji's Kundli", "Sun-sign horoscope"],
          rows: [
            {
              aspect: "Based on",
              aiKundli: "Your exact birth date, time and place",
              pandit: "Your exact birth date, time and place",
              sunSign: "Only your birth date (Sun sign)",
            },
            {
              aspect: "What you get",
              aiKundli: "Lagna, 9 planets, Nakshatra, Vimshottari Dasha",
              pandit: "Full chart plus personal guidance from experience",
              sunSign: "One short paragraph for everyone born that month",
            },
            {
              aspect: "Time taken",
              aiKundli: "A few seconds",
              pandit: "Hours to days, by appointment",
              sunSign: "Instant, but generic",
            },
            {
              aspect: "Cost to start",
              aiKundli: "First 2 uses free on GitaTalk, no card, no per-minute meter",
              pandit: "A fee, which varies by astrologer",
              sunSign: "Usually free, in a newspaper or app",
            },
            {
              aspect: "Best for",
              aiKundli: "A quick, checkable chart plus answers to follow-up questions",
              pandit: "Deep, personal counsel and rituals",
              sunSign: "A light daily read, not life decisions",
            },
          ],
        },
        faqs: [
          {
            q: "How do I make an AI Kundli for free?",
            a: "On GitaTalk, open the Kundli tool and enter your name, date of birth, birth time and birthplace, then give your consent and press generate. Your chart appears in a few seconds. Your first 2 uses of every tool are free, with no card and no per-minute meter.",
          },
          {
            q: "How accurate is an AI Kundli?",
            a: "The calculation is checkable: GitaTalk uses the Swiss Ephemeris with Lahiri ayanamsha, so the planetary positions can be verified against any correct ephemeris. The interpretation is traditional Jyotish — guidance about tendencies and timing, not a guaranteed prediction. No honest reading can promise a fixed outcome.",
          },
          {
            q: "What if I do not know my birth time?",
            a: "You can choose the “I don't know my birth time” option. Your Moon sign, Nakshatra and Dasha will still be broadly right, but your Lagna and the houses will be uncertain — and the Lagna is the starting point of the chart. If you can find the time later, from a birth certificate or a family member, generate the chart again with it. You can also ask in the free chat how rectification works.",
          },
          {
            q: "My Kundli shows Mangal Dosha, Kaal Sarp or Sade Sati — what should I do?",
            a: "First, check whether the Dosha is actually present in your chart and whether it has a cancellation (parihar) — many charts that look dosha-affected on a quick check are not, once the full rules are applied. Do not panic, and do not rush to buy anything. Ask in the free chat what the combination means in your chart, in your current Dasha, before deciding anything.",
          },
          {
            q: "Are my Kundli details safe?",
            a: "Yes. Your birth details are used only to generate your Kundli, and GitaTalk keeps them 100% private — they are not sold, and nothing is charged to you automatically. There is no forced auto-pay and no per-minute meter on GitaTalk.",
          },
        ],
        ctaTitle: "Make your free AI Kundli now",
        ctaText:
          "Your first 2 uses of every tool are free — no card, no per-minute meter, 100% private. Generate your Kundli, then ask Acharya Kriti about it in your first free chat.",
      },
      hi: {
        title: "Free AI Kundli Online — अपनी जन्म कुंडली फ्री में बनाएं | GitaTalk",
        description:
          "GitaTalk पर अपनी फ्री AI कुंडली ऑनलाइन बनाएं — लग्न, 9 ग्रह, नक्षत्र और विंशोत्तरी दशा, Swiss Ephemeris और लाहिरी अयनांश से गणना। पहले 2 उपयोग फ्री, कोई प्रति-मिनट मीटर नहीं, 100% निजी।",
        intro: [
          "फ्री AI कुंडली आपकी वैदिक जन्म कुंडली है, जो आपकी जन्म जानकारी से कुछ ही सेकंड में बन जाती है — न अपॉइंटमेंट का इंतज़ार, न पहली बार देखने की फीस, और न पढ़ते समय चलता हुआ प्रति-मिनट मीटर। GitaTalk पर आप अपना नाम, जन्म तारीख, जन्म समय और जन्म स्थान डालते हैं, और आपको पूरी जन्म कुंडली मिलती है: आपका लग्न, सभी नौ ग्रहों की स्थिति, आपका नक्षत्र और आपकी विंशोत्तरी दशा की समय-रेखा।",
          "इस लेख में बताया गया है कि AI कुंडली असल में क्या है, GitaTalk पर इसे तीन चरणों में फ्री में कैसे बनाएं, आपकी कुंडली में आपको ठीक-ठीक क्या मिलेगा, गणना कैसे होती है, और जन्म का समय न पता हो तो क्या करें। साथ ही उन पाँच सवालों के जवाब भी हैं जो लोग सबसे ज़्यादा पूछते हैं — जिनमें यह भी शामिल है कि क्या AI कुंडली पर भरोसा किया जा सकता है, और कुंडली में मंगल दोष या साढ़े साती का असल मतलब क्या है।",
        ],
        sections: [
          {
            heading: "AI कुंडली क्या है?",
            paragraphs: [
              "कुंडली — जिसे जन्म कुंडली भी कहते हैं — आपके जन्म के ठीक उसी क्षण आकाश का नक्शा है। इसमें आपका लग्न (जन्म के समय पूर्वी क्षितिज पर उदय हो रही राशि), जीवन के बारह भाव, नौ ग्रह और उनमें से हर एक की स्थिति, आपकी चंद्र राशि और आपका नक्षत्र — वह चंद्र हवेली जिससे जन्म के समय चंद्रमा गुज़र रहा था — दर्ज होते हैं।",
              "GitaTalk वैदिक ज्योतिष को मानता है, जो निरयण (sidereal) है: यह ग्रहों को स्थिर तारों के सापेक्ष मापता है, और विषुवों के धीमे खिसकाव को ठीक करने के लिए लाहिरी अयनांश का उपयोग करता है। पश्चिमी ज्योतिष सायन (tropical) है और ऋतुओं के सापेक्ष मापता है, इसलिए एक ही जन्म तारीख के लिए दोनों प्रणालियों में अलग-अलग राशियाँ मिलती हैं। इसीलिए वैदिक कुंडली अखबार के सूर्य-राशि राशिफल से अलग दिख सकती है — यह गलती नहीं है, यह एक अलग, पुरानी प्रणाली है।",
              "तो “AI” इसमें क्या जोड़ता है? गणना कभी नहीं बदलती — ग्रह जहाँ थे, वहीं थे, और कोई भी सही पंचांग (ephemeris) उन्हें उसी जगह दिखाएगा। AI व्याख्या को व्यक्तिगत बनाता है: महीने में जन्मे हर व्यक्ति के लिए लिखा गया एक सामान्य अनुच्छेद नहीं, बल्कि आपकी कुंडली की व्याख्या — आपका लग्न, आपकी चल रही दशा, और जिस भाव के बारे में आपका सवाल है — सरल भाषा में, और आपकी अपनी कुंडली पर आगे के सवालों के जवाब के साथ। गणित खगोल-विज्ञान है; व्याख्या पारंपरिक ज्योतिष है, जिसे मार्गदर्शन और संभावना के रूप में लिखा जाता है, पक्की भविष्यवाणी के रूप में कभी नहीं।",
            ],
          },
          {
            heading: "फ्री AI कुंडली कैसे बनाएं — 3 चरण (GitaTalk पर)",
            paragraphs: [
              "चरण 1 — अपनी जन्म जानकारी डालें। GitaTalk चार चीज़ें माँगता है: आपका नाम, आपकी जन्म तारीख, आपका जन्म समय और आपका जन्म स्थान। यह आपकी सहमति (consent) भी माँगता है कि आपकी जन्म जानकारी का उपयोग आपकी कुंडली बनाने के लिए किया जाए — इसके बिना कुंडली नहीं बन सकती, क्योंकि आपकी जन्म जानकारी व्यक्तिगत जानकारी है और GitaTalk इसका उपयोग सिर्फ आपकी कुंडली के लिए करता है।",
              "चरण 2 — कुंडली बनाएं। Generate दबाते ही कुछ ही सेकंड में आपकी कुंडली तैयार हो जाती है। आपको अपनी लग्न कुंडली दिखेगी, जिसमें सभी नौ ग्रह अपने भावों में बैठे होंगे, साथ ही आपकी राशि, नक्षत्र और दशा भी। इसके लिए कुछ भी नहीं लिया जाता — GitaTalk के हर टूल के पहले 2 उपयोग फ्री हैं, और न कोई प्रति-मिनट मीटर है, न कार्ड माँगा जाता है।",
              "चरण 3 — पढ़ें, फिर सवाल पूछें। पहले सारांश पढ़ें — लग्न, चंद्र राशि, वर्तमान दशा — और फिर अपने सवाल फ्री चैट में ले जाएं। “मेरी दशा अगले साल बदल रही है — मुझे किसकी तैयारी करनी चाहिए?” यह सवाल “मुझे सब कुछ बताओ” से कहीं बेहतर है, क्योंकि ज्योतिषी आपकी असली कुंडली से जवाब दे सकता है, बजाय इसके कि वह अंदाज़ा लगाए कि आपके लिए क्या मायने रखता है।",
            ],
          },
          {
            heading: "आपकी फ्री कुंडली में क्या-क्या मिलेगा?",
            paragraphs: [
              "GitaTalk की कुंडली सूर्य-राशि का एक लाइन वाला नतीजा नहीं है। यह पूरी कुंडली है, और इसका हर हिस्सा अलग तरह के सवाल का जवाब देता है:",
            ],
            bullets: [
              "लग्न और उसका स्वामी — आपका लग्न और उस पर शासन करने वाला ग्रह, पूरी कुंडली का शुरुआती बिंदु।",
              "सभी 9 ग्रह — सूर्य, चंद्र, मंगल, बुध, गुरु, शुक्र, शनि, राहु और केतु — अपनी राशि, भाव, नक्षत्र के साथ, और यह भी कि कौन सा ग्रह वक्री है।",
              "राशि और नक्षत्र — आपकी चंद्र राशि और जन्म का नक्षत्र, जिन पर नाम और स्वभाव के ज़्यादातर विवेचन आधारित होते हैं।",
              "विंशोत्तरी दशा की समय-रेखा — अभी कौन सी ग्रह दशा चल रही है और उसके अंदर कौन सी अंतर्दशा है, ताकि आप जान सकें कि आप जीवन के किस चरण में हैं।",
              "योग और दोष की जाँच — सिर्फ वही योग जो आपकी कुंडली में सच में हैं, जैसे मंगल दोष, काल सर्प या साढ़े साती — डराने के लिए नहीं, समझाने के लिए दिखाए जाते हैं।",
              "12 भावों का सारांश — करियर, विवाह, पैसा, स्वास्थ्य, शिक्षा और परिवार, भाव दर भाव, ताकि आप जान सकें कि पहले कहाँ देखना है।",
            ],
          },
          {
            heading: "GitaTalk की कुंडली गणना कैसे होती है?",
            paragraphs: [
              "कुंडली पर भरोसा गणना से शुरू होता है, इसलिए इसे पूरा बताया जा रहा है। GitaTalk आपके जन्म के क्षण ग्रहों की सटीक स्थिति जानने के लिए Swiss Ephemeris का उपयोग करता है — यह एक असली खगोलीय पंचांग है, जिसका उपयोग दुनिया भर के पेशेवर ज्योतिषी और शोधकर्ता करते हैं। फिर निरयण स्थितियों को भारतीय वैदिक ज्योतिष के मानक लाहिरी अयनांश से ठीक किया जाता है, और दशा की समय-रेखा विंशोत्तरी प्रणाली से निकाली जाती है।",
              "गणना निश्चित (deterministic) है, इसलिए इसे जाँचा जा सकता है: एक ही जन्म जानकारी को किसी भी सही पंचांग में डालने पर ग्रहों की वही स्थिति मिलनी चाहिए। अगर कोई कुंडली किसी दूसरे अच्छे कैलकुलेटर से मेल न खाए, तो सबसे पहले जन्म का समय और जन्म स्थान का समय-क्षेत्र (time zone) जाँचें — गलत समय लग्न को बदल देता है, और गलत स्थान हर चीज़ को थोड़ा सा खिसका देता है।",
              "व्याख्या अलग बात है। पारंपरिक ज्योतिष प्रवृत्तियों, समय और विषयों का वर्णन करता है; यह आपका भविष्य तय नहीं करता। GitaTalk हर विवेचन इसी तरह लिखता है — तैयारी और फैसले के लिए मार्गदर्शन के रूप में, निश्चितता के रूप में नहीं। कोई भी ज्योतिषी, इंसान हो या AI, जो पक्के नतीजे का वादा करे, वह ज्योतिष नहीं कर रहा — वह निश्चितता बेच रहा है।",
            ],
          },
          {
            heading: "कुंडली पढ़ने के 5 आसान तरीके (शुरुआत करने वालों के लिए)",
            paragraphs: [
              "पूरी कुंडली पहली बार में मुश्किल लगती है। इसे इस क्रम में पढ़ें, तो यह आसान हो जाती है:",
            ],
            bullets: [
              "पहले अपना लग्न देखें — यही पूरी कुंडली को तय करता है। लग्न वाली राशि वह चश्मा है जिससे बाकी कुंडली पढ़ी जाती है।",
              "फिर अपनी चंद्र राशि और नक्षत्र देखें — यह आपका भावनात्मक स्वभाव है, और इसी पर दैनिक राशिफल मोटे तौर पर आधारित होता है।",
              "फिर अपनी वर्तमान दशा देखें — अभी कौन सी ग्रह दशा चल रही है। कठिन दशा में अच्छा समय और अच्छी दशा में कठिन समय बहुत अलग महसूस होते हैं, और दशा ही बताती है कि ऐसा क्यों है।",
              "फिर अपने सवाल वाले भाव पर जाएं — विवाह के लिए 7वां भाव, करियर के लिए 10वां, पैसे के लिए 2रा, शिक्षा और संतान के लिए 5वां।",
              "अंत में, किसी भी योग या दोष को संदर्भ में देखें — एक अकेला दोष कभी पूरा जीवन तय नहीं करता। जाँचें कि उसका परिहार है या नहीं, वह किस भाव में बैठा है, और कौन सी दशा चल रही है — फिर ही चिंता करें।",
            ],
          },
          {
            heading: "आम गलतियाँ — कुंडली देखते समय ये मत करें",
            paragraphs: [
              "कुंडली को लेकर ज़्यादातर चिंता कुंडली से नहीं, उसे गलत तरीके से पढ़ने से आती है। इन चार गलतियों से सबसे ज़्यादा चिंता होती है:",
            ],
            bullets: [
              "एक ग्रह से पूरे जीवन का फैसला लेना। एक खराब भाव में बैठा एक ग्रह बाकी नौ स्थानों को रद्द नहीं करता — कुंडली को हमेशा पूरा देखकर पढ़ें।",
              "दोष के नाम से डर जाना। मंगल दोष, काल सर्प और साढ़े साती के नियम, अपवाद और परिहार होते हैं। पहले जाँचें कि दोष आपकी कुंडली में सच में है या नहीं, फिर पूछें कि आपके लिए इसका क्या मतलब है।",
              "रत्न या उपाय खरीदने की जल्दी करना। जो उपाय आपकी कुंडली से मेल नहीं खाता, वह ज़्यादा से ज़्यादा बेकार है। पहले कुंडली समझें; उपायों पर धीरे-धीरे फैसला लें, और सिर्फ तब जब वे आपको समझ में आएं।",
              "गलत जन्म समय डालना। सिर्फ 10 मिनट की गलती भी लग्न बदल सकती है। अगर आपका समय अंदाज़े पर है, तो बता दें — कुंडली बताएगी कि कौन से हिस्से पक्के हैं और कौन से नहीं।",
            ],
          },
        ],
        comparison: {
          heading: "AI कुंडली vs पंडित जी की कुंडली vs सूर्य-राशि राशिफल",
          intro:
            "तीनों की अपनी जगह है। ईमानदार अंतर यह है कि वे किस पर आधारित हैं, कितना समय लेते हैं, और कितने व्यक्तिगत हैं:",
          headers: ["", "फ्री AI कुंडली (GitaTalk)", "पंडित जी की कुंडली", "सूर्य-राशि राशिफल"],
          rows: [
            {
              aspect: "किस पर आधारित",
              aiKundli: "आपकी सटीक जन्म तारीख, समय और स्थान",
              pandit: "आपकी सटीक जन्म तारीख, समय और स्थान",
              sunSign: "सिर्फ आपकी जन्म तारीख (सूर्य राशि)",
            },
            {
              aspect: "क्या मिलता है",
              aiKundli: "लग्न, 9 ग्रह, नक्षत्र, विंशोत्तरी दशा",
              pandit: "पूरी कुंडली + अनुभव से व्यक्तिगत मार्गदर्शन",
              sunSign: "उस महीने जन्मे सभी के लिए एक छोटा अनुच्छेद",
            },
            {
              aspect: "कितना समय",
              aiKundli: "कुछ ही सेकंड",
              pandit: "अपॉइंटमेंट से घंटों से दिनों तक",
              sunSign: "तुरंत, पर सामान्य",
            },
            {
              aspect: "शुरुआत की लागत",
              aiKundli: "GitaTalk पर पहले 2 उपयोग फ्री, कोई कार्ड नहीं, कोई प्रति-मिनट मीटर नहीं",
              pandit: "फीस, जो ज्योतिषी के हिसाब से अलग होती है",
              sunSign: "आमतौर पर फ्री, अखबार या ऐप में",
            },
            {
              aspect: "किसके लिए सबसे अच्छा",
              aiKundli: "जल्दी, जाँचने योग्य कुंडली + आगे के सवालों के जवाब",
              pandit: "गहरा, व्यक्तिगत परामर्श और अनुष्ठान",
              sunSign: "हल्का दैनिक पाठ, जीवन के फैसलों के लिए नहीं",
            },
          ],
        },
        faqs: [
          {
            q: "AI कुंडली फ्री में कैसे बनाएं?",
            a: "GitaTalk पर कुंडली टूल खोलें और अपना नाम, जन्म तारीख, जन्म समय और जन्म स्थान डालें, फिर अपनी सहमति दें और Generate दबाएं। आपकी कुंडली कुछ ही सेकंड में बन जाएगी। हर टूल के पहले 2 उपयोग फ्री हैं, कोई कार्ड नहीं और कोई प्रति-मिनट मीटर नहीं।",
          },
          {
            q: "AI कुंडली कितनी सही (accurate) होती है?",
            a: "गणना जाँचने योग्य है: GitaTalk लाहिरी अयनांश के साथ Swiss Ephemeris का उपयोग करता है, इसलिए ग्रहों की स्थिति को किसी भी सही पंचांग से मिलाकर देखा जा सकता है। व्याख्या पारंपरिक ज्योतिष है — प्रवृत्तियों और समय के बारे में मार्गदर्शन, पक्की भविष्यवाणी नहीं। कोई भी ईमानदार विवेचन पक्के नतीजे का वादा नहीं कर सकता।",
          },
          {
            q: "जन्म का समय न पता हो तो क्या करें?",
            a: "आप “मुझे अपना जन्म समय नहीं पता” वाला विकल्प चुन सकते हैं। आपकी चंद्र राशि, नक्षत्र और दशा तब भी मोटे तौर पर सही रहेंगी, लेकिन आपका लग्न और भाव अनिश्चित होंगे — और लग्न ही कुंडली का शुरुआती बिंदु है। अगर आप बाद में समय पता कर लें — जन्म प्रमाण पत्र या परिवार के किसी सदस्य से — तो उसी समय के साथ कुंडली दोबारा बनाएं। फ्री चैट में यह भी पूछ सकते हैं कि rectification कैसे काम करता है।",
          },
          {
            q: "मेरी कुंडली में मंगल दोष, काल सर्प या साढ़े साती हो तो क्या करें?",
            a: "पहले जाँचें कि दोष आपकी कुंडली में सच में है या नहीं, और उसका परिहार (cancellation) है या नहीं — पूरी जाँच पर कई कुंडलियाँ, जो पहली नज़र में दोष वाली लगती हैं, दोष वाली नहीं निकलतीं। घबराएं नहीं, और कुछ भी खरीदने की जल्दी न करें। फ्री चैट में पूछें कि आपकी कुंडली में, आपकी वर्तमान दशा में, इस योग का क्या मतलब है — फिर ही कोई फैसला लें।",
          },
          {
            q: "मेरी कुंडली की जानकारी सुरक्षित है क्या?",
            a: "हाँ। आपकी जन्म जानकारी का उपयोग सिर्फ आपकी कुंडली बनाने के लिए किया जाता है, और GitaTalk इसे 100% निजी रखता है — इसे बेचा नहीं जाता, और आपसे अपने आप कुछ भी नहीं लिया जाता। GitaTalk पर कोई forced auto-pay नहीं है और कोई प्रति-मिनट मीटर नहीं है।",
          },
        ],
        ctaTitle: "अपनी फ्री AI कुंडली अभी बनाएं",
        ctaText:
          "हर टूल के पहले 2 उपयोग फ्री हैं — कोई कार्ड नहीं, कोई प्रति-मिनट मीटर नहीं, 100% निजी। कुंडली बनाएं, फिर अपनी पहली फ्री चैट में आचार्य कृति से इसके बारे में पूछें।",
      },
    },
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getBlogContent(post: BlogPost, lang: string): BlogPostContent {
  return post.content[lang === "hi" ? "hi" : "en"];
}
