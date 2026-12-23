"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useLang } from "@houyat/components/LanguageProvider";
import { usePlan } from "@houyat/components/PlanProvider";
import {
  almanacDay,
  daysInMonth,
  formatAlmanacTerm,
  formatGanzhi,
  formatLunarCell,
  formatLunarDate,
  formatSolarDate,
  formatWeekday,
} from "@houyat/lib/almanac";

const YEARS = [2026, 2027, 2028];

export function AuspiciousDates({ initialDate }: { initialDate: string }) {
  const router = useRouter();
  const { lang, t } = useLang();
  const plan = usePlan();
  const initial = almanacDay(initialDate);
  const [year, setYear] = useState(initial.year);
  const [month, setMonth] = useState(initial.month);
  const [selected, setSelected] = useState(initial.iso);
  const [weekendOnly, setWeekendOnly] = useState(false);
  const [marriageOnly, setMarriageOnly] = useState(false);
  const [flipKey, setFlipKey] = useState(0);

  const days = useMemo(() => daysInMonth(year, month), [year, month]);
  const chosen = almanacDay(selected);
  const leadingBlanks = days[0]?.weekday ?? 0;

  function choose(iso: string) {
    setSelected(iso);
    setFlipKey((value) => value + 1);
  }

  function changeMonth(nextYear: number, nextMonth: number) {
    setYear(nextYear);
    setMonth(nextMonth);
    const nextDays = daysInMonth(nextYear, nextMonth);
    const keep = nextDays.find((day) => day.iso === selected) ?? nextDays[0];
    if (keep) choose(keep.iso);
  }

  function useDate() {
    plan.setWeddingDate(chosen.iso);
    router.push(`/houyat/directory?date=${chosen.iso}`);
  }

  const monthLabel =
    lang === "en"
      ? `${new Intl.DateTimeFormat("en-CA", { month: "long", timeZone: "UTC" }).format(
          new Date(Date.UTC(year, month - 1, 1)),
        )} ${year}`
      : `${year}年${month}月`;

  return (
    <main className="page">
      <div className="wrap">
        <p className="kicker">{t("datesKicker")}</p>
        <h1 className="page-title">{t("datesTitle")}</h1>
        <p className="lede">{t("datesLede")}</p>

        <div className="dates-controls">
          <label>
            {t("datesYear")}
            <select value={year} onChange={(event) => changeMonth(Number(event.target.value), month)}>
              {YEARS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t("datesMonth")}
            <select value={month} onChange={(event) => changeMonth(year, Number(event.target.value))}>
              {Array.from({ length: 12 }, (_, index) => index + 1).map((item) => (
                <option key={item} value={item}>
                  {lang === "en"
                    ? new Intl.DateTimeFormat("en-CA", { month: "long", timeZone: "UTC" }).format(
                        new Date(Date.UTC(year, item - 1, 1)),
                      )
                    : `${item}${lang === "zh" ? "月" : "月"}`}
                </option>
              ))}
            </select>
          </label>
          <label className="check">
            <input type="checkbox" checked={weekendOnly} onChange={(event) => setWeekendOnly(event.target.checked)} />
            <span>{t("datesWeekendOnly")}</span>
          </label>
          <label className="check">
            <input type="checkbox" checked={marriageOnly} onChange={(event) => setMarriageOnly(event.target.checked)} />
            <span>{t("datesMarriageOnly")}</span>
          </label>
        </div>

        <div className="dates-layout">
          <section className="dates-grid-panel" aria-label={t("datesTitle")}>
            <div className="dates-weekdays">
              {(lang === "en"
                ? ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
                : ["日", "一", "二", "三", "四", "五", "六"]
              ).map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>
            <div className="dates-grid">
              {Array.from({ length: leadingBlanks }, (_, index) => (
                <span key={`blank-${index}`} />
              ))}
              {days.map((day) => {
                const dimmed = (weekendOnly && !day.weekend) || (marriageOnly && !day.marriageAuspicious);
                return (
                  <button
                    key={day.iso}
                    type="button"
                    className={[
                      "dates-cell",
                      day.iso === selected ? "selected" : "",
                      day.marriageAuspicious ? "marriage" : "",
                      dimmed ? "dimmed" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    onClick={() => choose(day.iso)}
                  >
                    <strong>{day.day}</strong>
                    <span>{formatLunarCell(day, lang)}</span>
                    {day.marriageAuspicious ? <em aria-label={t("datesMarriageOnly")} /> : null}
                  </button>
                );
              })}
            </div>
          </section>

          <article key={`${chosen.iso}-${flipKey}`} className="tear-calendar">
            <div className="tear-bar" aria-hidden="true" />
            <header className="tear-head">
              <p>{monthLabel}</p>
              <p>{formatWeekday(chosen.weekday, lang)}</p>
            </header>
            <p className="tear-day">{chosen.day}</p>
            <p className="tear-solar">{formatSolarDate(chosen.iso, lang)}</p>
            <p className="tear-lunar">{formatLunarDate(chosen, lang)}</p>
            <p className="tear-ganzhi">{formatGanzhi(chosen, lang)}</p>
            {chosen.marriageAuspicious ? (
              <div className="tear-seal" aria-label={t("datesSealCaption")}>
                <span>{lang === "en" ? "Hou Yat" : "好日"}</span>
                <span>{t("datesSealCaption")}</span>
              </div>
            ) : null}
            <div className="tear-columns">
              <section>
                <h2>{t("datesYi")}</h2>
                <ul>
                  {chosen.yi.map((term) => (
                    <li key={term}>{formatAlmanacTerm(term, lang)}</li>
                  ))}
                </ul>
              </section>
              <section>
                <h2>{t("datesJi")}</h2>
                <ul>
                  {chosen.ji.map((term) => (
                    <li key={term}>{formatAlmanacTerm(term, lang)}</li>
                  ))}
                </ul>
              </section>
            </div>
            {chosen.marriageAuspicious ? (
              <button className="btn tear-cta" type="button" onClick={useDate}>
                {t("datesUseDate")}
              </button>
            ) : (
              <p className="muted">{t("datesNotMarriage")}</p>
            )}
          </article>
        </div>
        <p className="dates-note">{t("datesFootnote")}</p>
      </div>
    </main>
  );
}
