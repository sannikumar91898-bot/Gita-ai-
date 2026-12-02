// app/daily/layout.tsx — metadata for the bare /daily page.
// The page itself is a client component, so metadata lives here (not in page.tsx).
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Aaj Ka Rashifal | Daily Horoscope Free",
  description:
    "Free daily horoscope for all 12 zodiac signs — lucky colour, lucky number and guidance for today.",
  alternates: { canonical: "https://www.gitatalk.in/daily" },
  openGraph: {
    title: "Aaj Ka Rashifal | Daily Horoscope Free",
    description:
      "Free daily horoscope for all 12 zodiac signs — lucky colour, lucky number and guidance for today.",
    url: "https://www.gitatalk.in/daily",
    siteName: "GitaTalk",
    type: "website",
  },
};

export default function DailyLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
