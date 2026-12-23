"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { LeadTimeTable, LegalRitualGuide, PetTipBox } from "@houyat/components/PlanningExtras";
import { ShareBar } from "@houyat/components/ShareBar";
import { WeddingDayTimeline } from "@houyat/components/WeddingDayTimeline";
import { useLang } from "@houyat/components/LanguageProvider";
import { FEATURED_GUIDE_SLUGS, GUIDES, guideBySlug } from "@houyat/data/guides";
import { guideSummary, guideTitle, pickLang } from "@houyat/lib/locale";

export function GuidesIndex() {
  const { lang, t } = useLang();
  const [active, setActive] = useState(FEATURED_GUIDE_SLUGS[0]);
  const [openSection, setOpenSection] = useState(0);
  const featured = guideBySlug(active) ?? GUIDES[0];
  const rest = useMemo(
    () => GUIDES.filter((guide) => !FEATURED_GUIDE_SLUGS.includes(guide.slug)),
    [],
  );
  const sections = featured.sections?.length
    ? featured.sections
    : [{ titleEn: featured.en, titleZh: featured.zh, titleHans: featured.hans, points: featured.points }];

  return (
    <main className="page">
      <div className="wrap">
        <p className="kicker">{t("guidesPageKicker")}</p>
        <h1 className="page-title">{t("guidesPageTitle")}</h1>
        <p className="lede">{t("guidesPageLede")}</p>
        <ShareBar path="/houyat/guides" guide />
        <div className="card-actions" style={{ marginTop: 16 }}>
          <Link className="btn" href="/houyat/guides/wedding-day-timeline">
            {t("navWeddingDay")}
          </Link>
          <Link className="btn-ghost" href="/houyat/guides/legal-vs-ritual">
            {t("legalRitualTitle")}
          </Link>
        </div>
        <div className="planning-tabs" role="tablist" aria-label={t("guidesPageTitle")}>
          {FEATURED_GUIDE_SLUGS.map((slug) => {
            const guide = guideBySlug(slug);
            if (!guide) return null;
            return (
              <button
                key={slug}
                type="button"
                role="tab"
                aria-selected={active === slug}
                className={active === slug ? "active" : ""}
                onClick={() => {
                  setActive(slug);
                  setOpenSection(0);
                }}
              >
                {guideTitle(guide, lang)}
              </button>
            );
          })}
        </div>
        <section className="panel">
          <h2>{guideTitle(featured, lang)}</h2>
          <p className="lede">{guideSummary(featured, lang)}</p>
          {featured.slug === "wedding-day-timeline" ? (
            <>
              <WeddingDayTimeline />
              <LeadTimeTable />
              <PetTipBox />
            </>
          ) : null}
          {featured.slug === "legal-vs-ritual" ? <LegalRitualGuide /> : null}
          {featured.slug !== "wedding-day-timeline" && featured.slug !== "legal-vs-ritual" ? (
          <div className="accordion" style={{ marginTop: 16 }}>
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
          <div className="card-actions">
            <Link className="btn" href={`/houyat/guides/${featured.slug}`}>
              {t("openGuide")}
            </Link>
            <ShareBar compact path={`/houyat/guides/${featured.slug}`} />
          </div>
        </section>
        <div className="section-head" style={{ marginTop: 32 }}>
          <h2>{t("moreGuides")}</h2>
        </div>
        <div className="guide-grid">
          {rest.map((guide) => (
            <Link key={guide.slug} className="guide-card" href={`/houyat/guides/${guide.slug}`}>
              <h3>{guideTitle(guide, lang)}</h3>
              <p className="muted">{guideSummary(guide, lang)}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
