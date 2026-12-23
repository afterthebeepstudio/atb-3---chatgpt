"use client";

import Link from "next/link";
import { useLang } from "@houyat/components/LanguageProvider";

export function NotFoundView() {
  const { t } = useLang();

  return (
    <main className="page">
      <div className="wrap">
        <p className="kicker">404</p>
        <h1 className="page-title">{t("notFoundTitle")}</h1>
        <p className="lede">{t("notFoundLede")}</p>
        <div className="card-actions">
          <Link className="btn" href="/houyat/directory">
            {t("backDirectory")}
          </Link>
        </div>
      </div>
    </main>
  );
}
