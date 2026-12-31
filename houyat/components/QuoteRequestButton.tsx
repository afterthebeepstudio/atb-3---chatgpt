"use client";

import { FormEvent, useEffect, useState } from "react";
import { useCoupleAccount } from "@houyat/components/CoupleAccountProvider";
import { useLang } from "@houyat/components/LanguageProvider";
import { usePlan } from "@houyat/components/PlanProvider";
import { formatSolarDate, isAlmanacDate } from "@houyat/lib/almanac";
import { calculateBudget, sumEstimates } from "@houyat/lib/budget";
import { vendorById } from "@houyat/lib/catalog";
import { isIntroCode } from "@houyat/lib/inquiry";
import { vendorName } from "@houyat/lib/vendorLocale";

export function QuoteRequestButton() {
  const plan = usePlan();
  const { signedIn, email, weddingWhen, guestCount, introCode: savedCode, requireAccount, refreshAccount } =
    useCoupleAccount();
  const { lang, t } = useLang();
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [introCode, setIntroCode] = useState("");
  const [reportStatus, setReportStatus] = useState<"idle" | "saving" | "done" | "error">("idle");

  useEffect(() => {
    if (savedCode && isIntroCode(savedCode)) {
      setIntroCode(savedCode);
      setStatus("done");
    }
  }, [savedCode]);

  const reusedWeddingDate =
    plan.weddingDate && isAlmanacDate(plan.weddingDate)
      ? formatSolarDate(plan.weddingDate, lang)
      : weddingWhen;

  async function send() {
    if (plan.ids.length === 0) {
      setStatus("error");
      return;
    }
    setStatus("saving");
    const totals = calculateBudget(plan.budget, sumEstimates(plan.ids, plan.estimates));
    try {
      const response = await fetch("/api/houyat/quote-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          vendorIds: plan.ids,
          budgetLow: Math.round(totals.totalLow),
          budgetHigh: Math.round(totals.totalHigh),
          weddingDate: plan.weddingDate,
        }),
      });
      const payload = (await response.json()) as { ok?: boolean; introCode?: string };
      if (!response.ok || !payload.ok || !payload.introCode) {
        setStatus("error");
        return;
      }
      setIntroCode(payload.introCode);
      setStatus("done");
      await refreshAccount();
    } catch {
      setStatus("error");
    }
  }

  async function report(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setReportStatus("saving");
    try {
      const response = await fetch("/api/houyat/booking-reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          introCode: data.get("introCode"),
          vendorId: data.get("vendorId"),
          note: data.get("note"),
          company: data.get("company"),
        }),
      });
      const payload = (await response.json()) as { ok?: boolean };
      setReportStatus(response.ok && payload.ok ? "done" : "error");
    } catch {
      setReportStatus("error");
    }
  }

  return (
    <div className="perk-panel inquiry-panel">
      <p className="perk-badge">{t("inquiryKicker")}</p>
      <h2 className="inquiry-title">{t("requestQuotes")}</h2>
      <p className="muted">{t("inquiryBody")}</p>
      {signedIn ? (
        <div className="inquiry-reuse">
          <p>{t("inquiryReuse")}</p>
          <ul>
            {email ? (
              <li>
                {t("email")}: {email}
              </li>
            ) : null}
            {reusedWeddingDate ? (
              <li>
                {t("weddingWhen")}: {reusedWeddingDate}
              </li>
            ) : null}
            {guestCount ? (
              <li>
                {t("guestEstimate")}: {guestCount}
              </li>
            ) : null}
          </ul>
        </div>
      ) : (
        <p className="muted">{t("inquiryNeedProfile")}</p>
      )}
      <button
        className="btn"
        type="button"
        disabled={status === "saving" || plan.ids.length === 0}
        onClick={() => requireAccount(() => void send())}
      >
        {status === "saving" ? t("sending") : t("requestQuotes")}
      </button>
      {plan.ids.length === 0 ? <p className="muted">{t("quotesNeedVendors")}</p> : null}
      {status === "done" && introCode ? (
        <div className="success" style={{ marginTop: 12 }}>
          <p>{t("quotesSent")}</p>
          <p>
            {t("introCodeLabel")}: <strong>{introCode}</strong>
          </p>
          <p>{t("showCodeToVendor")}</p>
        </div>
      ) : null}
      {status === "error" && plan.ids.length > 0 ? <p className="notice">{t("quotesFailed")}</p> : null}
      {status === "done" && introCode ? (
        <form onSubmit={report} style={{ marginTop: 16 }}>
          <h3>{t("reportBooking")}</h3>
          <div className="field">
            <label htmlFor="intro-code">{t("introCodeLabel")}</label>
            <input id="intro-code" name="introCode" defaultValue={introCode} required />
          </div>
          <div className="field" style={{ marginTop: 10 }}>
            <label htmlFor="report-vendor">{t("reportVendor")}</label>
            <select id="report-vendor" name="vendorId" required defaultValue={plan.ids[0] ?? ""}>
              {plan.ids.map((id) => {
                const vendor = vendorById(id);
                if (!vendor) return null;
                return (
                  <option key={id} value={id}>
                    {vendorName(vendor, lang)}
                  </option>
                );
              })}
            </select>
          </div>
          <div className="field" style={{ marginTop: 10 }}>
            <label htmlFor="report-note">{t("reportNote")}</label>
            <input id="report-note" name="note" maxLength={500} />
          </div>
          <div className="hp" aria-hidden="true">
            <label htmlFor="report-company">{t("honeypot")}</label>
            <input id="report-company" name="company" tabIndex={-1} autoComplete="off" />
          </div>
          <button className="btn-ghost" type="submit" disabled={reportStatus === "saving"} style={{ marginTop: 12 }}>
            {reportStatus === "saving" ? t("sending") : t("reportBooking")}
          </button>
          {reportStatus === "done" ? <p className="success">{t("reportSent")}</p> : null}
          {reportStatus === "error" ? <p className="notice">{t("reportFailed")}</p> : null}
        </form>
      ) : null}
    </div>
  );
}
