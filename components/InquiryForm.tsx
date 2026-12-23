"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { useCopy, useLanguage } from "@/components/LanguageProvider";
import {
  estimateQuote,
  isBrandEvent,
  type EventType,
  type PackageInterest,
  type QuoteResult,
} from "@/lib/quote";

type FormState = {
  name: string;
  email: string;
  eventDate: string;
  eventType: EventType;
  guestCount: string;
  packageInterest: PackageInterest;
  bilingual: boolean;
  venue: string;
  notes: string;
  companyWebsite: string;
};

const INITIAL: FormState = {
  name: "",
  email: "",
  eventDate: "",
  eventType: "wedding",
  guestCount: "",
  packageInterest: "unsure",
  bilingual: false,
  venue: "",
  notes: "",
  companyWebsite: "",
};

export function InquiryForm() {
  const copy = useCopy();
  const { lang } = useLanguage();
  const [form, setForm] = useState<FormState>(INITIAL);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [quote, setQuote] = useState<QuoteResult | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const packageOptions = useMemo(
    () => (isBrandEvent(form.eventType) ? copy.packageOptions.brand : copy.packageOptions.wedding),
    [copy.packageOptions, form.eventType],
  );

  useEffect(() => {
    if (quote) resultRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [quote, status]);

  useEffect(() => {
    const guests = Number(form.guestCount);
    if (!quote || !guests) return;
    setQuote(
      estimateQuote({
        eventType: form.eventType,
        guestCount: guests,
        packageInterest: form.packageInterest,
        bilingual: form.bilingual,
        lang,
      }),
    );
    // Re-label an existing estimate when the visitor switches language.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => {
      const next = { ...current, [key]: value };
      if (key === "eventType") {
        const allowed = (
          isBrandEvent(value as EventType) ? copy.packageOptions.brand : copy.packageOptions.wedding
        ).map((item) => item.value);
        if (!allowed.includes(next.packageInterest)) next.packageInterest = "unsure";
      }
      return next;
    });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const guests = Number(form.guestCount);
    if (!form.name.trim() || !form.email.trim() || !form.eventDate || !guests) {
      setError(copy.inquire.missing);
      return;
    }

    const preview = estimateQuote({
      eventType: form.eventType,
      guestCount: guests,
      packageInterest: form.packageInterest,
      bilingual: form.bilingual,
      lang,
    });
    setQuote(preview);
    setStatus("sending");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          eventDate: form.eventDate,
          eventType: form.eventType,
          guestCount: guests,
          packageInterest: form.packageInterest,
          bilingual: form.bilingual,
          venue: form.venue,
          notes: form.notes,
          companyWebsite: form.companyWebsite,
          lang,
        }),
      });
      const data = (await response.json()) as { quote?: QuoteResult; error?: string };
      if (!response.ok) {
        throw new Error(copy.inquire.saveFailed);
      }
      if (data.quote) setQuote(data.quote);
      setStatus("done");
    } catch {
      setStatus("error");
      setError(copy.inquire.saveFailed);
    }
  }

  return (
    <section className="inquire" id="inquire">
      <div className="inquire-copy">
        <p className="eyebrow">{copy.inquire.eyebrow}</p>
        <h2>
          {copy.inquire.titleLead}
          <br />
          <em>{copy.inquire.titleEm}</em>
        </h2>
        <p className="lede">{copy.inquire.body}</p>
        <ul className="inquire-notes">
          {copy.inquire.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </div>

      <form className="quote-form" onSubmit={onSubmit} noValidate>
        <div className="hp" aria-hidden="true">
          <label>
            {copy.honeypot}
            <input
              tabIndex={-1}
              autoComplete="off"
              value={form.companyWebsite}
              onChange={(e) => update("companyWebsite", e.target.value)}
            />
          </label>
        </div>

        <div className="field-grid">
          <label>
            {copy.inquire.name}
            <input
              required
              name="name"
              autoComplete="name"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
            />
          </label>
          <label>
            {copy.inquire.email}
            <input
              required
              type="email"
              name="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
            />
          </label>
        </div>

        <div className="field-grid">
          <label>
            {copy.inquire.date}
            <input
              required
              type="date"
              name="eventDate"
              value={form.eventDate}
              onChange={(e) => update("eventDate", e.target.value)}
            />
          </label>
          <label>
            {copy.inquire.guests}
            <input
              required
              type="number"
              min={1}
              max={2000}
              name="guestCount"
              placeholder={copy.inquire.guestsPlaceholder}
              value={form.guestCount}
              onChange={(e) => update("guestCount", e.target.value)}
            />
          </label>
        </div>

        <div className="field-grid">
          <label>
            {copy.inquire.eventType}
            <select
              name="eventType"
              value={form.eventType}
              onChange={(e) => update("eventType", e.target.value as EventType)}
            >
              {copy.events.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            {copy.inquire.packageInterest}
            <select
              name="packageInterest"
              value={form.packageInterest}
              onChange={(e) => update("packageInterest", e.target.value as PackageInterest)}
            >
              {packageOptions.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label>
          {copy.inquire.venue}
          <input
            name="venue"
            placeholder={copy.inquire.venuePlaceholder}
            value={form.venue}
            onChange={(e) => update("venue", e.target.value)}
          />
        </label>

        <label className="toggle-row">
          <input
            type="checkbox"
            checked={form.bilingual}
            onChange={(e) => update("bilingual", e.target.checked)}
          />
          <span>{copy.inquire.bilingual}</span>
        </label>

        <label>
          {copy.inquire.notesLabel}
          <textarea
            name="notes"
            rows={4}
            placeholder={copy.inquire.notesPlaceholder}
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
          />
        </label>

        <button className="btn dark" type="submit" disabled={status === "sending"}>
          {status === "sending" ? copy.inquire.sending : copy.inquire.submit}
        </button>

        {error ? <p className="form-error">{error}</p> : null}

        {quote ? (
          <div className="quote-result" role="status" ref={resultRef} id="quote-result">
            <p className="eyebrow">{status === "done" ? copy.inquire.received : copy.inquire.estimate}</p>
            <p className="quote-range">{quote.rangeLabel}</p>
            <h3>{quote.label}</h3>
            <p>{quote.summary}</p>
            <ul>
              {quote.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {quote.suggestion ? <p>{quote.suggestion}</p> : null}
            {quote.bilingualNote ? <p>{quote.bilingualNote}</p> : null}
            {status === "done" ? (
              <p>{copy.inquire.thanks(form.name.split(" ")[0], form.eventDate)}</p>
            ) : null}
          </div>
        ) : null}
      </form>
    </section>
  );
}
