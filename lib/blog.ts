// lib/blog.ts — GitaTalk blog posts ka shared data (SEO Phase 1: Kundli +
// Free Astrologer Chat + How to Read Your Kundli articles, PR #7 + PR #8 rebased on main).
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
  // Generic 2-col comparison table (chat article: GitaTalk vs per-minute apps).
  // Kundli article apna 4-col `comparison` (neeche) use karta hai — wo alag hai.
  table?: { headers: string[]; rows: string[][] };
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
  // Optional CTA button label (chat article: "Start Free Chat").
  // Na ho to article page default label dikhata hai.
  ctaLabel?: string;
  // Optional per-post related links (this article: Kundli blog + astrologer
  // profiles). href lang prefix ke bina — page `/${lang}` jodta hai.
  relatedLinks?: { href: string; label: string }[];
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
        ctaTitle: "First Kundli FREE",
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
        ctaTitle: "पहली कुंडली FREE",
        ctaText:
          "हर टूल के पहले 2 उपयोग फ्री हैं — कोई कार्ड नहीं, कोई प्रति-मिनट मीटर नहीं, 100% निजी। कुंडली बनाएं, फिर अपनी पहली फ्री चैट में आचार्य कृति से इसके बारे में पूछें।",
      },
    },
  },
  // Free Astrologer Chat article (PR #8, talk-to-astrologer-for-free) —
  // GSC query #2 "talk to astrologer for free". en + hi full content.
  {
    slug: "talk-to-astrologer-for-free",
    datePublished: "2026-12-04",
    content: {
      en: {
        title: "Talk to Astrologer for Free — First Chat FREE, No Per-Minute Charges | GitaTalk",
        description:
          "Talk to an astrologer for free on GitaTalk. Your first chat is FREE, with no per-minute meter, no forced auto-pay and 100% private details. Ask about career, marriage, love and your kundli — in 10 languages.",
        intro: [
          "You can talk to an astrologer for free on GitaTalk — your first chat is FREE, and there is no per-minute meter running while you talk. Ask your question, read the answer calmly, and ask a follow-up if you need one. Nobody is counting the minutes, and nobody is trying to hurry you into a payment.",
          "This is a chat with an AI Vedic astrologer that reads your actual kundli — calculated from real astronomical ephemeris (Swiss Ephemeris) with Lahiri ayanamsha and Vimshottari Dasha — not a generic horoscope copied for everyone. In this article you will learn what free astrology chat is, how to start your first free chat in three steps, which astrologer to choose for your question, what you can ask, and how GitaTalk's free chat is different from the per-minute apps most people have tried before.",
        ],
        sections: [
          {
            heading: "What Is Free Astrology Chat? (And How It Is Different From Rashifal)",
            paragraphs: [
              "A daily rashifal is written for everyone born under one sign. It is the same for thousands of people, so it can only be general guidance. A free astrology chat is the opposite: it is a conversation about you. You share your birth details once, and the astrologer answers in the context of your own kundli — your Lagna, your Moon sign, the dasha you are currently running, and the transits touching your chart right now.",
              "That personal context is what makes a chat useful. Instead of reading that this is a good week for Taurus, you can ask whether changing your job during your current dasha is a sensible step, or what the next few months look like for a marriage proposal your family is considering. The answer is still guidance, not a guarantee — astrology can show timing and tendencies, but it cannot promise an outcome. Any astrologer who guarantees a result is selling certainty that astrology does not offer.",
              "GitaTalk's chat is designed on a human basis: calm, respectful and in Hinglish or your own language. There is no frightening language about doshas, no pressure, and no attempt to scare you into buying something. If your chart shows a difficult period, the chat explains what it means, what to be careful about, and what practical steps — upaya, routine, patience — are traditionally suggested. Fear is not a feature here.",
            ],
          },
          {
            heading: "How to Start Your Free Chat — 3 Steps",
            paragraphs: [
              "Starting is simple, and the first chat is free. There is one honest condition you should know before you begin: on GitaTalk, guests log in first, and then the chat opens. We do not hide this, because it protects you — once you log in, your birth details are saved, so you never have to type your date, time and place of birth again in every conversation.",
              "Step one, log in to your GitaTalk account. Step two, choose your astrologer from the four personas below, or simply write your question directly — the chat will guide you from there. Step three, share your name, gender, date of birth, time of birth and place of birth once. If you do not know your exact time of birth, say so; the chat will explain what can still be read from your chart and what becomes uncertain without it, such as the exact Lagna.",
              "After that, just talk. Write your question the way you would say it to a family astrologer — in Hindi, Hinglish or English, whichever feels natural. Your first chat is FREE, and the first two uses of every tool on GitaTalk are FREE as well, so you can make your kundli first and then discuss it in the chat without paying anything for that first experience.",
            ],
            bullets: [
              "Step 1 — Log in first (guests log in before the chat opens; your details stay saved).",
              "Step 2 — Choose your astrologer (Gita, Acharya Kriti, Dr Devaki Shastri or Gargi Maa) or write your question directly.",
              "Step 3 — Share name, gender, date, time and place of birth once — then ask anything.",
            ],
          },
          {
            heading: "Choose Your Astrologer — 4 Personas",
            paragraphs: [
              "GitaTalk has four astrologer personas, and each one has a different strength. Picking the right one is less about the title and more about your question. If you are unsure, start with the persona closest to your topic — you can always ask the same question again to another astrologer later.",
              "Gita is your Tarot and love astrologer. She is the right choice for questions of the heart — a relationship that feels stuck, someone you like and cannot read, a marriage that needs understanding more than advice. Her tone is soft and calm, and she explains what the cards and your chart suggest without drama and without judgement.",
              "Acharya Kriti is the Vedic and kundli specialist. Bring her your kundli questions: your dasha and antardasha, yogas and doshas in your chart, career timing, marriage timing, and the deeper reading of your Lagna and Moon sign. Her answers are detailed and grounded in the classical Vedic method — Swiss Ephemeris calculations with Lahiri ayanamsha and Vimshottari Dasha.",
              "Dr Devaki Shastri works with the Vedic and KP systems, and is the choice for career and public-life questions that need a fine-grained analysis — a promotion, a business decision, a move abroad, or a question about recognition and reputation. Her style is thorough: she will look at the same question from more than one angle before answering.",
              "Gargi Maa is the spiritual and Vastu guide. Talk to her about peace of mind, spiritual practice, the energy of your home, remedies and mantras, and the questions that are not really about dates and timings at all. Her answers are gentle and practical — a small daily practice, a change in the home, a mantra to sit with — rather than grand promises.",
            ],
            bullets: [
              "Gita — Tarot / Love: relationships, love, matters of the heart; soft and calm.",
              "Acharya Kriti — Vedic / Kundli: kundli, dasha, yoga-dosha, career and marriage timing.",
              "Dr Devaki Shastri — Vedic / KP / Celebrity: KP method, career, fame and detailed analysis.",
              "Gargi Maa — Spiritual / Vastu: spirituality, peace, home and Vastu, remedies and mantras.",
            ],
          },
          {
            heading: "What Can You Ask in the Chat? (Topics With Example Questions)",
            paragraphs: [
              "Almost any life question can be asked, as long as it is asked clearly. The chat is at its best when your question has a real situation behind it. Vague questions get vague answers; a question with a date, a choice or a deadline gets an answer you can actually use.",
              "Career and job change is the most common topic: whether this is the right time to switch, what your current dasha says about stability versus risk, or how to prepare for an interview in the coming weeks. Marriage and love come next — the timing of marriage, compatibility with a specific person, or how to handle a difficult phase in an existing relationship. Money and finance questions are welcome too, as general guidance about timing and caution, never as investment advice.",
              "You can also ask about education and exams, children, foreign settlement, an auspicious muhurat for an important event, Sade Sati and your running dasha, doshas in your kundli, and remedies and mantras. Health questions are answered only as general guidance — the chat is not a doctor, and it will never replace medical advice. If a health question is serious, the right answer is always to see a doctor first.",
            ],
            bullets: [
              "Career — “Is changing my job in my current dasha a sensible step?”",
              "Marriage — “Is this a favourable time for my marriage proposal?”",
              "Love — “Why does this relationship feel stuck, and what can I do?”",
              "Money — “Should I be cautious with a big expense this year?”",
              "Education — “Which field suits my chart for higher studies?”",
              "Foreign settlement — “Does my chart support moving abroad?”",
              "Muhurat — “Which date is auspicious for starting my new work?”",
              "Dasha and Sade Sati — “What does my current dasha mean for me?”",
              "Dosha and remedies — “Is Mangal Dosha really present in my chart, and what is the remedy?”",
            ],
          },
          {
            heading: "GitaTalk Free Chat vs Typical Paid Apps",
            paragraphs: [
              "Most astrology apps sell time by the minute. You pay to start, the meter runs while you type, and a slow answer costs you money. GitaTalk is built the other way round: the first chat is free as a whole chat, not a free sample of a few minutes, and there is no per-minute meter at all. The difference matters most when you are thinking carefully — a good question deserves a slow, honest answer, not a rushed one.",
              "The table below compares the two models honestly. Where GitaTalk's own pricing after the free uses is concerned, the exact details live on the pricing and wallet pages of the site — this article does not guess at them, and you should always read them there before paying for anything.",
            ],
            table: {
              headers: ["", "GitaTalk", "Typical per-minute apps"],
              rows: [
                ["First chat", "FREE — the whole first chat", "Often only the first few minutes free"],
                ["After the free chat", "No per-minute meter", "Charged per minute, often ₹5–₹50/min"],
                ["Card for the first chat", "Not needed", "Often needed to start"],
                ["Your details", "100% private, never sold", "Varies — read the privacy policy"],
                ["Languages", "10 languages, including Hindi and Hinglish", "Usually 1–2 languages"],
                ["Basis of answers", "Your kundli — Swiss Ephemeris + Lahiri + Vimshottari Dasha", "Varies; often Sun-sign only"],
                ["Pressure to pay", "No forced auto-pay", "Recharge prompts during the chat are common"],
              ],
            },
          },
          {
            heading: "5 Tips for a Good Chat — How to Get the Right Answer",
            paragraphs: [
              "First, ask one question at a time, and write it clearly. “Should I change my job now?” is a better question than “tell me about my future”, because it has a decision inside it. If there are two questions, ask them one after the other — the second answer is usually better once the first one is understood.",
              "Second, give correct birth details. A wrong time of birth changes the Lagna, and a wrong Lagna changes the whole reading. If you are not sure of the time, say so honestly instead of guessing — the astrologer can tell you what is still reliable and what is not.",
              "Third, ask “how should I prepare?” along with “when will it happen?”. Timing without preparation is only half an answer. A dasha that favours a job change still needs a CV, a skill and a plan; the chat can help you think through all three.",
              "Fourth, mention the dasha and the time frame. “In the next six months” is far more useful than “someday”. And fifth, do not hesitate to ask follow-up questions. There is no meter running, so a second question costs you nothing but a little patience — and it is usually the follow-up that turns a general answer into a personal one.",
            ],
            bullets: [
              "One clear question at a time — with a decision or a date inside it.",
              "Correct birth details; if the time is unknown, say so instead of guessing.",
              "Ask “how to prepare” as well as “when it will happen”.",
              "Give a time frame — “in the next six months” beats “someday”.",
              "Ask follow-up questions freely — no meter is running.",
            ],
          },
          {
            heading: "Privacy and Honesty — Your Words Stay Yours",
            paragraphs: [
              "Your birth details, your questions and your chat history are 100% private on GitaTalk. They are never sold, and they are not shown to anyone else. This is not a marketing line — it is the condition on which a personal conversation about your life can happen at all.",
              "There is also no fear-based selling here. A dosha in your chart is explained, not used to frighten you into buying something, and there is no forced auto-pay: nothing is charged automatically, and no payment is taken without your clear permission. Astrology is guidance — a way to think about timing, choices and preparation — not a replacement for medical, legal or financial advice. If a decision affects your health, your money or your legal rights, a qualified professional is the right person to ask, and the chat will say so.",
            ],
          },
        ],
        faqs: [
          {
            q: "Is it really free to talk to an astrologer on GitaTalk?",
            a: "Yes — your first chat is FREE, and the first two uses of every tool on GitaTalk are FREE as well. You log in first, then the chat opens. What comes after the free uses is written clearly on the pricing and wallet pages of the site — read those before paying for anything.",
          },
          {
            q: "How long can I talk in the free chat? Is it a free 5 minutes astrology chat?",
            a: "No — GitaTalk does not use a 5-minute free model. Your first chat is free as a whole chat, so you can think, write clearly and ask follow-up questions without a timer. There is no per-minute meter, so a slow, careful conversation does not cost extra.",
          },
          {
            q: "Can I chat without signing up?",
            a: "No. On GitaTalk, guests log in first and then the chat opens. This is a deliberate rule: once you log in, your kundli and birth details are saved, so you never have to enter your date, time and place of birth again in every conversation.",
          },
          {
            q: "Is the astrologer a real person or AI?",
            a: "GitaTalk's astrologers are AI personas — Gita, Acharya Kriti, Dr Devaki Shastri and Gargi Maa — who answer from your real kundli, calculated with Swiss Ephemeris and Lahiri ayanamsha. They are a thoughtful guide, not a replacement for an experienced family astrologer or a qualified professional.",
          },
          {
            q: "Which languages can I chat in?",
            a: "GitaTalk supports 10 languages, including Hindi and Hinglish. Write in the language you are most comfortable in, and you will be answered in that language. If a word or phrase is unclear, just ask — the chat will explain it in simpler words.",
          },
        ],
        ctaTitle: "Start Your First Free Chat",
        ctaText:
          "Ask Gita about love, Acharya Kriti about your kundli, Dr Devaki Shastri about your career, or Gargi Maa about peace and Vastu — your first chat is FREE, with no per-minute meter.",
        ctaLabel: "Start Free Chat",
      },
      hi: {
        title: "ज्योतिषी से Free में बात करें — पहली Chat FREE, कोई Per-Minute Charge नहीं | GitaTalk",
        description:
          "GitaTalk पर ज्योतिषी से फ्री में बात करें। पहली चैट FREE है, कोई पर-मिनट मीटर नहीं, कोई ज़बरदस्ती ऑटो-पे नहीं और आपकी जानकारी 100% प्राइवेट। करियर, विवाह, प्रेम और कुंडली के बारे में पूछें — 10 भाषाओं में।",
        intro: [
          "GitaTalk पर आप ज्योतिषी से फ्री में बात कर सकते हैं — आपकी पहली चैट FREE है, और बात करते समय कोई पर-मिनट मीटर नहीं चल रहा होता। अपना सवाल पूछें, जवाब को आराम से पढ़ें, और ज़रूरत हो तो फॉलो-अप सवाल भी पूछें। कोई मिनट नहीं गिन रहा, और कोई आपको जल्दी में भुगतान करने के लिए दबाव नहीं डाल रहा।",
          "यह एक AI वैदिक ज्योतिषी से बातचीत है, जो आपकी असली कुंडली पढ़ता है — असली खगोलीय गणना (Swiss Ephemeris), लाहिरी अयनांश और विंशोत्तरी दशा के आधार पर — सबके लिए कॉपी किया गया सामान्य राशिफल नहीं। इस लेख में आप जानेंगे कि फ्री ज्योतिष चैट क्या है, पहली फ्री चैट तीन कदमों में कैसे शुरू करें, अपने सवाल के लिए कौन से ज्योतिषी को चुनें, क्या-क्या पूछ सकते हैं, और GitaTalk की फ्री चैट उन पर-मिनट ऐप्स से कैसे अलग है जिन्हें ज़्यादातर लोगों ने पहले आज़माया है।",
        ],
        sections: [
          {
            heading: "Free Astrology Chat क्या है? (और यह राशिफल से कैसे अलग है)",
            paragraphs: [
              "दैनिक राशिफल एक राशि के तहत जन्मे हर व्यक्ति के लिए लिखा जाता है। यह हज़ारों लोगों के लिए एक जैसा होता है, इसलिए यह सिर्फ सामान्य मार्गदर्शन हो सकता है। फ्री ज्योतिष चैट इसके बिल्कुल उलट है — यह आपके बारे में बातचीत है। आप अपनी जन्म जानकारी एक बार देते हैं, और ज्योतिषी आपकी अपनी कुंडली के संदर्भ में जवाब देता है — आपका लग्न, आपकी चंद्र राशि, आपकी वर्तमान दशा, और इस समय आपकी कुंडली को छू रहे गोचर।",
              "यही व्यक्तिगत संदर्भ चैट को उपयोगी बनाता है। यह पढ़ने के बजाय कि वृषभ राशि के लिए यह हफ़्ता अच्छा है, आप पूछ सकते हैं कि वर्तमान दशा में नौकरी बदलना समझदारी है या नहीं, या परिवार जिस विवाह प्रस्ताव पर विचार कर रहा है उसके लिए आने वाले कुछ महीने कैसे दिखते हैं। जवाब फिर भी मार्गदर्शन है, गारंटी नहीं — ज्योतिष समय और प्रवृत्तियाँ दिखा सकता है, लेकिन परिणाम का वादा नहीं कर सकता। जो ज्योतिषी परिणाम की गारंटी देता है, वह वह निश्चितता बेच रहा है जो ज्योतिष देता ही नहीं।",
              "GitaTalk की चैट मानवीय आधार पर बनाई गई है — शांत, सम्मानजनक और हिंग्लिश या आपकी अपनी भाषा में। इसमें दोषों के बारे में डराने वाली भाषा नहीं है, कोई दबाव नहीं है, और आपको डराकर कुछ बेचने की कोशिश नहीं है। अगर आपकी कुंडली में कठिन समय दिखता है, तो चैट समझाती है कि इसका क्या मतलब है, किन बातों में सावधानी रखें, और परंपरागत रूप से कौन से व्यावहारिक कदम — उपाय, दिनचर्या, धैर्य — सुझाए जाते हैं। डर यहाँ कोई फीचर नहीं है।",
            ],
          },
          {
            heading: "Free Chat कैसे शुरू करें — 3 कदम",
            paragraphs: [
              "शुरुआत आसान है, और पहली चैट फ्री है। एक ईमानदार शर्त है जो आपको शुरू करने से पहले जान लेनी चाहिए — GitaTalk पर मेहमान पहले लॉगिन करते हैं, फिर चैट खुलती है। हम इसे छिपाते नहीं, क्योंकि यह आपकी रक्षा करता है — एक बार लॉगिन करने पर आपकी जन्म जानकारी सहेज ली जाती है, इसलिए हर बातचीत में आपको अपनी जन्म तारीख, समय और स्थान दोबारा नहीं लिखना पड़ता।",
              "पहला कदम — अपने GitaTalk खाते में लॉगिन करें। दूसरा कदम — नीचे दिए गए चार व्यक्तित्वों में से अपने ज्योतिषी को चुनें, या सीधे अपना सवाल लिखें — चैट वहाँ से आपका मार्गदर्शन करेगी। तीसरा कदम — अपना नाम, लिंग, जन्म तारीख, जन्म समय और जन्म स्थान एक बार दें। अगर आपको अपना सही जन्म समय नहीं पता, तो बता दें; चैट समझाएगी कि आपकी कुंडली से क्या पढ़ा जा सकता है और क्या अनिश्चित हो जाता है, जैसे सही लग्न।",
              "उसके बाद बस बात करें। अपना सवाल उसी तरह लिखें जैसे आप किसी पारिवारिक ज्योतिषी से कहते — हिंदी, हिंग्लिश या अंग्रेज़ी में, जो भी सहज लगे। आपकी पहली चैट FREE है, और GitaTalk के हर टूल के पहले 2 उपयोग भी FREE हैं, इसलिए आप पहले अपनी कुंडली बना सकते हैं और फिर उस पर चैट में चर्चा कर सकते हैं — उस पहले अनुभव के लिए कुछ भी भुगतान किए बिना।",
            ],
            bullets: [
              "कदम 1 — पहले लॉगिन करें (मेहमान चैट खुलने से पहले लॉगिन करते हैं; आपकी जानकारी सहेजी रहती है)।",
              "कदम 2 — अपने ज्योतिषी को चुनें (गीता, आचार्य कृति, डॉ. देवकी शास्त्री या गार्गी माँ) या सीधे सवाल लिखें।",
              "कदम 3 — नाम, लिंग, तारीख, समय और जन्म स्थान एक बार दें — फिर कुछ भी पूछें।",
            ],
          },
          {
            heading: "अपने ज्योतिषी को चुनें — 4 व्यक्तित्व",
            paragraphs: [
              "GitaTalk में चार ज्योतिषी व्यक्तित्व हैं, और हर एक की अलग ताकत है। सही चुनाव उपाधि से कम, आपके सवाल से ज़्यादा जुड़ा है। अगर आप अनिश्चित हैं, तो अपने विषय के सबसे करीब वाले व्यक्तित्व से शुरू करें — आप बाद में वही सवाल किसी दूसरे ज्योतिषी से भी पूछ सकते हैं।",
              "गीता आपकी टैरो और प्रेम ज्योतिषी हैं। वे दिल के सवालों के लिए सही चुनाव हैं — कोई रिश्ता जो अटका हुआ लगे, कोई जिसे आप पसंद करते हैं और समझ नहीं पा रहे, या कोई विवाह जिसे सलाह से ज़्यादा समझ की ज़रूरत है। उनका लहजा नरम और शांत है, और वे बिना नाटक और बिना किसी निर्णय के समझाती हैं कि कार्ड और आपकी कुंडली क्या सुझाते हैं।",
              "आचार्य कृति वैदिक और कुंडली विशेषज्ञ हैं। उनके पास अपने कुंडली के सवाल लाएँ — आपकी दशा और अंतर्दशा, आपकी कुंडली के योग और दोष, करियर का समय, विवाह का समय, और आपके लग्न व चंद्र राशि की गहरी व्याख्या। उनके जवाब विस्तृत और शास्त्रीय वैदिक पद्धति पर आधारित होते हैं — Swiss Ephemeris गणना, लाहिरी अयनांश और विंशोत्तरी दशा।",
              "डॉ. देवकी शास्त्री वैदिक और केपी पद्धति से काम करती हैं, और करियर व सार्वजनिक जीवन के उन सवालों के लिए सही चुनाव हैं जिनमें बारीक विश्लेषण चाहिए — तरक्की, व्यापार का फैसला, विदेश जाना, या पहचान व प्रतिष्ठा का सवाल। उनकी शैली गहन है — वे जवाब देने से पहले एक ही सवाल को एक से ज़्यादा नज़रिए से देखेंगी।",
              "गार्गी माँ आध्यात्मिक और वास्तु मार्गदर्शक हैं। उनसे मन की शांति, आध्यात्मिक साधना, अपने घर की ऊर्जा, उपाय और मंत्र, और उन सवालों के बारे में बात करें जो असल में तारीखों और समय के बारे में नहीं हैं। उनके जवाब सौम्य और व्यावहारिक होते हैं — एक छोटी दैनिक साधना, घर में एक बदलाव, साथ बैठने के लिए एक मंत्र — बड़े वादों के बजाय।",
            ],
            bullets: [
              "गीता — टैरो / प्रेम: रिश्ते, प्रेम, दिल के सवाल; नरम और शांत।",
              "आचार्य कृति — वैदिक / कुंडली: कुंडली, दशा, योग-दोष, करियर और विवाह का समय।",
              "डॉ. देवकी शास्त्री — वैदिक / केपी / सेलिब्रिटी: केपी पद्धति, करियर, प्रसिद्धि और विस्तृत विश्लेषण।",
              "गार्गी माँ — आध्यात्मिक / वास्तु: आध्यात्म, शांति, घर और वास्तु, उपाय और मंत्र।",
            ],
          },
          {
            heading: "Chat में क्या-क्या पूछ सकते हैं? (विषय और उदाहरण सवाल)",
            paragraphs: [
              "लगभग हर जीवन का सवाल पूछा जा सकता है, बशर्ते वह साफ पूछा जाए। चैट तब सबसे अच्छी होती है जब आपके सवाल के पीछे कोई असली स्थिति हो। अस्पष्ट सवालों के जवाब अस्पष्ट मिलते हैं; जिस सवाल में कोई तारीख, कोई चुनाव या कोई समय-सीमा हो, उसका जवाब सच में काम आता है।",
              "करियर और नौकरी बदलना सबसे आम विषय है — क्या यह बदलने का सही समय है, आपकी वर्तमान दशा स्थिरता के बारे में क्या कहती है या जोखिम के बारे में, या आने वाले हफ़्तों में इंटरव्यू की तैयारी कैसे करें। विवाह और प्रेम इसके बाद आते हैं — विवाह का समय, किसी खास व्यक्ति से अनुकूलता, या मौजूदा रिश्ते के कठिन दौर को कैसे सँभालें। पैसे और वित्त के सवाल भी सामान्य मार्गदर्शन के रूप में पूछे जा सकते हैं — समय और सावधानी के बारे में, निवेश की सलाह के रूप में कभी नहीं।",
              "आप शिक्षा और परीक्षा, संतान, विदेश में बसना, किसी महत्वपूर्ण काम के लिए शुभ मुहूर्त, साढ़े साती और आपकी चल रही दशा, कुंडली के दोष, और उपाय व मंत्र के बारे में भी पूछ सकते हैं। स्वास्थ्य के सवालों का जवाब सिर्फ सामान्य मार्गदर्शन के रूप में दिया जाता है — चैट डॉक्टर नहीं है, और यह कभी चिकित्सा सलाह की जगह नहीं लेगी। अगर स्वास्थ्य का सवाल गंभीर है, तो सही जवाब हमेशा पहले डॉक्टर से मिलना है।",
            ],
            bullets: [
              "करियर — “मेरी वर्तमान दशा में नौकरी बदलना समझदारी होगी?”",
              "विवाह — “क्या यह मेरे विवाह प्रस्ताव के लिए अनुकूल समय है?”",
              "प्रेम — “यह रिश्ता अटका हुआ क्यों लगता है, और मैं क्या कर सकती/सकता हूँ?”",
              "पैसा — “क्या इस साल किसी बड़े खर्च में सावधानी रखनी चाहिए?”",
              "शिक्षा — “उच्च शिक्षा के लिए मेरी कुंडली के अनुसार कौन सा क्षेत्र सही है?”",
              "विदेश में बसना — “क्या मेरी कुंडली विदेश जाने का समर्थन करती है?”",
              "मुहूर्त — “नया काम शुरू करने के लिए कौन सी तारीख शुभ है?”",
              "दशा और साढ़े साती — “मेरी वर्तमान दशा मेरे लिए क्या मायने रखती है?”",
              "दोष और उपाय — “क्या मेरी कुंडली में सच में मंगल दोष है, और इसका उपाय क्या है?”",
            ],
          },
          {
            heading: "GitaTalk Free Chat बनाम आम Paid Apps",
            paragraphs: [
              "ज़्यादातर ज्योतिष ऐप समय को मिनट के हिसाब से बेचते हैं। आप भुगतान करके शुरू करते हैं, आप टाइप करते समय मीटर चलता है, और धीमे जवाब की कीमत भी आपको चुकानी पड़ती है। GitaTalk उल्टे तरीके से बना है — पहली चैट पूरी तरह फ्री है, कुछ मिनटों का फ्री नमूना नहीं, और कोई पर-मिनट मीटर बिल्कुल नहीं है। यह अंतर तब सबसे ज़्यादा मायने रखता है जब आप ध्यान से सोच रहे हों — एक अच्छे सवाल को धीमे और ईमानदार जवाब का हक है, जल्दबाज़ी वाले जवाब का नहीं।",
              "नीचे दी गई तालिका दोनों मॉडलों की ईमानदार तुलना करती है। फ्री उपयोग के बाद GitaTalk की अपनी कीमत की बात करें तो उसकी सही जानकारी साइट के प्राइसिंग और वॉलेट पेज पर है — यह लेख उसका अंदाज़ा नहीं लगाता, और कुछ भी भुगतान करने से पहले आपको हमेशा वहीं पढ़ना चाहिए।",
            ],
            table: {
              headers: ["", "GitaTalk", "आम पर-मिनट ऐप्स"],
              rows: [
                ["पहली चैट", "FREE — पूरी पहली चैट", "अक्सर सिर्फ पहले कुछ मिनट फ्री"],
                ["फ्री चैट के बाद", "कोई पर-मिनट मीटर नहीं", "प्रति मिनट चार्ज, अक्सर ₹5–₹50/मिनट"],
                ["पहली चैट के लिए कार्ड", "ज़रूरत नहीं", "शुरू करने के लिए अक्सर ज़रूरी"],
                ["आपकी जानकारी", "100% प्राइवेट, कभी बेची नहीं जाती", "अलग-अलग — प्राइवेसी पॉलिसी पढ़ें"],
                ["भाषाएँ", "10 भाषाएँ, हिंदी और हिंग्लिश सहित", "आमतौर पर 1–2 भाषाएँ"],
                ["जवाब का आधार", "आपकी कुंडली — Swiss Ephemeris + लाहिरी + विंशोत्तरी दशा", "अलग-अलग; अक्सर सिर्फ सूर्य राशि"],
                ["भुगतान का दबाव", "कोई ज़बरदस्ती ऑटो-पे नहीं", "चैट के दौरान रिचार्ज के संदेश आम हैं"],
              ],
            },
          },
          {
            heading: "अच्छी Chat के 5 टिप्स — सही जवाब कैसे पाएँ",
            paragraphs: [
              "पहला, एक बार में एक सवाल पूछें, और उसे साफ लिखें। “क्या मुझे अभी नौकरी बदलनी चाहिए?” यह “मुझे मेरे भविष्य के बारे में बताइए” से बेहतर सवाल है, क्योंकि इसमें एक फैसला छिपा है। अगर दो सवाल हैं, तो उन्हें एक के बाद एक पूछें — पहला जवाब समझ आ जाने पर दूसरा जवाब आमतौर पर बेहतर होता है।",
              "दूसरा, सही जन्म जानकारी दें। गलत जन्म समय लग्न बदल देता है, और गलत लग्न पूरी व्याख्या बदल देता है। अगर समय के बारे में पक्का नहीं हैं, तो अंदाज़ा लगाने के बजाय ईमानदारी से बता दें — ज्योतिषी बता सकता है कि क्या अभी भी भरोसेमंद है और क्या नहीं।",
              "तीसरा, “कब होगा?” के साथ “कैसे तैयारी करूँ?” भी पूछें। तैयारी के बिना समय सिर्फ आधा जवाब है। नौकरी बदलने के अनुकूल दशा में भी सीवी, हुनर और योजना चाहिए; चैट तीनों पर सोचने में आपकी मदद कर सकती है।",
              "चौथा, दशा और समय-सीमा बताइए। “अगले छह महीनों में” यह “कभी” से कहीं ज़्यादा उपयोगी है। और पाँचवाँ, फॉलो-अप सवाल पूछने में हिचकें नहीं। कोई मीटर नहीं चल रहा, इसलिए दूसरे सवाल की कीमत सिर्फ थोड़ा धैर्य है — और अक्सर वही फॉलो-अप सामान्य जवाब को व्यक्तिगत जवाब में बदल देता है।",
            ],
            bullets: [
              "एक बार में एक साफ सवाल — जिसमें कोई फैसला या तारीख हो।",
              "सही जन्म जानकारी; समय पता न हो तो अंदाज़ा लगाने के बजाय बता दें।",
              "“कब होगा?” के साथ “कैसे तैयारी करूँ?” भी पूछें।",
              "समय-सीमा दें — “अगले छह महीनों में” यह “कभी” से बेहतर है।",
              "फॉलो-अप सवाल खुलकर पूछें — कोई मीटर नहीं चल रहा।",
            ],
          },
          {
            heading: "Privacy और ईमानदारी — आपकी बात, आपकी ही रहेगी",
            paragraphs: [
              "आपकी जन्म जानकारी, आपके सवाल और आपकी चैट हिस्ट्री GitaTalk पर 100% प्राइवेट हैं। वे कभी बेची नहीं जातीं, और किसी और को नहीं दिखाई जातीं। यह कोई मार्केटिंग लाइन नहीं है — यह वह शर्त है जिस पर आपके जीवन के बारे में व्यक्तिगत बातचीत हो ही सकती है।",
              "यहाँ डर पर आधारित बिक्री भी नहीं है। आपकी कुंडली का दोष समझाया जाता है, आपको डराकर कुछ बेचने के लिए इस्तेमाल नहीं किया जाता, और कोई ज़बरदस्ती ऑटो-पे नहीं है — आपकी साफ अनुमति के बिना कुछ भी अपने आप चार्ज नहीं होता। ज्योतिष मार्गदर्शन है — समय, चुनाव और तैयारी के बारे में सोचने का एक तरीका — चिकित्सा, कानूनी या वित्तीय सलाह का विकल्प नहीं। अगर किसी फैसले का असर आपके स्वास्थ्य, पैसे या कानूनी अधिकारों पर पड़ता है, तो योग्य पेशेवर से पूछना ही सही है, और चैट यही कहेगी।",
            ],
          },
        ],
        faqs: [
          {
            q: "क्या GitaTalk पर ज्योतिषी से बात करना सच में फ्री है?",
            a: "हाँ — आपकी पहली चैट FREE है, और GitaTalk के हर टूल के पहले 2 उपयोग भी FREE हैं। आप पहले लॉगिन करते हैं, फिर चैट खुलती है। फ्री उपयोग के बाद क्या है, यह साइट के प्राइसिंग और वॉलेट पेज पर साफ लिखा है — कुछ भी भुगतान करने से पहले उसे पढ़ें।",
          },
          {
            q: "फ्री चैट में कितनी देर बात कर सकते हैं? क्या यह फ्री 5 मिनट वाली ज्योतिष चैट है?",
            a: "नहीं — GitaTalk में 5 मिनट वाला फ्री मॉडल नहीं है। आपकी पहली चैट पूरी तरह फ्री है, इसलिए आप सोचकर, साफ लिखकर और फॉलो-अप सवाल पूछकर बात कर सकते हैं, बिना किसी टाइमर के। कोई पर-मिनट मीटर नहीं है, इसलिए धीमी और ध्यान से की गई बातचीत की कोई अतिरिक्त कीमत नहीं है।",
          },
          {
            q: "क्या मैं बिना साइन-अप के चैट कर सकता हूँ?",
            a: "नहीं। GitaTalk पर मेहमान पहले लॉगिन करते हैं, फिर चैट खुलती है। यह जानबूझकर तय किया गया नियम है — एक बार लॉगिन करने पर आपकी कुंडली और जन्म जानकारी सहेज ली जाती है, इसलिए हर बातचीत में आपको अपनी जन्म तारीख, समय और स्थान दोबारा नहीं देना पड़ता।",
          },
          {
            q: "ज्योतिषी असली इंसान हैं या AI?",
            a: "GitaTalk के ज्योतिषी AI व्यक्तित्व हैं — गीता, आचार्य कृति, डॉ. देवकी शास्त्री और गार्गी माँ — जो आपकी असली कुंडली से जवाब देते हैं, जिसकी गणना Swiss Ephemeris और लाहिरी अयनांश से की जाती है। वे एक विचारशील मार्गदर्शक हैं, अनुभवी पारिवारिक ज्योतिषी या योग्य पेशेवर की जगह नहीं।",
          },
          {
            q: "चैट में कौन सी भाषा चलेगी?",
            a: "GitaTalk 10 भाषाओं में काम करता है, जिनमें हिंदी और हिंग्लिश शामिल हैं। जिस भाषा में आप सबसे सहज हैं, उसी में लिखें, और उसी भाषा में जवाब मिलेगा। अगर कोई शब्द या वाक्य समझ न आए, तो बस पूछ लें — चैट उसे आसान शब्दों में समझा देगी।",
          },
        ],
        ctaTitle: "अपनी पहली Free Chat शुरू करें",
        ctaText:
          "गीता से प्रेम के बारे में, आचार्य कृति से कुंडली के बारे में, डॉ. देवकी शास्त्री से करियर के बारे में, या गार्गी माँ से शांति और वास्तु के बारे में पूछें — आपकी पहली चैट FREE है, बिना किसी पर-मिनट मीटर के।",
        ctaLabel: "Free Chat शुरू करें",
      },
    },
  },

  {
    slug: "how-to-read-your-kundli",
    datePublished: "2026-12-04",
    content: {
      en: {
        title: "How to Read Your Kundli — Job, Marriage & Dasha Timing | GitaTalk",
        description:
          "Learn how to read your Kundli step by step — Lagna, Moon sign, 10th house for job, 7th house for marriage, and Vimshottari Dasha timing. Calculated with Swiss Ephemeris and Lahiri ayanamsha. First Kundli FREE.",
        intro: [
          "First Kundli FREE — make your Kundli, then learn to read it. Most people who get a Kundli made stop at the first page: a square chart full of numbers and abbreviations they cannot read. This article is the second half of that first step — how to read the chart you already have, so you can answer the two questions almost everyone asks first: when will I get a job, and when will I get married?",
          "You do not need to memorise hundreds of rules. Read in the right order — Lagna first, then the Moon, then the house of your question, then the Dasha running now — and the chart starts to make sense. Everything below is written in GitaTalk's own words, from your own chart's logic: calm, practical, and honest about what astrology can and cannot say. No fear, no guaranteed dates, and nothing to buy.",
        ],
        sections: [
          {
            heading: "What your Kundli actually is",
            paragraphs: [
              "A Kundli is a map of the sky at the exact moment you were born — your date of birth, your time of birth, and your place of birth. Change any one of the three and the map changes: the time sets your Lagna, the place sets the exact rising point, and the date sets where the planets stood. That is why a Kundli made from the right details is personal in a way a newspaper horoscope can never be — it is your sky, not everyone's sky for that month.",
              "Four things make up the map. The Lagna, or ascendant, is the sign rising on the eastern horizon at your birth — it is the starting point of the whole chart, and the first house. The twelve houses (bhavas) are the twelve areas of life — career, marriage, money, health, family, education — each one a lens on one part of your life. The nine grahas — Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu and Ketu — are the actors, each one placed in a sign and a house. And your Moon sign (Chandra Rashi) with its Nakshatra is the lunar mansion the Moon was passing through — the basis of your emotional nature and of most name and nature readings.",
              "GitaTalk calculates all of this from real astronomical positions — the Swiss Ephemeris — corrected with the Lahiri ayanamsha, the standard of Indian Vedic astrology. The calculation is deterministic, which means it can be checked: the same birth details in any correct ephemeris give the same planetary positions. What you are reading here is how to understand that map — the interpretation is traditional Jyotish, written as guidance and possibility, never as a fixed prediction.",
            ],
          },
          {
            heading: "Read your Kundli in this order",
            paragraphs: [
              "A chart looks complicated only when you try to read everything at once. Read it in this order, and each step narrows the next one:",
            ],
            bullets: [
              "Lagna first. The ascendant sets the whole chart — which sign rules each house, and which planet is your chart's lord. Everything else is read relative to the Lagna.",
              "Then your Moon sign and Nakshatra. This is your emotional nature — how you feel, react and need reassurance. It is also what your daily rashifal is loosely based on, so knowing it tells you which rashifal is actually yours.",
              "Then houses before planets. Go to the house of your question first — the 10th for career, the 7th for marriage — and only then look at which planets sit there and which planet rules that house. A planet matters because of the house it touches, not on its own.",
              "Then the Navamsa (D9) check. The D9 chart is the divisional chart of marriage and inner strength: a planet that looks weak in the main chart but strong in D9 is steadier than it first appears, and the reverse is also true. For marriage questions especially, read the main chart and the D9 together.",
            ],
          },
          {
            heading: "Job: 'Job kab milegi?' — read the 10th house",
            paragraphs: [
              "Career questions are the most common reason people open a Kundli, and the 10th house is where they are answered. The 10th house (Karma Bhava) is the house of career, profession and public standing. Read three things, in this order: the 10th house itself — which sign is there, and which planets sit in it; the 10th lord — the planet that rules that sign, and where it sits in the chart; and the D10 chart (Dashamsa), the divisional chart of career, which shows the same question at a finer grain.",
              "A strong 10th lord placed well, supported by a favourable Dasha, is the classic combination for a stable career rise. A 10th lord in the 6th, 8th or 12th house does not mean 'no job' — it usually means the path is indirect: service roles, research, work behind the scenes, or a career that grows after a delay. Saturn's influence on the 10th often means slow, steady building rather than a quick break. Read the combination, not a single placement.",
              "And the timing question — 'job kab milegi?' — is answered by the Dasha, not by one planet. A good 10th house in a difficult Dasha still moves slowly; an average 10th house in a strong Jupiter or Venus period can open doors faster than the chart alone suggests. That is why the timing section below matters more than any single house: the Dasha tells you when the chart's promises are switched on.",
            ],
          },
          {
            heading: "Marriage: 'Shaadi kab hogi?' — read the 7th house",
            paragraphs: [
              "Marriage is read from the 7th house (Kalatra Bhava) — the house of partnership. As with career, read three things: the 7th house itself, the 7th lord and where it sits, and the two planets that colour marriage most — Venus, which shows love, attraction and harmony, and Jupiter, which shows the blessing and wisdom of the partnership. Then check the Navamsa (D9): in classical reading, the D9 is the final word on how a marriage actually feels, beyond what the main chart promises.",
              "For timing, the same rule applies as for jobs: the Dasha of the 7th lord, or of Venus or Jupiter, is usually when marriage-related events gather momentum — a proposal, a meeting, a decision. The 5th house adds the love dimension: a strong 5th house with a connected 7th often points to a love marriage; a strong 7th with a quiet 5th usually points to an arranged one. Neither is better — they are two different roads to the same house.",
              "If you are checking compatibility with a specific person, the Kundli Matching tool compares the two charts — Guna Milan across 36 points — and shows you, koota by koota, where the match is strong and where it needs care. A matching score is a screening input, not a verdict on the marriage; read it together with both partners' 7th houses and Dashas, not instead of them.",
            ],
          },
          {
            heading: "Timing: Vimshottari Dasha — what it says, and what it cannot promise",
            paragraphs: [
              "The Vimshottari Dasha is the timing system of Vedic astrology: your life is divided into planetary periods, each ruled by one planet, and each period is divided again into Antardashas — periods within periods. The planet ruling your current Mahadasha sets the theme of this phase of your life; the Antardasha sets the flavour inside it. A job question, a marriage question and a dosha question all change their answer depending on which Dasha is running — that is why the first thing a good reading does is check the Dasha.",
              "The nine Mahadashas, in their classical order and length, are:",
            ],
            table: {
              headers: ["Mahadasha lord", "Length (years)", "What this period usually brings"],
              rows: [
                ["Ketu", "7", "Detachment, endings, spiritual turning points; a time to let go of what no longer fits."],
                ["Venus", "20", "Comfort, love, marriage, art and luxury; often the most materially pleasant period."],
                ["Sun", "6", "Authority, recognition, father and career visibility; a time to be seen."],
                ["Moon", "10", "Emotions, home, mother and public favour; feelings run the show."],
                ["Mars", "7", "Energy, courage, property and competition; a time to act and to push."],
                ["Rahu", "18", "Ambition, foreign things, sudden change; big swings, up and down."],
                ["Jupiter", "16", "Wisdom, growth, children and good fortune; often the steadiest period for progress."],
                ["Saturn", "19", "Hard work, discipline, delays that teach; slow but lasting results."],
                ["Mercury", "17", "Learning, business, communication and skill; a time to study and to trade."],
              ],
            },
          },
          {
            heading: "Doshas without fear — Mangal, Kaal Sarp, Sade Sati",
            paragraphs: [
              "Three words frighten more Kundli owners than anything else in astrology — Mangal Dosha, Kaal Sarp and Sade Sati. All three are real combinations in classical astrology. None of them is a verdict on your life, and all three have rules, exceptions and cancellations that a quick check usually ignores.",
            ],
            bullets: [
              "Mangal Dosha — Mars placed in the 1st, 2nd, 4th, 7th, 8th or 12th house. It is said to bring heat and friction into marriage. But it is cancelled in many cases — when Mars is in its own sign or exalted, when the partner's chart also carries it, or when Jupiter's aspect softens it. First check whether it is actually present, and whether a cancellation applies, before worrying at all.",
              "Kaal Sarp — all seven planets hemmed between Rahu and Ketu. It is read as a life of struggle followed by a late rise — but the classical texts list many exceptions, and its effect depends heavily on which houses Rahu and Ketu occupy and which Dasha is running.",
              "Sade Sati — Saturn's seven-and-a-half-year transit over your Moon sign. It is a period of hard work, responsibility and testing — not a curse. Many people look back on their Sade Sati as the period that built them. Read it with your running Dasha: the same transit feels very different in a Jupiter period than in a Saturn period.",
            ],
          },
          {
            heading: "What to ask next — 5 questions for your chat",
            paragraphs: [
              "Now that you can read the basics, take your chart to the chat and ask questions a general article cannot answer — questions about your chart, your Dasha, your timing. These five are a good start:",
            ],
            bullets: [
              "Which Dasha am I in now, and when does it change — and what should I prepare for in the next one?",
              "My 10th lord sits in this house — what kind of work suits me best, and when is a good time to change?",
              "Is the dosha in my chart actually present, and is there a cancellation I should know about?",
              "My 7th house and D9 together — what do they say about the timing and nature of my marriage?",
              "What is the one practical step — a habit, a routine, a small remedy — I can start this week?",
            ],
          },
        ],
        faqs: [
          {
            q: "What if I don't know my birth time?",
            a: "You can still make a Kundli — choose the 'I don't know my birth time' option. Your Moon sign, Nakshatra and Dasha will still be broadly right, because they move slowly. But your Lagna and the houses will be uncertain, and the Lagna is the starting point of the whole chart — so job and marriage readings from the houses will be approximate. If you can find the time later, from a birth certificate or a family member, make the chart again with it. You can also ask in the free chat how rectification works.",
          },
          {
            q: "Moon sign vs Sun sign — which one is 'my rashi'?",
            a: "In Vedic astrology, your rashi is your Moon sign (Chandra Rashi) — the sign the Moon was in at your birth. Your Sun sign is the sign the Sun was in, and it is what Western newspaper horoscopes use. That is why your daily rashifal on GitaTalk follows your Moon sign, and why it can differ from the Sun-sign horoscope you read elsewhere. If you know your birth time, your Kundli shows your Moon sign directly; if you only know your birth date, the Moon sign is usually still right, because the Moon stays in one sign for about two and a half days.",
          },
          {
            q: "North Indian vs South Indian chart — which one is right?",
            a: "Both show the same chart — the same Lagna, the same planets in the same signs and houses. Only the drawing is different: the North Indian style keeps the houses fixed and moves the signs, while the South Indian style keeps the signs fixed and moves the houses. GitaTalk shows the North Indian style. If you grew up reading a South Indian chart, the placements are identical — only the boxes look different.",
          },
          {
            q: "One dosha in my chart — should I worry?",
            a: "Not on the name alone. Check three things first: whether the dosha is truly present under the full classical rules, whether it has a cancellation (parihar), and which Dasha is running — a dosha in a favourable Dasha behaves very differently from the same dosha in a hard one. If you are still unsure, ask in the free chat with your chart — a dosha explained in context is a tenth as frightening as a dosha named without one.",
          },
          {
            q: "Can I read my own Kundli, or do I need an astrologer?",
            a: "You can learn the basics from this article — Lagna, Moon sign, the house of your question, and your running Dasha. That is enough to understand your chart and to ask good questions. For the finer reading — combinations, cancellations, and timing across Dashas — a second pair of eyes helps, whether that is an experienced astrologer or the free chat, which reads your actual chart. Think of it this way: this article teaches you to read the map; the chat helps you plan the route.",
          },
        ],
        ctaTitle: "Make your Kundli, then learn to read it",
        ctaText:
          "First Kundli FREE — make your Kundli, then learn to read it. Your first 2 uses of every tool are free, with no card and no per-minute meter. Generate your chart, check your Lagna, Moon sign and running Dasha, then ask Acharya Kriti about your job and marriage timing in your first free chat.",
        ctaLabel: "Ask in your first free chat",
        relatedLinks: [
          { href: "/blog/free-ai-kundli-online", label: "Free AI Kundli — how to make your chart" },
          { href: "/astrologers/gita", label: "Gita — Tarot & Love astrologer" },
          { href: "/astrologers/acharya-kriti", label: "Acharya Kriti — Vedic & Kundli specialist" },
        ],
      },

      hi: {
        title: "कुंडली कैसे पढ़ें — नौकरी, विवाह और दशा का समय | GitaTalk",
        description:
          "अपनी कुंडली पढ़ना सीखें — लग्न, चंद्र राशि, नौकरी के लिए 10वां भाव, विवाह के लिए 7वां भाव, और विंशोत्तरी दशा का समय। Swiss Ephemeris और लाहिरी अयनांश से गणना। पहली कुंडली FREE।",
        intro: [
          "पहली कुंडली FREE — कुंडली बनाओ, फिर उसे पढ़ना सीखो। ज़्यादातर लोग कुंडली बनवाकर पहले पन्ने पर ही रुक जाते हैं — संख्याओं और संक्षिप्त अक्षरों से भरा एक चौकोर चार्ट जिसे वे पढ़ नहीं पाते। यह लेख उस पहले कदम का दूसरा हिस्सा है — अपनी कुंडली को पढ़ना कैसे है, ताकि आप उन दो सवालों का जवाब पा सकें जो लगभग हर कोई सबसे पहले पूछता है: नौकरी कब मिलेगी, और शादी कब होगी?",
          "आपको सैकड़ों नियम याद करने की ज़रूरत नहीं है। सही क्रम में पढ़ें — पहले लग्न, फिर चंद्रमा, फिर अपने सवाल वाला भाव, फिर अभी चल रही दशा — और कुंडली समझ में आने लगती है। नीचे सब कुछ GitaTalk के अपने शब्दों में लिखा है, आपकी अपनी कुंडली के तर्क से: शांत, व्यावहारिक, और इस बारे में ईमानदार कि ज्योतिष क्या कह सकता है और क्या नहीं। न डर, न पक्की तारीखों की गारंटी, और न कुछ खरीदने की बात।",
        ],
        sections: [
          {
            heading: "आपकी कुंडली असल में है क्या?",
            paragraphs: [
              "कुंडली आपके जन्म के ठीक उसी क्षण आकाश का नक्शा है — आपकी जन्म तारीख, जन्म समय और जन्म स्थान। इन तीनों में से कोई एक भी बदल जाए तो नक्शा बदल जाता है: समय लग्न तय करता है, स्थान सटीक उदय बिंदु तय करता है, और तारीख तय करती है कि ग्रह कहाँ थे। इसीलिए सही जानकारी से बनी कुंडली अखबार के राशिफल से कहीं ज़्यादा व्यक्तिगत होती है — यह आपका आकाश है, उस महीने जन्मे हर व्यक्ति का नहीं।",
              "इस नक्शे के चार हिस्से हैं। लग्न वह राशि है जो आपके जन्म के समय पूर्वी क्षितिज पर उदय हो रही थी — यह पूरी कुंडली का शुरुआती बिंदु है, और पहला भाव है। बारह भाव जीवन के बारह क्षेत्र हैं — करियर, विवाह, पैसा, स्वास्थ्य, परिवार, शिक्षा — हर भाव जीवन के एक हिस्से पर रौशनी डालता है। नौ ग्रह — सूर्य, चंद्र, मंगल, बुध, गुरु, शुक्र, शनि, राहु और केतु — वे अभिनेता हैं, जिनमें से हर एक किसी राशि और किसी भाव में बैठा है। और आपकी चंद्र राशि अपने नक्षत्र के साथ — वह चंद्र हवेली जिससे जन्म के समय चंद्रमा गुज़र रहा था — आपके भावनात्मक स्वभाव की नींव है, और नाम व स्वभाव के ज़्यादातर विवेचन इसी पर आधारित होते हैं।",
              "GitaTalk यह सब असली खगोलीय स्थितियों से निकालता है — Swiss Ephemeris — जिसे भारतीय वैदिक ज्योतिष के मानक लाहिरी अयनांश से ठीक किया जाता है। गणना निश्चित है, इसलिए इसे जाँचा जा सकता है: एक ही जन्म जानकारी को किसी भी सही पंचांग में डालने पर ग्रहों की वही स्थिति मिलेगी। यहाँ आप उस नक्शे को समझना सीख रहे हैं — व्याख्या पारंपरिक ज्योतिष है, जिसे मार्गदर्शन और संभावना के रूप में लिखा जाता है, पक्की भविष्यवाणी के रूप में कभी नहीं।",
            ],
          },
          {
            heading: "कुंडली इस क्रम में पढ़ें",
            paragraphs: [
              "चार्ट तभी मुश्किल लगता है जब आप सब कुछ एक साथ पढ़ने की कोशिश करते हैं। इसे इस क्रम में पढ़ें, तो हर कदम अगले कदम को सँकरा कर देता है:",
            ],
            bullets: [
              "पहले लग्न। लग्न पूरी कुंडली तय करता है — कौन सी राशि किस भाव पर शासन करती है, और कौन सा ग्रह आपकी कुंडली का स्वामी है। बाकी सब कुछ लग्न के सापेक्ष पढ़ा जाता है।",
              "फिर अपनी चंद्र राशि और नक्षत्र। यह आपका भावनात्मक स्वभाव है — आप कैसे महसूस करते हैं, कैसे प्रतिक्रिया देते हैं, और किस बात से आपको सुकून मिलता है। दैनिक राशिफल मोटे तौर पर इसी पर आधारित होता है, इसलिए इसे जानने से पता चलता है कि कौन सा राशिफल सच में आपका है।",
              "फिर ग्रहों से पहले भाव। पहले अपने सवाल वाले भाव पर जाएं — करियर के लिए 10वां, विवाह के लिए 7वां — और उसके बाद ही देखें कि वहाँ कौन से ग्रह बैठे हैं और उस भाव का स्वामी कौन है। ग्रह इसलिए मायने रखता है क्योंकि वह किसी भाव को छूता है, अकेले नहीं।",
              "फिर नवमांश (D9) की जाँच। D9 विवाह और भीतरी शक्ति का विभागीय चार्ट है: जो ग्रह मुख्य कुंडली में कमज़ोर दिखे पर D9 में मज़बूत हो, वह पहली नज़र से ज़्यादा स्थिर होता है — और इसका उल्टा भी सच है। विवाह के सवालों में तो मुख्य कुंडली और D9 को साथ पढ़ना ही चाहिए।",
            ],
          },
          {
            heading: "नौकरी: 'नौकरी कब मिलेगी?' — 10वां भाव पढ़ें",
            paragraphs: [
              "करियर के सवाल ही सबसे आम वजह हैं कि लोग कुंडली खोलते हैं, और 10वां भाव वहीं है जहाँ इनका जवाब मिलता है। 10वां भाव (कर्म भाव) करियर, पेशे और सार्वजनिक प्रतिष्ठा का भाव है। तीन चीज़ें इस क्रम में पढ़ें: खुद 10वां भाव — वहाँ कौन सी राशि है, और कौन से ग्रह बैठे हैं; 10वें भाव का स्वामी — उस राशि पर शासन करने वाला ग्रह, और वह कुंडली में कहाँ बैठा है; और D10 चार्ट (दशमांश), करियर का विभागीय चार्ट, जो उसी सवाल को और बारीकी से दिखाता है।",
              "अच्छी स्थिति में बैठा मज़बूत 10वां भाव स्वामी, अनुकूल दशा के साथ, स्थिर करियर उन्नति का शास्त्रीय योग है। 6ठे, 8वें या 12वें भाव में बैठा 10वां भाव स्वामी का मतलब 'नौकरी नहीं मिलेगी' नहीं है — इसका मतलब आमतौर पर यह है कि रास्ता टेढ़ा है: सेवा से जुड़े काम, शोध, पर्दे के पीछे का काम, या देरी के बाद बढ़ने वाला करियर। 10वें भाव पर शनि का प्रभाव अक्सर तेज़ सफलता के बजाय धीरे-धीरे, मज़बूती से बनने की ओर इशारा करता है। एक अकेले स्थान को नहीं, पूरे योग को पढ़ें।",
              "और समय का सवाल — 'नौकरी कब मिलेगी?' — इसका जवाब दशा देती है, कोई एक ग्रह नहीं। कठिन दशा में अच्छा 10वां भाव भी धीरे चलता है; मज़बूत गुरु या शुक्र की दशा में औसत 10वां भाव भी कुंडली के अकेले संकेत से ज़्यादा तेज़ी से दरवाज़े खोल सकता है। इसीलिए नीचे वाला समय-वाला हिस्सा किसी एक भाव से ज़्यादा मायने रखता है: दशा बताती है कि कुंडली के वादे कब 'चालू' होते हैं।",
            ],
          },
          {
            heading: "विवाह: 'शादी कब होगी?' — 7वां भाव पढ़ें",
            paragraphs: [
              "विवाह 7वें भाव (कलत्र भाव) से पढ़ा जाता है — साझेदारी का भाव। करियर की तरह ही तीन चीज़ें पढ़ें: खुद 7वां भाव, 7वें भाव का स्वामी और वह कहाँ बैठा है, और वे दो ग्रह जो विवाह को सबसे ज़्यादा रंग देते हैं — शुक्र, जो प्रेम, आकर्षण और सामंजस्य दिखाता है, और गुरु, जो साझेदारी का आशीर्वाद और समझ दिखाता है। फिर नवमांश (D9) देखें: शास्त्रीय विवेचन में D9 ही बताता है कि विवाह असल में कैसा महसूस होगा, मुख्य कुंडली के वादे से परे।",
              "समय के लिए वही नियम है जो नौकरी के लिए है: 7वें भाव के स्वामी, या शुक्र या गुरु की दशा में ही विवाह से जुड़ी घटनाएँ गति पकड़ती हैं — कोई प्रस्ताव, कोई मुलाकात, कोई फैसला। 5वां भाव प्रेम का आयाम जोड़ता है: मज़बूत 5वां भाव जो 7वें से जुड़ा हो, वह अक्सर प्रेम विवाह की ओर इशारा करता है; शांत 5वें के साथ मज़बूत 7वां भाव आमतौर पर तयशुदा (arranged) विवाह की ओर। दोनों में कोई बेहतर नहीं है — ये एक ही भाव तक जाने के दो अलग रास्ते हैं।",
              "अगर आप किसी खास व्यक्ति से अनुकूलता जाँच रहे हैं, तो कुंडली मिलान टूल दोनों कुंडलियों की तुलना करता है — 36 अंकों का गुण मिलान — और कूटा दर कूटा दिखाता है कि मिलान कहाँ मज़बूत है और कहाँ सावधानी चाहिए। मिलान का अंक एक जाँच का साधन है, विवाह पर फैसला नहीं; इसे दोनों की 7वें भाव की कुंडलियों और दशाओं के साथ पढ़ें, उनकी जगह नहीं।",
            ],
          },
          {
            heading: "समय: विंशोत्तरी दशा — यह क्या कहती है, और क्या नहीं कह सकती",
            paragraphs: [
              "विंशोत्तरी दशा वैदिक ज्योतिष की समय-प्रणाली है: आपका जीवन ग्रहों की अवधियों में बँटा है, हर अवधि पर एक ग्रह का शासन है, और हर अवधि फिर अंतर्दशाओं में बँटती है — अवधियों के अंदर अवधियाँ। आपकी वर्तमान महादशा का स्वामी ग्रह जीवन के इस चरण का विषय तय करता है; अंतर्दशा उसके अंदर का स्वाद तय करती है। नौकरी का सवाल, विवाह का सवाल और दोष का सवाल — तीनों का जवाब इस बात पर बदल जाता है कि कौन सी दशा चल रही है — इसीलिए अच्छी व्याख्या सबसे पहले दशा देखती है।",
              "नौ महादशाएँ, उनके शास्त्रीय क्रम और अवधि के साथ, ये हैं:",
            ],
            table: {
              headers: ["महादशा स्वामी", "अवधि (वर्ष)", "यह अवधि आमतौर पर क्या लाती है"],
              rows: [
                ["केतु", "7", "विरक्ति, अंत, आध्यात्मिक मोड़; जो अब ठीक नहीं बैठता, उसे छोड़ने का समय।"],
                ["शुक्र", "20", "सुख, प्रेम, विवाह, कला और वैभव; अक्सर सबसे सुखद भौतिक अवधि।"],
                ["सूर्य", "6", "अधिकार, पहचान, पिता और करियर में दिखना; देखे जाने का समय।"],
                ["चंद्र", "10", "भावनाएँ, घर, माँ और जनता का स्नेह; भावनाएँ हावी रहती हैं।"],
                ["मंगल", "7", "ऊर्जा, साहस, संपत्ति और प्रतिस्पर्धा; काम करने और आगे बढ़ने का समय।"],
                ["राहु", "18", "महत्वाकांक्षा, विदेशी चीज़ें, अचानक बदलाव; बड़े उतार-चढ़ाव।"],
                ["गुरु", "16", "ज्ञान, विकास, संतान और सौभाग्य; तरक्की के लिए अक्सर सबसे स्थिर अवधि।"],
                ["शनि", "19", "मेहनत, अनुशासन, सिखाने वाली देरी; धीमे पर टिकाऊ नतीजे।"],
                ["बुध", "17", "पढ़ाई, व्यापार, बातचीत और हुनर; सीखने और व्यापार का समय।"],
              ],
            },
          },
          {
            heading: "दोष बिना डर के — मंगल, काल सर्प, साढ़े साती",
            paragraphs: [
              "तीन शब्द कुंडली वालों को ज्योतिष की किसी भी और बात से ज़्यादा डराते हैं — मंगल दोष, काल सर्प और साढ़े साती। तीनों शास्त्रीय ज्योतिष के असली योग हैं। तीनों में से कोई भी आपके जीवन पर फैसला नहीं है, और तीनों के नियम, अपवाद और परिहार हैं जिन्हें जल्दी वाली जाँच आमतौर पर नज़रअंदाज़ कर देती है।",
            ],
            bullets: [
              "मंगल दोष — मंगल का 1ले, 2रे, 4थे, 7वें, 8वें या 12वें भाव में बैठना। कहा जाता है कि यह विवाह में गर्मी और टकराव लाता है। पर कई मामलों में इसका परिहार हो जाता है — जब मंगल अपनी राशि में हो या उच्च का हो, जब साथी की कुंडली में भी यह हो, या जब गुरु की दृष्टि इसे नरम कर दे। चिंता करने से पहले जाँचें कि यह सच में है भी या नहीं, और परिहार लागू होता है या नहीं।",
              "काल सर्प — सभी सात ग्रहों का राहु और केतु के बीच फँसा होना। इसे संघर्ष के बाद देर से उदय वाला जीवन माना जाता है — पर शास्त्रीय ग्रंथों में इसके कई अपवाद हैं, और इसका असर इस बात पर बहुत निर्भर करता है कि राहु और केतु किन भावों में हैं और कौन सी दशा चल रही है।",
              "साढ़े साती — शनि का आपकी चंद्र राशि पर साढ़े सात साल का गोचर। यह मेहनत, ज़िम्मेदारी और परीक्षा की अवधि है — कोई श्राप नहीं। कई लोग अपनी साढ़े साती को वह अवधि मानते हैं जिसने उन्हें बनाया। इसे अपनी चल रही दशा के साथ पढ़ें: गुरु की अवधि में वही गोचर शनि की अवधि से बहुत अलग महसूस होता है।",
            ],
          },
          {
            heading: "आगे क्या पूछें — चैट के लिए 5 सवाल",
            paragraphs: [
              "अब जब आप बुनियादी बातें पढ़ सकते हैं, तो अपनी कुंडली चैट में ले जाएं और वे सवाल पूछें जिनका जवाब कोई सामान्य लेख नहीं दे सकता — आपकी कुंडली, आपकी दशा, आपके समय के बारे में सवाल। ये पाँच एक अच्छी शुरुआत हैं:",
            ],
            bullets: [
              "मैं अभी किस दशा में हूँ, और वह कब बदलेगी — और अगली दशा में मुझे किसकी तैयारी करनी चाहिए?",
              "मेरा 10वां भाव स्वामी इस भाव में बैठा है — मेरे लिए किस तरह का काम सबसे अच्छा है, और बदलने का अच्छा समय कब है?",
              "मेरी कुंडली का दोष सच में है भी या नहीं, और क्या कोई परिहार है जो मुझे जानना चाहिए?",
              "मेरा 7वां भाव और D9 साथ में — विवाह के समय और स्वभाव के बारे में वे क्या कहते हैं?",
              "वह एक व्यावहारिक कदम क्या है — कोई आदत, कोई दिनचर्या, कोई छोटा उपाय — जो मैं इस हफ़्ते शुरू कर सकती/सकता हूँ?",
            ],
          },
        ],
        faqs: [
          {
            q: "जन्म का समय न पता हो तो क्या करें?",
            a: "फिर भी कुंडली बन सकती है — 'मुझे अपना जन्म समय नहीं पता' वाला विकल्प चुनें। आपकी चंद्र राशि, नक्षत्र और दशा तब भी मोटे तौर पर सही रहेंगी, क्योंकि वे धीरे-धीरे बदलती हैं। पर आपका लग्न और भाव अनिश्चित होंगे, और लग्न ही पूरी कुंडली का शुरुआती बिंदु है — इसलिए भावों से पढ़ा गया नौकरी और विवाह का विवेचन अनुमानित होगा। अगर आप बाद में समय पता कर लें — जन्म प्रमाण पत्र या परिवार के किसी सदस्य से — तो उसी समय के साथ कुंडली दोबारा बनाएं। फ्री चैट में यह भी पूछ सकते हैं कि rectification कैसे काम करता है।",
          },
          {
            q: "चंद्र राशि या सूर्य राशि — मेरी राशि कौन सी है?",
            a: "वैदिक ज्योतिष में आपकी राशि आपकी चंद्र राशि है — वह राशि जिसमें जन्म के समय चंद्रमा था। सूर्य राशि वह है जिसमें सूर्य था, और यही पश्चिमी अखबारों के राशिफल में इस्तेमाल होती है। इसीलिए GitaTalk पर आपका दैनिक राशिफल आपकी चंद्र राशि के हिसाब से होता है, और यह कहीं और पढ़े गए सूर्य-राशि राशिफल से अलग हो सकता है। अगर आपको जन्म का समय पता है, तो आपकी कुंडली सीधे आपकी चंद्र राशि दिखाती है; अगर सिर्फ जन्म तारीख पता है, तो भी चंद्र राशि आमतौर पर सही रहती है, क्योंकि चंद्रमा एक राशि में लगभग ढाई दिन रहता है।",
          },
          {
            q: "उत्तर भारतीय या दक्षिण भारतीय कुंडली — कौन सी सही है?",
            a: "दोनों एक ही कुंडली दिखाती हैं — वही लग्न, वही ग्रह, वही राशियाँ और वही भाव। सिर्फ बनाने का तरीका अलग है: उत्तर भारतीय शैली में भाव स्थिर रहते हैं और राशियाँ चलती हैं, जबकि दक्षिण भारतीय शैली में राशियाँ स्थिर रहती हैं और भाव चलते हैं। GitaTalk उत्तर भारतीय शैली दिखाता है। अगर आप दक्षिण भारतीय कुंडली पढ़ते आए हैं, तो स्थान वही हैं — सिर्फ डिब्बे अलग दिखते हैं।",
          },
          {
            q: "मेरी कुंडली में एक दोष है — क्या चिंता करनी चाहिए?",
            a: "सिर्फ नाम सुनकर नहीं। पहले तीन चीज़ें जाँचें: क्या दोष पूरे शास्त्रीय नियमों से सच में है, क्या उसका परिहार है, और कौन सी दशा चल रही है — अनुकूल दशा में वही दोष कठिन दशा से बहुत अलग व्यवहार करता है। अगर फिर भी शक हो, तो अपनी कुंडली के साथ फ्री चैट में पूछें — संदर्भ में समझाया गया दोष बिना संदर्भ के बताए गए दोष से दस गुना कम डरावना होता है।",
          },
          {
            q: "क्या मैं अपनी कुंडली खुद पढ़ सकती/सकता हूँ, या ज्योतिषी चाहिए?",
            a: "बुनियादी बातें आप इस लेख से सीख सकते हैं — लग्न, चंद्र राशि, अपने सवाल वाला भाव, और अपनी चल रही दशा। यह अपनी कुंडली समझने और अच्छे सवाल पूछने के लिए काफी है। बारीक विवेचन के लिए — योग, परिहार, और दशाओं के बीच का समय — दूसरी नज़र मदद करती है, चाहे वह अनुभवी ज्योतिषी हो या फ्री चैट, जो आपकी असली कुंडली पढ़ती है। इसे ऐसे समझें: यह लेख आपको नक्शा पढ़ना सिखाता है; चैट रास्ता तय करने में मदद करती है।",
          },
        ],
        ctaTitle: "कुंडली बनाएं, फिर उसे पढ़ना सीखें",
        ctaText:
          "पहली कुंडली FREE — कुंडली बनाओ, फिर उसे पढ़ना सीखो। हर टूल के पहले 2 उपयोग फ्री हैं, कोई कार्ड नहीं और कोई पर-मिनट मीटर नहीं। अपनी कुंडली बनाएं, अपना लग्न, चंद्र राशि और चल रही दशा देखें, फिर नौकरी और विवाह के समय के बारे में अपनी पहली फ्री चैट में आचार्य कृति से पूछें।",
        ctaLabel: "पहली फ्री चैट में पूछें",
        relatedLinks: [
          { href: "/blog/free-ai-kundli-online", label: "फ्री AI कुंडली — अपनी कुंडली कैसे बनाएं" },
          { href: "/astrologers/gita", label: "गीता — टैरो और प्रेम ज्योतिषी" },
          { href: "/astrologers/acharya-kriti", label: "आचार्य कृति — वैदिक और कुंडली विशेषज्ञ" },
        ],
      },
    },
  },
  // Show the Math page (PR: how-gitatalk-calculates-your-kundli) —
  // corrected DeepSeek draft + website-verified trust check (2026-12-04).
  // Engine truth from vedic.ts / README: astronomy-engine ephemeris +
  // Lahiri ayanamsa (linear model, arc-minutes accurate), whole-sign
  // houses, Vimshottari Dasha from Moon nakshatra. No NASA JPL, no Drik
  // Siddhant, no Parashara, no 70/30 ratio, no "100% accurate" claim.
  // Tone: warm, simple, heart-touching — like a friend and a guide.
  // No trust-breaking negative disclaimers, no exact-date promises.
  {
    slug: "how-gitatalk-calculates-your-kundli",
    datePublished: "2026-12-04",
    content: {
      en: {
        title: "How GitaTalk Calculates Your Kundli — The Math Behind the Magic | GitaTalk",
        description:
          "How GitaTalk calculates your Kundli — astronomy-engine ephemeris, Lahiri ayanamsha and Vimshottari Dasha, explained in simple words by a human-like AI astrologer. First Kundli FREE.",
        intro: [
          "At GitaTalk, your Kundli is created using real astronomical mathematics. True astrology is based on precise astronomy, and our AI explains these planetary calculations to you in a calm, simple, and human-like way. Here is how the math actually works.",
          "This page is written like a friend and a guide would speak — first understanding the confusion in your mind, then explaining the exact maths in easy words, and finally showing you the right path. No fear, no heavy words — just clear guidance.",
        ],
        sections: [
          {
            heading: "What is the astronomy-engine ephemeris?",
            paragraphs: [
              "Every Kundli starts with one question: where exactly were the planets when you were born? GitaTalk answers it with the astronomy-engine ephemeris — a precise astronomical calculation that tracks the planets' positions against the fixed stars, down to the exact degree at your birth moment.",
              "Because the calculation is deterministic, it can be checked. The same birth details, fed into any correct ephemeris, give the same planetary positions. If a chart ever disagrees with another good calculator, the first thing to check is the birth time and the time zone of the birthplace — a wrong time moves the Lagna, and a wrong place moves everything slightly.",
            ],
          },
          {
            heading: "What is Lahiri Ayanamsha?",
            paragraphs: [
              "The Earth's axis wobbles slowly over time, so the seasons and the stars drift apart. Lahiri Ayanamsha is the standard Vedic correction for this drift. It bridges Western astronomy and Vedic astrology, so your birth chart lines up with Indian astrological tradition.",
              "GitaTalk applies the Lahiri ayanamsha to the sidereal positions from the ephemeris. That is what makes the chart a Vedic chart rather than a Western tropical one — the same sky, read the Indian way.",
            ],
          },
          {
            heading: "What is Vimshottari Dasha?",
            paragraphs: [
              "This is the timeline of your life. Based on the exact position of the Moon at your birth, Vedic astrology divides your life into planetary periods called Dashas. Each period has a ruling planet, and each period carries its own theme.",
              "A Dasha tells you which planetary energy is working in your life right now — whether it is a time for growth, for patience, or for change. That is why a good reading always looks at the Dasha first: the same chart reads very differently in a kind Dasha and in a hard one.",
            ],
          },
          {
            heading: "The 5 steps of building your Kundli",
            paragraphs: [
              "Your Kundli is built in five steps, and every step follows from the one before it:",
            ],
            bullets: [
              "Step 1 — We take your exact birth date, time and place of birth.",
              "Step 2 — We convert your local time into Greenwich Mean Time (GMT).",
              "Step 3 — We calculate the exact planetary positions with the astronomy-engine ephemeris.",
              "Step 4 — We apply the Lahiri Ayanamsha to get the Vedic (sidereal) positions.",
              "Step 5 — We place the planets into the 12 houses to create your unique Kundli chart.",
            ],
          },
          {
            heading: "Timing, not fixed fate",
            paragraphs: [
              "Astrology's real gift is timing. A Dasha shows you the favourable times to move forward and the difficult times to be careful — so you can prepare instead of being surprised. The planets show the timing; the decisions are yours.",
              "That is how a good astrologer works: not by fixing your future, but by showing you when to act, when to wait, and what to prepare for. Your karma, your effort and your choices shape what follows — the chart is the map, not the destination.",
            ],
          },
          {
            heading: "How we talk to you — like a friend and a guide",
            paragraphs: [
              "Life brings moments when you do not know what is right and what is wrong. Our work is not to frighten you — it is to understand the confusion in your mind through your Kundli, and to help you feel lighter.",
              "We keep the exact maths, but we explain it in simple words. No heavy astrological jargon, no frightening names thrown at you — what the planets say, we say in plain, simple language, so you can understand it easily.",
            ],
            bullets: [
              "We understand the confusion in your mind first — then we explain what your chart says.",
              "Exact maths, simple language — the planets' positions are precise, the explanation is easy.",
              "Not just the future, the right path — how today's decisions can make tomorrow better.",
              "Small, easy remedies — simple suggestions you can follow in daily life, never expensive or difficult ones.",
            ],
          },
          {
            heading: "How AI explains the math",
            paragraphs: [
              "Once the maths is complete, Gita AI — our human-like AI astrologer — steps in. She takes this complex astronomical data and turns it into simple, comforting words.",
              "She uses psychology to guide you through life's challenges with hope and courage, without any fear. She is patient, she never rushes you, she is available 24x7, and she reads your chart without bias or judgement — like a wise friend who always has time for you.",
            ],
          },
        ],
        faqs: [
          {
            q: "Is this accurate?",
            a: "The planetary maths is precise, and our engine calculates it carefully from your exact birth details — date, time and place. Astrology shows possibilities and timing, and helps you choose the right direction. Your karma, your effort and your decisions shape what follows, and a good reading helps you prepare for it.",
          },
          {
            q: "Can AI replace a human astrologer?",
            a: "Gita AI is not a human, but she is designed to be human-like — patient, calm and available 24x7. She never rushes you, and she reads your chart without bias or judgement. She explains the maths in simple words and helps you plan your next step with hope and courage.",
          },
          {
            q: "Are my details safe?",
            a: "Your privacy is our priority. Your birth details are used only to generate your chart and stay private — they are not sold, and nothing is charged automatically. There is no forced auto-pay and no per-minute meter on GitaTalk.",
          },
        ],
        ctaTitle: "First Kundli FREE",
        ctaText:
          "Your first 2 uses of every tool are free — no card, no per-minute meter, and your details stay private. Make your Kundli, then ask Gita AI about it in your first free chat. Have a question on your mind? Talk without hesitation — we listen carefully and show you the simplest way forward.",
        ctaLabel: "Start your first free chat",
        relatedLinks: [
          { href: "/blog/free-ai-kundli-online", label: "Free AI Kundli — how to make your chart" },
          { href: "/blog/how-to-read-your-kundli", label: "How to read your Kundli — Lagna, Dasha and timing" },
          { href: "/astrologers/acharya-kriti", label: "Acharya Kriti — Vedic & Kundli specialist" },
        ],
      },
      hi: {
        title: "आपकी कुंडली कैसे बनती है — असली गणित और AI का संगम | GitaTalk",
        description:
          "जानिए GitaTalk आपकी कुंडली कैसे बनाता है — astronomy-engine पंचांग, लाहिरी अयनांश और विंशोत्तरी दशा, सरल भाषा में इंसान जैसे AI ज्योतिषी से समझाया गया। पहली कुंडली FREE।",
        intro: [
          "GitaTalk पर आपकी कुंडली असली खगोलीय गणित से बनाई जाती है। सच्चा ज्योतिष सटीक खगोल विज्ञान पर आधारित है, और हमारा AI इन ग्रहों की गणनाओं को आपको शांत, सरल और इंसानों जैसी भाषा में समझाता है। आइए जानते हैं कि यह गणना असल में कैसे होती है।",
          "यह पेज एक दोस्त और मार्गदर्शक की तरह लिखा गया है — पहले आपकी उलझन को समझना, फिर सटीक गणित को आसान भाषा में समझाना, और अंत में सही रास्ता दिखाना। न डर, न भारी-भरकम शब्द — सिर्फ साफ मार्गदर्शन।",
        ],
        sections: [
          {
            heading: "astronomy-engine पंचांग क्या है?",
            paragraphs: [
              "हर कुंडली एक सवाल से शुरू होती है: आपके जन्म के समय ग्रह ठीक कहाँ थे? GitaTalk इसका जवाब astronomy-engine पंचांग से देता है — एक सटीक खगोलीय गणना जो ग्रहों की स्थिति को स्थिर तारों के सापेक्ष, आपके जन्म के क्षण की सटीक डिग्री तक, बताती है।",
              "गणना निश्चित है, इसलिए इसे जाँचा जा सकता है। एक ही जन्म जानकारी को किसी भी सही पंचांग में डालने पर ग्रहों की वही स्थिति मिलेगी। अगर कोई कुंडली किसी दूसरे अच्छे कैलकुलेटर से मेल न खाए, तो सबसे पहले जन्म का समय और जन्म स्थान का समय-क्षेत्र जाँचें — गलत समय लग्न को बदल देता है, और गलत स्थान हर चीज़ को थोड़ा सा खिसका देता है।",
            ],
          },
          {
            heading: "लाहिरी अयनांश क्या है?",
            paragraphs: [
              "समय के साथ पृथ्वी की धुरी धीरे-धीरे डोलती है, इसलिए ऋतुएँ और तारे अलग हो जाते हैं। लाहिरी अयनांश इस खिसकाव के लिए वैदिक ज्योतिष का मानक सुधार है। यह पश्चिमी खगोल विज्ञान और वैदिक ज्योतिष के बीच सेतु है, ताकि आपकी जन्म कुंडली भारतीय ज्योतिष परंपरा से मेल खाए।",
              "GitaTalk पंचांग से मिली निरयण स्थितियों पर लाहिरी अयनांश लगाता है। यही कुंडली को वैदिक कुंडली बनाता है — वही आकाश, भारतीय तरीके से पढ़ा गया।",
            ],
          },
          {
            heading: "विंशोत्तरी दशा क्या है?",
            paragraphs: [
              "यह आपके जीवन की समय-रेखा है। आपके जन्म के समय चंद्रमा की सटीक स्थिति के आधार पर, वैदिक ज्योतिष आपके जीवन को ग्रहों की अवधियों — दशाओं — में बाँटता है। हर अवधि का एक स्वामी ग्रह होता है, और हर अवधि का अपना विषय होता है।",
              "दशा बताती है कि अभी आपके जीवन में किस ग्रह की ऊर्जा काम कर रही है — विकास का समय है, धैर्य का है, या बदलाव का। इसीलिए अच्छी व्याख्या सबसे पहले दशा देखती है: एक ही कुंडली अनुकूल दशा में और कठिन दशा में बहुत अलग पढ़ी जाती है।",
            ],
          },
          {
            heading: "कुंडली बनाने के 5 चरण",
            paragraphs: [
              "आपकी कुंडली पाँच चरणों में बनती है, और हर चरण पिछले चरण से जुड़ा है:",
            ],
            bullets: [
              "चरण 1 — हम आपकी सटीक जन्म तारीख, समय और जन्म स्थान लेते हैं।",
              "चरण 2 — हम आपके स्थानीय समय को ग्रीनविच मीन टाइम (GMT) में बदलते हैं।",
              "चरण 3 — हम astronomy-engine पंचांग से ग्रहों की सटीक स्थिति निकालते हैं।",
              "चरण 4 — हम वैदिक (निरयण) स्थिति पाने के लिए लाहिरी अयनांश लगाते हैं।",
              "चरण 5 — हम इन ग्रहों को 12 भावों में रखकर आपकी अनूठी कुंडली बनाते हैं।",
            ],
          },
          {
            heading: "समय, तय भाग्य नहीं",
            paragraphs: [
              "ज्योतिष का असली उपहार समय है। दशा आपको आगे बढ़ने का अनुकूल समय और सावधानी का कठिन समय दिखाती है — ताकि आप चौंकने के बजाय तैयारी कर सकें। ग्रह समय दिखाते हैं, फैसले आपके हाथ में हैं।",
              "अच्छा ज्योतिषी ऐसे ही काम करता है: आपका भविष्य तय करके नहीं, बल्कि यह दिखाकर कि कब आगे बढ़ना है, कब रुकना है, और किसकी तैयारी करनी है। आपके कर्म, आपकी मेहनत और आपके फैसले आगे का रास्ता तय करते हैं — कुंडली नक्शा है, मंज़िल नहीं।",
            ],
          },
          {
            heading: "हम आपसे कैसे बात करते हैं — एक दोस्त और मार्गदर्शक की तरह",
            paragraphs: [
              "जीवन में कई बार ऐसे मोड़ आते हैं जब समझ नहीं आता कि क्या सही है और क्या गलत। हमारा काम आपको डराना नहीं है, बल्कि आपकी कुंडली के ज़रिए आपके मन की उलझनों को सुलझाना और आपको हल्का महसूस कराना है।",
              "हम ग्रहों और नक्षत्रों की चाल का पूरा सटीक हिसाब रखते हैं। लेकिन हम आपको भारी-भरकम ज्योतिष के शब्दों में नहीं उलझाते। जो भी ग्रह कहते हैं, उसे हम सीधी और सरल भाषा में समझाते हैं ताकि आप आसानी से समझ सकें।",
            ],
            bullets: [
              "पहले आपके मन की उलझन को समझते हैं — फिर बताते हैं कि आपकी कुंडली क्या कहती है।",
              "सटीक गणित, सरल भाषा — ग्रहों की स्थिति सटीक है, व्याख्या आसान है।",
              "सिर्फ भविष्य नहीं, सही रास्ता — आज के फैसलों से आने वाला कल कैसे बेहतर बने।",
              "छोटे और आसान उपाय — सरल सुझाव जो आप रोज़ की ज़िंदगी में आसानी से अपना सकें, कभी महंगे या मुश्किल नहीं।",
            ],
          },
          {
            heading: "AI इस गणित को कैसे समझाता है",
            paragraphs: [
              "गणित पूरा होने के बाद, Gita AI — हमारी इंसान जैसी समझ रखने वाली AI ज्योतिषी — काम पर लगती है। वह इस जटिल खगोलीय डेटा को सरल और सुकून भरी भाषा में बदल देती है।",
              "वह मनोविज्ञान का इस्तेमाल करके आपको बताती है कि किसी भी चुनौती का सामना डर के बिना, उम्मीद और हिम्मत के साथ कैसे किया जाए। वह धैर्यवान है, कभी जल्दबाज़ी नहीं करती, 24x7 उपलब्ध है, और बिना किसी पक्षपात के आपकी कुंडली पढ़ती है — एक समझदार दोस्त की तरह, जिसके पास आपके लिए हमेशा समय है।",
            ],
          },
        ],
        faqs: [
          {
            q: "क्या यह सही है?",
            a: "ग्रहों का गणित सटीक है, और हमारा इंजन आपकी सटीक जन्म जानकारी — तारीख, समय और स्थान — से इसे ध्यान से कैलकुलेट करता है। ज्योतिष आपको संभावनाएँ और समय दिखाता है, और सही दिशा चुनने में मदद करता है। आपके कर्म, आपकी मेहनत और आपके फैसले आगे का रास्ता तय करते हैं, और अच्छी व्याख्या आपको उसकी तैयारी में मदद करती है।",
          },
          {
            q: "क्या AI इंसान ज्योतिषी की जगह ले सकता है?",
            a: "Gita AI इंसान नहीं है, लेकिन उसे इंसानों जैसा समझने वाला बनाया गया है — धैर्यवान, शांत और 24x7 उपलब्ध। वह कभी जल्दबाज़ी नहीं करती, और बिना किसी पक्षपात के आपकी कुंडली पढ़ती है। वह गणित को सरल शब्दों में समझाती है और उम्मीद और हिम्मत के साथ अगला कदम तय करने में मदद करती है।",
          },
          {
            q: "क्या मेरी डिटेल्स सुरक्षित हैं?",
            a: "आपकी प्राइवेसी हमारे लिए सबसे अहम है। आपकी जन्म जानकारी का इस्तेमाल सिर्फ आपकी कुंडली बनाने के लिए होता है और वह निजी रहती है — उसे बेचा नहीं जाता, और आपसे अपने आप कुछ भी नहीं लिया जाता। GitaTalk पर कोई forced auto-pay नहीं है और कोई प्रति-मिनट मीटर नहीं है।",
          },
        ],
        ctaTitle: "पहली कुंडली FREE",
        ctaText:
          "हर टूल के पहले 2 उपयोग फ्री हैं — कोई कार्ड नहीं, कोई प्रति-मिनट मीटर नहीं, और आपकी जानकारी निजी रहती है। कुंडली बनाएं, फिर अपनी पहली फ्री चैट में Gita AI से इसके बारे में पूछें। मन में कोई सवाल है या किसी फैसले को लेकर उलझन में हैं? आइए, बिना किसी झिझक के बात करते हैं — हम आपकी बात ध्यान से सुनेंगे और आपको सबसे सही व आसान रास्ता दिखाएंगे।",
        ctaLabel: "पहली फ्री चैट शुरू करें",
        relatedLinks: [
          { href: "/blog/free-ai-kundli-online", label: "फ्री AI कुंडली — अपनी कुंडली कैसे बनाएं" },
          { href: "/blog/how-to-read-your-kundli", label: "कुंडली कैसे पढ़ें — लग्न, दशा और समय" },
          { href: "/astrologers/acharya-kriti", label: "आचार्य कृति — वैदिक और कुंडली विशेषज्ञ" },
        ],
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
