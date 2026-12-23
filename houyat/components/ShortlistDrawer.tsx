"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { QuoteRequestButton } from "@houyat/components/QuoteRequestButton";
import { useLang } from "@houyat/components/LanguageProvider";
import { usePlan } from "@houyat/components/PlanProvider";
import { vendorById } from "@houyat/lib/catalog";
import { vendorName } from "@houyat/lib/vendorLocale";

export function ShortlistDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const plan = usePlan();
  const { lang, t } = useLang();
  const vendors = plan.ids.map((id) => vendorById(id)).filter((vendor) => vendor != null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open || !mounted) return null;

  return createPortal(
    <div className="drawer-backdrop" role="presentation" onClick={onClose}>
      <aside
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-label={t("shortlistDrawer")}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="section-head">
          <h2>{t("shortlistDrawer")}</h2>
          <button className="btn-ghost btn-small" type="button" onClick={onClose}>
            {t("close")}
          </button>
        </div>
        {vendors.length === 0 ? (
          <p className="muted">{t("shortlistEmpty")}</p>
        ) : (
          <ul className="drawer-list">
            {vendors.map((vendor) => (
              <li key={vendor.id}>
                <Link href={`/houyat/vendors/${vendor.id}`} onClick={onClose}>
                  {vendorName(vendor, lang)}
                </Link>
              </li>
            ))}
          </ul>
        )}
        <div style={{ marginTop: 16 }}>
          <QuoteRequestButton />
        </div>
        <p style={{ marginTop: 16 }}>
          <Link href="/houyat/shortlist" onClick={onClose}>
            {t("openShortlist")}
          </Link>
        </p>
      </aside>
    </div>,
    document.body,
  );
}
