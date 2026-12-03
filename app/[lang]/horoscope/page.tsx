import type { Metadata } from "next";
import { redirect } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  // SEO: hi/en title + description — pehle har lang par ek hi English
  // title/description tha (duplicate metadata).
  const isHindi = params.lang === "hi";
  const title = isHindi ? "मुफ्त दैनिक राशिफल" : "Daily Horoscope Free";
  const description = isHindi ? "सभी राशियों का मुफ्त दैनिक राशिफल — मार्गदर्शन, शुभ रंग और शुभ अंक।" : "Free daily horoscope for all zodiac signs — guidance, lucky colour and lucky number.";
  return {
    title: title,
    description:
      description,
    alternates: { canonical: `https://www.gitatalk.in/${params.lang}/horoscope` },
    openGraph: {
      title: title,
      description:
        description,
      url: `https://www.gitatalk.in/${params.lang}/horoscope`,
      siteName: "GitaTalk",
      type: "website",
    },
  };
}

// Root /horoscope is itself just redirect("/daily") and its inferred return
// type is void, so it cannot be rendered as a JSX component. Redirect here
// instead — identical runtime behaviour: /en/horoscope → /daily.
export default function HoroscopeLangPage() {
  redirect("/daily");
}
