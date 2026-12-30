"use client";

import { ClaimListingButton } from "@houyat/components/ClaimListingButton";
import { CheckedNote, ListingStatus } from "@houyat/components/ListingStatus";
import { ShareBar } from "@houyat/components/ShareBar";
import { VendorDetailActions } from "@houyat/components/VendorDetailActions";
import { useLang } from "@houyat/components/LanguageProvider";
import { budgetTier, hasPublishedStarterPrice, instagramUrl, safeHttpUrl, stageForVendor } from "@houyat/lib/catalog";
import { pickLang, stageLabel } from "@houyat/lib/locale";
import { vendorGoHref } from "@houyat/lib/vendorLinks";
import {
  vendorCity,
  vendorDisclosure,
  vendorHighlights,
  vendorLanguages,
  vendorName,
  vendorPrice,
  vendorStyleTags,
  vendorSubcategory,
} from "@houyat/lib/vendorLocale";
import type { Vendor } from "@houyat/lib/types";

export function VendorDetailView({ vendor }: { vendor: Vendor }) {
  const { lang, t } = useLang();
  const stage = stageForVendor(vendor);
  const website = safeHttpUrl(vendor.website);
  const instagram = instagramUrl(vendor.instagram);
  const source = safeHttpUrl(vendor.sourceUrl);
  const profilePath = `/houyat/vendors/${vendor.id}`;
  const price = vendorPrice(vendor, lang);
  const tier = budgetTier(vendor);
  const styles = vendorStyleTags(vendor, lang);

  return (
    <main className="page">
      <div className="wrap">
        <p className="kicker">{stageLabel(stage, lang)}</p>
        <h1 className="page-title">{vendorName(vendor, lang)}</h1>
        <p className="lede">{vendorHighlights(vendor, lang).join(" ")}</p>
        {vendor.claimedByOwner ? <p className="muted">{t("claimedDemoNote")}</p> : null}
        {vendor.claimedByOwner ? (
          <section className="panel" style={{ marginTop: 16 }}>
            <p className="kicker">{t("ownerHighlights")}</p>
            <ul className="guide-points">
              {(lang === "zh"
                ? vendor.highlightsZh ?? vendor.highlights
                : lang === "zh-Hans"
                  ? vendor.highlightsHans ?? vendor.highlights
                  : vendor.highlights
              ).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ) : null}
        {vendor.petPolicy === "friendly" ? <p className="pet-line"><span className="chip pet-badge">{t("petFriendly")}</span></p> : null}
        {vendor.petPolicy === "ask" ? <p className="pet-line"><span className="chip">{t("askVenue")}</span></p> : null}
        {vendor.petNoteEn ? (
          <p className="muted">{pickLang(lang, vendor.petNoteEn, vendor.petNoteZh ?? "", vendor.petNoteHans ?? "")}</p>
        ) : null}
        {styles.length > 0 ? (
          <div className="card-meta style-row" style={{ marginTop: 12 }}>
            {styles.map((style) => (
              <span className="chip style-chip" key={style}>
                {style}
              </span>
            ))}
          </div>
        ) : null}
        <div style={{ marginTop: 16 }}>
          <ListingStatus vendor={vendor} />
        </div>
        {vendor.disclosure ? (
          <p className="disclosure" style={{ marginTop: 16 }}>
            {t("disclosurePrefix")}
            {lang === "en" ? ": " : "："}
            {vendorDisclosure(vendor.disclosure, lang)}
            {lang === "en" ? ". " : "。"}
            {t("disclosureSuffix")}
          </p>
        ) : null}
        {vendor.claimedByOwner ? null : <CheckedNote />}
        <ShareBar path={`/houyat/vendors/${vendor.id}`} />
        <div className="detail-grid" style={{ marginTop: 24 }}>
          <section className="panel">
            <h2>{t("listingFacts")}</h2>
            <dl className="fact-list" style={{ marginTop: 16 }}>
              <div>
                <dt>{t("cityArea")}</dt>
                <dd>{vendorCity(vendor.city, lang)}</dd>
              </div>
              <div>
                <dt>{t("languages")}</dt>
                <dd>{vendorLanguages(vendor, lang, t("languagesUnstated"))}</dd>
              </div>
              <div>
                <dt>{t("budgetTier")}</dt>
                <dd>{tier === "Unknown" ? t("budgetUnknown") : tier}</dd>
              </div>
              <div>
                <dt>{t("startingPrice")}</dt>
                <dd>
                  {price ? (
                    <>
                      {hasPublishedStarterPrice(vendor) ? `${t("publishedStarterPrice")}: ` : ""}
                      {price}
                    </>
                  ) : (
                    t("notPublished")
                  )}
                </dd>
              </div>
              <div>
                <dt>{t("alsoOffers")}</dt>
                <dd>
                  {vendor.subcategories.map((item) => vendorSubcategory(item, lang)).join(" · ") || "—"}
                </dd>
              </div>
              <div>
                <dt>{t("status")}</dt>
                <dd>
                  {vendor.claimedByOwner ? t("claimedByOwner") : t("verifiedActive")} · {t("lastChecked")} {vendor.lastChecked}
                </dd>
              </div>
            </dl>
            <div className="card-actions">
              {website ? (
                <a className="btn" href={vendorGoHref(vendor, "website", profilePath)} target="_blank" rel="noopener noreferrer">
                  {t("officialWebsite")}
                </a>
              ) : null}
              {instagram ? (
                <a className="btn-ghost" href={vendorGoHref(vendor, "instagram", profilePath)} target="_blank" rel="noopener noreferrer">
                  {vendor.instagram || t("instagram")}
                </a>
              ) : null}
              {!website && source ? (
                <a className="btn-ghost" href={vendorGoHref(vendor, "source", profilePath)} target="_blank" rel="noopener noreferrer">
                  {t("publicSource")}
                </a>
              ) : null}
            </div>
          </section>
          <aside className="panel">
            <p className="badge">
              <strong>{t("unpaidRanking")}</strong>
            </p>
            <p className="muted" style={{ marginTop: 12 }}>
              {t("noRatings")}
            </p>
            <VendorDetailActions vendorId={vendor.id} />
            <div style={{ marginTop: 16 }}>
              <ClaimListingButton vendor={vendor} />
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
