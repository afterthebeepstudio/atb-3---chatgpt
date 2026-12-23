"use client";

import { useState } from "react";
import { useLang } from "@houyat/components/LanguageProvider";
import { ADDON_BOXES, LEAD_TIME_ROWS, LEGAL_STEPS, PET_TIPS, RITUAL_STEPS } from "@houyat/data/planningExtras";
import { pickLang } from "@houyat/lib/locale";

export function LeadTimeTable() {
  const { lang, t } = useLang();
  return (
    <section className="panel" style={{ marginTop: 24 }}>
      <p className="kicker">{t("leadTimeKicker")}</p>
      <h2>{t("leadTimeTitle")}</h2>
      <p className="muted">{t("leadTimeLede")}</p>
      <table className="budget-sample">
        <thead>
          <tr>
            <th>{t("leadTimeWhat")}</th>
            <th>{t("leadTimeWhen")}</th>
          </tr>
        </thead>
        <tbody>
          {LEAD_TIME_ROWS.map((row) => (
            <tr key={row.en}>
              <td>{pickLang(lang, row.en, row.zh, row.hans)}</td>
              <td>{pickLang(lang, row.whenEn, row.whenZh, row.whenHans)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function StepList({ steps }: { steps: typeof LEGAL_STEPS }) {
  const { lang } = useLang();
  return (
    <ol className="guide-points">
      {steps.map((step) => (
        <li key={step.en}>
          <p>
            <strong>{pickLang(lang, step.en, step.zh, step.hans)}</strong>
          </p>
          <p>{pickLang(lang, step.detailEn, step.detailZh, step.detailHans)}</p>
        </li>
      ))}
    </ol>
  );
}

export function LegalRitualGuide() {
  const { t } = useLang();
  const [tab, setTab] = useState<"legal" | "ritual">("legal");

  return (
    <section className="panel" style={{ marginTop: 24 }}>
      <p className="kicker">{t("legalRitualKicker")}</p>
      <h2>{t("legalRitualTitle")}</h2>
      <p className="lede">{t("legalRitualLede")}</p>
      <div className="timeline-toggle legal-ritual-tabs" role="tablist" aria-label={t("legalRitualTitle")}>
        <button type="button" role="tab" aria-selected={tab === "legal"} className={tab === "legal" ? "active" : ""} onClick={() => setTab("legal")}>
          {t("legalTab")}
        </button>
        <button type="button" role="tab" aria-selected={tab === "ritual"} className={tab === "ritual" ? "active" : ""} onClick={() => setTab("ritual")}>
          {t("ritualTab")}
        </button>
      </div>
      <div className="legal-ritual-grid">
        <article className={tab === "legal" ? "legal-ritual-col active" : "legal-ritual-col"}>
          <p className="kicker">{t("legalRequired")}</p>
          <h3>{t("legalTab")}</h3>
          <StepList steps={LEGAL_STEPS} />
        </article>
        <article className={tab === "ritual" ? "legal-ritual-col active" : "legal-ritual-col"}>
          <p className="kicker">{t("ritualOptional")}</p>
          <h3>{t("ritualTab")}</h3>
          <StepList steps={RITUAL_STEPS} />
        </article>
      </div>
    </section>
  );
}

export function PetTipBox() {
  const { lang, t } = useLang();
  return (
    <section className="panel" style={{ marginTop: 24 }}>
      <p className="kicker">{t("petKicker")}</p>
      <h2>{t("petTitle")}</h2>
      <ul className="guide-points">
        {PET_TIPS.map((tip) => (
          <li key={tip.en}>
            <p>{pickLang(lang, tip.en, tip.zh, tip.hans)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function IncludedAddons({ stageId }: { stageId?: string }) {
  const { lang, t } = useLang();
  const boxes = stageId ? ADDON_BOXES.filter((box) => box.id === stageId) : ADDON_BOXES;
  if (boxes.length === 0) return null;

  return (
    <section className="addon-grid">
      <p className="kicker">{t("addonsKicker")}</p>
      <h2>{t("addonsTitle")}</h2>
      <div className="budget-context-grid">
        {boxes.map((box) => (
          <article className="budget-context-card" key={box.id}>
            <h3>{pickLang(lang, box.titleEn, box.titleZh, box.titleHans)}</h3>
            <p className="addon-label">{t("usuallyIncluded")}</p>
            <ul>
              {(lang === "zh" ? box.includedZh : lang === "zh-Hans" ? box.includedHans : box.includedEn).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="addon-label">{t("commonAddons")}</p>
            <ul>
              {(lang === "zh" ? box.addonsZh : lang === "zh-Hans" ? box.addonsHans : box.addonsEn).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
