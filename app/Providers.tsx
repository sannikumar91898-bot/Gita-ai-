// app/Providers.tsx
"use client";

import {
  createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";

import { translate, type Lang } from "../i18n";
import { correctedPreferencePath, isLang, langFromPath, replaceLangInPath, SUPPORTED_LANGUAGES } from "@/lib/locale-path";
import type { Entitlement } from "../entitlement";

// Baaki jagah se bhi yahi list mile — ek hi source of truth (lib/locale-path.ts).
export { SUPPORTED_LANGUAGES };

export type Theme = "dark" | "light";

function readSavedLanguage(): Lang | null {
  try {
    const saved = localStorage.getItem("gita_lang");
    return isLang(saved) ? saved : null;
  } catch {
    return null;
  }
}

// Bhasha pasand localStorage ke saath cookie me bhi — middleware server
// par localStorage nahi padh sakta, cookie padh sakta hai. Isi cookie se
// /wallet jaisa bare link chuni bhasha (/hi/wallet) par jata hai, hamesha
// /en/... par nahi (SANNI report 2026-12-30: Hindi chunne par bhi 2-3
// page baad English aa jata tha; login se iska sambandh nahi tha).
function saveLanguage(language: Lang) {
  try { localStorage.setItem("gita_lang", language); } catch {}
  try {
    document.cookie =
      "gita_lang=" + language + "; path=/; max-age=31536000; samesite=lax";
  } catch {}
}

// Cream theme (2026-12-29, SANNI order): purani "gita_theme" me saved
// "dark" ab nahi padhenge — warna cream order ke baad bhi weekly jaise
// page kaale dikhte rahe. Nayi key sirf tab dark degi jab user cream
// ke baad khud Dark button dabaye; tab tak har page cream-kesariya.
const THEME_KEY = "gita_theme_cream_v2";

function readSavedTheme(): Theme {
  try {
    return localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

// ✅ NEW — Guest के लिए browser language detect करें
function detectBrowserLanguage(): Lang | null {
  try {
    if (typeof navigator === "undefined") return null;
    const raw = navigator.language || (navigator as any).userLanguage || "";
    if (!raw) return null;
    const code = raw.split("-")[0].toLowerCase();
    return isLang(code) ? (code as Lang) : null;
  } catch {
    return null;
  }
}

export type MeUser = {
  id: string;
  name: string | null;
  email: string | null;
  language: Lang;
  isGuest: boolean;
  walletBalancePaise: number;
  freeMessagesUsed: number;
  premiumUntil?: string | null; 
};

export type MeBirth = {
  name: string;
  dob: string;
  birthTime: string;
  birthPlace: string;
  gender?: string | null;           
  isBirthTimeUnknown?: boolean;     
} | null;

export type Me = {
  user: MeUser | null;
  entitlement: Entitlement | null;
  birth: MeBirth;
  hasChart: boolean;
  googleAuthConfigured: boolean;
  sessionError?: boolean;
};

type Ctx = {
  me: Me | null;
  loading: boolean;
  lang: Lang;
  t: (key: string) => string;
  setLanguage: (language: Lang) => Promise<void>;
  refresh: () => Promise<void>;
  setEntitlement: (entitlement: Entitlement) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  sessionError: boolean; 
};

const AppContext = createContext<Ctx | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [me, setMe] = useState<Me | null>(null);
  const [loading, setLoading] = useState(true);
  // Pehla paint/server render bhi URL ki bhasha me ho — /mr/daily par
  // shuruaat se Marathi dikhe, English nahi. Pehle yahan "en" tha aur URL
  // ki bhasha sirf mount ke baad wale effect me lagti thi, isliye crawler
  // aur pehli jhalak me locale page ka body English dikhta tha.
  const [localLang, setLocalLang] = useState<Lang>(
    () => langFromPath(pathname) ?? "en",
  );
  const [theme, setThemeState] = useState<Theme>("light");

  const mountedRef = useRef(false);
  const languageLoadedRef = useRef(false);
  const hasLocalLanguageRef = useRef(false);
  const refreshInProgressRef = useRef(false);
  const lastPathnameRef = useRef<string | null>(null);

  // 1. Initial Load
  useEffect(() => {
    mountedRef.current = true;
    const urlLanguage = langFromPath(pathname);
    const savedLanguage = readSavedLanguage();
    const savedTheme = readSavedTheme();

    const corrected = correctedPreferencePath(pathname, savedLanguage);
    if (corrected && savedLanguage) {
      // Profile/Settings par chuni pasand hi dikhegi (selector mismatch
      // fix, SANNI 2026-12-31): URL ko pasand wali bhasha par sudhar do.
      hasLocalLanguageRef.current = true;
      setLocalLang(savedLanguage);
      saveLanguage(savedLanguage);
      router.replace(corrected);
    } else if (urlLanguage) {
      // [lang] page par URL hi dikhai dene wali bhasha tay karta hai.
      // Lekin user ki chuni pasand (saved) ko URL se mitana nahi hai —
      // /en/... wala ek page khulne se Hindi pasand English ban jati thi.
      // Pasand pehle se hai to wahi cookie me bhi likh do (purane user
      // jinke paas sirf localStorage hai); pasand nahi hai to URL wali
      // bhasha hi pehli pasand ban jaye.
      hasLocalLanguageRef.current = true;
      setLocalLang(urlLanguage);
      saveLanguage(savedLanguage ?? urlLanguage);
    } else if (savedLanguage) {
      hasLocalLanguageRef.current = true;
      setLocalLang(savedLanguage);
      saveLanguage(savedLanguage);
    } else {
      // ✅ NEW — Guest के लिए browser language
      const browserLang = detectBrowserLanguage();
      if (browserLang) {
        hasLocalLanguageRef.current = true;
        setLocalLang(browserLang);
        saveLanguage(browserLang);
      }
    }
    setThemeState(savedTheme);
    languageLoadedRef.current = true;

    return () => { mountedRef.current = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 1b. Navigation पर URL भाषा फिर से लागू करें — जैसे /hi/daily से
  // /en/kundli जाने पर भाषा "en" हो जाए। Non-locale पेज (/wallet, /chat,
  // /login) पर URL में भाषा नहीं होती, तो सहेजी हुई भाषा ही रहती है।
  // सिर्फ pathname बदलने पर चलता है, ताकि पेज के अंदर भाषा बदलने वाला
  // switcher (setLanguage) अगले navigation तक अपनी पसंद रख सके।
  useEffect(() => {
    if (lastPathnameRef.current === pathname) return;
    lastPathnameRef.current = pathname;
    const urlLanguage = langFromPath(pathname);
    if (!urlLanguage) return;
    const corrected = correctedPreferencePath(pathname, readSavedLanguage());
    if (corrected) {
      setLocalLang(readSavedLanguage() as Lang);
      router.replace(corrected);
      return;
    }
    hasLocalLanguageRef.current = true;
    setLocalLang(urlLanguage);
    // Chuni pasand URL se na mite (upar wala niyam); pasand hai hi nahi
    // to URL wali bhasha pehli pasand ban jaye.
    if (!readSavedLanguage()) saveLanguage(urlLanguage);
  }, [pathname, router]);

  // 2. Update HTML Theme
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem(THEME_KEY, theme);
      localStorage.removeItem("gita_theme");
    } catch {}
  }, [theme]);

  const lang: Lang = isLang(localLang) ? localLang : "en";

  // 🔥 3. Update HTML Lang Attribute
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setTheme = useCallback((nextTheme: Theme) => {
    if (nextTheme === "dark" || nextTheme === "light") setThemeState(nextTheme);
  }, []);

  const refresh = useCallback(async () => {
    if (refreshInProgressRef.current) return;
    refreshInProgressRef.current = true;

    try {
      const response = await fetch("/api/me", { method: "GET", cache: "no-store", headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error(`/api/me failed: ${response.status}`);

      let data = await response.json();

      if (!data?.user) {
        const guestRes = await fetch("/api/auth/guest", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" } });
        if (!guestRes.ok) throw new Error("Failed to create guest session");

        const meRes = await fetch("/api/me", { method: "GET", cache: "no-store", headers: { Accept: "application/json" } });
        if (!meRes.ok) throw new Error("Failed to fetch user after guest creation");
        data = await meRes.json(); 
      }

      const serverLanguage = isLang(data?.user?.language) ? data.user.language : "en";

      const user: MeUser = {
        id: data.user.id,
        name: typeof data.user.name === "string" ? data.user.name : null,
        email: typeof data.user.email === "string" ? data.user.email : null,
        language: serverLanguage,
        isGuest: data.user.isGuest === true,
        walletBalancePaise: Number(data.user.walletBalancePaise ?? 0),
        freeMessagesUsed: Number(data.user.freeMessagesUsed ?? 0),
        premiumUntil: typeof data.user.premiumUntil === "string" ? data.user.premiumUntil : null,
      };

      if (!languageLoadedRef.current) {
        await new Promise<void>((resolve) => {
          const check = () => { if (languageLoadedRef.current) resolve(); else queueMicrotask(check); };
          check();
        });
      }

      if (!hasLocalLanguageRef.current) {
        setLocalLang(serverLanguage);
        saveLanguage(serverLanguage);
      }

      if (!mountedRef.current) return;

      setMe({
        user,
        entitlement: data.entitlement ?? null,
        birth: data.birth ?? null,
        hasChart: data.hasChart === true,
        googleAuthConfigured: data.googleAuthConfigured === true,
        sessionError: false,
      });
      
    } catch (error) {
      console.error("App session refresh failed:", error);
      if (mountedRef.current) {
        setMe({ user: null, entitlement: null, birth: null, hasChart: false, googleAuthConfigured: false, sessionError: true });
      }
    } finally {
      refreshInProgressRef.current = false;
      if (mountedRef.current) setLoading(false);
    }
  }, []);

  useEffect(() => { void refresh(); }, [refresh]);

  // 🔥 FIX: Proper HTTP Error Handling for Language Sync
  const setLanguage = useCallback(async (language: Lang) => {
    if (!isLang(language)) return;
    hasLocalLanguageRef.current = true;
    setLocalLang(language);
    saveLanguage(language);
    // URL ka locale bhi badlo, warna reload par purani bhasha wapas
    // aakar selector se mismatch karti thi.
    const nextPath = replaceLangInPath(pathname, language);
    if (nextPath) router.replace(nextPath);

    setMe((current) => current?.user ? { ...current, user: { ...current.user, language } } : current);

    try {
      const response = await fetch("/api/profile", { 
        method: "PATCH", 
        headers: { "Content-Type": "application/json", Accept: "application/json" }, 
        body: JSON.stringify({ language }), 
        cache: "no-store" 
      });
      
      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        console.warn(`Language save failed (${response.status}):`, errData.error || "Unknown error");
      }
    } catch (error) { 
      console.warn("Could not sync language preference:", error); 
    }
  }, [pathname, router]);

  const setEntitlement = useCallback((entitlement: Entitlement) => {
    setMe((current) => (current ? { ...current, entitlement } : current));
  }, []);

  const t = useCallback((key: string) => translate(lang, key), [lang]);

  const value = useMemo<Ctx>(
    () => ({ me, loading, lang, t, setLanguage, refresh, setEntitlement, theme, setTheme, sessionError: me?.sessionError ?? false }),
    [me, loading, lang, t, setLanguage, refresh, setEntitlement, theme, setTheme]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): Ctx {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used inside AppProvider");
  return context;
}