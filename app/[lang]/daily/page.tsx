import type { Metadata } from "next";
import { localizedMeta } from "@/lib/seo-meta";
import DailyPage from "../../daily/page";
import Link from "next/link";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return localizedMeta(params.lang, "daily");
}

export default function DailyLangPage({ params }: { params: { lang: string } }) {
  const lang = params.lang;
  return (
    <>
      <DailyPage />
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
