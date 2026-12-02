// app/panchang/layout.tsx — metadata for the bare /panchang page.
// The page itself is a client component, so metadata lives here (not in page.tsx).
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Aaj Ka Panchang | Daily Panchang, Rahu Kaal & Shubh Muhurat",
  description:
    "Aaj ka Panchang — tithi, Rahu Kaal, Shubh Muhurat and sunset. Free daily Panchang on GitaTalk.",
  alternates: { canonical: "https://www.gitatalk.in/panchang" },
  openGraph: {
    title: "Aaj Ka Panchang | Daily Panchang, Rahu Kaal & Shubh Muhurat",
    description:
      "Aaj ka Panchang — tithi, Rahu Kaal, Shubh Muhurat and sunset. Free daily Panchang on GitaTalk.",
    url: "https://www.gitatalk.in/panchang",
    siteName: "GitaTalk",
    type: "website",
  },
};

export default function PanchangLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
