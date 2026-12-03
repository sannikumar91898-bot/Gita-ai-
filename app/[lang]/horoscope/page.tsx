import type { Metadata } from "next";
import { redirect } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Promise<Metadata> {
  return {
    title: "Daily Horoscope Free",
    description:
      "Free daily horoscope for all zodiac signs — guidance, lucky colour and lucky number.",
    alternates: { canonical: `https://www.gitatalk.in/${params.lang}/horoscope` },
    openGraph: {
      title: "Daily Horoscope Free",
      description:
        "Free daily horoscope for all zodiac signs — guidance, lucky colour and lucky number.",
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
