"use client";

import Link from "next/link";
import { useState } from "react";
import { LeadTimeTable, LegalRitualGuide, PetTipBox } from "@houyat/components/PlanningExtras";
import { ShareBar } from "@houyat/components/ShareBar";
import { WeddingDayTimeline } from "@houyat/components/WeddingDayTimeline";
import { useLang } from "@houyat/components/LanguageProvider";
import { STAGE_BY_ID } from "@houyat/data/stages";
import type { Guide } from "@houyat/data/guides";
import { guideSummary, guideTitle, pickLang, stageLabel } from "@houyat/lib/locale";

export function GuideDetail({ guide }: { guide: Guide }) {
  const { lang, t } = useLang();
  const stage = STAGE_BY_ID[guide.stageId as keyof typeof STAGE_BY_ID];
  const micro = guide.stageId === "micro-weddings";
  const sections = guide.sections?.length
    ? guide.sections
    : [{ titleEn: guide.en, titleZh: guide.zh, titleHans: guide.hans, points: guide.points }];
  const [openSection, setOpenSection] = useState(0);

  return (
    <main className="page">
      <div className="wrap">
        <p className="kicker">{micro ? t("microKicker") : stageLabel(stage, lang)}</p>
        <h1 className="page-title">{guideTitle(guide, lang)}</h1>
        <p className="lede">{guideSummary(guide, lang)}</p>
        <ShareBar path={`/houyat/guides/${guide.slug}`} guide />
        {guide.slug === "wedding-day-timeline" ? (
          <>
            <WeddingDayTimeline />
            <LeadTimeTable />
            <PetTipBox />
          </>
        ) : null}
        {guide.slug === "legal-vs-ritual" ? <LegalRitualGuide /> : null}
        {guide.slug !== "wedding-day-timeline" && guide.slug !== "legal-vs-ritual" ? (
        <div className="accordion" style={{ marginTop: 24 }}>
          {sections.map((section, index) => {
            const open = openSection === index;
            return (
              <div className="accordion-item" key={section.titleEn}>
                <button
                  className="accordion-trigger"
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenSection(open ? -1 : index)}
                >
                  <span>{pickLang(lang, section.titleEn, section.titleZh, section.titleHans)}</span>
                  <span aria-hidden="true">{open ? "–" : "+"}</span>
                </button>
                {open ? (
                  <div className="accordion-panel">
                    <ol className="guide-points">
                      {section.points.map((point) => (
                        <li key={point.en}>
                          <p>{pickLang(lang, point.en, point.zh, point.hans)}</p>
                        </li>
                      ))}
                    </ol>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
        ) : null}
        {guide.budgetRows?.length ? (
          <>
          <p className="kicker" style={{ marginTop: 20 }}>{t("budgetContextKicker")}</p>
          <table className="budget-sample">
            <thead>
              <tr>
                <th>{t("sampleItem")}</th>
                <th>{t("sampleRange")}</th>
              </tr>
            </thead>
            <tbody>
              {guide.budgetRows.map((row) => (
                <tr key={row.en}>
                  <td>{pickLang(lang, row.en, row.zh, row.hans)}</td>
                  <td>{row.range}</td>
                </tr>
              ))}
            </tbody>
          </table>
          </>
        ) : null}
        <div className="card-actions">
          <Link className="btn" href={`/houyat/directory?stage=${micro ? "micro-weddings" : guide.stageId}`}>
            {t("seeStageVendors")}
          </Link>
          <Link className="btn-ghost" href="/houyat/guides">
            {t("allGuides")}
          </Link>
        </div>
      </div>
    </main>
  );
}
