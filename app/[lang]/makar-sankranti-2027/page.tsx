// app/[lang]/makar-sankranti-2027/page.tsx — Makar Sankranti 2027
// dedicated festival page (hi / hinglish / en). Audit 2026-12-29 me kami
// mili: Jan 2027 monthly + yearly-2027 pages live the, lekin Makar
// Sankranti ka apna page nahi tha — sirf generic panchang tha.
// Poora text server HTML me hai (koi client fetch nahi), taaki Google
// date/muhurat/daan seedha padh sake. Tone: prem, bina darr, bina
// fixed price, ek saaf FREE line.
// Date facts (Drik Panchang parampara, kai panchangon me ek jaise):
// Surya 14 Jan 2027 raat ~9:10 baje Makar me pravesh karte hain
// (suryaast ke baad), isliye snan-daan ka punya kaal agle din
// 15 Jan 2027 (Shukravaar) suryoday se hai. Delhi punya kaal
// 7:15 AM–5:46 PM, maha punya kaal 7:15–9:00 AM; har shahar me
// suryoday ke hisaab se samay thoda badalta hai.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteBottomNav from "@/components/SiteBottomNav";

const LANGS = ["hi", "hinglish", "en"] as const;
type Lang = (typeof LANGS)[number];

const SITE_URL = "https://www.gitatalk.in";
const PATH = "/makar-sankranti-2027";

export const dynamicParams = false;
export const revalidate = 86400;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

const META: Record<Lang, { title: string; description: string }> = {
  hi: {
    title: "मकर संक्रांति 2027 कब है? 15 जनवरी — शुभ मुहूर्त, स्नान-दान समय",
    description:
      "मकर संक्रांति 2027 शुक्रवार 15 जनवरी को है। पुण्य काल, महा पुण्य काल, स्नान-दान का समय और तिल-गुड़ दान की जानकारी — साथ में पहली चैट FREE।",
  },
  hinglish: {
    title: "Makar Sankranti 2027 Kab Hai? 15 January — Shubh Muhurat, Snan-Daan Time",
    description:
      "Makar Sankranti 2027 Friday 15 January ko hai. Punya kaal, maha punya kaal, snan-daan ka time aur til-gud daan ki jaankari — First Chat FREE.",
  },
  en: {
    title: "Makar Sankranti 2027 Date: 15 January — Punya Kaal, Snan-Daan Time",
    description:
      "Makar Sankranti 2027 falls on Friday, 15 January. Punya kaal, maha punya kaal, snan-daan timings and what to give — First Chat FREE.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!LANGS.includes(lang as Lang)) return {};
  const meta = META[lang as Lang];
  const url = `${SITE_URL}/${lang}${PATH}`;
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: url,
      languages: {
        hi: `${SITE_URL}/hi${PATH}`,
        "hi-Latn": `${SITE_URL}/hinglish${PATH}`,
        en: `${SITE_URL}/en${PATH}`,
        "x-default": `${SITE_URL}/en${PATH}`,
      },
    },
    openGraph: { title: meta.title, description: meta.description, url, siteName: "GitaTalk", type: "website" },
  };
}

type Content = {
  h1: string;
  intro: string;
  facts: [string, string][];
  sections: { h2: string; paras: string[] }[];
  faqTitle: string;
  faqs: [string, string][];
  freeLine: string;
  chatCta: string;
  chatSub: string;
  kundliCta: string;
  panchangCta: string;
  yearlyCta: string;
};

