"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useLang } from "@houyat/components/LanguageProvider";
import { LIVE_VENDORS } from "@houyat/lib/catalog";
import { STAGES } from "@houyat/data/stages";
import { stageLabel } from "@houyat/lib/locale";
import { vendorName } from "@houyat/lib/vendorLocale";

const TYPES = [
  { id: "claim", key: "claimExisting" as const },
  { id: "new", key: "submitNew" as const },
  { id: "edit", key: "requestEdit" as const },
  { id: "removal", key: "requestRemoval" as const },
];

export function VendorRequestForm({
  initialType,
  initialVendorId,
  preferredTier = "free",
}: {
  initialType?: string;
  initialVendorId?: string;
  preferredTier?: string;
}) {
  const { lang, t } = useLang();
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const defaultType = TYPES.some((item) => item.id === initialType) ? initialType : "claim";
  const [tier, setTier] = useState(preferredTier);

  useEffect(() => {
    setTier(preferredTier);
  }, [preferredTier]);
  const vendorOptions = useMemo(
    () => [...LIVE_VENDORS].sort((a, b) => vendorName(a, lang).localeCompare(vendorName(b, lang))),
    [lang],
  );

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("saving");
    setMessage("");
    try {
      const response = await fetch("/api/houyat/vendor-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestType: data.get("requestType"),
          businessName: data.get("businessName"),
          contactName: data.get("contactName"),
          email: data.get("email"),
          phone: data.get("phone"),
          instagram: data.get("instagram"),
          vendorId: data.get("vendorId"),
          city: data.get("city"),
          category: data.get("category"),
          website: data.get("website"),
          message: data.get("message"),
          preferredTier: tier,
          consent: data.get("consent") === "on",
          company: data.get("company"),
        }),
      });
      const payload = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !payload.ok) {
        setStatus("error");
        setMessage(t("requestFailed"));
        return;
      }
      setStatus("done");
      form.reset();
    } catch {
      setStatus("error");
      setMessage(t("requestFailed"));
    }
  }

  if (status === "done") {
    return (
      <div className="success">
        <p>{t("requestReceived")}</p>
        <button className="btn-ghost" type="button" onClick={() => setStatus("idle")}>
          {t("sendAnother")}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="panel">
      <div className="field">
        <label htmlFor="preferredTier">{t("preferredTier")}</label>
        <select
          id="preferredTier"
          name="preferredTier"
          value={tier}
          onChange={(event) => setTier(event.target.value)}
        >
          <option value="free">{t("tierFreeName")}</option>
          <option value="commission">{t("tierFeaturedName")}</option>
          <option value="boost">{t("tierSpotlightName")}</option>
        </select>
      </div>
      <div className="field" style={{ marginTop: 12 }}>
        <label htmlFor="requestType">{t("requestType")}</label>
        <select id="requestType" name="requestType" defaultValue={defaultType}>
          {TYPES.map((item) => (
            <option key={item.id} value={item.id}>
              {t(item.key)}
            </option>
          ))}
        </select>
      </div>
      <div className="field" style={{ marginTop: 12 }}>
        <label htmlFor="vendorId">{t("existingListing")}</label>
        <select id="vendorId" name="vendorId" defaultValue={initialVendorId ?? ""}>
          <option value="">{t("notListed")}</option>
          {vendorOptions.map((vendor) => (
            <option key={vendor.id} value={vendor.id}>
              {vendorName(vendor, lang)}
            </option>
          ))}
        </select>
      </div>
      <div className="form-grid" style={{ marginTop: 12 }}>
        <div className="field">
          <label htmlFor="businessName">{t("businessName")}</label>
          <input id="businessName" name="businessName" required maxLength={160} />
        </div>
        <div className="field">
          <label htmlFor="contactName">{t("contactName")}</label>
          <input id="contactName" name="contactName" required maxLength={120} autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="email">{t("email")}</label>
          <input id="email" name="email" type="email" required autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="phone">
            {t("phone")} {t("optionalMark")}
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            maxLength={40}
            autoComplete="tel"
            placeholder={t("phonePlaceholder")}
          />
        </div>
        <div className="field">
          <label htmlFor="instagram">
            {t("instagramHandle")} {t("optionalMark")}
          </label>
          <input
            id="instagram"
            name="instagram"
            maxLength={80}
            autoComplete="username"
            placeholder={t("instagramPlaceholder")}
          />
        </div>
      </div>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="city">{t("cityField")}</label>
          <input id="city" name="city" maxLength={80} />
        </div>
        <div className="field">
          <label htmlFor="category">{t("weddingStage")}</label>
          <select id="category" name="category" defaultValue="">
            <option value="">{t("selectStage")}</option>
            {STAGES.map((stage) => (
              <option key={stage.id} value={stage.id}>
                {stageLabel(stage, lang)}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="website">{t("websiteOrIg")}</label>
          <input id="website" name="website" maxLength={200} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="message">{t("details")}</label>
        <textarea id="message" name="message" required maxLength={2000} />
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="vendor-company">{t("honeypot")}</label>
        <input id="vendor-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="check" style={{ marginTop: 12 }}>
        <input name="consent" type="checkbox" required />
        <span>{t("vendorConsent")}</span>
      </label>
      {status === "error" ? <p className="notice">{message}</p> : null}
      <button className="btn" type="submit" disabled={status === "saving"} style={{ marginTop: 14 }}>
        {status === "saving" ? t("sending") : t("submitRequest")}
      </button>
    </form>
  );
}
