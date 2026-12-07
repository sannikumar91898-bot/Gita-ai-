// lib/yearly-rashifal.ts — Yearly Rashifal 2026 + 2027.
// Sitemap 992 → ~1500 ka hissa: /{lang}/yearly-2026/<sign> aur
// /{lang}/yearly-2027/<sign> (12 signs x 2 years x 10 locales).
// Content GitaTalk ka apna hai (en + hi me poora; baaki 8 locale me naam
// + facts usi bhasha me, guidance English fallback — period pages wala
// pattern). Tone: calm/hopeful — koi darr, dosh panic, exact-date promise,
// negative disclaimer ya fixed price nahi. Har saal ki ek hi clean FREE
// line hoti hai (index page par).
// Saal ke themes (general, koi exact date/prediction nahi): 2026 me Shani
// Meen me aur Guru Mithun/Kark me — sthir neev, seekhna, bhavnaon ki
// spashtata ka saal. 2027 me Shani Mesh me aata hai aur Guru Kark/Singh
// me — nayi shuruaat, sahas, netritva aur garmajoshi ka saal.

export type YearlyYear = "2026" | "2027";

export const YEARLY_YEARS: YearlyYear[] = ["2026", "2027"];

// ZodiacSign (lib/seo-index-data.ts) se sirf slug + hindiName chahiye —
// @/ alias standalone tsc test compile me resolve nahi hota, isliye
// structural type yahan define hai (poora ZodiacSign bhi chalta hai).
export type YearlySign = { slug: string; hindiName: string };

export type YearlyContent = {
  /** Ek line — is saal ka khaas focus, is rashi ke liye. */
  focus: string;
  /** 2 vakya — shaant, hopeful margdarshan. */
  guidance: string;
  /** 1 vakya — aasan, shaant upay. */
  remedy: string;
};

type YearlyContentLang = { en: YearlyContent; hi: YearlyContent };

export const YEARLY_NAMES: Record<YearlyYear, { en: string; hi: string }> = {
  "2026": { en: "Yearly Horoscope 2026", hi: "वार्षिक राशिफल 2026" },
  "2027": { en: "Yearly Horoscope 2027", hi: "वार्षिक राशिफल 2027" },
};

/** Index page ki ek clean FREE line — har saal, en + hi. */
export const YEARLY_FREE_LINE: Record<YearlyYear, { en: string; hi: string }> = {
  "2026": {
    en: "Yearly rashifal 2026 is completely FREE — pick your sign and read the whole year's guidance.",
    hi: "वार्षिक राशिफल 2026 बिल्कुल FREE है — अपनी राशि चुनें और पूरे साल का मार्गदर्शन पढ़ें।",
  },
  "2027": {
    en: "Yearly rashifal 2027 is completely FREE — pick your sign and read the whole year's guidance.",
    hi: "वार्षिक राशिफल 2027 बिल्कुल FREE है — अपनी राशि चुनें और पूरे साल का मार्गदर्शन पढ़ें।",
  },
};

