"use client";

// Check Another Tool (2026-12-29): har tool result ke neeche doosre
// tools ke link, taaki ek user site par 2-3 cheezein try kare.
// Print/PDF me nahi dikhta (print:hidden).
// Cream-kesariya card (2026-12-29): purana slate-800/80 card
// cream page par kaala dikhta tha, ab #FFF8EB + sunheri border.

type ToolKey = "kundli" | "matching" | "palmistry" | "face-reading";

const HEADING: Record<string, string> = {
  hi: "Ek aur tool bhi check karein",
  hinglish: "Ek aur tool bhi check karein",
  en: "Check another tool",
  te: "మరో టూల్ కూడా చూడండి",
  ta: "மற்றொரு கருவியையும் பாருங்கள்",
  kn: "ಇನ್ನೊಂದು ಟೂಲ್ ಕೂಡ ನೋಡಿ",
  bn: "আরেকটি টুলও দেখুন",
  mr: "आणखी एक टूल पहा",
  gu: "બીજું ટૂલ પણ જુઓ",
  ml: "മറ്റൊരു ടൂളും നോക്കൂ",
};

const TOOLS: { key: ToolKey; icon: string; label: Record<string, string> }[] = [
  { key: "kundli", icon: "🔮", label: { hi: "Kundli", hinglish: "Kundli", en: "Kundli", te: "కుండలి", ta: "ஜாதகம்", kn: "ಕುಂಡಲಿ", bn: "কুণ্ডলী", mr: "कुंडली", gu: "કુંડળી", ml: "കുണ്ഡലി" } },
  { key: "matching", icon: "❤️", label: { hi: "Kundli Matching", hinglish: "Kundli Matching", en: "Kundli Matching", te: "కుండలి మ్యాచింగ్", ta: "ஜாதக பொருத்தம்", kn: "ಕುಂಡಲಿ ಮ್ಯಾಚಿಂಗ್", bn: "কুণ্ডলী মিলন", mr: "कुंडली मॅचिंग", gu: "કુંડળી મેચિંગ", ml: "കുണ്ഡലി മാച്ചിംഗ്" } },
  { key: "palmistry", icon: "✋", label: { hi: "Palmistry", hinglish: "Palmistry", en: "Palmistry", te: "హస్తసాముద్రికం", ta: "கைரேகை", kn: "ಹಸ್ತಸಾಮುದ್ರಿಕ", bn: "হস্তরেখা", mr: "हस्तरेषा", gu: "હસ્તરેખા", ml: "കൈരേഖ" } },
  { key: "face-reading", icon: "🙂", label: { hi: "Face Reading", hinglish: "Face Reading", en: "Face Reading", te: "ముఖ పఠనం", ta: "முக வாசிப்பு", kn: "ಮುಖ ಓದುವಿಕೆ", bn: "মুখ পাঠ", mr: "चेहरा वाचन", gu: "ચહેરો વાંચન", ml: "മുഖ വായന" } },
];

export default function CheckAnotherTool({
  current,
  lang = "en",
}: {
  current: ToolKey;
  lang?: string;
}) {
  const heading = HEADING[lang] ?? HEADING.en;
  return (
    <div className="mt-6 print:hidden">
      <p className="text-center text-sm font-semibold text-[#9A3412] mb-3">{heading}</p>
      <div className="grid grid-cols-3 gap-2">
        {TOOLS.filter((tool) => tool.key !== current).map((tool) => (
          <a
            key={tool.key}
            href={`/${lang}/${tool.key}`}
            className="rounded-xl border border-[#FED7AA] bg-[#FFF8EB] px-2 py-3 text-center text-xs font-medium text-[#1F2937] shadow-sm hover:border-[#EA580C]"
          >
            <span className="block text-lg mb-1" aria-hidden="true">{tool.icon}</span>
            {tool.label[lang] ?? tool.label.en}
          </a>
        ))}
      </div>
    </div>
  );
}
