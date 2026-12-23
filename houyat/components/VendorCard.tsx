"use client";

import Link from "next/link";
import { useCoupleAccount } from "@houyat/components/CoupleAccountProvider";
import { ClaimListingButton } from "@houyat/components/ClaimListingButton";
import { ListingStatus } from "@houyat/components/ListingStatus";
import { ShareBar } from "@houyat/components/ShareBar";
import { useLang } from "@houyat/components/LanguageProvider";
import { usePlan } from "@houyat/components/PlanProvider";
import { budgetTier, hasPublishedStarterPrice, stageForVendor, vendorFitsMicroTrack } from "@houyat/lib/catalog";
import { stageLabel } from "@houyat/lib/locale";
import {
  vendorCity,
  vendorLanguages,
  vendorName,
  vendorPrice,
  vendorStyleTags,
  vendorSubcategory,
} from "@houyat/lib/vendorLocale";
import type { Vendor } from "@houyat/lib/types";

export function VendorCard({ vendor }: { vendor: Vendor }) {
  const { ids, toggle } = usePlan();
  const { requireAccount } = useCoupleAccount();
  const { lang, t } = useLang();
  const saved = ids.includes(vendor.id);
  const stage = stageForVendor(vendor);
  const price = vendorPrice(vendor, lang);
  const tier = budgetTier(vendor);
  const styles = vendorStyleTags(vendor, lang);

  return (
    <article className="vendor-card">
      <div className="vendor-card-main">
        <p className="kicker">{stageLabel(stage, lang)}</p>
        <h3>{vendorName(vendor, lang)}</h3>
        {vendor.subcategories.length > 0 ? (
          <p className="muted">
            {t("alsoOffers")}:{" "}
            {vendor.subcategories
              .slice(0, 2)
              .map((item) => vendorSubcategory(item, lang))
              .join(" · ")}
          </p>
        ) : null}
        {styles.length > 0 ? (
          <div className="card-meta style-row">
            {styles.map((style) => (
              <span className="chip style-chip" key={style}>
                {style}
              </span>
            ))}
          </div>
        ) : null}
        <div className="card-meta">
          <span className="chip">{vendorCity(vendor.city, lang)}</span>
          <span className="chip">{vendorLanguages(vendor, lang, t("languagesUnstated"))}</span>
          <span className="chip">
            {t("budgetLabel")} {tier === "Unknown" ? t("budgetUnknown") : tier}
          </span>
        </div>
        <p className="muted price-line">
          {price ? (
            <>
              {hasPublishedStarterPrice(vendor) ? <span className="chip">{t("publishedStarterPrice")}</span> : null}{" "}
              {t("startingNote")}: {price}
            </>
          ) : (
            t("priceUnpublished")
          )}
        </p>
        {vendor.petPolicy === "friendly" ? <span className="chip pet-badge">{t("petFriendly")}</span> : null}
        {vendor.petPolicy === "ask" ? <span className="chip">{t("askVenue")}</span> : null}
        <ListingStatus vendor={vendor} />
        {vendor.claimedByOwner ? <p className="muted claimed-demo">{t("claimedDemoNote")}</p> : null}
        {vendorFitsMicroTrack(vendor) ? <span className="chip micro-badge">{t("microPill")}</span> : null}
        <p className="muted checked-date">
          {t("lastChecked")} {vendor.lastChecked}
        </p>
      </div>
      <div className="card-actions">
        <button
          className={saved ? "btn-small saved" : "btn-small"}
          type="button"
          onClick={() => (saved ? toggle(vendor.id) : requireAccount(() => toggle(vendor.id)))}
        >
          {saved ? t("saved") : t("saveShortlist")}
        </button>
        <Link className="btn-ghost btn-small" href={`/houyat/vendors/${vendor.id}`}>
          {t("viewDetails")}
        </Link>
        <ShareBar compact path={`/houyat/vendors/${vendor.id}`} />
        <ClaimListingButton vendor={vendor} />
      </div>
    </article>
  );
}
