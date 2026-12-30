// app/[lang]/matching/page.tsx
import { Metadata } from 'next';
import { localizedMeta } from "@/lib/seo-meta";
import MatchingClient from './MatchingClient';
import ToolGuideSection, { ToolPageFooter } from "@/components/ToolGuideSection";
import ToolSchema from "@/components/ToolSchema";

export async function generateMetadata({ params }: { params: { lang: string } }): Promise<Metadata> {
  return localizedMeta(params.lang, "matching");
}

// Step 3 (2026-12-30): SSR intro — Google ko pehle HTML me hi 36 Guna /
// Ashtakoot / Manglik / marriage compatibility ka saaf intent mile.
// /compatibility prem-sambandh ke liye hai; ye page vivah milan ka hai.
// Daam kabhi nahi likhna.
const MATCHING_INTRO: Record<string, [heading: string, text: string]> = {
  en: ["36 Guna Kundli Matching for Marriage",
    "Match both kundlis before marriage with 36 Guna Milan and Ashtakoot matching — Varna, Vashya, Tara, Yoni, Grah Maitri, Gana, Bhakoot and Nadi — along with a Manglik dosh check, so your marriage compatibility is understood with prem, not fear."],
  hi: ["विवाह के लिए 36 गुण कुंडली मिलान",
    "विवाह से पहले 36 गुण मिलान और अष्टकूट मिलान — वर्ण, वश्य, तारा, योनि, ग्रह मैत्री, गण, भकूट और नाड़ी — के साथ मांगलिक दोष जांच करके दोनों कुंडलियों का मिलान करें, ताकि विवाह की अनुकूलता प्रेम से समझ आए, डर से नहीं।"],
  hinglish: ["Shaadi ke liye 36 Guna Kundli Matching",
    "Shaadi se pehle 36 Guna Milan aur Ashtakoot matching — Varna, Vashya, Tara, Yoni, Grah Maitri, Gana, Bhakoot aur Nadi — ke saath Manglik dosh check karke dono kundli milayein, taaki marriage compatibility prem se samajh aaye, darr se nahi."],
  te: ["వివాహం కోసం 36 గుణ జాతక పొంతన",
    "వివాహానికి ముందు 36 గుణ మిలన్ మరియు అష్టకూట పొంతనతో పాటు మాంగళిక్ దోష తనిఖీ చేసి రెండు జాతకాలను సరిపోల్చండి — వివాహ అనుకూలత ప్రేమతో అర్థమవుతుంది, భయంతో కాదు."],
  ta: ["திருமணத்திற்கு 36 குண ஜாதக பொருத்தம்",
    "திருமணத்திற்கு முன் 36 குண மிலன் மற்றும் அஷ்டகூட பொருத்தத்துடன் மாங்கலிக் தோஷ சோதனையும் செய்து இரு ஜாதகங்களையும் பொருத்துங்கள் — திருமண இணக்கம் அன்பால் புரியும், பயத்தால் அல்ல."],
  kn: ["ಮದುವೆಗಾಗಿ 36 ಗುಣ ಜಾತಕ ಹೊಂದಾಣಿಕೆ",
    "ಮದುವೆಗೆ ಮೊದಲು 36 ಗುಣ ಮಿಲನ್ ಮತ್ತು ಅಷ್ಟಕೂಟ ಹೊಂದಾಣಿಕೆಯೊಂದಿಗೆ ಮಾಂಗಲಿಕ್ ದೋಷ ಪರಿಶೀಲನೆಯನ್ನೂ ಮಾಡಿ ಎರಡೂ ಜಾತಕಗಳನ್ನು ಹೊಂದಿಸಿ — ಮದುವೆ ಅನುಕೂಲತೆ ಪ್ರೀತಿಯಿಂದ ಅರ್ಥವಾಗುತ್ತದೆ, ಭಯದಿಂದಲ್ಲ."],
  bn: ["বিয়ের জন্য 36 গুণ কুণ্ডলী মিলন",
    "বিয়ের আগে 36 গুণ মিলন ও অষ্টকূট মিলনের সঙ্গে মাঙ্গলিক দোষ পরীক্ষা করে দুটি কুণ্ডলী মিলিয়ে দেখুন — বিবাহের সামঞ্জস্য প্রেমে বোঝা যায়, ভয়ে নয়।"],
  mr: ["विवाहासाठी 36 गुण कुंडली मिलन",
    "विवाहापूर्वी 36 गुण मिलन व अष्टकूट मिलनासह मांगलिक दोष तपासणी करून दोन्ही कुंडल्या जुळवून पहा — विवाहाची अनुकूलता प्रेमाने समजते, भीतीने नाही."],
  gu: ["લગ્ન માટે 36 ગુણ કુંડળી મેળ",
    "લગ્ન પહેલાં 36 ગુણ મિલન અને અષ્ટકૂટ મેળ સાથે માંગલિક દોષ તપાસ કરીને બંને કુંડળીઓ મેળવો — લગ્નની સુસંગતતા પ્રેમથી સમજાય છે, ડરથી નહીં."],
  ml: ["വിവാഹത്തിന് 36 ഗുണ ജാതക പൊരുത്തം",
    "വിവാഹത്തിന് മുമ്പ് 36 ഗുണ മിലനും അഷ്ടകൂട പൊരുത്തവും മാംഗലിക് ദോഷ പരിശോധനയും ചെയ്ത് രണ്ട് ജാതകങ്ങളും ചേർത്തുനോക്കൂ — വിവാഹ അനുയോജ്യത സ്നേഹത്താൽ മനസ്സിലാകും, ഭയത്താലല്ല."],
};

export default function MatchingPage({ params }: { params: { lang: string } }) {
  const [heading, text] = MATCHING_INTRO[params.lang] ?? MATCHING_INTRO.en;
  return (
    <>
      <ToolSchema tool="matching" lang={params.lang} />
      <MatchingClient />
      <section className="bg-[#FFFBF5] px-4 py-6">
        <div className="mx-auto max-w-3xl rounded-2xl border border-[#FED7AA] bg-white p-5 text-center shadow-sm">
          <h2 className="text-xl font-bold text-[#9A3412]">{heading}</h2>
          <p className="mt-2 text-[#1F2937]">{text}</p>
        </div>
      </section>
      <ToolGuideSection tool="matching" lang={params.lang} />
      <ToolPageFooter lang={params.lang} />
    </>
  );
}
