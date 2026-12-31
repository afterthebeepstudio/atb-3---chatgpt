"use client";

import Link from "next/link";
import { CopyLinkButton } from "@houyat/components/CopyLinkButton";
import { QuoteRequestButton } from "@houyat/components/QuoteRequestButton";
import { VendorCard } from "@houyat/components/VendorCard";
import { useLang } from "@houyat/components/LanguageProvider";
import { usePlan } from "@houyat/components/PlanProvider";
import { formatSolarDate, isAlmanacDate } from "@houyat/lib/almanac";
import { vendorById } from "@houyat/lib/catalog";

export function ShortlistClient() {
  const plan = usePlan();
  const { lang, t } = useLang();
  const vendors = plan.ids.map((id) => vendorById(id)).filter((vendor) => vendor != null);

  return (
    <main className="page">
      <div className="wrap">
        <p className="kicker">{t("shortlistKicker")}</p>
        <h1 className="page-title">{t("shortlistTitle")}</h1>
        <p className="lede">{t("shortlistLede")}</p>
        {plan.weddingDate && isAlmanacDate(plan.weddingDate) ? (
          <p className="notice">
            {t("datesChosen")}: {formatSolarDate(plan.weddingDate, lang)}
          </p>
        ) : null}
        <div style={{ marginTop: 16 }}>
          <QuoteRequestButton />
        </div>
        <div className="card-actions" style={{ marginTop: 16 }}>
          <CopyLinkButton path="/houyat/shortlist" label={t("copyShortlist")} />
          <Link className="btn-ghost" href="/houyat/budget">
            {t("openBudget")}
          </Link>
        </div>
        {vendors.length === 0 ? (
          <p className="notice" style={{ marginTop: 20 }}>
            {t("shortlistEmpty")}
          </p>
        ) : (
          <div className="vendor-list">
            {vendors.map((vendor) => (
              <VendorCard key={vendor.id} vendor={vendor} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
