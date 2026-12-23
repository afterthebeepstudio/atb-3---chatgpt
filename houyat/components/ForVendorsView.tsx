"use client";

import { useState } from "react";
import { VendorRequestForm } from "@houyat/components/VendorRequestForm";
import { useLang } from "@houyat/components/LanguageProvider";

const TIERS = [
  { id: "free", name: "tierFreeName", price: "tierFreePrice", body: "tierFreeBody" },
  { id: "commission", name: "tierFeaturedName", price: "tierFeaturedPrice", body: "tierFeaturedBody" },
  { id: "boost", name: "tierSpotlightName", price: "tierSpotlightPrice", body: "tierSpotlightBody" },
] as const;

export function ForVendorsView({
  intent,
  vendorId,
}: {
  intent?: string;
  vendorId?: string;
}) {
  const { t } = useLang();
  const [tier, setTier] = useState("free");

  return (
    <main className="page">
      <div className="wrap">
        <p className="kicker">{t("vendorsKicker")}</p>
        <h1 className="page-title">{t("vendorsTitle")}</h1>
        <p className="lede">{t("vendorsLede")}</p>
        <p className="kicker" style={{ marginTop: 28 }}>
          {t("tiersKicker")}
        </p>
        <h2 className="page-title" style={{ fontSize: "2rem" }}>
          {t("tiersTitle")}
        </h2>
        <p className="lede">{t("tiersLede")}</p>
        <div className="stat-grid tier-grid" style={{ marginTop: 24 }}>
          {TIERS.map((item) => (
            <article className={tier === item.id ? "stat tier-card active" : "stat tier-card"} key={item.id}>
              <h2>{t(item.name)}</h2>
              <p className="tier-price">{t(item.price)}</p>
              <p className="muted">{t(item.body)}</p>
              <button
                className="btn-ghost btn-small"
                type="button"
                onClick={() => {
                  setTier(item.id);
                  document.getElementById("vendor-request")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {t("chooseTier")}
              </button>
            </article>
          ))}
        </div>
        <div className="stat-grid" style={{ marginTop: 24 }}>
          <article className="stat">
            <h2>{t("inquiriesYours")}</h2>
            <p className="muted">{t("inquiriesBody")}</p>
          </article>
          <article className="stat">
            <h2>{t("reachCouples")}</h2>
            <p className="muted">{t("reachBody")}</p>
          </article>
        </div>
        <div id="vendor-request" style={{ marginTop: 28 }}>
          <h2 className="page-title" style={{ fontSize: "2rem" }}>
            {t("claimTitle")}
          </h2>
          <p className="lede">{t("claimLede")}</p>
          <div style={{ marginTop: 16 }}>
            <VendorRequestForm initialType={intent} initialVendorId={vendorId} preferredTier={tier} />
          </div>
        </div>
      </div>
    </main>
  );
}
