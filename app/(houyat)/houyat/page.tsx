"use client";

import Link from "next/link";
import { CheckedNote } from "@houyat/components/ListingStatus";
import { NewsletterForm } from "@houyat/components/NewsletterForm";
import { ShareBar } from "@houyat/components/ShareBar";
import { StageStepper } from "@houyat/components/StageStepper";
import { useLang } from "@houyat/components/LanguageProvider";
import { FEATURED_GUIDE_SLUGS, GUIDES } from "@houyat/data/guides";
import { DATASET_CHECKED, LIVE_VENDORS, stageCounts, vendorsForMicroTrack } from "@houyat/lib/catalog";
import { guideSummary, guideTitle } from "@houyat/lib/locale";

export default function HomePage() {
  const { lang, t } = useLang();
  const counts = stageCounts();
  const microCount = vendorsForMicroTrack().length;

  return (
    <main>
      <section className="hero">
        <div className="wrap">
          <p className="kicker">{t("homeKicker")}</p>
          <h1>{t("brand")}</h1>
          <p className="lede">{t("homeLede")}</p>
          <form className="search-bar" action="/houyat/directory" method="get">
            <input
              type="search"
              name="q"
              placeholder={t("searchPlaceholder")}
              aria-label={t("searchLabel")}
            />
            <button className="btn" type="submit">
              {t("search")}
            </button>
          </form>
          <div className="trust-row">
            <span className="badge">
              <strong>
                {LIVE_VENDORS.length} {t("verifiedListings")}
              </strong>
            </span>
            <span className="badge">{t("unpaidRanking")}</span>
            <span className="badge">
              {t("lastChecked")} {DATASET_CHECKED}
            </span>
            <span className="badge">{t("noFakeReviews")}</span>
          </div>
          <CheckedNote />
          <div className="card-actions">
            <Link className="btn" href="/houyat/dates">
              {t("datesHero")}
            </Link>
          </div>
          <ShareBar path="/houyat" />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker">{t("stagesKicker")}</p>
              <h2>{t("stagesTitle")}</h2>
            </div>
            <Link href="/houyat/directory">{t("openDirectory")}</Link>
          </div>
          <p className="muted counts-note">
            {t("countsNote")} {LIVE_VENDORS.length}
            {lang === "en" ? "." : "。"}
          </p>
          <StageStepper counts={counts} microCount={microCount} />
        </div>
      </section>

      <section className="section">
        <div className="wrap panel">
          <p className="kicker">{t("navWeddingDay")}</p>
          <h2>{t("weddingDayJump")}</h2>
          <p className="lede">{t("leadTimeLede")}</p>
          <div className="card-actions">
            <Link className="btn" href="/houyat/guides/wedding-day-timeline">
              {t("navWeddingDay")}
            </Link>
            <Link className="btn-ghost" href="/houyat/guides/legal-vs-ritual">
              {t("legalRitualTitle")}
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap panel">
          <p className="kicker">{t("microKicker")}</p>
          <h2>{t("microTitle")}</h2>
          <p className="lede">{t("microLede")}</p>
          <div className="card-actions">
            <Link className="btn" href="/houyat/directory?stage=micro-weddings">
              {t("microPill")} · {microCount}
            </Link>
            <Link className="btn-ghost" href="/houyat/guides/simple-micro-weddings">
              {t("microGuide")}
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="panel">
            <p className="kicker">{t("budgetKicker")}</p>
            <h2>{t("budgetHomeTitle")}</h2>
            <p className="lede">{t("budgetHomeLede")}</p>
            <div className="card-actions">
              <Link className="btn" href="/houyat/budget">
                {t("openCalculator")}
              </Link>
              <Link className="btn-ghost" href="/houyat/shortlist">
                {t("shareShortlist")}
              </Link>
            </div>
          </div>
          <div className="panel">
            <p className="kicker">{t("noAccountKicker")}</p>
            <h2>{t("noAccountTitle")}</h2>
            <p className="lede">{t("noAccountLede")}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker">{t("guidesKicker")}</p>
              <h2>{t("guidesHomeTitle")}</h2>
            </div>
            <Link href="/houyat/guides">{t("allGuides")}</Link>
          </div>
          <div className="guide-grid">
            {FEATURED_GUIDE_SLUGS.map((slug) => GUIDES.find((guide) => guide.slug === slug))
              .filter((guide) => guide != null)
              .map((guide) => (
                <Link key={guide.slug} className="guide-card" href={`/houyat/guides/${guide.slug}`}>
                  <h3>{guideTitle(guide, lang)}</h3>
                  <p className="muted">{guideSummary(guide, lang)}</p>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="kicker">{t("insiderKicker")}</p>
            <h2 className="page-title home-insider-title">{t("insiderTitle")}</h2>
            <p className="lede">{t("insiderLede")}</p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </main>
  );
}
