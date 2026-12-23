"use client";

import { IncludedAddons } from "@houyat/components/PlanningExtras";
import { useLang } from "@houyat/components/LanguageProvider";
import { STAGES } from "@houyat/data/stages";
import { CATEGORY_BUDGET_CONTEXT, budgetContextForStage } from "@houyat/lib/catalog";
import { pickLang, stageLabel } from "@houyat/lib/locale";
import { toHans } from "@houyat/lib/toHans";
import type { CategoryBudgetRange } from "@houyat/lib/types";

function RangeCard({ range, title }: { range: CategoryBudgetRange; title: string }) {
  const { lang, t } = useLang();
  const low = pickLang(lang, range.lowCad, range.lowZh, range.lowHans);
  const mid = pickLang(lang, range.midCad, range.midZh, range.midHans);
  const high = pickLang(lang, range.highCad, range.highZh, range.highHans);
  const note = pickLang(lang, range.noteEn, range.noteZh, range.noteHans);

  return (
    <article className="budget-context-card">
      <h3>{title}</h3>
      <dl>
        <div>
          <dt>{t("budgetLowBand")}</dt>
          <dd>{low}</dd>
        </div>
        <div>
          <dt>{t("budgetMidBand")}</dt>
          <dd>{mid}</dd>
        </div>
        <div>
          <dt>{t("budgetHighBand")}</dt>
          <dd>{high}</dd>
        </div>
      </dl>
      <p className="muted">{note}</p>
    </article>
  );
}

export function BudgetContext({ stageId }: { stageId?: string }) {
  const { lang, t } = useLang();
  const note = pickLang(
    lang,
    CATEGORY_BUDGET_CONTEXT.noteEn,
    CATEGORY_BUDGET_CONTEXT.noteZh,
    CATEGORY_BUDGET_CONTEXT.noteHans,
  );
  const single = stageId ? budgetContextForStage(stageId) : undefined;
  const stage = STAGES.find((item) => item.id === stageId);

  if (stageId && !single) return null;

  return (
    <section className="budget-context">
      <p className="kicker">{t("budgetContextKicker")}</p>
      <h2>{single ? t("budgetContextTitle") : t("budgetContextAll")}</h2>
      <p className="muted">{note}</p>
      <div className="budget-context-grid">
        {single && stage ? (
          <RangeCard range={single} title={stageLabel(stage, lang)} />
        ) : (
          CATEGORY_BUDGET_CONTEXT.categories.map((range) => {
            const match = STAGES.find((item) => item.category === range.category);
            const fallback =
              lang === "zh-Hans" ? toHans(range.category) : lang === "zh" ? range.category : range.category.replace(/[\u3400-\u9fff\uf900-\ufaff]+/g, "").replace(/[()/]/g, " ").replace(/\s{2,}/g, " ").trim();
            return (
              <RangeCard
                key={range.category}
                range={range}
                title={match ? stageLabel(match, lang) : fallback}
              />
            );
          })
        )}
      </div>
      <IncludedAddons stageId={stageId} />
    </section>
  );
}
