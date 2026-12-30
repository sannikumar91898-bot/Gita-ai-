// lib/rashifal-periods.ts — Weekly / Monthly / Love / Finance Rashifal (Issue #7).
// Daily ke alawa users ye chaaro khojte hain, par site par sirf Daily tha.
// Har period x har rashi ka content GitaTalk ka apna hai (en + hi me poora;
// baaki 8 locale me naam + facts usi bhasha me, guidance English fallback —
// daily pages wala pattern). Tone: calm/hopeful — koi darr, dosh panic,
// exact-date promise, negative disclaimer ya fixed price nahi. Har period
// ki ek hi clean FREE line hoti hai (index page par).
// Content static per-sign hai (roz nahi badalta) — weekly/monthly page par
// us hafte/mahine ki date-range label dikhti hai, taaki page fresh lage.

// ZodiacSign (lib/seo-index-data.ts) se sirf slug + hindiName chahiye —
// @/ alias standalone tsc test compile me resolve nahi hota, isliye
// structural type yahan define hai (poora ZodiacSign bhi chalta hai).
export type PeriodSign = { slug: string; hindiName: string };

export type RashifalPeriod = "weekly" | "monthly" | "love" | "finance";

export const RASHIFAL_PERIODS: RashifalPeriod[] = ["weekly", "monthly", "love", "finance"];

export type PeriodContent = {
  /** Ek line — is period ka khaas focus, is rashi ke liye. */
  focus: string;
  /** 2 vakya — shaant, hopeful margdarshan. */
  guidance: string;
  /** 1 vakya — aasan, shaant upay. */
  remedy: string;
};

type PeriodContentLang = { en: PeriodContent; hi: PeriodContent };

export const PERIOD_NAMES: Record<RashifalPeriod, { en: string; hi: string }> = {
  weekly: { en: "Weekly Horoscope", hi: "साप्ताहिक राशिफल" },
  monthly: { en: "Monthly Horoscope", hi: "मासिक राशिफल" },
  love: { en: "Love Horoscope", hi: "प्रेम राशिफल" },
  finance: { en: "Finance Horoscope", hi: "आर्थिक राशिफल" },
};

/** Index page ki ek clean FREE line — har period, en + hi. */
export const PERIOD_FREE_LINE: Record<RashifalPeriod, { en: string; hi: string }> = {
  weekly: {
    en: "Weekly rashifal is completely FREE — pick your sign and read this week's guidance.",
    hi: "साप्ताहिक राशिफल बिल्कुल FREE है — अपनी राशि चुनें और इस हफ्ते का मार्गदर्शन पढ़ें।",
  },
  monthly: {
    en: "Monthly rashifal is completely FREE — pick your sign and read this month's guidance.",
    hi: "मासिक राशिफल बिल्कुल FREE है — अपनी राशि चुनें और इस महीने का मार्गदर्शन पढ़ें।",
  },
  love: {
    en: "Love rashifal is completely FREE — pick your sign and read guidance for your relationships.",
    hi: "प्रेम राशिफल बिल्कुल FREE है — अपनी राशि चुनें और अपने रिश्तों का मार्गदर्शन पढ़ें।",
  },
  finance: {
    en: "Finance rashifal is completely FREE — pick your sign and read guidance for money and work.",
    hi: "आर्थिक राशिफल बिल्कुल FREE है — अपनी राशि चुनें और पैसे व काम का मार्गदर्शन पढ़ें।",
  },
};

