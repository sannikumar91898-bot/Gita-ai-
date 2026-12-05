// components/ReviewPrompt.tsx
// Gentle review prompt (SANNI 2026-12-05): after a logged-in user uses a
// tool, show ONE small link under the result — "Apna anubhav share
// karein". No popup, no forcing, no nagging. It only links to the
// Reviews page (preselected tool); the form itself is login-gated there.
import Link from "next/link";
import { Star } from "lucide-react";

const PROMPT_TEXT: Record<string, string> = {
  hi: "अपना अनुभव शेयर करें — रेटिंग दें",
  hinglish: "Apna anubhav share karein — rating dein",
  en: "Share your experience — leave a rating",
  te: "మీ అనుభవాన్ని పంచుకోండి — రేటింగ్ ఇవ్వండి",
  ta: "உங்கள் அனுபவத்தைப் பகிருங்கள் — மதிப்பீடு தருக",
  kn: "ನಿಮ್ಮ ಅನುಭವವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ — ರೇಟಿಂಗ್ ನೀಡಿ",
  bn: "আপনার অভিজ্ঞতা শেয়ার করুন — রেটিং দিন",
  mr: "तुमचा अनुभव शेअर करा — रेटिंग द्या",
  gu: "તમારો અનુભવ શેર કરો — રેટિંગ આપો",
  ml: "നിങ്ങളുടെ അനുഭവം പങ്കുവെക്കൂ — റേറ്റിംഗ് നൽകൂ",
};

export default function ReviewPrompt({ tool, lang }: { tool: string; lang: string }) {
  const text = PROMPT_TEXT[lang] || PROMPT_TEXT.en;
  return (
    <div className="mt-4 flex justify-center">
      <Link
        href={`/${lang}/reviews?tool=${tool}`}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#ff6b00] hover:underline"
      >
        <Star className="w-4 h-4" />
        {text}
      </Link>
    </div>
  );
}
