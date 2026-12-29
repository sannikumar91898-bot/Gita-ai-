// app/[lang]/panchang/[city]/page.tsx — sheher ke hisab se asal Panchang.
// 10 bhasha (SANNI 2026-12-29).
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PANCHANG_CITIES, cityBySlug, dayChoghadiya, CHOGHADIYA_HI } from "@/lib/panchang-cities";
import { computePanchang } from "@/lib/panchang-calc";

export const revalidate = 3600;
const LANGS = ["en","hi","hinglish","te","ta","kn","bn","mr","gu","ml"] as const;
type Lang = typeof LANGS[number];
const L: Record<Lang,{today:string;intro:string;rows:string[];chog:string;kundli:string;chat:string;other:string}> = {
 en:{today:"Today's Panchang",intro:"Tithi, nakshatra, Rahukaal and Choghadiya by this city's sunrise. Tithi can change during the day, so the time is taken at sunrise.",rows:["Tithi","Day","Nakshatra","Yoga","Karana","Sunrise","Sunset","Rahukaal","Abhijit Muhurat (approx)"],chog:"Day Choghadiya",kundli:"Make your first Kundli FREE",chat:"First Chat FREE",other:"Panchang of other cities"},
 hi:{today:"आज का पंचांग",intro:"इस शहर के सूर्योदय के हिसाब से आज की तिथि, नक्षत्र, राहुकाल और चौघड़िया। तिथि दिन में बदल सकती है, इसलिए समय सूर्योदय पर लिया गया है।",rows:["तिथि","वार","नक्षत्र","योग","करण","सूर्योदय","सूर्यास्त","राहुकाल","अभिजित मुहूर्त (लगभग)"],chog:"दिन की चौघड़िया",kundli:"पहली कुंडली FREE बनाएं",chat:"पहली चैट FREE",other:"दूसरे शहर का पंचांग"},
 hinglish:{today:"Aaj Ka Panchang",intro:"Is sheher ke suryoday ke hisab se aaj ki tithi, nakshatra, rahukaal aur choghadiya. Tithi din me badal sakti hai, isliye samay suryoday par liya gaya hai.",rows:["Tithi","Vaar","Nakshatra","Yoga","Karan","Suryoday","Suryast","Rahukaal","Abhijit Muhurat (lagbhag)"],chog:"Din ki Choghadiya",kundli:"Pehli Kundli FREE banayein",chat:"Pehli Chat FREE",other:"Dusre sheher ka panchang"},
 te:{today:"నేటి పంచాంగం",intro:"ఈ నగర సూర్యోదయం ప్రకారం నేటి తిథి, నక్షత్రం, రాహుకాలం మరియు చౌఘడియా. తిథి రోజులో మారవచ్చు, అందుకే సమయం సూర్యోదయానికి తీసుకున్నారు.",rows:["తిథి","వారం","నక్షత్రం","యోగం","కరణం","సూర్యోదయం","సూర్యాస్తమయం","రాహుకాలం","అభిజిత్ ముహూర్తం (సుమారు)"],chog:"పగటి చౌఘడియా",kundli:"మీ మొదటి కుండలి FREE చేయండి",chat:"మొదటి చాట్ FREE",other:"ఇతర నగరాల పంచాంగం"},
 ta:{today:"இன்றைய பஞ்சாங்கம்",intro:"இந்த நகரத்தின் சூரிய உதயத்தின்படி இன்றைய திதி, நட்சத்திரம், ராகுகாலம் மற்றும் சௌகடியா. திதி பகலில் மாறலாம், அதனால் நேரம் சூரிய உதயத்தில் எடுக்கப்பட்டது.",rows:["திதி","கிழமை","நட்சத்திரம்","யோகம்","கரணம்","சூரிய உதயம்","சூரிய அஸ்தமனம்","ராகுகாலம்","அபிஜித் முகூர்த்தம் (தோராயமாக)"],chog:"பகல் சௌகடியா",kundli:"உங்கள் முதல் ஜாதகம் FREE",chat:"முதல் அரட்டை FREE",other:"மற்ற நகரங்களின் பஞ்சாங்கம்"},
 kn:{today:"ಇಂದಿನ ಪಂಚಾಂಗ",intro:"ಈ ನಗರದ ಸೂರ್ಯೋದಯದ ಪ್ರಕಾರ ಇಂದಿನ ತಿಥಿ, ನಕ್ಷತ್ರ, ರಾಹುಕಾಲ ಮತ್ತು ಚೌಘಡಿಯಾ. ತಿಥಿ ಹಗಲಿನಲ್ಲಿ ಬದಲಾಗಬಹುದು, ಆದ್ದರಿಂದ ಸಮಯವನ್ನು ಸೂರ್ಯೋದಯಕ್ಕೆ ತೆಗೆದುಕೊಳ್ಳಲಾಗಿದೆ.",rows:["ತಿಥಿ","ವಾರ","ನಕ್ಷತ್ರ","ಯೋಗ","ಕರಣ","ಸೂರ್ಯೋದಯ","ಸೂರ್ಯಾಸ್ತ","ರಾಹುಕಾಲ","ಅಭಿಜಿತ್ ಮುಹೂರ್ತ (ಅಂದಾಜು)"],chog:"ಹಗಲಿನ ಚೌಘಡಿಯಾ",kundli:"ನಿಮ್ಮ ಮೊದಲ ಕುಂಡಲಿ FREE",chat:"ಮೊದಲ ಚಾಟ್ FREE",other:"ಇತರ ನಗರಗಳ ಪಂಚಾಂಗ"},
 bn:{today:"আজকের পঞ্জিকা",intro:"এই শহরের সূর্যোদয় অনুযায়ী আজকের তিথি, নক্ষত্র, রাহুকাল ও চৌঘড়িয়া। তিথি দিনে বদলাতে পারে, তাই সময় সূর্যোদয়ে নেওয়া হয়েছে।",rows:["তিথি","বার","নক্ষত্র","যোগ","করণ","সূর্যোদয়","সূর্যাস্ত","রাহুকাল","অভিজিৎ মুহূর্ত (প্রায়)"],chog:"দিনের চৌঘড়িয়া",kundli:"আপনার প্রথম কুণ্ডলী FREE করুন",chat:"প্রথম চ্যাট FREE",other:"অন্য শহরের পঞ্জিকা"},
 mr:{today:"आजचे पंचांग",intro:"या शहराच्या सूर्योदयानुसार आजची तिथी, नक्षत्र, राहुकाल आणि चौघडिया. तिथी दिवसा बदलू शकते, म्हणून वेळ सूर्योदयाला घेतली आहे.",rows:["तिथी","वार","नक्षत्र","योग","करण","सूर्योदय","सूर्यास्त","राहुकाल","अभिजित मुहूर्त (अंदाजे)"],chog:"दिवसाची चौघडिया",kundli:"तुमची पहिली कुंडली FREE बनवा",chat:"पहिला चॅट FREE",other:"इतर शहरांचे पंचांग"},
 gu:{today:"આજનું પંચાંગ",intro:"આ શહેરના સૂર્યોદય પ્રમાણે આજની તિથિ, નક્ષત્ર, રાહુકાળ અને ચૌઘડિયા. તિથિ દિવસમાં બદલાઈ શકે છે, એટલે સમય સૂર્યોદયે લીધો છે.",rows:["તિથિ","વાર","નક્ષત્ર","યોગ","કરણ","સૂર્યોદય","સૂર્યાસ્ત","રાહુકાળ","અભિજિત મુહૂર્ત (અંદાજે)"],chog:"દિવસની ચૌઘડિયા",kundli:"તમારી પહેલી કુંડળી FREE બનાવો",chat:"પહેલો ચેટ FREE",other:"બીજા શહેરોનું પંચાંગ"},
 ml:{today:"ഇന്നത്തെ പഞ്ചാംഗം",intro:"ഈ നഗരത്തിലെ സൂര്യോദയം അനുസരിച്ച് ഇന്നത്തെ തിഥി, നക്ഷത്രം, രാഹുകാലം, ചൗഘഡിയ. തിഥി പകൽ മാറാം, അതിനാൽ സമയം സൂര്യോദയത്തിൽ എടുത്തതാണ്.",rows:["തിഥി","ദിവസം","നക്ഷത്രം","യോഗം","കരണം","സൂര്യോദയം","സൂര്യാസ്തമയം","രാഹുകാലം","അഭിജിത് മുഹൂർത്തം (ഏകദേശം)"],chog:"പകൽ ചൗഘഡിയ",kundli:"നിങ്ങളുടെ ആദ്യ ജാതകം FREE",chat:"ആദ്യ ചാറ്റ് FREE",other:"മറ്റ് നഗരങ്ങളുടെ പഞ്ചാംഗം"},
};
const cityName=(lang:string,c:{name:string;nameHi:string})=>(lang==="hi"||lang==="mr")?c.nameHi:c.name;

