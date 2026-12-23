"use client";

import Link from "next/link";
import { useLang } from "@houyat/components/LanguageProvider";
import { DATASET_CHECKED, LIVE_VENDORS } from "@houyat/lib/catalog";

export function SiteFooter() {
  const { t } = useLang();

  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>
          <strong>{t("brand")}</strong> {t("footerAbout")}
        </p>
        <p>
          {LIVE_VENDORS.length} {t("footerChecked")} {DATASET_CHECKED}. {t("footerEstimate")}
        </p>
        <p>{t("footerDisclosure")}</p>
        <div className="footer-links">
          <Link className="btn-ghost btn-small studio-back" href="/">
            {t("backToStudio")}
          </Link>
          <Link href="/houyat/directory">{t("navDirectory")}</Link>
          <Link href="/houyat/budget">{t("navBudget")}</Link>
          <Link href="/houyat/guides">{t("navGuides")}</Link>
          <Link href="/houyat/for-vendors">{t("footerClaim")}</Link>
        </div>
      </div>
    </footer>
  );
}
