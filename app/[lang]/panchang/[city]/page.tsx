// app/[lang]/panchang/[city]/page.tsx — sheher ke hisab se asal Panchang.
// Sirf hi/hinglish: search yahi bhasha me aati hai, baki bhasha 404.
import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PANCHANG_CITIES, cityBySlug, dayChoghadiya, CHOGHADIYA_HI } from "@/lib/panchang-cities";
import { computePanchang } from "@/lib/panchang-calc";

export const revalidate = 3600;
const LANGS = ["hi", "hinglish"] as const;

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
  const title = lang === "hi"
    ? `आज का पंचांग ${c.nameHi} — राहुकाल, चौघड़िया, शुभ मुहूर्त | GitaTalk`
    : `Aaj Ka Panchang ${c.name} — Rahukaal, Choghadiya, Shubh Muhurat | GitaTalk`;
  const description = lang === "hi"
    ? `${c.nameHi} का आज का पंचांग: तिथि, नक्षत्र, सूर्योदय, सूर्यास्त, राहुकाल और चौघड़िया — शहर के हिसाब से सही समय।`
    : `${c.name} ka aaj ka panchang: tithi, nakshatra, suryoday, suryast, rahukaal aur choghadiya — sheher ke hisab se sahi samay.`;
  return {
    title, description,
    alternates: {
      canonical: `https://www.gitatalk.in/${lang}/panchang/${c.slug}`,
      languages: { hi: `https://www.gitatalk.in/hi/panchang/${c.slug}`, "hi-Latn": `https://www.gitatalk.in/hinglish/panchang/${c.slug}` },
    },
  };
}

export default async function CityPanchangPage({ params }: { params: Promise<{ lang: string; city: string }> }) {
  const { lang, city } = await params;
  const c = cityBySlug(city);
  if (!c || !LANGS.includes(lang as typeof LANGS[number])) notFound();
  const hi = lang === "hi";
  const p = computePanchang({ date: todayIST(), lat: c.lat, lng: c.lng });
  const choghadiya = dayChoghadiya(p.weekday, p.sunrise, p.sunset);
  const rows: [string, string][] = hi ? [
    ["तिथि", `${p.pakshaHi} ${p.tithi}`], ["वार", p.vaarHi], ["नक्षत्र", p.nakshatra],
    ["योग", p.yoga], ["करण", p.karan], ["सूर्योदय", p.sunrise ?? "—"], ["सूर्यास्त", p.sunset ?? "—"],
    ["राहुकाल", p.rahuKaal ?? "—"], ["अभिजित मुहूर्त (लगभग)", p.abhijitMuhurat ?? "—"],
  ] : [
    ["Tithi", `${p.paksha} ${p.tithi}`], ["Vaar", p.vaar], ["Nakshatra", p.nakshatra],
    ["Yoga", p.yoga], ["Karan", p.karan], ["Suryoday", p.sunrise ?? "—"], ["Suryast", p.sunset ?? "—"],
    ["Rahukaal", p.rahuKaal ?? "—"], ["Abhijit Muhurat (lagbhag)", p.abhijitMuhurat ?? "—"],
  ];
  return (
    <main style={{ maxWidth: 760, margin: "0 auto", padding: "24px 16px", lineHeight: 1.7 }}>
      <h1>{hi ? `आज का पंचांग — ${c.nameHi}` : `Aaj Ka Panchang — ${c.name}`}</h1>
      <p>{hi
        ? `${c.nameHi} के सूर्योदय के हिसाब से आज की तिथि, नक्षत्र, राहुकाल और चौघड़िया। तिथि दिन में बदल सकती है, इसलिए समय सूर्योदय पर लिया गया है।`
        : `${c.name} ke suryoday ke hisab se aaj ki tithi, nakshatra, rahukaal aur choghadiya. Tithi din me badal sakti hai, isliye samay suryoday par liya gaya hai.`}</p>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <tbody>{rows.map(([k, v]) => (
          <tr key={k}><th style={{ textAlign: "left", padding: 8, borderBottom: "1px solid #ddd" }}>{k}</th>
          <td style={{ padding: 8, borderBottom: "1px solid #ddd" }}>{v}</td></tr>))}
        </tbody>
      </table>
      <h2>{hi ? "दिन की चौघड़िया" : "Din ki Choghadiya"}</h2>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <tbody>{choghadiya.map((r) => (
          <tr key={r.from}><th style={{ textAlign: "left", padding: 8, borderBottom: "1px solid #ddd" }}>{hi ? CHOGHADIYA_HI[r.name] : r.name}</th>
          <td style={{ padding: 8, borderBottom: "1px solid #ddd" }}>{r.from} – {r.to}</td></tr>))}
        </tbody>
      </table>
      <p><Link href={`/${lang}/kundli`}>{hi ? "पहली कुंडली FREE बनाएं" : "Pehli Kundli FREE banayein"}</Link>
        {" · "}<Link href={`/${lang}/chat`}>{hi ? "पहली चैट FREE" : "Pehli Chat FREE"}</Link></p>
      <h2>{hi ? "दूसरे शहर का पंचांग" : "Dusre sheher ka panchang"}</h2>
      <p>{PANCHANG_CITIES.filter((x) => x.slug !== c.slug).map((x) => (
        <span key={x.slug}><Link href={`/${lang}/panchang/${x.slug}`}>{hi ? x.nameHi : x.name}</Link>{" · "}</span>))}
      </p>
    </main>
  );
}