export const YEARLY_CONTENT: Record<YearlyYear, Record<string, YearlyContentLang>> = {
  "2026": {
    aries: {
      en: {
        focus: "A year to build slowly — your energy works best with one clear direction.",
        guidance:
          "In 2026, steady effort suits you better than rushing. With Saturn in Pisces asking for patience and Jupiter moving through Gemini and Cancer, one honest goal at a time brings the most progress. Speak kindly in close relationships, and your courage will be remembered for the right reasons.",
        remedy: "Begin each morning with five slow breaths and one clear intention for the day.",
      },
      hi: {
        focus: "धीरे-धीरे बनाने का साल — आपकी ऊर्जा एक साफ दिशा में सबसे अच्छी चलती है।",
        guidance:
          "2026 में जल्दबाज़ी से ज़्यादा स्थिर मेहनत आपको सूट करती है। शनि मीन में धैर्य माँगता है और गुरु मिथुन व कर्क से गुज़रता है, इसलिए एक बार में एक ईमानदार लक्ष्य सबसे ज़्यादा प्रगति देता है। करीबी रिश्तों में दयालुता से बोलें, और आपका साहस सही कारणों से याद रहेगा।",
        remedy: "हर सुबह पाँच धीमी साँसों और दिन के एक साफ इरादे से शुरुआत करें।",
      },
    },
    taurus: {
      en: {
        focus: "A year for steady money, home comfort, and rest that truly restores you.",
        guidance:
          "2026 rewards your patience. Small regular savings and one calm routine at home bring more peace than big changes. Jupiter's movement favours learning and family warmth, so keep one evening a week free for the people and food you love.",
        remedy: "Keep a small savings note — write one thing you saved for each month, and watch it grow.",
      },
      hi: {
        focus: "स्थिर पैसे, घर के सुकून और सच में आराम देने वाली नींद का साल।",
        guidance:
          "2026 में आपके धैर्य का फल मिलेगा। छोटी नियमित बचत और घर की एक शांत दिनचर्या बड़ी तब्दीलियों से ज़्यादा शांति देती है। गुरु का चलन सीखने और परिवार की गर्मजोशी के पक्ष में है, इसलिए हफ्ते की एक शाम उन लोगों और खाने के लिए खाली रखें जिन्हें आप प्यार करते हैं।",
        remedy: "बचत की एक छोटी नोट रखें — हर महीने एक चीज़ लिखें जिसके लिए आपने बचाया, और उसे बढ़ते देखें।",
      },
    },
    gemini: {
      en: {
        focus: "A year to learn, talk, and connect — your words open doors in 2026.",
        guidance:
          "With Jupiter passing through your own sign early in 2026, curiosity and conversation are your gifts this year. Learn one new skill, meet one new person each month, and finish what you start before beginning the next thing. A short, honest talk can clear a whole month of confusion.",
        remedy: "Read one new article or chapter every day, and share one idea with someone.",
      },
      hi: {
        focus: "सीखने, बात करने और जुड़ने का साल — 2026 में आपके शब्द दरवाज़े खोलते हैं।",
        guidance:
          "2026 की शुरुआत में गुरु आपकी ही राशि से गुज़रता है, इसलिए जिज्ञासा और बातचीत इस साल आपके तोहफ़े हैं। एक नई कला सीखें, हर महीने एक नए व्यक्ति से मिलें, और अगली चीज़ शुरू करने से पहले शुरू की हुई पूरी करें। एक छोटी, ईमानदार बातचीत पूरे महीने की उलझन साफ कर सकती है।",
        remedy: "हर दिन एक नया लेख या अध्याय पढ़ें, और एक विचार किसी के साथ बाँटें।",
      },
    },
    cancer: {
      en: {
        focus: "A year to care for home and heart — your intuition is your guide in 2026.",
        guidance:
          "2026 brings family and home to the front of your life. Keep one weekly ritual with loved ones — a meal, a call, a walk together — and trust the quiet feeling that tells you what matters. When Jupiter enters Cancer, warmth at home grows, and your care returns to you in kind.",
        remedy: "Cook one favourite family meal each week, and eat it together without hurry.",
      },
      hi: {
        focus: "घर और दिल की देखभाल का साल — 2026 में आपका अंतर्ज्ञान ही आपका मार्गदर्शक है।",
        guidance:
          "2026 में परिवार और घर आपके जीवन में सबसे आगे आते हैं। अपनों के साथ हफ्ते की एक रस्म रखें — खाना, कॉल, साथ सैर — और उस शांत भावना पर भरोसा करें जो बताती है कि क्या मायने रखता है। जब गुरु कर्क में आता है, तो घर की गर्मजोशी बढ़ती है, और आपकी देखभाल उसी रूप में लौटती है।",
        remedy: "हर हफ्ते परिवार का एक पसंदीदा खाना बनाएँ, और बिना जल्दबाज़ी के साथ खाएँ।",
      },
    },
    leo: {
      en: {
        focus: "A year to lead with warmth — your light lifts the people around you.",
        guidance:
          "In 2026, quiet leadership suits you more than loud promises. Take the lead on one project, encourage others openly, and share the credit. Generosity returns steadily from people who remember how you made them feel, so lead with a warm heart and a calm plan.",
        remedy: "Appreciate one person sincerely each week — in words, not just in thought.",
      },
      hi: {
        focus: "गर्मजोशी से नेतृत्व का साल — आपकी रोशनी आसपास के लोगों को उठाती है।",
        guidance:
          "2026 में ऊँचे वादों से ज़्यादा शांत नेतृत्व आपको सूट करता है। एक प्रोजेक्ट की अगुवाई करें, दूसरों को खुलकर प्रोत्साहित करें, और श्रेय बाँटें। उदारता उन लोगों से धीरे-धीरे लौटती है जिन्हें याद है कि आपने उन्हें कैसा महसूस कराया, इसलिए गर्म दिल और शांत योजना के साथ आगे बढ़ें।",
        remedy: "हर हफ्ते एक व्यक्ति की सच्चे मन से सराहना करें — सिर्फ सोच में नहीं, शब्दों में।",
      },
    },
    virgo: {
      en: {
        focus: "A year to make things work better — your care and craft pay off in 2026.",
        guidance:
          "This year rewards attention to detail. Improve one routine, fix one small flaw each month, and leave things tidier than you found them. Health follows routine: sleep on time, eat simply, and walk a little every day — small habits add up to a strong year.",
        remedy: "Keep a simple daily checklist of three things — health, work, rest — and tick them off.",
      },
      hi: {
        focus: "चीज़ों को बेहतर बनाने का साल — 2026 में आपकी देखभाल और हुनर का फल मिलेगा।",
        guidance:
          "इस साल बारीकी पर ध्यान का फल मिलता है। एक दिनचर्या सुधारें, हर महीने एक छोटी खामी ठीक करें, और चीज़ों को पहले से साफ-सुथरा छोड़ें। सेहत दिनचर्या के पीछे चलती है: समय पर सोएँ, साधारण खाएँ, रोज़ थोड़ा चलें — छोटी आदतें मिलकर मज़बूत साल बनाती हैं।",
        remedy: "रोज़ की तीन चीज़ों की साधारण सूची रखें — सेहत, काम, आराम — और उन्हें पूरा करके टिक करें।",
      },
    },
    libra: {
      en: {
        focus: "A year for fair deals and calm partnerships — balance is your strength.",
        guidance:
          "In 2026, partnerships shape your year. Discuss money and plans openly, and decide together rather than alone. When both sides feel heard, agreements last — and a beautiful shared moment each week does more for love than a long debate ever could.",
        remedy: "Have one calm, honest money talk with your partner every month — early, not late.",
      },
      hi: {
        focus: "निष्पक्ष सौदों और शांत साझेदारी का साल — संतुलन ही आपकी ताकत है।",
        guidance:
          "2026 में साझेदारियाँ आपका साल तय करती हैं। पैसे और योजनाओं पर खुलकर चर्चा करें, और अकेले के बजाय साथ फैसला करें। जब दोनों पक्षों को सुना हुआ लगे, तो समझौते टिकते हैं — और हफ्ते का एक सुंदर साझा पल लंबी बहस से प्रेम के लिए ज़्यादा करता है।",
        remedy: "हर महीने अपने साथी के साथ एक शांत, ईमानदार पैसे की बातचीत करें — देर से नहीं, जल्दी।",
      },
    },
    scorpio: {
      en: {
        focus: "A year to go deep and finish well — one thing at a time, fully done.",
        guidance:
          "Depth is your gift in 2026. Choose one important matter each season and see it through to the end. Let go of one old grudge — carrying it costs you more than anyone else. Quiet research before a big decision saves more than quick advice ever will.",
        remedy: "Write down one worry each month, then write one small step that eases it.",
      },
      hi: {
        focus: "गहराई में जाने और अच्छी तरह पूरा करने का साल — एक बार में एक काम, पूरी तरह।",
        guidance:
          "2026 में गहराई आपकी पूँजी है। हर मौसम में एक ज़रूरी बात चुनें और उसे अंत तक निभाएँ। एक पुराना द्वेष छोड़ दें — उसे ढोने की कीमत किसी और से ज़्यादा आपको चुकानी पड़ती है। बड़े फैसले से पहले शांत शोध, तेज़ सलाह से ज़्यादा बचाता है।",
        remedy: "हर महीने एक चिंता लिखें, फिर एक छोटा कदम लिखें जो उसे हल्का करे।",
      },
    },
    sagittarius: {
      en: {
        focus: "A year to aim higher, step by step — big dreams need small, steady steps.",
        guidance:
          "In 2026, hope grows when it has a date and a first step. Plan one journey — of learning, travel, or work — and take the first lesson or first booking early in the year. Promise only what you can actually do; a kept small promise builds more trust than a grand one.",
        remedy: "Set aside a little time each week to learn something that excites you.",
      },
      hi: {
        focus: "कदम-दर-कदम ऊँचा लक्ष्य रखने का साल — बड़े सपनों को छोटे, स्थिर कदम चाहिए।",
        guidance:
          "2026 में उम्मीद तब बढ़ती है जब उसकी तारीख और पहला कदम हो। एक यात्रा की योजना बनाएँ — सीखने की, घूमने की, या काम की — और साल की शुरुआत में पहला पाठ या पहली बुकिंग लें। सिर्फ उतना वादा करें जितना आप सच में कर सकें; निभाया गया छोटा वादा, बड़े वादे से ज़्यादा भरोसा बनाता है।",
        remedy: "हर हफ्ते थोड़ा समय निकालकर कुछ ऐसा सीखें जो आपको उत्साहित करे।",
      },
    },
    capricorn: {
      en: {
        focus: "A year where patience pays — slow, sure building is your way in 2026.",
        guidance:
          "Work steadily this year, keep your word, and let results speak. A plan written down is already half done — review it on the first Sunday of every month. Rest is part of the plan, not a break from it, so stop on time and tomorrow's work will be better for it.",
        remedy: "Review your year's plan on the first Sunday of every month for ten minutes, and adjust one thing.",
      },
      hi: {
        focus: "धैर्य का फल मिलने का साल — 2026 में धीरे और पक्का बनाना ही आपका रास्ता है।",
        guidance:
          "इस साल स्थिरता से काम करें, अपना वचन निभाएँ, और नतीजों को बोलने दें। लिखी हुई योजना आधी पूरी हो चुकी होती है — हर महीने के पहले रविवार को उसकी समीक्षा करें। आराम योजना का हिस्सा है, उससे छुट्टी नहीं, इसलिए समय पर रुकें और कल का काम उसके कारण बेहतर होगा।",
        remedy: "हर महीने के पहले रविवार को दस मिनट साल की योजना की समीक्षा करें, और एक चीज़ सुधारें।",
      },
    },
    aquarius: {
      en: {
        focus: "A year for new ideas and true friends — share one plan, listen well.",
        guidance:
          "Friends and ideas matter most in 2026. Share one plan with people you trust, and listen as much as you speak. Thinking differently is your strength — independence with kindness wins support, and one small practical step can turn a good idea into something real.",
        remedy: "Call one old friend every month, just to ask how they are.",
      },
      hi: {
        focus: "नए विचारों और सच्चे दोस्तों का साल — एक योजना बाँटें, ध्यान से सुनें।",
        guidance:
          "2026 में दोस्त और विचार सबसे ज़्यादा मायने रखते हैं। एक योजना उन लोगों के साथ बाँटें जिन पर भरोसा है, और जितना बोलें उतना सुनें भी। अलग सोचना आपकी ताकत है — दयालुता वाली स्वतंत्रता को साथ मिलता है, और एक छोटा व्यावहारिक कदम अच्छे विचार को हकीकत बना सकता है।",
        remedy: "हर महीने एक पुराने दोस्त को कॉल करें, बस यह पूछने के लिए कि वह कैसा है।",
      },
    },
    pisces: {
      en: {
        focus: "A year to dream, then do one thing — imagination with one outlet.",
        guidance:
          "With Saturn in your own sign through much of 2026, gentle discipline helps your dreams take shape. Give your imagination one outlet — paint, write, sing, or walk and dream — and protect one hour for yourself each day, so your kindness stays joyful instead of turning into tiredness.",
        remedy: "Keep a small dream notebook by your bed, and write one line each night.",
      },
      hi: {
        focus: "सपने देखने, फिर एक काम करने का साल — एक रास्ते वाली कल्पना।",
        guidance:
          "2026 के ज़्यादातर हिस्से में शनि आपकी ही राशि में है, इसलिए नरम अनुशासन आपके सपनों को आकार लेने में मदद करता है। अपनी कल्पना को एक रास्ता दें — पेंट करें, लिखें, गाएँ, या चलें और सपने देखें — और रोज़ अपने लिए एक घंटा बचाएँ, ताकि आपकी दयालुता थकान में बदलने के बजाय खुश रहे।",
        remedy: "अपने बिस्तर के पास एक छोटी सपनों की नोटबुक रखें, और हर रात एक लाइन लिखें।",
      },
    },
  },
  "2027": {
    aries: {
      en: {
        focus: "A year of new beginnings — Saturn enters Aries, and your courage finds its purpose.",
        guidance:
          "2027 asks you to begin again, this time with patience. Saturn's arrival in Aries brings long-term lessons about how you use your energy, while Jupiter in Cancer and Leo warms home and heart. Start one bold thing in the first half of the year, and give it the whole year to grow.",
        remedy: "Write down one long-term goal for 2027, and take one small step toward it every week.",
      },
      hi: {
        focus: "नई शुरुआतों का साल — शनि मेष में आता है, और आपका साहस अपना मकसद पाता है।",
        guidance:
          "2027 आपसे फिर से शुरुआत करने को कहता है, इस बार धैर्य के साथ। शनि का मेष में आना आपकी ऊर्जा के इस्तेमाल के बारे में लंबी अवधि के सबक लाता है, जबकि कर्क और सिंह में गुरु घर और दिल को गर्मजोशी देता है। साल के पहले हिस्से में एक साहसी काम शुरू करें, और उसे बढ़ने के लिए पूरा साल दें।",
        remedy: "2027 के लिए एक लंबी अवधि का लक्ष्य लिखें, और हर हफ्ते उसकी ओर एक छोटा कदम उठाएँ।",
      },
    },
    taurus: {
      en: {
        focus: "A year to grow what you already built — steady gains, calmly kept.",
        guidance:
          "In 2027, your patience turns into visible results. Saturn in Aries asks you to rest more and push less, while Jupiter's warmth through Cancer and Leo favours family, learning, and honest work. Keep your routines, save a little each month, and enjoy the comfort you have earned.",
        remedy: "Keep one evening a week completely free — no work, no phone, just rest and good food.",
      },
      hi: {
        focus: "जो आपने पहले ही बनाया है उसे बढ़ाने का साल — स्थिर लाभ, शांति से संभाले हुए।",
        guidance:
          "2027 में आपका धैर्य दिखने वाले नतीजों में बदलता है। मेष में शनि आपसे ज़्यादा आराम और कम धक्का माँगता है, जबकि कर्क और सिंह से गुरु की गर्मजोशी परिवार, सीखने और ईमानदार काम के पक्ष में है। अपनी दिनचर्या रखें, हर महीने थोड़ा बचाएँ, और जो सुकून आपने कमाया है उसका आनंद लें।",
        remedy: "हफ्ते की एक शाम पूरी तरह खाली रखें — कोई काम नहीं, कोई फोन नहीं, सिर्फ आराम और अच्छा खाना।",
      },
    },
    gemini: {
      en: {
        focus: "A year to turn talk into work — one skill, one honest plan, finished well.",
        guidance:
          "2027 rewards finishing over starting. Jupiter in Cancer helps you earn through care and learning, while Saturn in Aries asks for focus instead of scattering. Pick one skill to master this year and one person to learn from — depth will take you further than speed.",
        remedy: "Spend one hour every week on a single skill, without switching to anything else.",
      },
      hi: {
        focus: "बात को काम में बदलने का साल — एक कला, एक ईमानदार योजना, अच्छी तरह पूरी।",
        guidance:
          "2027 में शुरू करने से ज़्यादा पूरा करने का फल मिलता है। कर्क में गुरु देखभाल और सीखने से कमाने में मदद करता है, जबकि मेष में शनि बिखराव के बजाय एकाग्रता माँगता है। इस साल एक कला चुनें जिसे निपुण करना है और एक व्यक्ति जिससे सीखना है — गहराई आपको गति से आगे ले जाएगी।",
        remedy: "हर हफ्ते एक घंटा एक ही कला पर लगाएँ, बिना किसी और चीज़ पर जाए।",
      },
    },
    cancer: {
      en: {
        focus: "A year when home shines — Jupiter in Cancer brings warmth to your whole year.",
        guidance:
          "2027 is your year of warmth. With Jupiter in your own sign, family, home, and honest feelings grow stronger, while Saturn in Aries gently asks you to protect your energy at work. Say what you need plainly, rest when you are tired, and let the people you love know they matter.",
        remedy: "Tell one loved person every week, in words, that you appreciate them.",
      },
      hi: {
        focus: "घर के चमकने का साल — कर्क में गुरु पूरे साल को गर्मजोशी देता है।",
        guidance:
          "2027 आपका गर्मजोशी का साल है। गुरु आपकी ही राशि में है, इसलिए परिवार, घर और ईमानदार भावनाएँ मज़बूत होती हैं, जबकि मेष में शनि धीरे से कहता है कि काम में अपनी ऊर्जा बचाएँ। जो चाहिए वह साफ-साफ कहें, थके हों तो आराम करें, और अपने प्रिय लोगों को बताएँ कि वे मायने रखते हैं।",
        remedy: "हर हफ्ते एक प्रिय व्यक्ति को शब्दों में बताएँ कि आप उनकी कद्र करते हैं।",
      },
    },
    leo: {
      en: {
        focus: "A year to shine with purpose — Jupiter enters Leo, and your warmth leads.",
        guidance:
          "In 2027, your light gets a bigger stage. As Jupiter moves into Leo, your generosity and creativity are noticed more, and Saturn in Aries asks you to aim that energy at one goal that truly matters. Lead one project with heart, share the credit, and let steady work carry your name.",
        remedy: "Start one creative project in 2027 — a page, a song, a plan — and give it an hour a week.",
      },
      hi: {
        focus: "मकसद के साथ चमकने का साल — गुरु सिंह में आता है, और आपकी गर्मजोशी आगे बढ़ती है।",
        guidance:
          "2027 में आपकी रोशनी को बड़ा मंच मिलता है। जैसे-जैसे गुरु सिंह में आता है, आपकी उदारता और रचनात्मकता ज़्यादा देखी जाती है, और मेष में शनि कहता है कि उस ऊर्जा को एक लक्ष्य पर लगाएँ जो सच में मायने रखता है। दिल से एक प्रोजेक्ट की अगुवाई करें, श्रेय बाँटें, और स्थिर काम को अपना नाम आगे बढ़ाने दें।",
        remedy: "2027 में एक रचनात्मक प्रोजेक्ट शुरू करें — पेज, गाना, योजना — और उसे हफ्ते में एक घंटा दें।",
      },
    },
    virgo: {
      en: {
        focus: "A year to simplify — fewer tasks, done better, with time for yourself.",
        guidance:
          "2027 asks you to choose less and do it well. Saturn in Aries teaches you to stop redoing what is already good enough, while Jupiter in Cancer and Leo favours learning and warm friendships. Fix one routine each season, and keep one hour a day that belongs only to you.",
        remedy: "Each morning, pick just three tasks — and let the rest wait until tomorrow.",
      },
      hi: {
        focus: "सरल बनाने का साल — कम काम, बेहतर तरीके से, और अपने लिए समय।",
        guidance:
          "2027 आपसे कम चुनने और उसे अच्छी तरह करने को कहता है। मेष में शनि सिखाता है कि जो पहले से काफी अच्छा है उसे दोबारा न करें, जबकि कर्क और सिंह में गुरु सीखने और गर्म दोस्ती के पक्ष में है। हर मौसम में एक दिनचर्या ठीक करें, और दिन का एक घंटा सिर्फ अपने लिए रखें।",
        remedy: "हर सुबह सिर्फ तीन काम चुनें — और बाकी को कल तक इंतज़ार करने दें।",
      },
    },
    libra: {
      en: {
        focus: "A year for honest partnerships — decide together, grow together.",
        guidance:
          "In 2027, the best decisions are shared ones. Saturn in Aries asks you to speak your own needs clearly instead of only keeping the peace, while Jupiter's warmth supports love and friendship. One calm, honest talk each month keeps every partnership — at home and at work — steady and kind.",
        remedy: "Once a month, ask your partner one honest question — and listen fully to the answer.",
      },
      hi: {
        focus: "ईमानदार साझेदारी का साल — साथ फैसला करें, साथ बढ़ें।",
        guidance:
          "2027 में सबसे अच्छे फैसले साझा फैसले होते हैं। मेष में शनि आपसे कहता है कि सिर्फ शांति बनाए रखने के बजाय अपनी ज़रूरतें साफ-साफ कहें, जबकि गुरु की गर्मजोशी प्रेम और दोस्ती को सहारा देती है। हर महीने एक शांत, ईमानदार बातचीत हर साझेदारी को — घर और काम में — स्थिर और दयालु रखती है।",
        remedy: "महीने में एक बार अपने साथी से एक ईमानदार सवाल पूछें — और जवाब को पूरा सुनें।",
      },
    },
    scorpio: {
      en: {
        focus: "A year of quiet transformation — let go of one old weight, grow lighter.",
        guidance:
          "2027 brings slow, real change. Saturn in Aries asks for patience with yourself, while Jupiter in Cancer and Leo brings warmth from family and friends. Choose one habit to change this year — just one — and give it months, not days. Small, steady change lasts.",
        remedy: "Each month, write one thing you are ready to leave behind — and one thing you want to grow.",
      },
      hi: {
        focus: "शांत बदलाव का साल — एक पुराना बोझ छोड़ें, हल्के हो जाएँ।",
        guidance:
          "2027 धीरे, सच्चा बदलाव लाता है। मेष में शनि खुद के प्रति धैर्य माँगता है, जबकि कर्क और सिंह में गुरु परिवार और दोस्तों से गर्मजोशी लाता है। इस साल एक आदत बदलने के लिए चुनें — सिर्फ एक — और उसे दिन नहीं, महीने दें। छोटा, स्थिर बदलाव टिकता है।",
        remedy: "हर महीने एक चीज़ लिखें जिसे आप पीछे छोड़ने को तैयार हैं — और एक चीज़ जिसे आप बढ़ाना चाहते हैं।",
      },
    },
    sagittarius: {
      en: {
        focus: "A year to aim far — and walk there one steady step at a time.",
        guidance:
          "In 2027, your dreams get a practical shape. Saturn in Aries asks you to plan before you leap, while Jupiter in Cancer and Leo supports learning, travel, and honest friendships. Book the first lesson or the first ticket early — hope with a date becomes a plan.",
        remedy: "Plan one journey for 2027 — learning, travel, or work — and take its first step this month.",
      },
      hi: {
        focus: "दूर लक्ष्य रखने का साल — और वहाँ एक स्थिर कदम से चलकर पहुँचने का।",
        guidance:
          "2027 में आपके सपनों को व्यावहारिक आकार मिलता है। मेष में शनि छलाँग से पहले योजना माँगता है, जबकि कर्क और सिंह में गुरु सीखने, यात्रा और ईमानदार दोस्ती को सहारा देता है। पहला पाठ या पहला टिकट जल्दी बुक करें — तारीख वाली उम्मीद योजना बन जाती है।",
        remedy: "2027 के लिए एक यात्रा की योजना बनाएँ — सीखने की, घूमने की, या काम की — और इस महीने उसका पहला कदम उठाएँ।",
      },
    },
    capricorn: {
      en: {
        focus: "A year to lead at work — your steady years of effort get noticed in 2027.",
        guidance:
          "2027 rewards the builder in you. Saturn in Aries asks for fresh courage at work — speak up for one idea you believe in — while Jupiter's warmth through Cancer and Leo supports home and close bonds. Keep your word, rest on time, and let your results speak louder than any promise.",
        remedy: "Speak up for one good idea at work each month — calmly, with a clear plan.",
      },
      hi: {
        focus: "काम में अगुवाई का साल — 2027 में आपकी सालों की स्थिर मेहनत देखी जाती है।",
        guidance:
          "2027 में आपके अंदर के निर्माता का फल मिलता है। मेष में शनि काम में ताज़ा साहस माँगता है — एक विचार के लिए बोलें जिसमें आप विश्वास करते हैं — जबकि कर्क और सिंह से गुरु की गर्मजोशी घर और करीबी रिश्तों को सहारा देती है। अपना वचन निभाएँ, समय पर आराम करें, और नतीजों को किसी भी वादे से ज़ोर से बोलने दें।",
        remedy: "हर महीने काम में एक अच्छे विचार के लिए बोलें — शांति से, साफ योजना के साथ।",
      },
    },
    aquarius: {
      en: {
        focus: "A year to build your idea — friends help, but one small step is yours to take.",
        guidance:
          "In 2027, one of your ideas is ready to become real. Saturn in Aries asks for a practical first step instead of waiting for the perfect moment, while Jupiter in Cancer and Leo brings supportive friends. Share the plan with one trusted person, listen honestly, and begin small.",
        remedy: "Take the smallest possible first step on your best idea this month — and tell one friend.",
      },
      hi: {
        focus: "अपने विचार को बनाने का साल — दोस्त मदद करते हैं, पर एक छोटा कदम आपका है।",
        guidance:
          "2027 में आपका एक विचार हकीकत बनने को तैयार है। मेष में शनि परफेक्ट पल का इंतज़ार करने के बजाय एक व्यावहारिक पहला कदम माँगता है, जबकि कर्क और सिंह में गुरु सहायक दोस्त लाता है। योजना एक भरोसेमंद व्यक्ति के साथ बाँटें, ईमानदारी से सुनें, और छोटा शुरू करें।",
        remedy: "इस महीने अपने सबसे अच्छे विचार पर सबसे छोटा संभव पहला कदम उठाएँ — और एक दोस्त को बताएँ।",
      },
    },
    pisces: {
      en: {
        focus: "A year to rest, create, and begin again — gently, in your own time.",
        guidance:
          "With Saturn leaving your sign in 2027, a long, heavy season lifts. Jupiter in Cancer and Leo brings warmth, creativity, and kind people close to you. Protect one hour for yourself each day, create one thing you love, and let the new year begin slowly — there is no hurry to become someone else.",
        remedy: "Create one small thing each week — a song, a sketch, a few lines — just for yourself.",
      },
      hi: {
        focus: "आराम करने, रचने और फिर से शुरू करने का साल — धीरे से, अपने समय में।",
        guidance:
          "2027 में शनि के आपकी राशि से निकलने के साथ, एक लंबा, भारी मौसम उठता है। कर्क और सिंह में गुरु गर्मजोशी, रचनात्मकता और दयालु लोगों को आपके करीब लाता है। रोज़ अपने लिए एक घंटा बचाएँ, एक चीज़ बनाएँ जिसे आप प्यार करते हैं, और नए साल को धीरे से शुरू होने दें — कोई और बनने की कोई जल्दी नहीं है।",
        remedy: "हर हफ्ते एक छोटी चीज़ बनाएँ — गाना, स्केच, कुछ लाइनें — सिर्फ अपने लिए।",
      },
    },
  },
};

