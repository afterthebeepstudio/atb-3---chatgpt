"use client";

import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { isLang, LANG_STORAGE_KEY, MESSAGES, type Lang, type MessageKey } from "@houyat/lib/i18n";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: MessageKey) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function applyLang(lang: Lang) {
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : lang === "zh-Hans" ? "zh-Hans" : "en";
  document.documentElement.dataset.lang = lang;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useLayoutEffect(() => {
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    const studio = localStorage.getItem("atb-lang");
    const next = isLang(stored) ? stored : studio === "zh" ? "zh" : "en";
    setLangState(next);
    applyLang(next);
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    localStorage.setItem(LANG_STORAGE_KEY, next);
    if (next === "en" || next === "zh") {
      localStorage.setItem("atb-lang", next);
    }
    applyLang(next);
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      t: (key) => MESSAGES[lang][key],
    }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLang must be used within LanguageProvider");
  return value;
}
