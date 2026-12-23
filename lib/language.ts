export type Lang = "en" | "zh";

export const LANG_STORAGE_KEY = "atb-lang";

export function isLang(value: string | null): value is Lang {
  return value === "en" || value === "zh";
}
