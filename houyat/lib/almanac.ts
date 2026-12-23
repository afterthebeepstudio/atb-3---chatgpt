import { Solar } from "lunar-javascript";
import {
  ALMANAC_TERMS,
  GANZHI_PINYIN,
  ZODIAC_LABELS,
} from "@houyat/data/almanacTerms";
import type { Lang } from "@houyat/lib/i18n";

export const ALMANAC_START = "2026-01-01";
export const ALMANAC_END = "2028-12-31";

export type AlmanacDay = {
  iso: string;
  year: number;
  month: number;
  day: number;
  weekday: number;
  lunarMonth: string;
  lunarDay: string;
  yearGanZhi: string;
  monthGanZhi: string;
  dayGanZhi: string;
  zodiac: string;
  yi: string[];
  ji: string[];
  marriageAuspicious: boolean;
  weekend: boolean;
};

const LUNAR_MONTH_EN: Record<string, string> = {
  正: "first month",
  二: "second month",
  三: "third month",
  四: "fourth month",
  五: "fifth month",
  六: "sixth month",
  七: "seventh month",
  八: "eighth month",
  九: "ninth month",
  十: "tenth month",
  冬: "eleventh month",
  腊: "twelfth month",
  十一: "eleventh month",
  十二: "twelfth month",
};

const LUNAR_MONTH_ZH: Record<string, string> = {
  正: "正月",
  二: "二月",
  三: "三月",
  四: "四月",
  五: "五月",
  六: "六月",
  七: "七月",
  八: "八月",
  九: "九月",
  十: "十月",
  冬: "十一月",
  腊: "十二月",
  十一: "十一月",
  十二: "十二月",
};

const LUNAR_DAY_NUMBER: Record<string, number> = {
  初一: 1,
  初二: 2,
  初三: 3,
  初四: 4,
  初五: 5,
  初六: 6,
  初七: 7,
  初八: 8,
  初九: 9,
  初十: 10,
  十一: 11,
  十二: 12,
  十三: 13,
  十四: 14,
  十五: 15,
  十六: 16,
  十七: 17,
  十八: 18,
  十九: 19,
  二十: 20,
  廿一: 21,
  廿二: 22,
  廿三: 23,
  廿四: 24,
  廿五: 25,
  廿六: 26,
  廿七: 27,
  廿八: 28,
  廿九: 29,
  三十: 30,
  二十一: 21,
  二十二: 22,
  二十三: 23,
  二十四: 24,
  二十五: 25,
  二十六: 26,
  二十七: 27,
  二十八: 28,
  二十九: 29,
};

export function isAlmanacDate(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && value >= ALMANAC_START && value <= ALMANAC_END;
}

export function torontoToday(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Toronto",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function defaultAlmanacDate(): string {
  const today = torontoToday();
  if (isAlmanacDate(today)) return today;
  return today < ALMANAC_START ? ALMANAC_START : ALMANAC_END;
}

export function almanacDay(iso: string): AlmanacDay {
  if (!isAlmanacDate(iso)) {
    throw new Error("Date is outside the 2026–2028 almanac range.");
  }
  const [year, month, day] = iso.split("-").map(Number);
  const solar = Solar.fromYmd(year, month, day);
  const lunar = solar.getLunar();
  const yi = lunar.getDayYi();
  const ji = lunar.getDayJi();
  const weekday = solar.getWeek();
  return {
    iso,
    year,
    month,
    day,
    weekday,
    lunarMonth: lunar.getMonthInChinese(),
    lunarDay: lunar.getDayInChinese(),
    yearGanZhi: lunar.getYearInGanZhi(),
    monthGanZhi: lunar.getMonthInGanZhi(),
    dayGanZhi: lunar.getDayInGanZhi(),
    zodiac: lunar.getYearShengXiao(),
    yi,
    ji,
    marriageAuspicious: yi.includes("嫁娶") && !ji.includes("嫁娶"),
    weekend: weekday === 0 || weekday === 6,
  };
}

export function daysInMonth(year: number, month: number): AlmanacDay[] {
  const count = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return Array.from({ length: count }, (_, index) => {
    const day = String(index + 1).padStart(2, "0");
    const monthText = String(month).padStart(2, "0");
    return almanacDay(`${year}-${monthText}-${day}`);
  });
}

