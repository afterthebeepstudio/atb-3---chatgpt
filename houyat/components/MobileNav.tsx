"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "@houyat/components/LanguageProvider";

export function MobileNav() {
  const { t } = useLang();
  const pathname = usePathname();
  const links = [
    { href: "/houyat/directory", label: t("navDirectory") },
    { href: "/houyat/guides", label: t("navGuides") },
    { href: "/houyat/budget", label: t("navBudget") },
    { href: "/houyat/shortlist", label: t("navShortlist") },
  ];

  return (
    <nav className="mobile-nav" aria-label={t("menu")}>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={pathname === link.href || pathname.startsWith(`${link.href}/`) ? "active" : ""}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
