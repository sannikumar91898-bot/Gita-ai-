// app/layout.tsx
import "./globals.css";
import { AppProvider } from "./Providers";
import ServiceWorkerRegister from "./ServiceWorkerRegister";
import NotificationBootstrap from "@/components/NotificationBootstrap";
import type { Metadata, Viewport } from "next";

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
    <html lang="en">
      <body>
        <AppProvider>
          <ServiceWorkerRegister />
          <NotificationBootstrap />
          {children}
        </AppProvider>
      </body>
    </html>
  );
}