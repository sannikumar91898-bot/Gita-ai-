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

const HI: Record<string,string> = {
 Pratipada:"प्रतिपदा",Dwitiya:"द्वितीया",Tritiya:"तृतीया",Chaturthi:"चतुर्थी",Panchami:"पंचमी",Shashthi:"षष्ठी",Saptami:"सप्तमी",Ashtami:"अष्टमी",Navami:"नवमी",Dashami:"दशमी",Ekadashi:"एकादशी",Dwadashi:"द्वादशी",Trayodashi:"त्रयोदशी",Chaturdashi:"चतुर्दशी",Purnima:"पूर्णिमा",Amavasya:"अमावस्या",
 Ashwini:"अश्विनी",Bharani:"भरणी",Krittika:"कृत्तिका",Rohini:"रोहिणी",Mrigashira:"मृगशिरा",Ardra:"आर्द्रा",Punarvasu:"पुनर्वसु",Pushya:"पुष्य",Ashlesha:"आश्लेषा",Magha:"मघा","Purva Phalguni":"पूर्वाफाल्गुनी","Uttara Phalguni":"उत्तराफाल्गुनी",Hasta:"हस्त",Chitra:"चित्रा",Swati:"स्वाती",Vishakha:"विशाखा",Anuradha:"अनुराधा",Jyeshtha:"ज्येष्ठा",Mula:"मूल","Purva Ashadha":"पूर्वाषाढ़ा","Uttara Ashadha":"उत्तराषाढ़ा",Shravana:"श्रवण",Dhanishta:"धनिष्ठा",Shatabhisha:"शतभिषा","Purva Bhadrapada":"पूर्वाभाद्रपद","Uttara Bhadrapada":"उत्तराभाद्रपद",Revati:"रेवती",
 Vishkambha:"विष्कम्भ",Priti:"प्रीति",Ayushman:"आयुष्मान",Saubhagya:"सौभाग्य",Shobhana:"शोभन",Atiganda:"अतिगंड",Sukarma:"सुकर्मा",Dhriti:"धृति",Shula:"शूल",Ganda:"गंड",Vriddhi:"वृद्धि",Dhruva:"ध्रुव",Vyaghata:"व्याघात",Harshana:"हर्षण",Vajra:"वज्र",Siddhi:"सिद्धि",Vyatipata:"व्यतीपात",Variyana:"वरीयान",Parigha:"परिघ",Shiva:"शिव",Siddha:"सिद्ध",Sadhya:"साध्य",Shubha:"शुभ",Shukla:"शुक्ल",Brahma:"ब्रह्म",Indra:"इंद्र",Vaidhriti:"वैधृति",
 Bava:"बव",Balava:"बालव",Kaulava:"कौलव",Taitila:"तैतिल",Garaja:"गरज",Vanija:"वणिज",Vishti:"विष्टि",Kimstughna:"किंस्तुघ्न",Shakuni:"शकुनि",Chatushpada:"चतुष्पद",Naga:"नाग",
};
const hiName=(lang:string,v:string)=>(lang==="hi"||lang==="mr")?(HI[v]??v):v;
const CHOG_COLOR: Record<string,{bg:string;fg:string}> = {
 Amrit:{bg:"#DCFCE7",fg:"#15803D"},Shubh:{bg:"#DCFCE7",fg:"#15803D"},Labh:{bg:"#DCFCE7",fg:"#15803D"},
 Rog:{bg:"#FEE2E2",fg:"#B91C1C"},Kaal:{bg:"#FEE2E2",fg:"#B91C1C"},Udveg:{bg:"#FEE2E2",fg:"#B91C1C"},
 Char:{bg:"#DBEAFE",fg:"#1D4ED8"},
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
  const vals = [`${lang==="hi"||lang==="mr"?p.pakshaHi:p.paksha} ${hiName(lang,p.tithi)}`, lang==="hi"||lang==="mr"?p.vaarHi:p.vaar, hiName(lang,p.nakshatra), hiName(lang,p.yoga), hiName(lang,p.karan), p.sunrise ?? "—", p.sunset ?? "—", p.rahuKaal ?? "—", p.abhijitMuhurat ?? "—"];
  const rows: [string,string][] = t.rows.map((k,i)=>[k,vals[i]]);
  return (
    <main style={{ background:"#FFFBF5", color:"#1F2937", minHeight:"100vh", padding:"24px 16px 48px" }}>
      <div style={{ maxWidth:760, margin:"0 auto", lineHeight:1.7 }}>
      <h1 style={{ color:"#7F1D1D", fontSize:30, lineHeight:1.3 }}>{t.today} — {nm}</h1>
      <p style={{ fontSize:17 }}>{t.intro}</p>
      <section style={{ background:"#FFFFFF", border:"1px solid #FDE68A", borderRadius:16, padding:"8px 16px", boxShadow:"0 2px 10px rgba(194,65,12,.08)" }}>
      <table style={{ width:"100%", borderCollapse:"collapse" }}>
        <tbody>{rows.map(([k, v]) => (
          <tr key={k}><th style={{ textAlign:"left", padding:"12px 8px", borderBottom:"1px solid #FEF3C7", color:"#C2410C" }}>{k}</th>
          <td style={{ padding:"12px 8px", borderBottom:"1px solid #FEF3C7", fontWeight:600 }}>{v}</td></tr>))}
        </tbody>
      </table>
      </section>
      <h2 style={{ color:"#7F1D1D", marginTop:32 }}>{t.chog}</h2>
      <section style={{ background:"#FFFFFF", border:"1px solid #FDE68A", borderRadius:16, padding:"8px 16px", boxShadow:"0 2px 10px rgba(194,65,12,.08)" }}>
      <table style={{ width:"100%", borderCollapse:"collapse" }}>
        <tbody>{choghadiya.map((r) => { const col=CHOG_COLOR[r.name]??{bg:"#FEF3C7",fg:"#C2410C"}; return (
          <tr key={r.from}><th style={{ textAlign:"left", padding:"12px 8px", borderBottom:"1px solid #FEF3C7" }}>
            <span style={{ background:col.bg, color:col.fg, borderRadius:999, padding:"4px 14px", fontWeight:700, display:"inline-block" }}>{lang==="hi"||lang==="mr" ? CHOGHADIYA_HI[r.name] : r.name}</span></th>
          <td style={{ padding:"12px 8px", borderBottom:"1px solid #FEF3C7", fontWeight:600 }}>{r.from} – {r.to}</td></tr>); })}
        </tbody>
      </table>
      </section>
      <div style={{ display:"flex", gap:12, flexWrap:"wrap", marginTop:28 }}>
        <Link href={`/${lang}/kundli`} style={{ background:"#C2410C", color:"#FFFFFF", borderRadius:999, padding:"14px 24px", fontWeight:700, textDecoration:"none", minHeight:48, display:"inline-flex", alignItems:"center" }}>{t.kundli}</Link>
        <Link href={`/${lang}/chat`} style={{ background:"#B45309", color:"#FFFFFF", borderRadius:999, padding:"14px 24px", fontWeight:700, textDecoration:"none", minHeight:48, display:"inline-flex", alignItems:"center" }}>{t.chat}</Link>
      </div>
      <h2 style={{ color:"#7F1D1D", marginTop:36 }}>{t.other}</h2>
      <div style={{ display:"flex", flexWrap:"wrap", gap:10 }}>
        {PANCHANG_CITIES.filter((x) => x.slug !== c.slug).map((x) => (
          <Link key={x.slug} href={`/${lang}/panchang/${x.slug}`} style={{ background:"#FFFFFF", border:"1px solid #F59E0B", color:"#7F1D1D", borderRadius:999, padding:"10px 18px", minHeight:44, display:"inline-flex", alignItems:"center", textDecoration:"none", fontWeight:600 }}>{cityName(lang,x)}</Link>))}
      </div>
      </div>
    </main>
  );
}
