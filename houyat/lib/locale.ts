import type { Lang } from "@houyat/lib/i18n";
import type { Guide } from "@houyat/data/guides";
import type { Stage } from "@houyat/lib/types";

export function pickLang(lang: Lang, en: string, zh: string, hans: string): string {
  if (lang === "zh") return zh;
  if (lang === "zh-Hans") return hans;
  return en;
}

export function stageLabel(stage: Stage | undefined, lang: Lang): string {
  if (!stage) return "";
  return pickLang(lang, stage.en, stage.zh, stage.hans);
}

export function stageShort(stage: Stage, lang: Lang): string {
  return pickLang(lang, stage.shortEn, stage.shortZh, stage.shortHans);
}

export function guideTitle(guide: Guide, lang: Lang): string {
  return pickLang(lang, guide.en, guide.zh, guide.hans);
}

export function guideSummary(guide: Guide, lang: Lang): string {
  return pickLang(lang, guide.summaryEn, guide.summaryZh, guide.summaryHans);
}

export function languageFilterLabel(lang: Lang, value: "Mandarin" | "Cantonese" | "English"): string {
  if (lang === "zh") {
    if (value === "Mandarin") return "普通話";
    if (value === "Cantonese") return "廣東話";
    return "英文";
  }
  if (lang === "zh-Hans") {
    if (value === "Mandarin") return "普通话";
    if (value === "Cantonese") return "粤语";
    return "英语";
  }
  return value;
}
