"use client";

import { useState } from "react";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { useCopy } from "@/components/LanguageProvider";

export function SiteHeader() {
  const copy = useCopy();
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#phone", label: copy.nav.phone },
    { href: "#how", label: copy.nav.how },
    { href: "#experiences", label: copy.nav.experiences },
    { href: "#packages", label: copy.nav.packages },
    { href: "#brands", label: copy.nav.brands },
    { href: "#weddings", label: copy.nav.weddings },
    { href: "#faq", label: copy.nav.faq },
    { href: "/houyat", label: copy.nav.houyat },
  ];

  return (
    <header className="nav">
      <a className="brand" href="#top" onClick={() => setOpen(false)}>
        <img src="/logo-wordmark.png" alt={copy.logoAlt} />
      </a>
      <nav className={open ? "open" : ""} aria-label={copy.navLabel}>
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <div className="lang-switch-menu">
          <LanguageSwitch />
        </div>
        <a className="nav-cta" href="#inquire" onClick={() => setOpen(false)}>
          {copy.nav.cta}
        </a>
      </nav>
      <div className="nav-tools">
        <div className="lang-switch-bar">
          <LanguageSwitch />
        </div>
        <button
          className="menu"
          type="button"
          aria-expanded={open}
          aria-label={open ? copy.menuClose : copy.menuOpen}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? copy.close : copy.menu}
        </button>
      </div>
    </header>
  );
}
