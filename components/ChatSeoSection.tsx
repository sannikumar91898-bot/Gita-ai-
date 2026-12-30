// components/ChatSeoSection.tsx — /chat aur /chat/<persona> ke liye
// server-rendered SEO content. Chat pages "use client" hain aur shuruaat me
// sirf "Chat is opening…" dikhate hain, isliye Google ke liye padhne layak
// content yahin se aata hai: chhota intro + FAQ + FAQPage JSON-LD.
// Ye section chat ke neeche (below the fold) dikhta hai — chat UI same rehta hai.
import Link from "next/link";
import { CHAT_PERSONA_META, isChatPersonaId } from "@/lib/chat-persona-meta";

function FaqJsonLd({ faqs }: { faqs: Array<{ q: string; a: string }> }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

// /chat (generic) — intro + kaun se jyotishi se baat karein + 4 FAQ.
export function ChatIntroSection() {
  const faqs = [
    {
      q: "Is the first chat free?",
      a: "Yes — your first chat on GitaTalk is FREE. Ask your first question and get a calm, clear answer in your language.",
    },
    {
      q: "Which astrologer should I chat with?",
      a: "Chat with Gita for love and marriage, Acharya Kriti for kundli and career, Dr. Devaki Shastri for deep kundli analysis and timing, and Gargi Maa for remedies and Vastu.",
    },
    {
      q: "Do I need to share my birth details?",
      a: "Yes — your name, date, time and place of birth help the astrologer read your kundli and give you answers that fit your chart. Your details stay 100% private.",
    },
    {
      q: "Is GitaTalk chat private?",
      a: "Yes — your chat and your birth details stay 100% private. They are never shared with anyone.",
    },
  ];
  return (
    <section className="border-t border-[#FED7AA] bg-[#FFFBF5] px-5 py-10 text-[#1F2937]">
      <FaqJsonLd faqs={faqs} />
      <div className="mx-auto max-w-3xl rounded-3xl border border-[#FED7AA] bg-white p-5 shadow-sm sm:p-7">
        <h2 className="text-xl font-black text-[#9A3412]">
          Free AI Astrologer Chat — First Chat FREE
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed">
          Talk to GitaTalk&apos;s human-like AI astrologers about love, marriage,
          career, health or money — calm, clear answers in your language, any
          time of day. Your first chat is FREE. Start with your birth details
          and ask the question that matters most to you.
        </p>
        <h3 className="mt-6 text-base font-bold text-[#9A3412]">
          Choose your astrologer
        </h3>
        <ul className="mt-2 space-y-1.5 text-[15px] leading-relaxed">
          <li>
            <Link href="/chat/gita" className="font-semibold text-[#C2410C] underline">
              Gita
            </Link>{" "}
            — love, marriage and relationships
          </li>
          <li>
            <Link href="/chat/kriti" className="font-semibold text-[#C2410C] underline">
              Acharya Kriti
            </Link>{" "}
            — kundli, career and business
          </li>
          <li>
            <Link href="/chat/devaki" className="font-semibold text-[#C2410C] underline">
              Dr. Devaki Shastri
            </Link>{" "}
            — deep kundli analysis and timing
          </li>
          <li>
            <Link href="/chat/gargi" className="font-semibold text-[#C2410C] underline">
              Gargi Maa
            </Link>{" "}
            — remedies, Vastu and peace at home
          </li>
        </ul>
        <h3 className="mt-8 text-base font-bold text-[#9A3412]">
          Frequently asked questions
        </h3>
        <div className="mt-2 space-y-4">
          {faqs.map((f) => (
            <div key={f.q}>
              <h4 className="text-[15px] font-bold text-[#9A3412]">{f.q}</h4>
              <p className="mt-1 text-[15px] leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-[15px] leading-relaxed">
          You can also make your{" "}
          <Link href="/kundli" className="font-semibold text-[#C2410C] underline">
            free online kundli
          </Link>{" "}
          or check{" "}
          <Link href="/matching" className="font-semibold text-[#C2410C] underline">
            kundli matching
          </Link>{" "}
          before you chat.
        </p>
      </div>
    </section>
  );
}

// /chat/<persona> — us jyotishi ka intro + 3 FAQ.
export function ChatPersonaSeoSection({ id }: { id: string }) {
  if (!isChatPersonaId(id)) return null;
  const meta = CHAT_PERSONA_META[id];
  return (
    <section className="border-t border-[#FED7AA] bg-[#FFFBF5] px-5 py-10 text-[#1F2937]">
      <FaqJsonLd faqs={meta.faqs} />
      <div className="mx-auto max-w-3xl rounded-3xl border border-[#FED7AA] bg-white p-5 shadow-sm sm:p-7">
        <h2 className="text-xl font-black text-[#9A3412]">
          Chat with {meta.name} — First Chat FREE
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed">{meta.intro}</p>
        <h3 className="mt-8 text-base font-bold text-[#9A3412]">
          Frequently asked questions
        </h3>
        <div className="mt-2 space-y-4">
          {meta.faqs.map((f) => (
            <div key={f.q}>
              <h4 className="text-[15px] font-bold text-[#9A3412]">{f.q}</h4>
              <p className="mt-1 text-[15px] leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-[15px] leading-relaxed">
          You can also make your{" "}
          <Link href="/kundli" className="font-semibold text-[#C2410C] underline">
            free online kundli
          </Link>{" "}
          or check{" "}
          <Link href="/matching" className="font-semibold text-[#C2410C] underline">
            kundli matching
          </Link>{" "}
          before you chat. Prefer another astrologer?{" "}
          <Link href="/chat" className="font-semibold text-[#C2410C] underline">
            See all astrologers
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