export function generateStaticParams() {
  return LANGS.flatMap((lang) => PANCHANG_CITIES.map((c) => ({ lang, city: c.slug })));
}

function todayIST() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; city: string }> }): Promise<Metadata> {
  const { lang, city } = await params;
  const c = cityBySlug(city);
  if (!c || !LANGS.includes(lang as typeof LANGS[number])) return {};
  const t = L[lang as Lang]; const nm = cityName(lang,c);
  const title = `${t.today} ${nm} — ${t.rows[7]}, ${t.chog} | GitaTalk`;
  const description = `${nm}: ${t.intro}`;
  return {
    title, description,
    alternates: {
      canonical: `https://www.gitatalk.in/${lang}/panchang/${c.slug}`,
      languages: Object.fromEntries(LANGS.map((l)=>[l==="hinglish"?"hi-Latn":l,`https://www.gitatalk.in/${l}/panchang/${c.slug}`])),
    },
  };
}

export default async function CityPanchangPage({ params }: { params: Promise<{ lang: string; city: string }> }) {
  const { lang, city } = await params;
  const c = cityBySlug(city);
  if (!c || !LANGS.includes(lang as typeof LANGS[number])) notFound();
  const t = L[lang as Lang]; const nm = cityName(lang,c);
  const p = computePanchang({ date: todayIST(), lat: c.lat, lng: c.lng });
  const choghadiya = dayChoghadiya(p.weekday, p.sunrise, p.sunset);
  const vals = [`${lang==="hi"||lang==="mr"?p.pakshaHi:p.paksha} ${p.tithi}`, lang==="hi"||lang==="mr"?p.vaarHi:p.vaar, p.nakshatra, p.yoga, p.karan, p.sunrise ?? "—", p.sunset ?? "—", p.rahuKaal ?? "—", p.abhijitMuhurat ?? "—"];
  const rows: [string,string][] = t.rows.map((k,i)=>[k,vals[i]]);
  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "24px 16px", lineHeight: 1.7 }}>
      <h1>{t.today} — {nm}</h1>
      <p>{t.intro}</p>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <tbody>{rows.map(([k, v]) => (
          <tr key={k}><th style={{ textAlign: "left", padding: 8, borderBottom: "1px solid #ddd" }}>{k}</th>
          <td style={{ padding: 8, borderBottom: "1px solid #ddd" }}>{v}</td></tr>))}
        </tbody>
      </table>
      <h2>{t.chog}</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <tbody>{choghadiya.map((r) => (
          <tr key={r.from}><th style={{ textAlign: "left", padding: 8, borderBottom: "1px solid #ddd" }}>{lang==="hi"||lang==="mr" ? CHOGHADIYA_HI[r.name] : r.name}</th>
          <td style={{ padding: 8, borderBottom: "1px solid #ddd" }}>{r.from} – {r.to}</td></tr>))}
        </tbody>
      </table>
      <p><Link href={`/${lang}/kundli`}>{t.kundli}</Link>
        {" · "}<Link href={`/${lang}/chat`}>{t.chat}</Link></p>
      <h2>{t.other}</h2>
      <p>{PANCHANG_CITIES.filter((x) => x.slug !== c.slug).map((x) => (
        <span key={x.slug}><Link href={`/${lang}/panchang/${x.slug}`}>{cityName(lang,x)}</Link>{" · "}</span>))}
      </p>
    </main>
  );
}