export const RASHIFAL_PERIOD_CONTENT: Record<RashifalPeriod, Record<string, PeriodContentLang>> = {
  weekly: {
    aries: {
      en: {
        focus: "One clear start beats three half-starts.",
        guidance:
          "This week suits a single, visible goal. Pick the one task you can finish by the weekend and give it your first hour each day. If a conversation feels rushed, say it once, calmly, and let the other person answer.",
        remedy: "Start the day with a short walk and a glass of water before touching your phone.",
      },
      hi: {
        focus: "एक साफ शुरुआत, तीन आधी शुरुआतों से बेहतर है।",
        guidance:
          "इस हफ्ते एक ही साफ, दिखने वाला लक्ष्य रखें। जो काम हफ्ते के अंत तक पूरा हो सके, उसे चुनें और हर दिन का पहला घंटा उसे दें। अगर कोई बातचीत जल्दबाज़ी में लगे, तो एक बार शांति से कहें और दूसरे को जवाब देने दें।",
        remedy: "दिन की शुरुआत फोन छूने से पहले छोटी सैर और एक गिलास पानी से करें।",
      },
    },
    taurus: {
      en: {
        focus: "Slow, steady progress is still progress.",
        guidance:
          "This week rewards patience. A small money habit — writing down one expense a day — brings more calm than a big plan. Keep one evening free for rest; your work lasts longer when you do.",
        remedy: "Eat one meal slowly, without a screen, and notice how much calmer the evening feels.",
      },
      hi: {
        focus: "धीमी, स्थिर प्रगति भी प्रगति है।",
        guidance:
          "इस हफ्ते धैर्य का फल मिलेगा। एक छोटी पैसे की आदत — रोज़ एक खर्च लिख लेना — बड़े प्लान से ज़्यादा शांति देती है। एक शाम आराम के लिए खाली रखें; आराम से आपका काम ज़्यादा टिकता है।",
        remedy: "एक बार का खाना धीरे-धीरे, बिना स्क्रीन के खाएँ, और देखें शाम कितनी शांत लगती है।",
      },
    },
    gemini: {
      en: {
        focus: "One honest conversation clears the week.",
        guidance:
          "Your words carry weight this week. Choose one pending talk and keep it short and kind. Writing down your three priorities each morning stops the day from scattering.",
        remedy: "Write three lines in a notebook every morning — what matters today, and nothing else.",
      },
      hi: {
        focus: "एक ईमानदार बातचीत पूरा हफ्ता साफ कर देती है।",
        guidance:
          "इस हफ्ते आपके शब्दों का वज़न है। एक रुकी हुई बातचीत चुनें और उसे छोटा व दयालु रखें। हर सुबह अपनी तीन प्राथमिकताएँ लिख लेने से दिन बिखरता नहीं है।",
        remedy: "हर सुबह नोटबुक में तीन लाइनें लिखें — आज क्या ज़रूरी है, और कुछ नहीं।",
      },
    },
    cancer: {
      en: {
        focus: "Home rhythm first, everything else follows.",
        guidance:
          "This week, a small home routine steadies you. Cook one simple meal, keep one evening for family, and say one thing you appreciate out loud. If a message feels cold, ask gently before assuming the worst.",
        remedy: "Keep one hour before bed screen-free, with warm food and an early night.",
      },
      hi: {
        focus: "पहले घर की लय, बाकी सब उसके बाद।",
        guidance:
          "इस हफ्ते घर की एक छोटी दिनचर्या आपको स्थिर रखेगी। एक साधारण खाना बनाएँ, एक शाम परिवार के लिए रखें, और एक बात ज़ोर से कहें जिसकी आप कद्र करते हैं। अगर कोई संदेश ठंडा लगे, तो सबसे बुरा मानने से पहले धीरे से पूछ लें।",
        remedy: "सोने से एक घंटा पहले स्क्रीन बंद रखें, हल्का गरम खाना खाएँ और जल्दी सोएँ।",
      },
    },
    leo: {
      en: {
        focus: "Lead one small thing, and let it shine.",
        guidance:
          "This week, people notice quiet leadership more than loud promises. Finish one thing others can see, and share the credit. One good deed done quietly earns respect that lasts longer than praise.",
        remedy: "Spend ten minutes in morning sunlight, standing tall, before the day's work begins.",
      },
      hi: {
        focus: "एक छोटी चीज़ का नेतृत्व करें, और उसे चमकने दें।",
        guidance:
          "इस हफ्ते लोग ऊँचे वादों से ज़्यादा शांत नेतृत्व को देखते हैं। एक काम पूरा करें जो दूसरों को दिखे, और श्रेय बाँटें। चुपचाप किया गया एक अच्छा काम तारीफ़ से ज़्यादा टिकने वाला सम्मान देता है।",
        remedy: "दिन का काम शुरू करने से पहले दस मिनट सुबह की धूप में सीधे खड़े होकर बिताएँ।",
      },
    },
    virgo: {
      en: {
        focus: "Tidy one corner, and the week feels lighter.",
        guidance:
          "Your eye for detail is your gift this week. Fix one small process at work instead of redoing everything. A finished good version beats a perfect one that never arrives — improve one step, then stop.",
        remedy: "Clear your work desk for five minutes each evening, so tomorrow starts clean.",
      },
      hi: {
        focus: "एक कोना साफ करें, और हफ्ता हल्का लगेगा।",
        guidance:
          "इस हफ्ते बारीकी पर आपकी नज़र ही आपकी पूँजी है। काम में सब कुछ दोबारा करने के बजाय एक छोटी प्रक्रिया ठीक करें। पूरा हुआ अच्छा संस्करण, कभी न आने वाले परफेक्ट संस्करण से बेहतर है — एक कदम सुधारें, फिर रुकें।",
        remedy: "हर शाम पाँच मिनट अपनी काम की मेज़ साफ करें, ताकि कल की शुरुआत साफ हो।",
      },
    },
    libra: {
      en: {
        focus: "One fair decision unblocks the week.",
        guidance:
          "Balance returns when you decide. Pick the one decision you have been postponing and make it kindly but clearly. A gentle, clear no today is better than a resentful yes tomorrow.",
        remedy: "Take a slow evening walk with someone you trust, and talk about one thing that matters.",
      },
      hi: {
        focus: "एक निष्पक्ष फैसला हफ्ते की रुकावट खोल देता है।",
        guidance:
          "फैसला लेते ही संतुलन लौटता है। जो एक फैसला आप टाल रहे हैं, उसे चुनें और दयालुता से पर साफ-साफ लें। आज का नरम, साफ ना, कल के नाराज़ हाँ से बेहतर है।",
        remedy: "किसी भरोसेमंद व्यक्ति के साथ धीरे-धीरे शाम की सैर करें, और एक ज़रूरी बात पर चर्चा करें।",
      },
    },
    scorpio: {
      en: {
        focus: "Go deep on one thing; let the rest wait.",
        guidance:
          "Your focus is your strength this week. Choose one matter that truly matters and give it your full attention. If an old hurt resurfaces, say the honest sentence once, then put it down and move on.",
        remedy: "Sit quietly for five minutes each morning, breathing slowly, before checking any messages.",
      },
      hi: {
        focus: "एक चीज़ में गहराई से जाएँ; बाकी इंतज़ार कर सकता है।",
        guidance:
          "इस हफ्ते आपकी एकाग्रता ही आपकी ताकत है। जो बात सच में मायने रखती है, उसे चुनें और पूरा ध्यान उसे दें। अगर कोई पुरानी तकलीफ़ फिर उभरे, तो एक बार ईमानदार वाक्य कहें, फिर उसे छोड़कर आगे बढ़ें।",
        remedy: "कोई संदेश देखने से पहले हर सुबह पाँच मिनट शांति से बैठें और धीरे-धीरे साँस लें।",
      },
    },
    sagittarius: {
      en: {
        focus: "Learn one new thing, and the week grows.",
        guidance:
          "Curiosity opens doors this week. Read, ask, or try one thing outside your routine. Promise only what you can actually do — a kept small promise builds more trust than a grand one.",
        remedy: "Read a few pages of a good book every night, and note one idea worth keeping.",
      },
      hi: {
        focus: "एक नई चीज़ सीखें, और हफ्ता बड़ा हो जाएगा।",
        guidance:
          "इस हफ्ते जिज्ञासा दरवाज़े खोलती है। अपनी दिनचर्या से बाहर की एक चीज़ पढ़ें, पूछें या आज़माएँ। सिर्फ उतना वादा करें जितना आप सच में कर सकें — निभाया गया छोटा वादा, बड़े वादे से ज़्यादा भरोसा बनाता है।",
        remedy: "हर रात अच्छी किताब के कुछ पन्ने पढ़ें, और एक विचार नोट करें जो संभालने लायक हो।",
      },
    },
    capricorn: {
      en: {
        focus: "One brick a day builds the long plan.",
        guidance:
          "Slow building wins this week. Break one big goal into a single daily step and do it on time. Rest is part of the plan, not a break from it — stop on time, and tomorrow's work will be better for it.",
        remedy: "Plan tomorrow's first task tonight, then sleep on time without guilt.",
      },
      hi: {
        focus: "रोज़ एक ईंट, लंबी योजना बनती है।",
        guidance:
          "इस हफ्ते धीरे-धीरे बनाना जीतता है। एक बड़े लक्ष्य को रोज़ के एक कदम में तोड़ें और उसे समय पर करें। आराम योजना का हिस्सा है, उससे छुट्टी नहीं — समय पर रुकें, और कल का काम उसके कारण बेहतर होगा।",
        remedy: "आज रात कल का पहला काम तय कर लें, फिर बिना अपराधबोध के समय पर सोएँ।",
      },
    },
    aquarius: {
      en: {
        focus: "Turn one good idea into something real.",
        guidance:
          "Ideas flow fast this week — pick one. Send the message, write the page, make the call. One small practical step turns a good idea into something real, and friends may help more than you expect.",
        remedy: "Share one idea with a friend this week and ask what they honestly think.",
      },
      hi: {
        focus: "एक अच्छे विचार को हकीकत बनाएँ।",
        guidance:
          "इस हफ्ते विचार तेज़ी से आते हैं — एक चुनें। संदेश भेजें, पेज लिखें, कॉल करें। एक छोटा व्यावहारिक कदम अच्छे विचार को हकीकत बना देता है, और दोस्त आपकी उम्मीद से ज़्यादा मदद कर सकते हैं।",
        remedy: "इस हफ्ते एक विचार किसी दोस्त के साथ बाँटें और पूछें कि वह ईमानदारी से क्या सोचता है।",
      },
    },
    pisces: {
      en: {
        focus: "Protect one hour for yourself each day.",
        guidance:
          "Your kindness works best when you are not exhausted. Say yes to fewer things this week and keep one hour for rest or something creative. A small act of imagination — a song, a sketch, a walk — restores more than a busy day.",
        remedy: "Listen to calm music for ten minutes before bed, and let the day settle.",
      },
      hi: {
        focus: "हर दिन अपने लिए एक घंटा बचाएँ।",
        guidance:
          "आपकी दयालुता तब सबसे अच्छी काम करती है जब आप थके नहीं होते। इस हफ्ते कम चीज़ों पर हाँ कहें और आराम या किसी रचनात्मक काम के लिए एक घंटा रखें। कल्पना का एक छोटा काम — गाना, स्केच, सैर — व्यस्त दिन से ज़्यादा सुकून देता है।",
        remedy: "सोने से पहले दस मिनट शांत संगीत सुनें, और दिन को ठहरने दें।",
      },
    },
  },
  monthly: {
    aries: {
      en: {
        focus: "A month to begin, not to wait.",
        guidance:
          "This month favours clear beginnings. Choose one goal for the month and take the first step in the first week. Haste undoes good work — pause before big decisions and let one calm answer settle.",
        remedy: "Begin each morning with five slow breaths and one clear intention for the day.",
      },
      hi: {
        focus: "इंतज़ार का नहीं, शुरुआत का महीना।",
        guidance:
          "इस महीने साफ शुरुआत का योग है। महीने के लिए एक लक्ष्य चुनें और पहले हफ्ते में पहला कदम उठाएँ। जल्दबाज़ी अच्छा काम बिगाड़ देती है — बड़े फैसलों से पहले रुकें और एक शांत जवाब को ठहरने दें।",
        remedy: "हर सुबह पाँच धीमी साँसों और दिन के एक साफ इरादे से शुरुआत करें।",
      },
    },
    taurus: {
      en: {
        focus: "A month for steady money and steady rest.",
        guidance:
          "This month, small regular habits matter more than big changes. Set aside a little each week, review one expense, and keep your promises to yourself. Comfort grows from routine, not from rushing.",
        remedy: "Keep a small savings note — write one thing you saved for each week, and watch it grow.",
      },
      hi: {
        focus: "स्थिर पैसे और स्थिर आराम का महीना।",
        guidance:
          "इस महीने बड़ी तब्दीलियों से ज़्यादा छोटी नियमित आदतें मायने रखती हैं। हर हफ्ते थोड़ा अलग रखें, एक खर्च की समीक्षा करें, और खुद से किए वादे निभाएँ। सुकून दिनचर्या से बढ़ता है, जल्दबाज़ी से नहीं।",
        remedy: "बचत की एक छोटी नोट रखें — हर हफ्ते एक चीज़ लिखें जिसके लिए आपने बचाया, और उसे बढ़ते देखें।",
      },
    },
    gemini: {
      en: {
        focus: "A month to learn and to connect.",
        guidance:
          "Conversations open doors this month. Learn one new skill, meet one new person, and finish what you start before beginning the next thing. Your curiosity is a gift when it has one clear direction.",
        remedy: "Read one new article or chapter every day, and share one idea with someone.",
      },
      hi: {
        focus: "सीखने और जुड़ने का महीना।",
        guidance:
          "इस महीने बातचीत दरवाज़े खोलती है। एक नई कला सीखें, एक नए व्यक्ति से मिलें, और अगली चीज़ शुरू करने से पहले शुरू की हुई पूरी करें। आपकी जिज्ञासा तब तोहफ़ा है जब उसकी एक साफ दिशा हो।",
        remedy: "हर दिन एक नया लेख या अध्याय पढ़ें, और एक विचार किसी के साथ बाँटें।",
      },
    },
    cancer: {
      en: {
        focus: "A month to care for home and heart.",
        guidance:
          "Family and home take centre stage this month. Keep one weekly ritual with loved ones — a meal, a call, a walk together. Your intuition is often right long before logic catches up; trust it gently.",
        remedy: "Cook one favourite family meal each week, and eat it together without hurry.",
      },
      hi: {
        focus: "घर और दिल की देखभाल का महीना।",
        guidance:
          "इस महीने परिवार और घर सबसे आगे हैं। अपनों के साथ हफ्ते की एक रस्म रखें — खाना, कॉल, साथ सैर। आपका अंतर्ज्ञान तर्क से बहुत पहले सही होता है; उस पर धीरे से भरोसा करें।",
        remedy: "हर हफ्ते परिवार का एक पसंदीदा खाना बनाएँ, और बिना जल्दबाज़ी के साथ खाएँ।",
      },
    },
    leo: {
      en: {
        focus: "A month to lead with warmth.",
        guidance:
          "Your warmth lifts people this month. Take the lead on one project and encourage others openly. Generosity returns — not always at once, but steadily, from people who remember how you made them feel.",
        remedy: "Appreciate one person sincerely each week — in words, not just in thought.",
      },
      hi: {
        focus: "गर्मजोशी से नेतृत्व का महीना।",
        guidance:
          "इस महीने आपकी गर्मजोशी लोगों को उठाती है। एक प्रोजेक्ट की अगुवाई करें और दूसरों को खुलकर प्रोत्साहित करें। उदारता लौटती है — हमेशा तुरंत नहीं, पर धीरे-धीरे, उन लोगों से जिन्हें याद है कि आपने उन्हें कैसा महसूस कराया।",
        remedy: "हर हफ्ते एक व्यक्ति की सच्चे मन से सराहना करें — सिर्फ सोच में नहीं, शब्दों में।",
      },
    },
    virgo: {
      en: {
        focus: "A month to make things work better.",
        guidance:
          "This month rewards care and craft. Improve one routine, fix one small flaw, and leave things tidier than you found them. Health follows routine: sleep on time, eat simply, and walk a little every day.",
        remedy: "Keep a simple daily checklist of three things — health, work, rest — and tick them off.",
      },
      hi: {
        focus: "चीज़ों को बेहतर बनाने का महीना।",
        guidance:
          "इस महीने देखभाल और हुनर का फल मिलता है। एक दिनचर्या सुधारें, एक छोटी खामी ठीक करें, और चीज़ों को पहले से साफ-सुथरा छोड़ें। सेहत दिनचर्या के पीछे चलती है: समय पर सोएँ, साधारण खाएँ, रोज़ थोड़ा चलें।",
        remedy: "रोज़ की तीन चीज़ों की साधारण सूची रखें — सेहत, काम, आराम — और उन्हें पूरा करके टिक करें।",
      },
    },
    libra: {
      en: {
        focus: "A month for fair deals and calm partnerships.",
        guidance:
          "Partnerships shape this month. Discuss money and plans openly, and decide together rather than alone. Fairness is your strength — when both sides feel heard, agreements last.",
        remedy: "Have one calm, honest money talk with your partner this month — early, not late.",
      },
      hi: {
        focus: "निष्पक्ष सौदों और शांत साझेदारी का महीना।",
        guidance:
          "इस महीने साझेदारियाँ सब तय करती हैं। पैसे और योजनाओं पर खुलकर चर्चा करें, और अकेले के बजाय साथ फैसला करें। निष्पक्षता आपकी ताकत है — जब दोनों पक्षों को सुना हुआ लगे, तो समझौते टिकते हैं।",
        remedy: "इस महीने अपने साथी के साथ एक शांत, ईमानदार पैसे की बातचीत करें — देर से नहीं, जल्दी।",
      },
    },
    scorpio: {
      en: {
        focus: "A month to go deep and finish well.",
        guidance:
          "Depth is your gift this month. Choose one important matter and see it through to the end. Let go of one old grudge — carrying it costs you more than the other person.",
        remedy: "Write down one worry each week, then write one small step that eases it.",
      },
      hi: {
        focus: "गहराई में जाने और अच्छी तरह पूरा करने का महीना।",
        guidance:
          "इस महीने गहराई आपकी पूँजी है। एक ज़रूरी बात चुनें और उसे अंत तक निभाएँ। एक पुराना द्वेष छोड़ दें — उसे ढोने की कीमत दूसरे से ज़्यादा आपको चुकानी पड़ती है।",
        remedy: "हर हफ्ते एक चिंता लिखें, फिर एक छोटा कदम लिखें जो उसे हल्का करे।",
      },
    },
    sagittarius: {
      en: {
        focus: "A month to aim higher, step by step.",
        guidance:
          "Big dreams need small steps this month. Plan one journey — of learning, travel, or work — and take the first booking or first lesson. Hope grows when it has a date and a first step.",
        remedy: "Set aside a little time each week to learn something that excites you.",
      },
      hi: {
        focus: "कदम-दर-कदम ऊँचा लक्ष्य रखने का महीना।",
        guidance:
          "इस महीने बड़े सपनों को छोटे कदम चाहिए। एक यात्रा की योजना बनाएँ — सीखने की, घूमने की, या काम की — और पहली बुकिंग या पहला पाठ लें। उम्मीद तब बढ़ती है जब उसकी तारीख और पहला कदम हो।",
        remedy: "हर हफ्ते थोड़ा समय निकालकर कुछ ऐसा सीखें जो आपको उत्साहित करे।",
      },
    },
    capricorn: {
      en: {
        focus: "A month where patience pays.",
        guidance:
          "Slow, sure building is your way this month. Work steadily, keep your word, and let results speak. A plan written down is already half done — review it every Sunday evening.",
        remedy: "Review your month's plan every Sunday evening for ten minutes, and adjust one thing.",
      },
      hi: {
        focus: "धैर्य का फल मिलने का महीना।",
        guidance:
          "इस महीने धीरे और पक्का बनाना ही आपका रास्ता है। स्थिरता से काम करें, अपना वचन निभाएँ, और नतीजों को बोलने दें। लिखी हुई योजना आधी पूरी हो चुकी होती है — हर रविवार शाम उसकी समीक्षा करें।",
        remedy: "हर रविवार शाम दस मिनट महीने की योजना की समीक्षा करें, और एक चीज़ सुधारें।",
      },
    },
    aquarius: {
      en: {
        focus: "A month for new ideas and true friends.",
        guidance:
          "Friends and ideas matter most this month. Share one plan with people you trust, and listen as much as you speak. Thinking differently is your strength — independence with kindness wins support.",
        remedy: "Call one old friend this month, just to ask how they are.",
      },
      hi: {
        focus: "नए विचारों और सच्चे दोस्तों का महीना।",
        guidance:
          "इस महीने दोस्त और विचार सबसे ज़्यादा मायने रखते हैं। एक योजना उन लोगों के साथ बाँटें जिन पर भरोसा है, और जितना बोलें उतना सुनें भी। अलग सोचना आपकी ताकत है — दयालुता वाली स्वतंत्रता को साथ मिलता है।",
        remedy: "इस महीने एक पुराने दोस्त को कॉल करें, बस यह पूछने के लिए कि वह कैसा है।",
      },
    },
    pisces: {
      en: {
        focus: "A month to dream, then do one thing.",
        guidance:
          "Imagination is strong this month — give it one outlet. Paint, write, sing, or simply walk and dream. Protect your energy: one hour for yourself each day keeps your kindness from turning into exhaustion.",
        remedy: "Keep a small dream notebook by your bed, and write one line each night.",
      },
      hi: {
        focus: "सपने देखने, फिर एक काम करने का महीना।",
        guidance:
          "इस महीने कल्पना प्रबल है — उसे एक रास्ता दें। पेंट करें, लिखें, गाएँ, या बस चलें और सपने देखें। अपनी ऊर्जा बचाएँ: रोज़ अपने लिए एक घंटा आपकी दयालुता को थकान में बदलने से रोकता है।",
        remedy: "अपने बिस्तर के पास एक छोटी सपनों की नोटबुक रखें, और हर रात एक लाइन लिखें।",
      },
    },
  },
  love: {
    aries: {
      en: {
        focus: "Love grows when you say it calmly, early.",
        guidance:
          "You show love by doing. A small, honest gesture means more than a grand promise. If something bothers you, say it calmly and early — silence turns a small issue into a big one for Aries.",
        remedy: "Do one small kind thing for your partner today, without waiting to be asked.",
      },
      hi: {
        focus: "प्रेम तब बढ़ता है जब आप उसे शांति से, जल्दी कहते हैं।",
        guidance:
          "आप प्रेम करके दिखाते हैं। एक छोटा, ईमानदार इशारा बड़े वादे से ज़्यादा मायने रखता है। अगर कोई बात खटकती है, तो शांति से और जल्दी कहें — चुप्पी छोटी बात को मेष के लिए बड़ी बना देती है।",
        remedy: "आज अपने साथी के लिए बिना कहे एक छोटा अच्छा काम करें।",
      },
    },
    taurus: {
      en: {
        focus: "Steady affection is your love language.",
        guidance:
          "You love through comfort and constancy. A shared meal, a remembered detail, a calm evening together — these build trust more than big surprises. Speak your needs plainly; your partner cannot guess them.",
        remedy: "Cook your partner's favourite simple dish once this week, and eat together slowly.",
      },
      hi: {
        focus: "स्थिर स्नेह ही आपकी प्रेम-भाषा है।",
        guidance:
          "आप सुकून और स्थिरता से प्रेम करते हैं। साथ खाना, याद रखा गया एक छोटा सा ब्योरा, एक शांत शाम — ये बड़े सरप्राइज़ से ज़्यादा भरोसा बनाते हैं। अपनी ज़रूरतें साफ-साफ कहें; आपका साथी उन्हें अंदाज़े से नहीं जान सकता।",
        remedy: "इस हफ्ते एक बार अपने साथी की पसंदीदा साधारण डिश बनाएँ, और धीरे-धीरे साथ खाएँ।",
      },
    },
    gemini: {
      en: {
        focus: "Talk, laugh, and listen — that is love for you.",
        guidance:
          "Conversation keeps your love alive. Ask one real question a day and truly listen to the answer. A playful message in the middle of a busy day reminds your person that they matter.",
        remedy: "Share one funny or thoughtful message with your partner every day this week.",
      },
      hi: {
        focus: "बात करें, हँसें, और सुनें — यही आपके लिए प्रेम है।",
        guidance:
          "बातचीत आपके प्रेम को ज़िंदा रखती है। रोज़ एक सच्चा सवाल पूछें और जवाब को सच में सुनें। व्यस्त दिन के बीच एक हल्का-फुल्का संदेश आपके साथी को याद दिलाता है कि वह मायने रखता है।",
        remedy: "इस हफ्ते रोज़ अपने साथी के साथ एक मज़ेदार या सोच-भरा संदेश बाँटें।",
      },
    },
    cancer: {
      en: {
        focus: "Care in small, daily ways.",
        guidance:
          "You love by caring — a cooked meal, a remembered detail, a check-in call. Tell your person one thing you appreciate about them today. If you feel hurt, say so gently instead of withdrawing into silence.",
        remedy: "Tell your partner one thing you appreciate about them, out loud, today.",
      },
      hi: {
        focus: "रोज़ की छोटी-छोटी देखभाल में प्रेम है।",
        guidance:
          "आप देखभाल से प्रेम करते हैं — पका हुआ खाना, याद रखा गया ब्योरा, हाल पूछने वाला कॉल। आज अपने साथी को एक बात बताएँ जिसकी आप उनमें कद्र करते हैं। अगर दिल दुखे, तो चुप होकर पीछे हटने के बजाय धीरे से कहें।",
        remedy: "आज अपने साथी को ज़ोर से एक बात बताएँ जिसकी आप उनमें कद्र करते हैं।",
      },
    },
    leo: {
      en: {
        focus: "Warmth and praise, given freely.",
        guidance:
          "You love loudly and generously. Praise your partner in front of others and mean it — it costs nothing and means everything. Let them shine too; love grows when both people feel admired.",
        remedy: "Praise your partner sincerely for one real thing today, where others can hear it.",
      },
      hi: {
        focus: "गर्मजोशी और तारीफ़, बिना कंजूसी के।",
        guidance:
          "आप ज़ोर से और उदारता से प्रेम करते हैं। अपने साथी की दूसरों के सामने तारीफ़ करें और दिल से करें — इसमें कुछ खर्च नहीं होता और मायने सब कुछ होता है। उन्हें भी चमकने दें; प्रेम तब बढ़ता है जब दोनों को सराहा हुआ लगे।",
        remedy: "आज अपने साथी की एक सच्ची बात की तारीफ़ ईमानदारी से करें, जहाँ दूसरे सुन सकें।",
      },
    },
    virgo: {
      en: {
        focus: "Love is in the details you notice.",
        guidance:
          "You show love by helping, fixing, and remembering. Your partner feels loved when you notice the small things. Ease up on correction — one gentle word helps more than a perfect plan.",
        remedy: "Do one small helpful task for your partner without being asked, and without mentioning it.",
      },
      hi: {
        focus: "प्रेम उन बारीकियों में है जो आप देखते हैं।",
        guidance:
          "आप मदद करके, ठीक करके और याद रखकर प्रेम दिखाते हैं। आपका साथी तब प्रेम महसूस करता है जब आप छोटी बातों पर ध्यान देते हैं। टोकने में नरमी रखें — एक नरम शब्द परफेक्ट योजना से ज़्यादा मदद करता है।",
        remedy: "अपने साथी के लिए बिना कहे एक छोटा मददगार काम करें, और उसका ज़िक्र भी न करें।",
      },
    },
    libra: {
      en: {
        focus: "Love thrives on fairness and beauty.",
        guidance:
          "You love through harmony. Make one decision together this week, and make sure both of you feel heard. A beautiful shared moment — a walk, a meal, music — does more for love than a long debate.",
        remedy: "Plan one beautiful shared evening this week — a walk, a meal, or music together.",
      },
      hi: {
        focus: "प्रेम निष्पक्षता और सुंदरता से पनपता है।",
        guidance:
          "आप सामंजस्य से प्रेम करते हैं। इस हफ्ते एक फैसला साथ लें, और ध्यान रखें कि दोनों को सुना हुआ लगे। एक सुंदर साझा पल — सैर, खाना, संगीत — लंबी बहस से प्रेम के लिए ज़्यादा करता है।",
        remedy: "इस हफ्ते एक सुंदर साझा शाम की योजना बनाएँ — साथ सैर, खाना, या संगीत।",
      },
    },
    scorpio: {
      en: {
        focus: "Deep love, honest words.",
        guidance:
          "You love with your whole heart. Trust grows when you share one honest feeling instead of hiding it. Loyalty is your gift — give it, and ask for the same, plainly and kindly.",
        remedy: "Share one honest feeling with your partner today, calmly and without blame.",
      },
      hi: {
        focus: "गहरा प्रेम, ईमानदार शब्द।",
        guidance:
          "आप पूरे दिल से प्रेम करते हैं। भरोसा तब बढ़ता है जब आप एक ईमानदार भावना छिपाने के बजाय बाँटते हैं। वफ़ादारी आपकी पूँजी है — उसे दें, और वही साफ-साफ व दयालुता से माँगें भी।",
        remedy: "आज अपने साथी के साथ एक ईमानदार भावना बाँटें, शांति से और बिना इल्ज़ाम के।",
      },
    },
    sagittarius: {
      en: {
        focus: "Love needs freedom and laughter.",
        guidance:
          "You love best when you feel free. Plan one small adventure together — a new place, a new food, a shared joke. Honesty keeps love light: say what you need, and let your partner do the same.",
        remedy: "Plan one small new experience together this week — somewhere neither of you has been.",
      },
      hi: {
        focus: "प्रेम को आज़ादी और हँसी चाहिए।",
        guidance:
          "आप तब सबसे अच्छा प्रेम करते हैं जब आप आज़ाद महसूस करते हैं। साथ एक छोटा रोमांच तय करें — नई जगह, नया खाना, साझा मज़ाक। ईमानदारी प्रेम को हल्का रखती है: जो चाहिए वह कहें, और साथी को भी वही करने दें।",
        remedy: "इस हफ्ते साथ एक छोटा नया अनुभव तय करें — कहीं ऐसी जगह जहाँ आप दोनों नहीं गए हों।",
      },
    },
    capricorn: {
      en: {
        focus: "Love built slowly, kept faithfully.",
        guidance:
          "You love through reliability. Showing up on time, keeping promises, planning together — this is your romance. Say the warm words too; your partner needs to hear them, not just see them in actions.",
        remedy: "Say one warm, honest sentence to your partner today — not about work, just about them.",
      },
      hi: {
        focus: "धीरे बना, वफ़ादारी से निभाया गया प्रेम।",
        guidance:
          "आप भरोसे से प्रेम करते हैं। समय पर आना, वादे निभाना, साथ योजना बनाना — यही आपका रोमांस है। गर्म शब्द भी कहें; आपके साथी को उन्हें सुनना भी चाहिए, सिर्फ कामों में देखना नहीं।",
        remedy: "आज अपने साथी से एक गर्म, ईमानदार वाक्य कहें — काम के बारे में नहीं, सिर्फ उनके बारे में।",
      },
    },
    aquarius: {
      en: {
        focus: "Friendship first, love follows.",
        guidance:
          "Your love grows from friendship. Talk like friends first — share an idea, a dream, a worry — and romance follows naturally. Give your partner space to be themselves; freedom held gently lasts longest.",
        remedy: "Ask your partner about one dream of theirs this week, and really listen.",
      },
      hi: {
        focus: "पहले दोस्ती, प्रेम उसके बाद।",
        guidance:
          "आपका प्रेम दोस्ती से बढ़ता है। पहले दोस्तों की तरह बात करें — एक विचार, एक सपना, एक चिंता बाँटें — और रोमांस अपने आप पीछे आता है। अपने साथी को खुद होने की जगह दें; धीरे से थामी हुई आज़ादी सबसे ज़्यादा टिकती है।",
        remedy: "इस हफ्ते अपने साथी से उसके एक सपने के बारे में पूछें, और सच में सुनें।",
      },
    },
    pisces: {
      en: {
        focus: "Gentle love, felt deeply.",
        guidance:
          "You love with empathy and imagination. A kind word, a shared song, a quiet moment together — these are your gifts. Protect your own heart too: say no to one demand this week, so your kindness stays joyful.",
        remedy: "Share one song, poem, or quiet walk with your partner this week.",
      },
      hi: {
        focus: "नरम प्रेम, गहराई से महसूस किया हुआ।",
        guidance:
          "आप सहानुभूति और कल्पना से प्रेम करते हैं। एक दयालु शब्द, साझा गाना, साथ एक शांत पल — यही आपके तोहफ़े हैं। अपने दिल की भी रक्षा करें: इस हफ्ते एक माँग पर ना कहें, ताकि आपकी दयालुता खुश रहे।",
        remedy: "इस हफ्ते अपने साथी के साथ एक गाना, कविता, या शांत सैर बाँटें।",
      },
    },
  },
  finance: {
    aries: {
      en: {
        focus: "One clear money goal beats five wishes.",
        guidance:
          "Money moves when you decide. Pick one money goal — save a little, clear one small due, or track spending for a week. Fast decisions cost more than slow ones; check once, then act.",
        remedy: "Write down every expense for seven days — clarity comes before control.",
      },
      hi: {
        focus: "एक साफ पैसे का लक्ष्य, पाँच इच्छाओं से बेहतर है।",
        guidance:
          "पैसा तब चलता है जब आप फैसला करते हैं। एक पैसे का लक्ष्य चुनें — थोड़ा बचाएँ, एक छोटा बकाया चुकाएँ, या एक हफ्ते खर्च का हिसाब रखें। तेज़ फैसले धीमे फैसलों से ज़्यादा महँगे पड़ते हैं; एक बार जाँचें, फिर कदम उठाएँ।",
        remedy: "सात दिन हर खर्च लिखें — नियंत्रण से पहले साफ़ समझ आती है।",
      },
    },
    taurus: {
      en: {
        focus: "Slow saving builds real comfort.",
        guidance:
          "Your patience is your wealth. Set aside a fixed little amount each week and let it grow untouched. Avoid one impulse buy this week — wait a day, and see if you still want it.",
        remedy: "Put a small fixed amount aside every week, in a separate place, and do not touch it.",
      },
      hi: {
        focus: "धीमी बचत ही असली सुकून बनाती है।",
        guidance:
          "आपका धैर्य ही आपकी दौलत है। हर हफ्ते एक तय छोटी रकम अलग रखें और उसे बिना छुए बढ़ने दें। इस हफ्ते एक बिना सोची खरीदारी से बचें — एक दिन रुकें, और देखें कि क्या अब भी वह चाहिए।",
        remedy: "हर हफ्ते एक छोटी तय रकम अलग जगह रखें, और उसे छुएँ नहीं।",
      },
    },
    gemini: {
      en: {
        focus: "One skill, one income idea at a time.",
        guidance:
          "Your ideas can earn. Pick one skill to sharpen this month and one way to use it. Talking to the right person can open a door — ask one honest question about work or money this week.",
        remedy: "Spend one hour this week learning something that could earn — a skill, not a shortcut.",
      },
      hi: {
        focus: "एक कला, एक कमाई का विचार — एक बार में एक ही।",
        guidance:
          "आपके विचार कमा सकते हैं। इस महीने एक कला चुनें जिसे निखारना है, और उसे इस्तेमाल करने का एक तरीका। सही व्यक्ति से बातचीत दरवाज़ा खोल सकती है — इस हफ्ते काम या पैसे पर एक ईमानदार सवाल पूछें।",
        remedy: "इस हफ्ते एक घंटा कुछ ऐसा सीखने में लगाएँ जिससे कमाई हो सके — कला, शॉर्टकट नहीं।",
      },
    },
    cancer: {
      en: {
        focus: "Protect home money first.",
        guidance:
          "Money feels safest when home is secure. Review one household expense together, keep a small cushion for surprises, and spend on comfort that lasts rather than things that fade.",
        remedy: "Review one household bill together this week, and find one small saving.",
      },
      hi: {
        focus: "पहले घर के पैसे की रक्षा करें।",
        guidance:
          "पैसा तब सबसे सुरक्षित लगता है जब घर सुरक्षित हो। एक घरेलू खर्च की साथ समीक्षा करें, अचानक ज़रूरतों के लिए थोड़ी बचत रखें, और टिकने वाले सुकून पर खर्च करें, फीकी पड़ने वाली चीज़ों पर नहीं।",
        remedy: "इस हफ्ते एक घरेलू बिल की साथ समीक्षा करें, और एक छोटी बचत निकालें।",
      },
    },
    leo: {
      en: {
        focus: "Earn boldly, spend wisely.",
        guidance:
          "Your confidence earns. Ask for what your work is worth, and keep one part of every income aside before spending. Generosity is beautiful — budget for it, so it never becomes worry.",
        remedy: "Set aside a small part of every income first, before any spending.",
      },
      hi: {
        focus: "दिल खोलकर कमाएँ, समझदारी से खर्च करें।",
        guidance:
          "आपका आत्मविश्वास कमाता है। अपने काम की जितनी कीमत है, वह माँगें, और हर आमदनी का एक हिस्सा खर्च से पहले अलग रखें। उदारता सुंदर है — उसके लिए बजट रखें, ताकि वह कभी चिंता न बने।",
        remedy: "हर आमदनी का एक छोटा हिस्सा पहले अलग रखें, किसी भी खर्च से पहले।",
      },
    },
    virgo: {
      en: {
        focus: "Details make money grow.",
        guidance:
          "Your eye for detail is a money skill. Track one month of spending, fix one leak, and keep records tidy. Small, regular savings beat big, rare ones — routine is your advantage.",
        remedy: "Keep a simple notebook of income and spending, updated every Sunday.",
      },
      hi: {
        focus: "बारीकियाँ पैसे को बढ़ाती हैं।",
        guidance:
          "बारीकी पर आपकी नज़र पैसे की कला है। एक महीने के खर्च का हिसाब रखें, एक रिसाव ठीक करें, और रिकॉर्ड साफ रखें। छोटी, नियमित बचत बड़ी, कभी-कभार वाली बचत से बेहतर है — दिनचर्या ही आपकी बढ़त है।",
        remedy: "आमदनी और खर्च की एक साधारण नोटबुक रखें, हर रविवार अपडेट करें।",
      },
    },
    libra: {
      en: {
        focus: "Fair money decisions, made together.",
        guidance:
          "Money is calmer when decisions are shared. Discuss one big expense openly before deciding. Balance matters — save a little, enjoy a little, and avoid borrowing for show.",
        remedy: "Have one calm money talk before any big purchase this month.",
      },
      hi: {
        focus: "निष्पक्ष पैसे के फैसले, साथ लिए गए।",
        guidance:
          "पैसा तब शांत रहता है जब फैसले साझा हों। किसी बड़े खर्च पर फैसला लेने से पहले खुलकर चर्चा करें। संतुलन मायने रखता है — थोड़ा बचाएँ, थोड़ा आनंद लें, और दिखावे के लिए उधार से बचें।",
        remedy: "इस महीने किसी बड़ी खरीदारी से पहले एक शांत पैसे की बातचीत करें।",
      },
    },
    scorpio: {
      en: {
        focus: "Go deep: one money matter, fully solved.",
        guidance:
          "Focus beats worry. Choose one money matter — a due, a plan, a document — and finish it completely this week. Quiet research before a decision saves more than quick advice.",
        remedy: "Finish one pending money task completely this week — a due, a form, or a plan.",
      },
      hi: {
        focus: "गहराई में जाएँ: पैसे का एक मामला, पूरी तरह हल।",
        guidance:
          "एकाग्रता चिंता को हराती है। पैसे का एक मामला चुनें — बकाया, योजना, दस्तावेज़ — और इस हफ्ते उसे पूरी तरह खत्म करें। फैसले से पहले शांत शोध, तेज़ सलाह से ज़्यादा बचाता है।",
        remedy: "इस हफ्ते पैसे का एक रुका हुआ काम पूरी तरह खत्म करें — बकाया, फॉर्म, या योजना।",
      },
    },
    sagittarius: {
      en: {
        focus: "Spend on growth, not on impulse.",
        guidance:
          "Your optimism earns, but impulse spends. Put money toward learning or travel that grows you, and wait a day before big purchases. One planned expense beats three surprises.",
        remedy: "Wait one full day before any big purchase, and ask if it helps you grow.",
      },
      hi: {
        focus: "बढ़त पर खर्च करें, आवेग पर नहीं।",
        guidance:
          "आपका आशावाद कमाता है, पर आवेग खर्च करता है। पैसा सीखने या यात्रा पर लगाएँ जो आपको बढ़ाए, और बड़ी खरीदारी से पहले एक दिन रुकें। एक नियोजित खर्च, तीन अचानक खर्चों से बेहतर है।",
        remedy: "किसी भी बड़ी खरीदारी से पहले पूरा एक दिन रुकें, और पूछें कि क्या यह आपको बढ़ाता है।",
      },
    },
    capricorn: {
      en: {
        focus: "Plan first, money follows.",
        guidance:
          "You build wealth slowly and surely. Write one money plan for the month — income, needs, savings — and follow it. Patience is your edge: steady steps beat sudden leaps.",
        remedy: "Write your month's money plan on one page, and check it every Sunday.",
      },
      hi: {
        focus: "पहले योजना, पैसा उसके पीछे।",
        guidance:
          "आप धीरे और पक्का धन बनाते हैं। महीने की एक पैसे की योजना लिखें — आमदनी, ज़रूरतें, बचत — और उसे निभाएँ। धैर्य ही आपकी बढ़त है: स्थिर कदम अचानक छलाँग से बेहतर हैं।",
        remedy: "महीने की पैसे की योजना एक पेज पर लिखें, और हर रविवार उसे जाँचें।",
      },
    },
    aquarius: {
      en: {
        focus: "One new idea can earn — test it small.",
        guidance:
          "Your ideas have value. Test one idea with a small step before spending big. Friends and networks can help — share one plan and listen to honest feedback.",
        remedy: "Test one earning idea with the smallest possible step this week.",
      },
      hi: {
        focus: "एक नया विचार कमा सकता है — उसे छोटा आज़माएँ।",
        guidance:
          "आपके विचारों की कीमत है। बड़ा खर्च करने से पहले एक विचार को छोटे कदम से आज़माएँ। दोस्त और संपर्क मदद कर सकते हैं — एक योजना बाँटें और ईमानदार राय सुनें।",
        remedy: "इस हफ्ते कमाई का एक विचार सबसे छोटे संभव कदम से आज़माएँ।",
      },
    },
    pisces: {
      en: {
        focus: "Gentle spending, steady saving.",
        guidance:
          "Money feels better with a simple routine. Keep one small daily saving habit and one weekly check. Say no to one unneeded expense this week — kindness to yourself includes money peace.",
        remedy: "Save a small fixed amount every day, even a tiny one, and watch it add up.",
      },
      hi: {
        focus: "हल्का खर्च, स्थिर बचत।",
        guidance:
          "पैसा साधारण दिनचर्या से बेहतर लगता है। रोज़ की एक छोटी बचत की आदत और हफ्ते की एक जाँच रखें। इस हफ्ते एक गैर-ज़रूरी खर्च पर ना कहें — खुद के प्रति दयालुता में पैसे की शांति भी शामिल है।",
        remedy: "हर दिन एक छोटी तय रकम बचाएँ, चाहे कितनी भी छोटी हो, और उसे जुड़ते देखें।",
      },
    },
  },
};

