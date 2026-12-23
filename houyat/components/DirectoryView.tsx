"use client";

import Link from "next/link";
import { BudgetContext } from "@houyat/components/BudgetContext";
import { IncludedAddons } from "@houyat/components/PlanningExtras";
import { CheckedNote } from "@houyat/components/ListingStatus";
import { StageStepper } from "@houyat/components/StageStepper";
import { VendorCard } from "@houyat/components/VendorCard";
import { useLang } from "@houyat/components/LanguageProvider";
import { usePlan } from "@houyat/components/PlanProvider";
import { formatSolarDate, isAlmanacDate } from "@houyat/lib/almanac";
import { STAGES } from "@houyat/data/stages";
import {
  LIVE_VENDORS,
  GTA_AREAS,
  MICRO_TRACK_ID,
  STYLE_TAG_LEGEND,
  vendorsForMicroTrack,
} from "@houyat/lib/catalog";
import { languageFilterLabel, pickLang, stageLabel } from "@houyat/lib/locale";
import { areaLabel } from "@houyat/lib/vendorLocale";
import type { Vendor } from "@houyat/lib/types";

function directoryHref(
  filters: {
    q: string;
    stage: string;
    area: string;
    language: string;
    budget: string;
    style: string;
    pet: string;
  },
  next: { style?: string; pet?: string } = {},
) {
  const params = new URLSearchParams();
  const style = next.style ?? filters.style;
  const pet = next.pet ?? filters.pet;
  if (filters.q) params.set("q", filters.q);
  if (filters.stage) params.set("stage", filters.stage);
  if (filters.area) params.set("area", filters.area);
  if (filters.language) params.set("language", filters.language);
  if (filters.budget) params.set("budget", filters.budget);
  if (style) params.set("style", style);
  if (pet) params.set("pet", pet);
  const query = params.toString();
  return query ? `/houyat/directory?${query}` : "/houyat/directory";
}

const STYLE_STAGES = new Set(["hair-makeup", "photo-video", "venues"]);

