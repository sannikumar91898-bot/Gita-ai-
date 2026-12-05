// components/LanguageChooser.tsx
// On-page language chooser (SANNI 2026-12-05): the user must NOT have to go to
// Settings/Profile to change language on tool pages like Palmistry / Face
// Reading. One tap on the pill opens the menu; picking a language switches
// the whole page instantly (no reload) and saves the choice.
//
// It uses the SAME global language as Settings — `setLanguage` from
// Providers (localStorage + /api/me sync) — so there is no second,
// out-of-sync language state. Settings and this chooser always agree.
//
// 9 languages only — Hinglish is NOT a separate language (SANNI 2026-12-05):
// Hindi written in Latin script maps to हिन्दी here.
"use client";

import { useEffect, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { useApp } from "@/app/Providers";
import type { Lang } from "@/i18n";

const CHOOSER_LANGUAGES: { code: Lang; label: string; native: string }[] = [
  { code: "en", label: "English", native: "English" },
  { code: "hi", label: "Hindi", native: "हिन्दी" },
  { code: "te", label: "Telugu", native: "తెలుగు" },
  { code: "ta", label: "Tamil", native: "தமிழ்" },
  { code: "kn", label: "Kannada", native: "ಕನ್ನಡ" },
  { code: "bn", label: "Bengali", native: "বাংলা" },
  { code: "mr", label: "Marathi", native: "मराठी" },
  { code: "gu", label: "Gujarati", native: "ગુજરાતી" },
  { code: "ml", label: "Malayalam", native: "മലയാളം" },
];

// Hinglish content is Hindi in Latin script — show it as हिन्दी in the chooser.
const displayCode = (lang: Lang): Lang => (lang === "hinglish" ? "hi" : lang);

export default function LanguageChooser() {
  const { lang, theme, setLanguage } = useApp();
  const [open, setOpen] = useState(false);
  const isDark = theme === "dark";
  const current = displayCode(lang);
  const currentNative =
    CHOOSER_LANGUAGES.find((l) => l.code === current)?.native ?? "English";

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open ]);

  const muted = isDark ? "text-slate-400" : "text-slate-500";

  return (
    <div className="relative z-40">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Change language / भाषा बदलें"
        className={`flex items-center gap-1.5 rounded-full border px-3 py-2 text-[13px] font-bold shadow-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6b00] ${
          isDark
            ? "border-slate-700 bg-[#151d2c] text-slate-100 hover:border-[#ff6b00]"
            : "border-orange-200 bg-white text-slate-900 hover:border-[#ff6b00]"
        }`}
      >
        <Globe size={16} className="shrink-0 text-[#ff6b00]" aria-hidden="true" />
        <span>{currentNative}</span>
        <ChevronDown
          size={15}
          aria-hidden="true"
          className={`shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close language menu"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 cursor-default"
          />
          <div
            role="listbox"
            aria-label="Select language"
            className={`absolute right-0 top-full z-50 mt-2 max-h-[70vh] w-[264px] overflow-y-auto rounded-2xl border shadow-2xl ${
              isDark
                ? "border-slate-700 bg-[#151d2c]"
                : "border-orange-100 bg-white"
            }`}
          >
            <p
              className={`px-4 pb-1 pt-3 text-[11px] font-bold uppercase tracking-wider ${muted}`}
            >
              Language / भाषा
            </p>
            {CHOOSER_LANGUAGES.map((l) => {
              const selected = l.code === current;
              return (
                <button
                  key={l.code}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    void setLanguage(l.code);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between px-4 py-2.5 text-left transition-colors ${
                    selected
                      ? "bg-orange-500/10"
                      : isDark
                        ? "hover:bg-white/5"
                        : "hover:bg-orange-50"
                  }`}
                >
                  <span>
                    <span
                      className={`block text-[15px] font-semibold ${
                        isDark ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {l.native}
                    </span>
                    <span className={`mt-0.5 block text-xs ${muted}`}>
                      {l.label}
                    </span>
                  </span>
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                      selected
                        ? "border-[#ff6b00] bg-[#ff6b00] text-white"
                        : isDark
                          ? "border-slate-600"
                          : "border-slate-300"
                    }`}
                  >
                    {selected && <Check size={14} aria-hidden="true" />}
                  </span>
                </button>
              );
            })}
            <div className="h-2" />
          </div>
        </>
      )}
    </div>
  );
}