/** Is period + rashi ka content (en/hi) — nahi mila to undefined. */
export function getPeriodContent(period: RashifalPeriod, slug: string): PeriodContentLang | undefined {
  return RASHIFAL_PERIOD_CONTENT[period]?.[slug];
}

/** Sign page ka meta title — en/hi template, rashi ka naam usi bhasha me.
 *  Title me "| GitaTalk" suffix NAHI — root layout template ek baar jodta hai. */
export function periodMetaTitle(period: RashifalPeriod, sign: PeriodSign, lang: string): string {
  const name = lang === "hi" ? sign.hindiName : sign.slug.charAt(0).toUpperCase() + sign.slug.slice(1);
  const periodName = lang === "hi" ? PERIOD_NAMES[period].hi : PERIOD_NAMES[period].en;
  return `${name} ${periodName}`;
}

/** Sign page ka meta description — rashi ka apna focus, isliye har page alag. */
export function periodMetaDescription(period: RashifalPeriod, slug: string, lang: string): string {
  const content = getPeriodContent(period, slug);
  const cl = lang === "hi" ? "hi" : "en";
  const focus = content?.[cl].focus ?? "";
  const suffix =
    cl === "hi"
      ? " GitaTalk पर मुफ्त राशिफल — शांत, उम्मीद भरा मार्गदर्शन।"
      : " Free rashifal on GitaTalk — calm, hopeful guidance.";
  return `${focus}${suffix}`;
}

