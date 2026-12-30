import { randomUUID } from "node:crypto";
import { vendorById } from "@houyat/lib/catalog";
import type { Vendor } from "@houyat/lib/types";
import { isVendorSlug } from "@houyat/lib/vendorLinks";
import { hasDatabase, sql } from "@/lib/db";

export const VISITOR_COOKIE = "houyat_vid";
export const ATTRIBUTION_COOKIE = "houyat_attr";
export const ATTRIBUTION_MAX_AGE = 60 * 60 * 24 * 7;
export const VISITOR_MAX_AGE = 60 * 60 * 24 * 180;

export {
  isVendorSlug,
  primaryDestinationKind,
  resolveVendorDestination,
  vendorDestinations,
  vendorGoHref,
} from "@houyat/lib/vendorLinks";
export type { VendorDestination, VendorDestinationKind } from "@houyat/lib/vendorLinks";

export function lookupVendorBySlug(slug: string): Vendor | undefined {
  if (!isVendorSlug(slug)) return undefined;
  return vendorById(slug);
}

export function newVisitorId(): string {
  return randomUUID();
}

export function readVisitorId(value: string | undefined): string | null {
  if (!value) return null;
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    value,
  )
    ? value
    : null;
}

export function sanitizeSourcePage(value: string | null | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed.startsWith("/houyat") || trimmed.startsWith("//") || trimmed.length > 300) {
    return null;
  }
  if (trimmed.includes("://") || trimmed.includes("\\")) return null;
  return trimmed.split("#")[0] ?? trimmed;
}

export function sourcePageFromReferer(referer: string | null, origin: string): string | null {
  if (!referer) return null;
  try {
    const url = new URL(referer);
    if (url.origin !== origin) return null;
    return sanitizeSourcePage(`${url.pathname}${url.search}`);
  } catch {
    return null;
  }
}

export type VendorClickLog = {
  clickedAt: string;
  vendorSlug: string;
  sourcePage: string | null;
  destination: string;
  visitorId: string;
};

export async function logVendorClick(entry: VendorClickLog): Promise<void> {
  console.info(
    JSON.stringify({
      type: "houyat_vendor_click",
      ...entry,
    }),
  );

  if (!hasDatabase()) return;

  try {
    await sql(
      `insert into vendor_clicks (clicked_at, vendor_slug, source_page, destination, visitor_id)
       values ($1, $2, $3, $4, $5)`,
      [entry.clickedAt, entry.vendorSlug, entry.sourcePage, entry.destination, entry.visitorId],
    );
  } catch (error) {
    console.error("Vendor click database save failed:", error);
  }
}

export function trackingCookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  };
}
