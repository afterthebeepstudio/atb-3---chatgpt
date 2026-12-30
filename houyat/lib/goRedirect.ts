import { NextRequest, NextResponse } from "next/server";
import {
  ATTRIBUTION_COOKIE,
  ATTRIBUTION_MAX_AGE,
  VISITOR_COOKIE,
  VISITOR_MAX_AGE,
  logVendorClick,
  lookupVendorBySlug,
  newVisitorId,
  readVisitorId,
  sanitizeSourcePage,
  sourcePageFromReferer,
  trackingCookieOptions,
} from "@houyat/lib/tracking";
import { resolveVendorDestination } from "@houyat/lib/vendorLinks";

function houyatHome(request: NextRequest) {
  return NextResponse.redirect(new URL("/houyat", request.url), 302);
}

export async function handleVendorGo(
  request: NextRequest,
  slug: string,
): Promise<NextResponse> {
  try {
    const vendor = lookupVendorBySlug(slug);
    if (!vendor) return houyatHome(request);

    const destination = resolveVendorDestination(
      vendor,
      request.nextUrl.searchParams.get("to"),
    );
    if (!destination) return houyatHome(request);

    const visitorId =
      readVisitorId(request.cookies.get(VISITOR_COOKIE)?.value) ?? newVisitorId();
    const sourcePage =
      sanitizeSourcePage(request.nextUrl.searchParams.get("from")) ??
      sourcePageFromReferer(request.headers.get("referer"), request.nextUrl.origin);

    await logVendorClick({
      clickedAt: new Date().toISOString(),
      vendorSlug: vendor.id,
      sourcePage,
      destination: destination.url,
      visitorId,
    });

    const response = NextResponse.redirect(destination.url, 302);
    response.cookies.set(VISITOR_COOKIE, visitorId, trackingCookieOptions(VISITOR_MAX_AGE));
    response.cookies.set(
      ATTRIBUTION_COOKIE,
      vendor.id,
      trackingCookieOptions(ATTRIBUTION_MAX_AGE),
    );
    return response;
  } catch (error) {
    console.error("Vendor tracking redirect failed:", error);
    return houyatHome(request);
  }
}
