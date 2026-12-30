import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import DailyPage from "../../daily/page";
import Link from "next/link";
import { dailyIndexCards, dailyIndexHeading } from "@/lib/daily-index-cards";

// SSR sign cards roz fresh rahein — sign page ki tarah 1 ghante me revalidate.
export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "daily");
}

export default function DailyLangPage({ params }: { params: { lang: string } }) {
  const lang = params.lang;
  // Server par bane 12 sign cards: naam + aaj ki 1-line summary + sign page
  // link pehle HTML me jaata hai, taaki Google ko khaali loading text na mile
  // (khaaskar ta/kn daily). /horoscope pehle se yahin redirect + canonical
  // karta hai, isliye yahi mukhya daily rashifal page hai — koi page band
  // ya noindex nahi.
  const cards = dailyIndexCards(lang);
  return (
    <>
      <DailyPage />
      <section className="bg-[#FFFBF5] px-4 py-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-5 text-center text-2xl font-bold text-[#9A3412]">
            {dailyIndexHeading(lang)}
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => (
              <Link
                key={card.slug}
                href={card.href}
                className="block rounded-2xl border border-[#FED7AA] bg-white p-4 shadow-sm transition hover:border-[#EA580C]"
              >
                <span className="block text-lg font-bold text-[#9A3412]">{card.name}</span>
                <span className="mt-1 block text-sm leading-relaxed text-[#1F2937]">
                  {card.summary}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      {(lang === "hi" || lang === "en") && (
        <section className="bg-[#FFFBF5] px-4 py-6 text-center">
          <p className="text-[#1F2937]">
            {lang === "hi"
              ? "अपनी राशि नहीं पता? "
              : "Do not know your rashi? "}
            <Link href={`/${lang}/blog/naam-rashi`} className="font-semibold text-[#9A3412] underline">
              {lang === "hi" ? "नाम से राशि जानें" : "Find your rashi by name"}
            </Link>
          </p>
        </section>
      )}
    </>
  );
}
