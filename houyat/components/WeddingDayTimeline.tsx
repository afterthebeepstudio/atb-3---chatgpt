"use client";

import { useState } from "react";
import { useLang } from "@houyat/components/LanguageProvider";
import { WEDDING_DAY_FORMATS } from "@houyat/data/weddingDay";
import { pickLang } from "@houyat/lib/locale";

export function WeddingDayTimeline() {
  const { lang, t } = useLang();
  const [formatId, setFormatId] = useState<(typeof WEDDING_DAY_FORMATS)[number]["id"]>("traditional");
  const format = WEDDING_DAY_FORMATS.find((item) => item.id === formatId) ?? WEDDING_DAY_FORMATS[0];

  return (
    <section className="timeline-panel">
      <div className="timeline-toggle" role="tablist" aria-label={t("timelineToggle")}>
        {WEDDING_DAY_FORMATS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={formatId === item.id}
            className={formatId === item.id ? "active" : ""}
            onClick={() => setFormatId(item.id)}
          >
            {pickLang(lang, item.labelEn, item.labelZh, item.labelHans)}
          </button>
        ))}
      </div>
      <p className="lede">{pickLang(lang, format.summaryEn, format.summaryZh, format.summaryHans)}</p>
      <ol className="timeline-list">
        {format.stages.map((stage) => (
          <li key={stage.titleEn} className="timeline-step">
            <p className="timeline-time">{pickLang(lang, stage.timeEn, stage.timeZh, stage.timeHans)}</p>
            <h3>{pickLang(lang, stage.titleEn, stage.titleZh, stage.titleHans)}</h3>
            <p>
              <strong>{t("durationLabel")}</strong> {pickLang(lang, stage.durationEn, stage.durationZh, stage.durationHans)}
            </p>
            <p>
              <strong>{t("bufferLabel")}</strong> {pickLang(lang, stage.bufferEn, stage.bufferZh, stage.bufferHans)}
            </p>
            <p>
              <strong>{t("expectLabel")}</strong> {pickLang(lang, stage.expectEn, stage.expectZh, stage.expectHans)}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