const MONTH_NAMES_EN = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const MONTH_NAMES_HI = [
  "जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून",
  "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर",
];

/** Weekly: us hafte ki Somvaar–Ravivaar range (Asia/Kolkata); monthly:
 *  mahine ka naam + saal; love/finance: koi date range nahi (topical). */
export function periodRangeLabel(period: RashifalPeriod, lang: string, date = new Date()): string | null {
  const cl = lang === "hi" ? "hi" : "en";
  if (period === "monthly") {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
    }).format(date).split("-");
    const monthIdx = Number(parts[1]) - 1;
    const year = parts[0];
    return cl === "hi" ? `${MONTH_NAMES_HI[monthIdx]} ${year}` : `${MONTH_NAMES_EN[monthIdx]} ${year}`;
  }
  if (period === "weekly") {
    const fmt = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
    const todayStr = fmt.format(date);
    const [y, m, d] = todayStr.split("-").map(Number);
    const today = new Date(Date.UTC(y, m - 1, d));
    // Somvaar = hafte ka pehla din (getUTCDay: Ravivaar 0 ... Shanivaar 6).
    const monday = new Date(today);
    monday.setUTCDate(today.getUTCDate() - ((today.getUTCDay() + 6) % 7));
    const sunday = new Date(monday);
    sunday.setUTCDate(monday.getUTCDate() + 6);
    const dayNum = (dt: Date) => dt.getUTCDate();
    const monthName = (dt: Date) =>
      cl === "hi" ? MONTH_NAMES_HI[dt.getUTCMonth()] : MONTH_NAMES_EN[dt.getUTCMonth()];
    const year = monday.getUTCFullYear();
    if (monday.getUTCMonth() === sunday.getUTCMonth()) {
      return cl === "hi"
        ? `${dayNum(monday)} – ${dayNum(sunday)} ${monthName(monday)} ${year}`
        : `${dayNum(monday)} – ${dayNum(sunday)} ${monthName(monday)} ${year}`;
    }
    return cl === "hi"
      ? `${dayNum(monday)} ${monthName(monday)} – ${dayNum(sunday)} ${monthName(sunday)} ${year}`
      : `${dayNum(monday)} ${monthName(monday)} – ${dayNum(sunday)} ${monthName(sunday)} ${year}`;
  }
  return null;
}