const CONTENT: Record<Lang, Content> = {
  hi: {
    h1: "मकर संक्रांति 2027 — 15 जनवरी, शुक्रवार",
    intro:
      "मकर संक्रांति 2027 में शुक्रवार, 15 जनवरी को मनाई जाएगी। सूर्य 14 जनवरी की रात लगभग 9:10 बजे मकर राशि में प्रवेश करते हैं — सूर्यास्त के बाद — इसलिए स्नान, सूर्य अर्घ्य और दान अगले दिन 15 जनवरी की सुबह सूर्योदय से किया जाएगा। इसी दिन से खरमास समाप्त होता है और शुभ कार्यों के मुहूर्त फिर खुलते हैं।",
    facts: [
      ["त्योहार का दिन", "शुक्रवार, 15 जनवरी 2027"],
      ["सूर्य का मकर प्रवेश", "14 जनवरी 2027, रात लगभग 9:10 बजे"],
      ["पुण्य काल (दिल्ली)", "15 जनवरी, सुबह 7:15 – शाम 5:46"],
      ["महा पुण्य काल (दिल्ली)", "15 जनवरी, सुबह 7:15 – 9:00"],
      ["दान में क्या दें", "तिल, गुड़, खिचड़ी, कंबल, गरम कपड़े"],
    ],
    sections: [
      {
        h2: "स्नान और दान का शुभ समय",
        paras: [
          "पुण्य काल सूर्योदय से सूर्यास्त तक रहता है, और सुबह का पहला भाग — महा पुण्य काल — स्नान और दान के लिए सबसे अच्छा माना जाता है। दिल्ली में यह समय सुबह 7:15 से 9:00 बजे तक है। आपके शहर में सूर्योदय का समय अलग होगा, इसलिए अपने शहर के सूर्योदय से पहला डेढ़-दो घंटा ही सबसे शुभ समझें।",
          "नदी या संगम पर स्नान संभव हो तो वहाँ करें, नहीं तो घर पर पानी में थोड़ा गंगाजल और तिल मिलाकर स्नान करें। इसके बाद सूर्य को जल का अर्घ्य दें और तिल-गुड़ खाकर दिन की शुरुआत करें।",
        ],
      },
      {
        h2: "दान में क्या देना अच्छा है",
        paras: [
          "मकर संक्रांति पर तिल और गुड़ का दान सबसे प्रमुख है। इसके साथ खिचड़ी, कंबल, गरम कपड़े या गरम खाना किसी ज़रूरतमंद को देना बहुत शुभ माना जाता है। दान दिल से दिया गया छोटा-सा अन्न भी उतना ही मूल्यवान है — दिखावा नहीं, भावना मायने रखती है।",
          "उत्तर भारत में इस दिन खिचड़ी खाई और खिलाई जाती है, इसलिए इसे खिचड़ी पर्व भी कहते हैं। दक्षिण में यही दिन पोंगल और पंजाब में लोहड़ी के आसपास मनाया जाता है — नाम अलग हैं, भावना एक ही है: नई फसल और सूर्य के प्रति आभार।",
        ],
      },
      {
        h2: "2027 में आपकी राशि के लिए यह दिन",
        paras: [
          "सूर्य का मकर में प्रवेश उत्तरायण की शुरुआत है — दिन धीरे-धीरे बड़े होने लगते हैं। अपनी राशि का पूरे साल का मार्गदर्शन देखने के लिए वार्षिक राशिफल 2027 पढ़ें, और अपनी कुंडली के हिसाब से व्यक्तिगत मार्गदर्शन के लिए ज्योतिषी से बात करें।",
        ],
      },
    ],
    faqTitle: "अक्सर पूछे जाने वाले सवाल",
    faqs: [
      [
        "मकर संक्रांति 2027 में 14 जनवरी को है या 15 जनवरी को?",
        "15 जनवरी 2027, शुक्रवार को। सूर्य 14 जनवरी की रात सूर्यास्त के बाद मकर में प्रवेश करते हैं, इसलिए स्नान-दान 15 जनवरी की सुबह होगा।",
      ],
      [
        "स्नान और दान का सबसे अच्छा समय क्या है?",
        "15 जनवरी की सुबह सूर्योदय के बाद का पहला डेढ़-दो घंटा (महा पुण्य काल) सबसे अच्छा है। दिल्ली में यह सुबह 7:15 से 9:00 बजे तक है; अपने शहर के सूर्योदय के अनुसार समय देखें।",
      ],
      [
        "मकर संक्रांति पर क्या दान करना चाहिए?",
        "तिल, गुड़, खिचड़ी, कंबल और गरम कपड़े का दान शुभ माना जाता है। किसी ज़रूरतमंद को गरम खाना खिलाना भी उतना ही पुण्य देता है।",
      ],
    ],
    freeLine: "मकर संक्रांति की जानकारी बिल्कुल FREE है — अपनी राशि का 2027 राशिफल भी मुफ्त पढ़ें।",
    chatCta: "ज्योतिषी से चैट करें",
    chatSub: "पहली चैट FREE — कोई प्रति-मिनट चार्ज नहीं, 100% प्राइवेट।",
    kundliCta: "अपनी मुफ्त कुंडली बनाएँ",
    panchangCta: "आज का पंचांग देखें",
    yearlyCta: "वार्षिक राशिफल 2027 पढ़ें",
  },
  hinglish: {
    h1: "Makar Sankranti 2027 — 15 January, Friday",
    intro:
      "Makar Sankranti 2027 me Friday, 15 January ko manayi jayegi. Surya 14 January ki raat lagbhag 9:10 baje Makar rashi me pravesh karte hain — suryaast ke baad — isliye snan, Surya arghya aur daan agle din 15 January ki subah suryoday se kiya jayega. Isi din se Kharmas khatam hota hai aur shubh kaamon ke muhurat phir khulte hain.",
    facts: [
      ["Tyohar ka din", "Friday, 15 January 2027"],
      ["Surya ka Makar pravesh", "14 January 2027, raat lagbhag 9:10 baje"],
      ["Punya kaal (Delhi)", "15 January, subah 7:15 – shaam 5:46"],
      ["Maha punya kaal (Delhi)", "15 January, subah 7:15 – 9:00"],
      ["Daan me kya dein", "Til, gud, khichdi, kambal, garam kapde"],
    ],
    sections: [
      {
        h2: "Snan aur daan ka shubh samay",
        paras: [
          "Punya kaal suryoday se suryaast tak rehta hai, aur subah ka pehla hissa — maha punya kaal — snan aur daan ke liye sabse achha mana jata hai. Delhi me ye samay subah 7:15 se 9:00 baje tak hai. Aapke shahar me suryoday ka samay alag hoga, isliye apne shahar ke suryoday se pehla dedh-do ghanta hi sabse shubh samjhein.",
          "Nadi ya sangam par snan ho sake to wahan karein, nahi to ghar par paani me thoda Gangajal aur til milakar snan karein. Iske baad Surya ko jal ka arghya dein aur til-gud khakar din ki shuruaat karein.",
        ],
      },
      {
        h2: "Daan me kya dena achha hai",
        paras: [
          "Makar Sankranti par til aur gud ka daan sabse pramukh hai. Iske saath khichdi, kambal, garam kapde ya garam khana kisi zarooratmand ko dena bahut shubh mana jata hai. Dil se diya gaya chhota-sa ann bhi utna hi keemti hai — dikhava nahi, bhavna mayne rakhti hai.",
          "Uttar Bharat me is din khichdi khayi aur khilayi jati hai, isliye ise Khichdi parv bhi kehte hain. Dakshin me yahi din Pongal aur Punjab me Lohri ke aas-paas manaya jata hai — naam alag hain, bhavna ek hi hai: nayi fasal aur Surya ke prati aabhar.",
        ],
      },
      {
        h2: "2027 me aapki rashi ke liye ye din",
        paras: [
          "Surya ka Makar me pravesh Uttarayan ki shuruaat hai — din dheere-dheere bade hone lagte hain. Apni rashi ka poore saal ka margdarshan dekhne ke liye Yearly Rashifal 2027 padhein, aur apni kundli ke hisaab se personal margdarshan ke liye jyotishi se baat karein.",
        ],
      },
    ],
    faqTitle: "Aksar poochhe jaane wale sawal",
    faqs: [
      [
        "Makar Sankranti 2027 me 14 January ko hai ya 15 January ko?",
        "15 January 2027, Friday ko. Surya 14 January ki raat suryaast ke baad Makar me pravesh karte hain, isliye snan-daan 15 January ki subah hoga.",
      ],
      [
        "Snan aur daan ka sabse achha samay kya hai?",
        "15 January ki subah suryoday ke baad ka pehla dedh-do ghanta (maha punya kaal) sabse achha hai. Delhi me ye subah 7:15 se 9:00 baje tak hai; apne shahar ke suryoday ke hisaab se samay dekhein.",
      ],
      [
        "Makar Sankranti par kya daan karna chahiye?",
        "Til, gud, khichdi, kambal aur garam kapdon ka daan shubh mana jata hai. Kisi zarooratmand ko garam khana khilana bhi utna hi punya deta hai.",
      ],
    ],
    freeLine: "Makar Sankranti ki jaankari bilkul FREE hai — apni rashi ka 2027 rashifal bhi muft padhein.",
    chatCta: "Jyotishi se chat karein",
    chatSub: "Pehli chat FREE — koi per-minute charge nahi, 100% private.",
    kundliCta: "Apni muft kundli banayein",
    panchangCta: "Aaj ka panchang dekhein",
    yearlyCta: "Yearly Rashifal 2027 padhein",
  },
  en: {
    h1: "Makar Sankranti 2027 — Friday, 15 January",
    intro:
      "Makar Sankranti will be observed on Friday, 15 January 2027. The Sun enters Makara (Capricorn) on the night of 14 January at about 9:10 PM, after sunset, so the holy bath, Surya arghya and daan are done the next morning, 15 January, from sunrise. Kharmas ends with this day and auspicious muhurats open again.",
    facts: [
      ["Festival day", "Friday, 15 January 2027"],
      ["Sun enters Makara", "14 January 2027, about 9:10 PM"],
      ["Punya kaal (Delhi)", "15 January, 7:15 AM – 5:46 PM"],
      ["Maha punya kaal (Delhi)", "15 January, 7:15 – 9:00 AM"],
      ["What to give", "Til, gud, khichdi, blankets, warm clothes"],
    ],
    sections: [
      {
        h2: "Best time for snan and daan",
        paras: [
          "Punya kaal runs from sunrise to sunset, and its first part — maha punya kaal — is considered best for the bath and giving. In Delhi this is 7:15 to 9:00 AM. Sunrise differs by city, so treat the first hour and a half to two hours after your city's sunrise as the most auspicious window.",
          "Bathe at a river or sangam if you can; otherwise bathe at home with a little Gangajal and til mixed in the water. Then offer water to the Sun and begin the day with til-gud.",
        ],
      },
      {
        h2: "What to give in daan",
        paras: [
          "Til and gud are the heart of Makar Sankranti giving. Khichdi, blankets, warm clothes or a hot meal for someone in need are all considered auspicious. A small offering given from the heart carries the same worth — the feeling matters, not the show.",
          "In North India khichdi is cooked and shared on this day, which is why it is also called the Khichdi festival. The same season is Pongal in the South and around Lohri in Punjab — different names, one feeling: gratitude for the new harvest and the Sun.",
        ],
      },
      {
        h2: "What this day means for your sign in 2027",
        paras: [
          "The Sun's entry into Makara begins Uttarayan — the days slowly grow longer. Read your Yearly Rashifal 2027 for the full year's guidance for your sign, and talk to an astrologer for guidance based on your own kundli.",
        ],
      },
    ],
    faqTitle: "Frequently asked questions",
    faqs: [
      [
        "Is Makar Sankranti 2027 on 14 or 15 January?",
        "Friday, 15 January 2027. The Sun enters Makara on the night of 14 January after sunset, so snan and daan are done on the morning of 15 January.",
      ],
      [
        "What is the best time for snan and daan?",
        "The first hour and a half to two hours after sunrise on 15 January (maha punya kaal). In Delhi this is 7:15 to 9:00 AM; check against your city's sunrise.",
      ],
      [
        "What should be given in daan on Makar Sankranti?",
        "Til, gud, khichdi, blankets and warm clothes are considered auspicious. Feeding someone in need a hot meal carries the same merit.",
      ],
    ],
    freeLine: "Makar Sankranti guidance is completely FREE — read your sign's 2027 rashifal free too.",
    chatCta: "Chat with an astrologer",
    chatSub: "First chat FREE — no per-minute meter, 100% private.",
    kundliCta: "Make your free kundli",
    panchangCta: "See today's panchang",
    yearlyCta: "Read Yearly Rashifal 2027",
  },
};

