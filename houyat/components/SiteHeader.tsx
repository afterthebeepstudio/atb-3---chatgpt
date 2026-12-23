"use client";

import Link from "next/link";
import { useState } from "react";
import { useCoupleAccount } from "@houyat/components/CoupleAccountProvider";
import { useLang } from "@houyat/components/LanguageProvider";
import { usePlan } from "@houyat/components/PlanProvider";
import { ShortlistDrawer } from "@houyat/components/ShortlistDrawer";

export function SiteHeader() {
  const { ids } = usePlan();
  const { lang, setLang, t } = useLang();
  const { signedIn, name } = useCoupleAccount();
  const [open, setOpen] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [copied, setCopied] = useState(false);

  async function sharePage() {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.prompt(t("copyPrompt"), url);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }
  const links = [
    { href: "/houyat/directory", label: t("navDirectory") },
    { href: "/houyat/budget", label: t("navBudget") },
    { href: "/houyat/shortlist", label: t("navShortlist") },
    { href: "/houyat/guides", label: t("navGuides") },
    { href: "/houyat/guides/wedding-day-timeline", label: t("navWeddingDay") },
    { href: "/houyat/dates", label: t("navDates") },
    { href: "/houyat/for-vendors", label: t("navVendors") },
  ];

  return (
    <header className="site-header">
      <div className="studio-return-bar">
        <div className="wrap">
          <Link className="btn-ghost btn-small studio-back" href="/">
            {t("backToStudio")}
          </Link>
        </div>
      </div>
      <div className="wrap header-row">
        <Link href="/houyat" className="brand" onClick={() => setOpen(false)}>
          <span className="seal" aria-hidden="true">
            {lang === "en" ? "HY" : "好日"}
          </span>
          <span className="brand-name">
            <strong>{t("brand")}</strong>
            <span>{t("brandTag")}</span>
          </span>
        </Link>
        <nav className="nav-desktop" aria-label={t("navDirectory")}>
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
              {link.href === "/houyat/shortlist" && ids.length > 0 ? ` (${ids.length})` : ""}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <div className="lang-switch" role="group" aria-label={t("langGroup")}>
            <button
              type="button"
              className={lang === "en" ? "active" : ""}
              aria-pressed={lang === "en"}
              onClick={() => setLang("en")}
            >
              EN
            </button>
            <button
              type="button"
              className={lang === "zh" ? "active" : ""}
              aria-pressed={lang === "zh"}
              onClick={() => setLang("zh")}
            >
              繁體中文
            </button>
            <button
              type="button"
              className={lang === "zh-Hans" ? "active" : ""}
              aria-pressed={lang === "zh-Hans"}
              onClick={() => setLang("zh-Hans")}
            >
              简体中文
            </button>
          </div>
          {signedIn ? <span className="signed-in">{name}</span> : null}
          <button className="btn-small shortlist-link" type="button" onClick={() => setDrawer(true)}>
            {t("navShortlist")} {ids.length}
          </button>
          <button className="btn-ghost btn-small header-share" type="button" onClick={() => void sharePage()}>
            {copied ? t("linkCopied") : t("copyLink")}
          </button>
          <button
            className="icon-btn menu-toggle"
            type="button"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {t("menu")}
          </button>
        </div>
      </div>
      <div className={`wrap menu-panel ${open ? "open" : ""}`}>
        <div className="lang-switch menu-lang" role="group" aria-label={t("langGroup")}>
          <button
            type="button"
            className={lang === "en" ? "active" : ""}
            aria-pressed={lang === "en"}
            onClick={() => setLang("en")}
          >
            EN
          </button>
          <button
            type="button"
            className={lang === "zh" ? "active" : ""}
            aria-pressed={lang === "zh"}
            onClick={() => setLang("zh")}
          >
            繁體中文
          </button>
          <button
            type="button"
            className={lang === "zh-Hans" ? "active" : ""}
            aria-pressed={lang === "zh-Hans"}
            onClick={() => setLang("zh-Hans")}
          >
            简体中文
          </button>
        </div>
        <Link className="btn-ghost btn-small studio-back" href="/" onClick={() => setOpen(false)}>
          {t("backToStudio")}
        </Link>
        {links.map((link) => (
          <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </Link>
        ))}
      </div>
      <ShortlistDrawer open={drawer} onClose={() => setDrawer(false)} />
      {copied ? (
        <p className="share-toast" role="status">
          {t("linkCopied")}
        </p>
      ) : null}
    </header>
  );
}