function lunarMonthLabel(raw: string, lang: Lang): string {
  const leap = raw.startsWith("闰") || raw.startsWith("閏");
  const key = leap ? raw.slice(1) : raw;
  if (lang === "en") {
    const label = LUNAR_MONTH_EN[key] ?? key;
    return leap ? `leap ${label}` : label;
  }
  const label = LUNAR_MONTH_ZH[key] ?? key;
  if (!leap) return label;
  return lang === "zh" ? `閏${label}` : `闰${label}`;
}

function ganzhiLabel(value: string, lang: Lang): string {
  if (lang !== "en") return value;
  return [...value].map((char) => GANZHI_PINYIN[char] ?? char).join("-");
}

export function formatLunarCell(day: AlmanacDay, lang: Lang): string {
  if (day.lunarDay === "初一") {
    if (lang !== "en") return lunarMonthLabel(day.lunarMonth, lang);
    const leap = day.lunarMonth.startsWith("闰") || day.lunarMonth.startsWith("閏");
    const key = leap ? day.lunarMonth.slice(1) : day.lunarMonth;
    const monthNumber: Record<string, string> = {
      正: "1",
      二: "2",
      三: "3",
      四: "4",
      五: "5",
      六: "6",
      七: "7",
      八: "8",
      九: "9",
      十: "10",
      冬: "11",
      腊: "12",
      十一: "11",
      十二: "12",
    };
    const number = monthNumber[key] ?? key;
    return leap ? `LM${number}` : `M${number}`;
  }
  if (lang === "en") {
    const number = LUNAR_DAY_NUMBER[day.lunarDay];
    return number ? String(number) : day.lunarDay;
  }
  return lang === "zh-Hans" ? day.lunarDay.replace(/^廿/, "二十") : day.lunarDay;
}

export function formatLunarDate(day: AlmanacDay, lang: Lang): string {
  const month = lunarMonthLabel(day.lunarMonth, lang);
  if (lang === "en") {
    const number = LUNAR_DAY_NUMBER[day.lunarDay];
    return number ? `Lunar ${month}, day ${number}` : `Lunar ${month}, ${day.lunarDay}`;
  }
  const lunarDay =
    lang === "zh-Hans" ? day.lunarDay.replace(/^廿/, "二十") : day.lunarDay;
  return `${lang === "zh-Hans" ? "农历" : "農曆"}${month}${lunarDay}`;
}

export function formatGanzhi(day: AlmanacDay, lang: Lang): string {
  const zodiac = ZODIAC_LABELS[day.zodiac];
  const animal = zodiac ? (lang === "en" ? zodiac.en : lang === "zh" ? zodiac.zh : zodiac.hans) : day.zodiac;
  if (lang === "en") {
    return `${ganzhiLabel(day.yearGanZhi, lang)} year (${animal}), ${ganzhiLabel(day.monthGanZhi, lang)} month, ${ganzhiLabel(day.dayGanZhi, lang)} day`;
  }
  if (lang === "zh") {
    return `${day.yearGanZhi}年（${animal}），${day.monthGanZhi}月，${day.dayGanZhi}日`;
  }
  return `${day.yearGanZhi}年（${animal}），${day.monthGanZhi}月，${day.dayGanZhi}日`;
}

export function formatAlmanacTerm(term: string, lang: Lang): string {
  const entry = ALMANAC_TERMS[term];
  if (!entry) {
    throw new Error(`Missing almanac term: ${term}`);
  }
  if (lang === "en") return entry.en;
  if (lang === "zh") return entry.zh;
  return entry.hans;
}

export function formatWeekday(weekday: number, lang: Lang): string {
  const en = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const zh = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
  const hans = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
  if (lang === "en") return en[weekday] ?? "";
  if (lang === "zh") return zh[weekday] ?? "";
  return hans[weekday] ?? "";
}

export function formatSolarDate(iso: string, lang: Lang): string {
  const [year, month, day] = iso.split("-").map(Number);
  if (lang === "en") {
    return new Intl.DateTimeFormat("en-CA", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    }).format(new Date(`${iso}T12:00:00Z`));
  }
  const weekday = formatWeekday(almanacDay(iso).weekday, lang);
  return `${year}年${month}月${day}日 ${weekday}`;
}