export default async function MakarSankranti2027Page({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!LANGS.includes(lang as Lang)) notFound();
  const c = CONTENT[lang as Lang];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-4 pb-24 pt-6">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <h1 className="text-2xl font-bold sm:text-3xl">{c.h1}</h1>
        <p className="mt-4 leading-relaxed">{c.intro}</p>

        <dl className="mt-6 space-y-2 rounded-2xl border p-4">
          {c.facts.map(([k, v]) => (
            <div key={k} className="flex flex-wrap gap-x-3">
              <dt className="font-semibold">{k}:</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>

        {c.sections.map((s) => (
          <section key={s.h2} className="mt-8">
            <h2 className="text-xl font-bold">{s.h2}</h2>
            {s.paras.map((p) => (
              <p key={p.slice(0, 32)} className="mt-3 leading-relaxed">
                {p}
              </p>
            ))}
          </section>
        ))}

        <p className="mt-8 font-medium">{c.freeLine}</p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <Link href={`/${lang}/chat`} className="rounded-2xl border p-4">
            <span className="font-bold">{c.chatCta}</span>
            <span className="mt-1 block text-sm opacity-80">{c.chatSub}</span>
          </Link>
          <Link href={`/${lang}/kundli`} className="rounded-2xl border p-4 font-bold">
            {c.kundliCta}
          </Link>
          <Link href={`/${lang}/panchang`} className="rounded-2xl border p-4 font-bold">
            {c.panchangCta}
          </Link>
          <Link href={`/${lang}/yearly-2027`} className="rounded-2xl border p-4 font-bold">
            {c.yearlyCta}
          </Link>
        </div>

        <section className="mt-10">
          <h2 className="text-xl font-bold">{c.faqTitle}</h2>
          {c.faqs.map(([q, a]) => (
            <div key={q} className="mt-4">
              <h3 className="font-semibold">{q}</h3>
              <p className="mt-1 leading-relaxed">{a}</p>
            </div>
          ))}
        </section>
      </main>
      <SiteBottomNav active="daily" />
    </>
  );
}
