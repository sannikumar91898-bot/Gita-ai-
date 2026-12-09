// lib/chat-persona-meta.ts — /chat/<persona> ke liye SEO title/meta/FAQ.
// Sirf PUBLIC jaankari — koi user detail, price, "human expert" claim ya
// experience saal nahi. Title me "| GitaTalk" suffix NAHI likhna — root
// layout ka title template ("%s | GitaTalk") khud ek baar jod deta hai.
export type ChatPersonaId = "gita" | "kriti" | "devaki" | "gargi";

export type ChatPersonaMeta = {
  name: string;
  title: string;
  description: string;
  intro: string;
  faqs: Array<{ q: string; a: string }>;
};

export const CHAT_PERSONA_META: Record<ChatPersonaId, ChatPersonaMeta> = {
  gita: {
    name: "Gita",
    title: "Chat with Gita — Free AI Astrologer Chat",
    description:
      "Chat with Gita, your AI astrologer, about love, marriage, career or health — calm, clear answers in your language. First Chat FREE.",
    intro:
      "Gita is GitaTalk's human-like AI astrologer for love, marriage and relationships. Ask her about your partner, marriage timing, kundli matching or a breakup — she answers calmly, in your language, using your birth chart.",
    faqs: [
      {
        q: "Is the first chat with Gita free?",
        a: "Yes — your first chat with Gita is FREE. Ask your first question and get a calm, clear answer in your language.",
      },
      {
        q: "What can I ask Gita about?",
        a: "Love, marriage, your partner, kundli matching, breakups and family happiness — anything about your relationships and your future.",
      },
      {
        q: "Do I need my birth details to chat with Gita?",
        a: "Yes — your name, date, time and place of birth help Gita read your kundli and give you answers that fit your chart. Your details stay 100% private.",
      },
    ],
  },
  kriti: {
    name: "Acharya Kriti",
    title: "Chat with Acharya Kriti — Free Vedic Astrologer Chat",
    description:
      "Chat with Acharya Kriti, your AI Vedic astrologer, about kundli, career, government jobs or business — calm, clear answers in your language. First Chat FREE.",
    intro:
      "Acharya Kriti is GitaTalk's human-like AI astrologer for kundli analysis, career and business. Ask about job changes, promotions, government-job yogas or business growth — calm, clear guidance in your language.",
    faqs: [
      {
        q: "Is the first chat with Acharya Kriti free?",
        a: "Yes — your first chat with Acharya Kriti is FREE. Ask your first question and get a calm, clear answer in your language.",
      },
      {
        q: "What can I ask Acharya Kriti about?",
        a: "Your kundli, career growth, job changes, government jobs, business and money — and the right time to act on them.",
      },
      {
        q: "Do I need my birth details to chat with Acharya Kriti?",
        a: "Yes — your name, date, time and place of birth help Acharya Kriti read your kundli and give you answers that fit your chart. Your details stay 100% private.",
      },
    ],
  },
  devaki: {
    name: "Dr. Devaki Shastri",
    title: "Chat with Dr. Devaki Shastri — Free AI Astrologer Chat",
    description:
      "Chat with Dr. Devaki Shastri, your AI astrologer, about kundli, dasha and the right time for life's big decisions — calm, clear answers in your language. First Chat FREE.",
    intro:
      "Dr. Devaki Shastri is GitaTalk's human-like AI astrologer for deep kundli analysis and timing, using Vedic and KP methods. Ask about dasha, Sade Sati, or the right time for marriage, career or money decisions.",
    faqs: [
      {
        q: "Is the first chat with Dr. Devaki Shastri free?",
        a: "Yes — your first chat with Dr. Devaki Shastri is FREE. Ask your first question and get a calm, clear answer in your language.",
      },
      {
        q: "What can I ask Dr. Devaki Shastri about?",
        a: "Deep kundli analysis, dasha and mahadasha, Sade Sati, and the right timing for marriage, career, money and other big life decisions.",
      },
      {
        q: "Do I need my birth details to chat with Dr. Devaki Shastri?",
        a: "Yes — your name, date, time and place of birth help Dr. Devaki Shastri read your kundli and give you answers that fit your chart. Your details stay 100% private.",
      },
    ],
  },
  gargi: {
    name: "Gargi Maa",
    title: "Chat with Gargi Maa — Free Spiritual Astrologer Chat",
    description:
      "Chat with Gargi Maa, your AI spiritual guide, about remedies, Vastu and peace at home — calm, clear answers in your language. First Chat FREE.",
    intro:
      "Gargi Maa is GitaTalk's human-like AI spiritual guide for remedies, Vastu and peace at home. Ask about doshas, simple home remedies or guidance from the Bhagavad Gita — gently, in your language.",
    faqs: [
      {
        q: "Is the first chat with Gargi Maa free?",
        a: "Yes — your first chat with Gargi Maa is FREE. Ask your first question and get a calm, clear answer in your language.",
      },
      {
        q: "What can I ask Gargi Maa about?",
        a: "Remedies for doshas, Vastu for your home or shop, peace in the family, and spiritual guidance for difficult times.",
      },
      {
        q: "Do I need my birth details to chat with Gargi Maa?",
        a: "Yes — your name, date, time and place of birth help Gargi Maa understand your chart and suggest remedies that fit you. Your details stay 100% private.",
      },
    ],
  },
};

export const CHAT_PERSONA_IDS = ["gita", "kriti", "devaki", "gargi"] as const;

export function isChatPersonaId(id: string): id is ChatPersonaId {
  return (CHAT_PERSONA_IDS as readonly string[]).includes(id);
}