export function DirectoryView({
  filters,
  results,
}: {
  filters: {
    q: string;
    stage: string;
    area: string;
    language: string;
    budget: string;
    style: string;
    pet: string;
  };
  results: Vendor[];
}) {
  const { lang, t } = useLang();
  const plan = usePlan();
  const activeStyle = STYLE_TAG_LEGEND.find((item) => item.id === filters.style);
  const styleStage = STYLE_STAGES.has(filters.stage) ? filters.stage : activeStyle?.group;
  const styleOptions = STYLE_TAG_LEGEND.filter((item) => item.group === styleStage);
  const showStyleFilter = Boolean(styleStage);

  return (
    <main className="page">
      <div className="wrap">
        <p className="kicker">{t("directoryKicker")}</p>
        <h1 className="page-title">{t("directoryTitle")}</h1>
        <p className="lede">
          {LIVE_VENDORS.length} {t("directoryLede")} {t("directoryStageNote")}
        </p>
        <CheckedNote />
        {plan.weddingDate && isAlmanacDate(plan.weddingDate) ? (
          <p className="notice">
            {t("datesChosen")}: {formatSolarDate(plan.weddingDate, lang)}
          </p>
        ) : null}
        <StageStepper active={filters.stage} includeAll microCount={vendorsForMicroTrack().length} />
        {filters.stage === MICRO_TRACK_ID ? (
          <p className="lede" style={{ marginTop: 8 }}>
            {t("microLede")}
          </p>
        ) : null}
        {filters.stage && filters.stage !== MICRO_TRACK_ID ? <BudgetContext stageId={filters.stage} /> : null}
        {filters.stage ? <IncludedAddons stageId={filters.stage} /> : null}
        {showStyleFilter ? (
          <div className="style-filter" aria-label={t("styleFilter")}>
            <Link
              className={!filters.style ? "journey-pill active" : "journey-pill"}
              href={directoryHref(filters, { style: "" })}
            >
              {t("anyStyle")}
            </Link>
            {styleOptions.map((style) => (
              <Link
                key={style.id}
                className={filters.style === style.id ? "journey-pill active" : "journey-pill"}
                href={directoryHref({ ...filters, stage: filters.stage || style.group }, { style: style.id })}
              >
                {pickLang(lang, style.en, style.zh, style.hans)}
              </Link>
            ))}
          </div>
        ) : null}
        {showStyleFilter ? (
          <div className="style-guide">
            <p className="kicker">{t("styleGuideTitle")}</p>
            <ul>
              {styleOptions.map((style) => (
                <li key={style.id}>
                  <strong>{pickLang(lang, style.en, style.zh, style.hans)}</strong>
                  {" — "}
                  {pickLang(lang, style.descEn, style.descZh, style.descHans)}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        <div className="style-filter" aria-label={t("petFilter")}>
          <Link
            className={!filters.pet ? "journey-pill active" : "journey-pill"}
            href={directoryHref(filters, { pet: "" })}
          >
            {t("petFilterOff")}
          </Link>
          <Link
            className={filters.pet === "friendly" ? "journey-pill active" : "journey-pill"}
            href={directoryHref(filters, { pet: "friendly" })}
          >
            {t("petFilter")}
          </Link>
        </div>
        <form className="filters" method="get">
          {filters.style ? <input type="hidden" name="style" value={filters.style} /> : null}
          {filters.pet ? <input type="hidden" name="pet" value={filters.pet} /> : null}
          <input type="search" name="q" defaultValue={filters.q} placeholder={t("searchShort")} />
          <select name="area" defaultValue={filters.area} aria-label={t("allAreas")}>
            <option value="">{t("allAreas")}</option>
            {GTA_AREAS.map((area) => (
              <option key={area} value={area}>
                {areaLabel(area, lang)}
              </option>
            ))}
          </select>
          <select name="language" defaultValue={filters.language} aria-label={t("anyLanguage")}>
            <option value="">{t("anyLanguage")}</option>
            <option value="Mandarin">{languageFilterLabel(lang, "Mandarin")}</option>
            <option value="Cantonese">{languageFilterLabel(lang, "Cantonese")}</option>
            <option value="English">{languageFilterLabel(lang, "English")}</option>
          </select>
          <select name="budget" defaultValue={filters.budget} aria-label={t("anyBudget")}>
            <option value="">{t("anyBudget")}</option>
            <option value="$">$</option>
            <option value="$$">$$</option>
            <option value="$$$">$$$</option>
            <option value="Unknown">{t("budgetUnknown")}</option>
          </select>
          <select name="stage" defaultValue={filters.stage} aria-label={t("allStages")}>
            <option value="">{t("allStages")}</option>
            {STAGES.map((stage) => (
              <option key={stage.id} value={stage.id}>
                {stageLabel(stage, lang)}
              </option>
            ))}
            <option value={MICRO_TRACK_ID}>{t("microFilter")}</option>
          </select>
          <button className="btn" type="submit">
            {t("applyFilters")}
          </button>
        </form>
        <p className="muted">
          {results.length} {results.length === 1 ? t("matchingOne") : t("matchingMany")}
        </p>
        <p className="checked-note">{t("organicNote")}</p>
        {results.some((vendor) => vendor.featured) ? (
          <section style={{ marginTop: 20 }}>
            <h2>{t("featuredHeading")}</h2>
            <div className="vendor-list">
              {results
                .filter((vendor) => vendor.featured)
                .map((vendor) => (
                  <VendorCard key={vendor.id} vendor={vendor} />
                ))}
            </div>
          </section>
        ) : null}
        <section style={{ marginTop: 20 }}>
          <h2>{t("organicHeading")}</h2>
          <div className="vendor-list">
            {results
              .filter((vendor) => !vendor.featured)
              .map((vendor) => (
                <VendorCard key={vendor.id} vendor={vendor} />
              ))}
          </div>
        </section>
        {results.length === 0 ? <p className="notice empty-state">{t("noMatches")}</p> : null}
      </div>
    </main>
  );
}
