// app/layout.tsx
import "./globals.css";
import { AppProvider } from "./Providers"; 
import ServiceWorkerRegister from "./ServiceWorkerRegister";
import AnalyticsTracker from "../components/AnalyticsTracker";
import Script from "next/script";
import type { Metadata, Viewport } from "next";
import { HTML_LANG_BY_LOCALE } from "../lib/html-lang";

// Google Analytics 4 — SANNI (2026-12-06): Measurement ID neeche ek baar.
// Root layout me ek baar — har page / har locale par load hota hai.
// ID sirf yahin ek baar literal likhi hai; neeche dono Script tags isi
// constant ko use karte hain.
const GA_MEASUREMENT_ID = "G-VJR8ZP0GMS";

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
  themeColor: "#FFFBF5",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Organization + WebSite + SoftwareApplication schema — SIRF Google ke liye, user ko dikhta nahi.
  // SANNI FINAL (2026-12-03 12:37 IST): founder naam = "Sanni Thakur"
  // (spelling: S-A-N-N-I, double N — ek hi naam har jagah, purane naam radd).
  // Website UI / About / footer par founder ka naam kabhi nahi — sirf 4
  // astrologers ke naam (Gita, Acharya Kriti, Dr. Devaki Shastri, Gargi Maa)
  // public hain. Founder sirf is schema ke "founder" field me hai, taaki
  // kaun hai aur "Sanni Thakur, GitaTalk founder" search par Google bata sake.
  // Sirf PUBLIC jaankari: kisi user ki naam, phone, email, janm detail,
  // chat history, photo, wallet/payment — private jaankari schema me kabhi nahi.
  const orgSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "GitaTalk",
        alternateName: "GitaTalk - AI Astrologer & Free Kundli",
        url: "https://www.gitatalk.in",
        logo: "https://www.gitatalk.in/gita-portrait.jpg",
        description:
          "AI-powered Vedic astrology in 10 languages — free chat with astrologers, kundli, rashifal, panchang and matching. First Chat FREE. No subscription, no auto-debit. Your details stay 100% private.",
        sameAs: [
          "https://www.facebook.com/people/GitaTalk-AI-Astrologer-Free-Kundli/61596515702169/",
          "https://www.instagram.com/gitatalk.in/",
          "https://www.youtube.com/@gitatalkai",
        ],
        // Founder — SIRF Google ke liye (JSON-LD, page par dikhta nahi).
        // FINAL naam: "Sanni Thakur" (SANNI, 2026-12-03 12:37 IST).
        founder: { "@type": "Person", name: "Sanni Thakur" },
        knowsAbout: [
          "Vedic Astrology",
          "Free Kundli",
          "Daily Rashifal",
          "Kundli Matching",
          "Panchang",
          "Remedies",
          "Palmistry",
          "Face Reading",
        ],
        member: [
          { "@type": "Person", name: "Gita", jobTitle: "Tarot, Love & Relationship" },
          { "@type": "Person", name: "Acharya Kriti", jobTitle: "Vedic Astrology, Kundli" },
          { "@type": "Person", name: "Dr. Devaki Shastri", jobTitle: "Vedic Astrology, KP System" },
          { "@type": "Person", name: "Gargi Maa", jobTitle: "Spiritual Healing, Vastu" },
        ],
      },
      {
        "@type": "WebSite",
        name: "GitaTalk",
        url: "https://www.gitatalk.in",
        inLanguage: ["en", "hi", "hi-Latn", "te", "ta", "kn", "bn", "mr", "gu", "ml"],
      },
      // 🔥 NAYA SCHEMA YAHAN JODA GAYA HAI (SoftwareApplication)
      {
        "@type": "SoftwareApplication",
        "name": "GitaTalk - AI Astrologer & Free Kundli",
        "url": "https://www.gitatalk.in",
        "applicationCategory": "LifestyleApplication",
        "operatingSystem": "Web, Android",
        "description": "Human-like AI Vedic astrologer powered by real astronomical ephemeris (Swiss Ephemeris), Lahiri ayanamsha and Vimshottari Dasha. Free Daily Rashifal, Kundli, Kundli Matching, Panchang, Remedies, Palmistry and Face Reading in 10 languages. First Chat FREE; first 2 uses of every tool FREE. No per-minute meter, no fear, no forced auto-pay. Your details stay 100% private.",
        "featureList": [
          "Real-time astronomical ephemeris and Lahiri ayanamsha calculations",
          "Vimshottari Dasha and whole-sign house Kundli analysis",
          "Daily Rashifal with shubh rang and shubh ank",
          "Kundli Matching (Guna Milan) for marriage",
          "Panchang: tithi, nakshatra, shubh muhurat, Rahu Kaal",
          "Remedies and upay in simple words",
          "AI Palmistry and Face Reading",
          "Chat in 10 languages: English, Hindi, Hinglish, Telugu, Tamil, Kannada, Bengali, Marathi, Gujarati, Malayalam"
        ],
        "knowsAbout": [
          "Vedic Astrology",
          "Free Kundli",
          "Daily Rashifal",
          "Kundli Matching",
          "Panchang",
          "Remedies",
          "Palmistry",
          "Face Reading"
        ],
        "inLanguage": ["en", "hi", "hinglish", "te", "ta", "kn", "bn", "mr", "gu", "ml"],
        "sameAs": [
          "https://www.facebook.com/people/GitaTalk-AI-Astrologer-Free-Kundli/61596515702169/",
          "https://www.instagram.com/gitatalk.in/",
          "https://www.youtube.com/@gitatalkai"
        ],
        "author": { 
          "@type": "Organization", 
          "name": "GitaTalk", 
          "url": "https://www.gitatalk.in" 
        },
        "isAccessibleForFree": true
      }
    ],
  };

  return (
    <html lang="en" data-theme="light">
      <body>
        {/* Audit fix (2026-12-30): html lang locale ke hisab se. Root layout
            ko child [lang] param nahi milta aur headers() poori site ko
            dynamic kar dega (15k static page), isliye pehla inline script
            URL ke pehle segment se documentElement.lang sahi karta hai —
            paint se pehle, bina layout shift. Hinglish -> hi-Latn. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var m=${JSON.stringify(HTML_LANG_BY_LOCALE)};var s=location.pathname.split("/")[1];if(m[s])document.documentElement.lang=m[s];})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        {/* Google Analytics 4 (gtag) — lazyOnload (speed: page khulne ke baad), har page / har locale par */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
        <AppProvider>
          <AnalyticsTracker />
          <ServiceWorkerRegister />
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
