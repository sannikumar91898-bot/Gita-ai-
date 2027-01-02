// app/[lang]/panchang/page.tsx
import { Metadata } from 'next';
import { localizedMeta } from "@/lib/seo-meta";
import { computePanchang } from "@/lib/panchang-calc";
import PanchangClient from './PanchangClient';
import ToolGuideSection, { ToolPageFooter } from "@/components/ToolGuideSection";
import ToolSchema from "@/components/ToolSchema";

// Aaj ka Panchang server HTML me (2027-01-02): pehle data sirf client
// fetch se aata tha, Google ko loading text milta tha aur meta
// description static thi — /hi/panchang position 7-13 par hote hue bhi
// click 0 the. Ab asal ganana (computePanchang, Delhi sunrise) pehle
// HTML me hai aur hi/en/hinglish description me aaj ki tithi, shubh
// muhurat (Abhijit, lagbhag) aur Rahu Kaal hai. Title waisa hi hai,
// baaki bhashaon ki description nahi chhui. Har ghante taaza.
export const revalidate = 3600;

function todayIST(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

const TITHI_HI: Record<string, string> = {
  Pratipada: "प्रतिपदा", Dwitiya: "द्वितीया", Tritiya: "तृतीया",
  Chaturthi: "चतुर्थी", Panchami: "पंचमी", Shashthi: "षष्ठी",
  Saptami: "सप्तमी", Ashtami: "अष्टमी", Navami: "नवमी",
  Dashami: "दशमी", Ekadashi: "एकादशी", Dwadashi: "द्वादशी",
  Trayodashi: "त्रयोदशी", Chaturdashi: "चतुर्दशी",
  Purnima: "पूर्णिमा", Amavasya: "अमावस्या",
};

const LABELS: Record<string, { today: string; tithi: string; nakshatra: string; shubh: string; rahu: string; sunrise: string; note: string }> = {
  hi: { today: "आज का पंचांग", tithi: "तिथि", nakshatra: "नक्षत्र", shubh: "शुभ मुहूर्त (अभिजित, लगभग)", rahu: "राहु काल", sunrise: "सूर्योदय", note: "ये मान सूर्योदय (दिल्ली) के समय के हैं। तिथि दिन के बीच में भी बदल सकती है।" },
  hinglish: { today: "Aaj Ka Panchang", tithi: "Tithi", nakshatra: "Nakshatra", shubh: "Shubh Muhurat (Abhijit, lagbhag)", rahu: "Rahu Kaal", sunrise: "Suryoday", note: "Ye values sunrise (Delhi) ke samay ki hain. Tithi din ke beech mein bhi badal sakti hai." },
  en: { today: "Today's Panchang", tithi: "Tithi", nakshatra: "Nakshatra", shubh: "Shubh Muhurat (Abhijit, approx)", rahu: "Rahu Kaal", sunrise: "Sunrise", note: "These values are at sunrise (Delhi). A tithi can change mid-day." },
};

export async function generateMetadata({
  params
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params;
  const meta = localizedMeta(lang, "panchang");
  if (lang !== "hi" && lang !== "en" && lang !== "hinglish") return meta;
  const p = computePanchang({ date: todayIST() });
  const description =
    lang === "hi"
      ? `आज का पंचांग: ${p.vaarHi}, ${p.pakshaHi} ${TITHI_HI[p.tithi] ?? p.tithi}, नक्षत्र ${p.nakshatra}। शुभ मुहूर्त (अभिजित) ${p.abhijitMuhurat ?? ""}, राहु काल ${p.rahuKaal ?? ""}। तिथि, मुहूर्त और राहु काल रोज़ देखें।`
      : lang === "hinglish"
        ? `Aaj ka Panchang: ${p.vaar}, ${p.paksha} Paksha ${p.tithi}, Nakshatra ${p.nakshatra}. Shubh Muhurat (Abhijit) ${p.abhijitMuhurat ?? ""}, Rahu Kaal ${p.rahuKaal ?? ""}. Tithi, muhurat aur Rahu Kaal roz dekhein.`
        : `Today's Panchang: ${p.vaar}, ${p.paksha} Paksha ${p.tithi}, Nakshatra ${p.nakshatra}. Shubh Muhurat (Abhijit) ${p.abhijitMuhurat ?? ""}, Rahu Kaal ${p.rahuKaal ?? ""}. Check tithi, muhurat and Rahu Kaal daily.`;
  return {
    ...meta,
    description,
    openGraph: { ...meta.openGraph, description },
  };
}

export default async function PanchangPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const p = computePanchang({ date: todayIST() });
  const l = LABELS[lang] ?? LABELS.en;
  const [y, m, d] = p.date.split("-");
  const rows: Array<[string, string]> = [
    [l.tithi, lang === "hi" ? `${p.pakshaHi} ${TITHI_HI[p.tithi] ?? p.tithi}` : `${p.paksha} Paksha ${p.tithi}`],
    [l.nakshatra, p.nakshatra],
    [l.shubh, p.abhijitMuhurat ?? "—"],
    [l.rahu, p.rahuKaal ?? "—"],
    [l.sunrise, p.sunrise ?? "—"],
  ];
  return (
    <>
      <ToolSchema tool="panchang" lang={lang} />
      <section className="w-full bg-[#FFFBF5] px-4 sm:px-6 pt-4">
        <div className="mx-auto w-full max-w-7xl rounded-[1.5rem] border border-orange-100 bg-white p-5 sm:p-7 shadow-xl">
          <h2 className="text-[18px] sm:text-[20px] font-black text-[#9A3412]">
            {l.today} — {d}/{m}/{y} · {lang === "hi" ? p.vaarHi : p.vaar}
          </h2>
          <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {rows.map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-orange-100 bg-orange-50 p-4">
                <dt className="text-[12px] font-bold uppercase tracking-wider text-gray-500">{label}</dt>
                <dd className="mt-1 text-[17px] font-black text-[#1F2937]">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[13px] text-gray-600">{l.note}</p>
        </div>
      </section>
      <PanchangClient />
      <ToolGuideSection tool="panchang" lang={lang} />
      <ToolPageFooter lang={lang} />
    </>
  );
}
