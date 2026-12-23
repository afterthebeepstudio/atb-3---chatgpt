"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLang } from "@houyat/components/LanguageProvider";

export function ShareBar({
  path,
  compact = false,
  guide = false,
}: {
  path?: string;
  compact?: boolean;
  guide?: boolean;
}) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  function currentUrl() {
    const origin = window.location.origin;
    if (path) return `${origin}${path}`;
    return window.location.href;
  }

  async function copyLink(url = currentUrl()) {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.prompt(t("copyPrompt"), url);
    }
    setCopied(true);
    setToast(t("linkCopied"));
    window.setTimeout(() => setCopied(false), 2000);
  }

  function shareWhatsApp(url = currentUrl()) {
    const text = `${t("shareMessage")} ${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <div className={compact ? "share-bar compact" : "share-bar"} role="group" aria-label={t("shareBarLabel")}>
      <button className="btn-small" type="button" onClick={() => void copyLink()}>
        {copied ? t("linkCopied") : t("copyLink")}
      </button>
      <button className="btn-ghost btn-small" type="button" onClick={() => shareWhatsApp()}>
        {t("shareWhatsApp")}
      </button>
      {compact ? null : guide ? (
        <button
          className="btn-ghost btn-small"
          type="button"
          onClick={() => void copyLink(`${window.location.origin}/houyat/guides`)}
        >
          {t("shareGuide")}
        </button>
      ) : (
        <Link className="btn-ghost btn-small" href="/houyat/guides">
          {t("shareGuide")}
        </Link>
      )}
      {compact ? null : (
        <Link className="btn-ghost btn-small" href="/houyat/shortlist">
          {t("shareShortlistPrompt")}
        </Link>
      )}
      {toast ? (
        <p className="share-toast" role="status">
          {toast}
        </p>
      ) : null}
    </div>
  );
}
