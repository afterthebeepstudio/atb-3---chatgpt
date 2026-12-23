"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function LanguageSwitch() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="lang-switch" role="group" aria-label={lang === "zh" ? "語言" : "Language"}>
      <button
        type="button"
        className={lang === "en" ? "active" : ""}
        aria-pressed={lang === "en"}
        onClick={() => setLang("en")}
      >
        EN
      </button>
      <button
        type="button"
        className={lang === "zh" ? "active" : ""}
        aria-pressed={lang === "zh"}
        onClick={() => setLang("zh")}
      >
        繁體中文
      </button>
    </div>
  );
}
