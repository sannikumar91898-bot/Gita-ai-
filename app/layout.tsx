// app/layout.tsx
import "./globals.css";
import { Marcellus, Mulish, Tiro_Devanagari_Hindi } from "next/font/google";
import { AppProvider } from "./Providers"; 
import ServiceWorkerRegister from "./ServiceWorkerRegister";
import type { Metadata, Viewport } from "next";

// Fonts (next/font): globals.css में --font-marcellus / --font-mulish /
// --font-devanagari पहले से इस्तेमाल हो रहे थे, पर कहीं define नहीं थे —
// इसलिए अब ये सच में load होते हैं। Marcellus में Devanagari glyph नहीं
// होते, इसलिए Hindi टेक्स्ट Tiro Devanagari Hindi से render होता है।
const marcellus = Marcellus({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-marcellus",
  display: "swap",
});
const mulish = Mulish({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-mulish",
  display: "swap",
});
const devanagari = Tiro_Devanagari_Hindi({
  subsets: ["devanagari", "latin"],
  weight: "400",
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.gitatalk.in"),
  title: {
    default: "GitaTalk – Best AI Astrologer & Free Online Kundli",
    template: "%s | GitaTalk",
  },
  description: "AI-powered Vedic astrology, kundli, tarot and matching.",
  openGraph: {
    title: "GitaTalk – Best AI Astrologer & Free Online Kundli",
    description:
      "AI-powered Vedic astrology, kundli, tarot and matching. First chat free.",
    url: "https://www.gitatalk.in",
    siteName: "GitaTalk",
    type: "website",
    locale: "en_IN",
    images: ["/gita-portrait.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "GitaTalk – Best AI Astrologer & Free Online Kundli",
    description:
      "AI-powered Vedic astrology, kundli, tarot and matching. First chat free.",
    images: ["/gita-portrait.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#0B0F19",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${marcellus.variable} ${mulish.variable} ${devanagari.variable}`}
    >
      <body>
        <AppProvider>
          <ServiceWorkerRegister />
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
