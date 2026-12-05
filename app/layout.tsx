// app/layout.tsx
import "./globals.css";
import { AppProvider } from "./Providers"; 
import ServiceWorkerRegister from "./ServiceWorkerRegister";
import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.gitatalk.in"),
  title: {
    default: "GitaTalk – Best AI Astrologer & Free Online Kundli",
    template: "%s | GitaTalk",
  },
  description: "Talk to a human-like AI Vedic astrologer — free online kundli, daily rashifal, kundli matching, panchang, remedies, palmistry and face reading in 9 languages. First Chat FREE, no per-minute meter, no fear.",
  openGraph: {
    title: "GitaTalk – Best AI Astrologer & Free Online Kundli",
    description:
      "Talk to a human-like AI Vedic astrologer — free online kundli, daily rashifal, kundli matching, panchang, remedies, palmistry and face reading in 9 languages. First Chat FREE, no per-minute meter, no fear.",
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
      "Talk to a human-like AI Vedic astrologer — free online kundli, daily rashifal, kundli matching, panchang, remedies, palmistry and face reading in 9 languages. First Chat FREE, no per-minute meter, no fear.",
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
          "AI-powered Vedic astrology in 9 languages — free chat with astrologers, kundli, rashifal, panchang and matching. First Chat FREE. No subscription, no auto-debit. Your details stay private and are never shared.",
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
        "description": "Human-like AI Vedic astrologer powered by the astronomy-engine, Lahiri ayanamsha and Vimshottari Dasha. Free Daily Rashifal, Kundli, Kundli Matching, Panchang, Remedies, Palmistry and Face Reading in 9 languages. First Chat FREE; first 2 uses of every tool FREE. No per-minute meter, no fear, no forced auto-pay. Your details stay private and are never shared.",
        "featureList": [
          "Real-time astronomical ephemeris and Lahiri ayanamsha calculations",
          "Vimshottari Dasha and whole-sign house Kundli analysis",
          "Daily Rashifal with shubh rang and shubh ank",
          "Kundli Matching (Guna Milan) for marriage",
          "Panchang: tithi, nakshatra, shubh muhurat, Rahu Kaal",
          "Remedies and upay in simple words",
          "AI Palmistry and Face Reading",
          "Chat in 9 languages: English, Hindi, Telugu, Tamil, Kannada, Bengali, Marathi, Gujarati, Malayalam"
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
        "inLanguage": ["en", "hi", "hi-Latn", "te", "ta", "kn", "bn", "mr", "gu", "ml"],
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
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <AppProvider>
          <ServiceWorkerRegister />
          {children}
        </AppProvider>
      </body>
    </html>
  );
}