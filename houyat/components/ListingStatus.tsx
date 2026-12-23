"use client";

import { useLang } from "@houyat/components/LanguageProvider";
import type { Vendor } from "@houyat/lib/types";

export function ListingStatus({ vendor }: { vendor: Vendor }) {
  const { t } = useLang();

  return (
    <div className="status-row">
      {vendor.claimedByOwner ? (
        <span className="claimed-badge" title={t("claimedDemoNote")}>
          {t("claimedByOwner")}
        </span>
      ) : (
        <span className="checked-badge" title={t("checkedNote")}>
          {t("verifiedActive")}
        </span>
      )}
      {vendor.featured ? <span className="featured-badge">{t("featuredBadge")}</span> : null}
      {vendor.claimedByOwner ? <span className="chip">{t("responseTimeUnknown")}</span> : null}
      {vendor.disclosure ? <span className="owner-badge">{t("ownerOperated")}</span> : null}
    </div>
  );
}

export function CheckedNote() {
  const { t } = useLang();
  return <p className="checked-note">{t("checkedNote")}</p>;
}
