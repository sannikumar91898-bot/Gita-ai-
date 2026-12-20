// components/WhatsAppChannelCta.tsx — WhatsApp Channel ka banner.
// Channel abhi bana NAHI hai, isliye koi nakli link nahi lagaya gaya:
// ye banner sirf tab dikhega jab Vercel env me
// NEXT_PUBLIC_WHATSAPP_CHANNEL_URL set hoga (channel bante hi SANNI
// wahan asli link daal dega, code badalne ki zaroorat nahi).

const TEXT: Record<string, { title: string; cta: string }> = {
  hi: {
    title: "रोज़ सुबह अपना शुभ समय और उपाय WhatsApp पर पाएं",
    cta: "WhatsApp Channel जॉइन करें",
  },
  en: {
    title: "Get your shubh samay and a simple upay on WhatsApp every morning",
    cta: "Join WhatsApp Channel",
  },
  hinglish: {
    title: "Roz subah apna shubh samay aur upay WhatsApp par paayein",
    cta: "WhatsApp Channel Join Karein",
  },
};

export default function WhatsAppChannelCta({
  lang,
  isDark,
}: {
  lang: string;
  isDark?: boolean;
}) {
  const url = process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL_URL;
  if (!url || !TEXT[lang]) return null;
  return (
    <section
      className={`w-full rounded-[1.5rem] border p-5 text-center ${
        isDark ? "border-slate-800/80 bg-[#151d2c]" : "border-orange-100 bg-white shadow-sm"
      }`}
    >
      <p
        className={`text-[14px] font-bold ${
          isDark ? "text-slate-100" : "text-slate-800"
        }`}
      >
        {TEXT[lang].title}
      </p>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2 text-[13px] font-bold text-white transition-opacity hover:opacity-90"
      >
        {TEXT[lang].cta}
      </a>
    </section>
  );
}
