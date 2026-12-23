"use client";

import Link from "next/link";
import { useCoupleAccount } from "@houyat/components/CoupleAccountProvider";
import { useLang } from "@houyat/components/LanguageProvider";
import { usePlan } from "@houyat/components/PlanProvider";

export function VendorDetailActions({ vendorId }: { vendorId: string }) {
  const { ids, toggle } = usePlan();
  const { requireAccount } = useCoupleAccount();
  const { t } = useLang();
  const saved = ids.includes(vendorId);

  return (
    <div className="card-actions">
      <button
        className="btn"
        type="button"
        onClick={() => (saved ? toggle(vendorId) : requireAccount(() => toggle(vendorId)))}
      >
        {saved ? t("savedToShortlist") : t("saveShortlist")}
      </button>
      <Link className="btn-ghost" href="/houyat/budget">
        {t("addEstimate")}
      </Link>
    </div>
  );
}
