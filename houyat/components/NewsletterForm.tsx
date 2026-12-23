"use client";

import { FormEvent, useState } from "react";
import { useLang } from "@houyat/components/LanguageProvider";

export function NewsletterForm() {
  const { t } = useLang();
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("saving");
    setMessage("");
    try {
      const response = await fetch("/api/houyat/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          languagePref: data.get("languagePref"),
          consent: data.get("consent") === "on",
          company: data.get("company"),
        }),
      });
      const payload = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !payload.ok) {
        setStatus("error");
        setMessage(t("newsletterFailed"));
        return;
      }
      setStatus("done");
      form.reset();
    } catch {
      setStatus("error");
      setMessage(t("newsletterFailed"));
    }
  }

  if (status === "done") {
    return <p className="success">{t("newsletterDone")}</p>;
  }

  return (
    <form onSubmit={onSubmit} className="panel">
      <div className="field">
        <label htmlFor="newsletter-name">{t("newsletterName")}</label>
        <input id="newsletter-name" name="name" maxLength={120} autoComplete="name" />
      </div>
      <div className="field" style={{ marginTop: 12 }}>
        <label htmlFor="newsletter-email">{t("newsletterEmail")}</label>
        <input id="newsletter-email" name="email" type="email" required autoComplete="email" />
      </div>
      <div className="field" style={{ marginTop: 12 }}>
        <label htmlFor="newsletter-lang">{t("preferredLanguage")}</label>
        <select id="newsletter-lang" name="languagePref" defaultValue="both">
          <option value="both">{t("langAll")}</option>
          <option value="en">{t("langEnglish")}</option>
          <option value="zh">{t("langChinese")}</option>
          <option value="zh-Hans">{t("langSimplified")}</option>
        </select>
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="newsletter-company">{t("honeypot")}</label>
        <input id="newsletter-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="check" style={{ marginTop: 12 }}>
        <input name="consent" type="checkbox" required />
        <span>{t("newsletterConsent")}</span>
      </label>
      {status === "error" ? <p className="notice">{message}</p> : null}
      <button className="btn" type="submit" disabled={status === "saving"} style={{ marginTop: 14 }}>
        {status === "saving" ? t("saving") : t("joinInsider")}
      </button>
    </form>
  );
}
