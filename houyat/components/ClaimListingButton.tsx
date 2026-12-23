"use client";

import { FormEvent, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useLang } from "@houyat/components/LanguageProvider";
import { vendorName } from "@houyat/lib/vendorLocale";
import type { Vendor } from "@houyat/lib/types";

export function ClaimListingButton({ vendor }: { vendor: Vendor }) {
  const { lang, t } = useLang();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle");

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (vendor.claimedByOwner) return null;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("saving");
    try {
      const response = await fetch("/api/houyat/vendor-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestType: "claim",
          businessName: vendorName(vendor, "en"),
          contactName: data.get("contactName"),
          email: data.get("email"),
          phone: data.get("phone"),
          instagram: data.get("instagram"),
          vendorId: vendor.id,
          city: vendor.city,
          category: vendor.category,
          website: data.get("website"),
          message: data.get("message"),
          preferredTier: "free",
          consent: data.get("consent") === "on",
          company: data.get("company"),
        }),
      });
      const payload = (await response.json()) as { ok?: boolean };
      if (!response.ok || !payload.ok) {
        setStatus("error");
        return;
      }
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <button className="btn-ghost btn-small" type="button" onClick={() => setOpen(true)}>
        {t("claimListing")}
      </button>
      {open ? createPortal(
        <div className="modal-backdrop" role="presentation" onClick={() => setOpen(false)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`claim-title-${vendor.id}`}
            onClick={(event) => event.stopPropagation()}
          >
            <p className="kicker">{t("claimListing")}</p>
            <h2 id={`claim-title-${vendor.id}`}>{vendorName(vendor, lang)}</h2>
            <p className="muted">{t("claimModalLede")}</p>
            {status === "done" ? (
              <p className="success">{t("requestReceived")}</p>
            ) : (
              <form onSubmit={onSubmit}>
                <div className="form-grid" style={{ marginTop: 16 }}>
                  <div className="field">
                    <label htmlFor={`claim-contact-${vendor.id}`}>{t("contactName")}</label>
                    <input
                      id={`claim-contact-${vendor.id}`}
                      name="contactName"
                      required
                      maxLength={120}
                      autoComplete="name"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor={`claim-email-${vendor.id}`}>{t("email")}</label>
                    <input id={`claim-email-${vendor.id}`} name="email" type="email" required autoComplete="email" />
                  </div>
                  <div className="field">
                    <label htmlFor={`claim-phone-${vendor.id}`}>
                      {t("phone")} {t("optionalMark")}
                    </label>
                    <input
                      id={`claim-phone-${vendor.id}`}
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      maxLength={40}
                      autoComplete="tel"
                      placeholder={t("phonePlaceholder")}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor={`claim-instagram-${vendor.id}`}>
                      {t("instagramHandle")} {t("optionalMark")}
                    </label>
                    <input
                      id={`claim-instagram-${vendor.id}`}
                      name="instagram"
                      maxLength={80}
                      autoComplete="username"
                      placeholder={t("instagramPlaceholder")}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor={`claim-web-${vendor.id}`}>{t("websiteOrIg")}</label>
                    <input id={`claim-web-${vendor.id}`} name="website" required maxLength={200} />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor={`claim-message-${vendor.id}`}>{t("claimVerifyLabel")}</label>
                  <textarea
                    id={`claim-message-${vendor.id}`}
                    name="message"
                    required
                    maxLength={2000}
                    rows={3}
                    defaultValue={t("claimVerifyDefault")}
                  />
                </div>
                <div className="hp" aria-hidden="true">
                  <label htmlFor={`claim-company-${vendor.id}`}>{t("honeypot")}</label>
                  <input id={`claim-company-${vendor.id}`} name="company" tabIndex={-1} autoComplete="off" />
                </div>
                <label className="check" style={{ marginTop: 12 }}>
                  <input name="consent" type="checkbox" required />
                  <span>{t("vendorConsent")}</span>
                </label>
                {status === "error" ? <p className="notice">{t("requestFailed")}</p> : null}
                <div className="card-actions modal-actions">
                  <button className="btn" type="submit" disabled={status === "saving"}>
                    {status === "saving" ? t("sending") : t("submitRequest")}
                  </button>
                  <button className="btn-ghost" type="button" onClick={() => setOpen(false)}>
                    {t("close")}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>,
        document.body,
      ) : null}
    </>
  );
}
