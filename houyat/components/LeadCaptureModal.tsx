"use client";

import { FormEvent, useState } from "react";
import { useLang } from "@houyat/components/LanguageProvider";
import { usePlan } from "@houyat/components/PlanProvider";
import { GTA_AREAS } from "@houyat/lib/catalog";
import { areaLabel } from "@houyat/lib/vendorLocale";

export function LeadCaptureModal({
  open,
  onClose,
  onSaved,
}: {
  open: boolean;
  onClose: () => void;
  onSaved: (name: string) => void;
}) {
  const { lang, t } = useLang();
  const plan = usePlan();
  const [status, setStatus] = useState<"idle" | "saving" | "error">("idle");

  if (!open) return null;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("saving");
    try {
      const response = await fetch("/api/houyat/couple-leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          instagram: data.get("instagram"),
          weddingWhen: data.get("weddingWhen"),
          guestCount: Number(data.get("guestCount")),
          gtaArea: data.get("gtaArea"),
          consent: data.get("consent") === "on",
          company: data.get("company"),
        }),
      });
      const payload = (await response.json()) as { ok?: boolean; name?: string };
      if (!response.ok || !payload.ok || !payload.name) {
        setStatus("error");
        return;
      }
      setStatus("idle");
      onSaved(payload.name);
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="couple-account-title"
        onClick={(event) => event.stopPropagation()}
      >
        <p className="kicker">{t("accountKicker")}</p>
        <h2 id="couple-account-title">{t("accountTitle")}</h2>
        <p className="muted">{t("accountLede")}</p>
        <form onSubmit={onSubmit}>
          <div className="form-grid" style={{ marginTop: 16 }}>
            <div className="field">
              <label htmlFor="couple-name">{t("coupleName")}</label>
              <input id="couple-name" name="name" required maxLength={120} autoComplete="name" />
            </div>
            <div className="field">
              <label htmlFor="couple-email">{t("email")}</label>
              <input id="couple-email" name="email" type="email" required autoComplete="email" />
            </div>
            <div className="field">
              <label htmlFor="couple-phone">
                {t("phone")} {t("optionalMark")}
              </label>
              <input
                id="couple-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                maxLength={40}
                autoComplete="tel"
                placeholder={t("phonePlaceholder")}
              />
            </div>
            <div className="field">
              <label htmlFor="couple-instagram">
                {t("instagramHandle")} {t("optionalMark")}
              </label>
              <input
                id="couple-instagram"
                name="instagram"
                maxLength={80}
                autoComplete="username"
                placeholder={t("instagramPlaceholder")}
              />
            </div>
            <div className="field">
              <label htmlFor="couple-when">{t("weddingWhen")}</label>
              <input
                id="couple-when"
                name="weddingWhen"
                required
                maxLength={80}
                defaultValue={plan.weddingDate ?? ""}
              />
            </div>
            <div className="field">
              <label htmlFor="couple-guests">{t("guestEstimate")}</label>
              <input
                id="couple-guests"
                name="guestCount"
                type="number"
                min={1}
                max={2000}
                required
                defaultValue={plan.budget.guests}
              />
            </div>
            <div className="field">
              <label htmlFor="couple-area">{t("gtaArea")}</label>
              <select id="couple-area" name="gtaArea" required defaultValue="">
                <option value="">{t("selectArea")}</option>
                {GTA_AREAS.map((area) => (
                  <option key={area} value={area}>
                    {areaLabel(area, lang)}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="hp" aria-hidden="true">
            <label htmlFor="couple-company">{t("honeypot")}</label>
            <input id="couple-company" name="company" tabIndex={-1} autoComplete="off" />
          </div>
          <label className="check" style={{ marginTop: 12 }}>
            <input name="consent" type="checkbox" required />
            <span>{t("accountConsent")}</span>
          </label>
          {status === "error" ? <p className="notice">{t("accountFailed")}</p> : null}
          <div className="card-actions">
            <button className="btn" type="submit" disabled={status === "saving"}>
              {status === "saving" ? t("saving") : t("createAccount")}
            </button>
            <button className="btn-ghost" type="button" onClick={onClose}>
              {t("close")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
