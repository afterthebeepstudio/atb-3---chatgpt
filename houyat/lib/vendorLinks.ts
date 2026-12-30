import { instagramUrl, safeHttpUrl } from "@houyat/lib/catalog";
import type { Vendor } from "@houyat/lib/types";

export type VendorDestinationKind = "website" | "instagram" | "source";

export type VendorDestination = {
  url: string;
  kind: VendorDestinationKind;
};

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isVendorSlug(value: string): boolean {
  return SLUG_PATTERN.test(value);
}

export function vendorDestinations(vendor: Vendor): {
  website: string | null;
  instagram: string | null;
  source: string | null;
} {
  return {
    website: safeHttpUrl(vendor.website),
    instagram: instagramUrl(vendor.instagram),
    source: safeHttpUrl(vendor.sourceUrl),
  };
}

export function primaryDestinationKind(vendor: Vendor): VendorDestinationKind | null {
  const dest = vendorDestinations(vendor);
  if (dest.website) return "website";
  if (dest.instagram) return "instagram";
  if (dest.source) return "source";
  return null;
}

export function resolveVendorDestination(
  vendor: Vendor,
  requested: string | null,
): VendorDestination | null {
  const dest = vendorDestinations(vendor);
  const kind =
    requested === "website" || requested === "instagram" || requested === "source"
      ? requested
      : primaryDestinationKind(vendor);

  if (kind === "website" && dest.website) return { url: dest.website, kind };
  if (kind === "instagram" && dest.instagram) return { url: dest.instagram, kind };
  if (kind === "source" && dest.source) return { url: dest.source, kind };

  const fallback = primaryDestinationKind(vendor);
  if (fallback === "website" && dest.website) return { url: dest.website, kind: fallback };
  if (fallback === "instagram" && dest.instagram) return { url: dest.instagram, kind: fallback };
  if (fallback === "source" && dest.source) return { url: dest.source, kind: fallback };
  return null;
}

export function vendorGoHref(
  vendor: Vendor,
  kind: VendorDestinationKind,
  from?: string,
): string {
  const primary = primaryDestinationKind(vendor);
  const params = new URLSearchParams();
  if (primary && kind !== primary) params.set("to", kind);
  if (from) params.set("from", from);
  const query = params.toString();
  return query ? `/go/${vendor.id}?${query}` : `/go/${vendor.id}`;
}