/** Is saal + rashi ka content (en/hi) — nahi mila to undefined. */
export function getYearlyContent(year: YearlyYear, slug: string): YearlyContentLang | undefined {
  return YEARLY_CONTENT[year]?.[slug];
}

/** Sign page ka meta title — en/hi template, rashi ka naam usi bhasha me. */
export function yearlyMetaTitle(year: YearlyYear, sign: YearlySign, lang: string): string {
  const name = lang === "hi" ? sign.hindiName : sign.slug.charAt(0).toUpperCase() + sign.slug.slice(1);
  const yearName = lang === "hi" ? YEARLY_NAMES[year].hi : YEARLY_NAMES[year].en;
  return `${name} ${yearName} | GitaTalk`;
}

/** Sign page ka meta description — rashi ka apna focus, isliye har page alag. */
export function yearlyMetaDescription(year: YearlyYear, slug: string, lang: string): string {
  const content = getYearlyContent(year, slug);
  const cl = lang === "hi" ? "hi" : "en";
  const focus = content?.[cl].focus ?? "";
  const suffix =
    cl === "hi"
      ? " GitaTalk पर मुफ्त राशिफल — शांत, उम्मीद भरा मार्गदर्शन।"
      : " Free rashifal on GitaTalk — calm, hopeful guidance.";
  return `${focus}${suffix}`;
}

/** Index page ka meta title. */
export function yearlyIndexMetaTitle(year: YearlyYear, lang: string): string {
  const yearName = lang === "hi" ? YEARLY_NAMES[year].hi : YEARLY_NAMES[year].en;
  return `${yearName} — All 12 Zodiac Signs | GitaTalk`;
}

/** Index page ka meta description. */
export function yearlyIndexMetaDescription(year: YearlyYear, lang: string): string {
  const cl = lang === "hi" ? "hi" : "en";
  return cl === "hi"
    ? `${YEARLY_NAMES[year].hi} — सभी 12 राशियों का पूरे साल का मार्गदर्शन, GitaTalk पर मुफ्त। शांत, उम्मीद भरा राशिफल पढ़ें।`
    : `${YEARLY_NAMES[year].en} — guidance for all 12 zodiac signs for the whole year, free on GitaTalk. Calm, hopeful rashifal.`;
}
