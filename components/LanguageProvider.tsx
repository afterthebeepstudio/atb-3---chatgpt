"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getCopy } from "@/lib/copy";
import { isLang, LANG_STORAGE_KEY, type Lang } from "@/lib/language";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readStoredLang(): Lang {
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    return isLang(stored) ? stored : "en";
  } catch {
    return "en";
  }
}

function applyLang(lang: Lang) {
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  document.documentElement.dataset.lang = lang;
  try {
    document.cookie = `${LANG_STORAGE_KEY}=${lang};path=/;max-age=31536000;samesite=lax`;
  } catch {
    // Cookie write is only a hint for the next server render.
  }
}

export function LanguageProvider({
  children,
  initialLang = "en",
}: {
  children: ReactNode;
  initialLang?: Lang;
}) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useLayoutEffect(() => {
    const stored = readStoredLang();
    setLangState(stored);
    applyLang(stored);
  }, []);

  useLayoutEffect(() => {
    applyLang(lang);
  }, [lang]);

  useEffect(() => {
    const copy = getCopy(lang);
    const applyMeta = () => {
      document.title = copy.metaTitle;
      const description = document.querySelector('meta[name="description"]');
      if (description) description.setAttribute("content", copy.metaDescription);
    };
    applyMeta();
    const frame = window.requestAnimationFrame(applyMeta);
    return () => window.cancelAnimationFrame(frame);
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    applyLang(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
      window.localStorage.setItem("houyat.lang.v1", next);
    } catch {
      // Ignore private-mode storage failures; the in-memory choice still applies.
    }
  }, []);

  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}

export function useCopy() {
  const { lang } = useLanguage();
  return getCopy(lang);
}
