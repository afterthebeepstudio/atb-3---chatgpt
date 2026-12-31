import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { hasDatabase, sql } from "@/lib/db";
import { htmlRows, sendStudioEmail, submissionAcceptedWithoutMail } from "@/lib/resend";
import { isAlmanacDate } from "@houyat/lib/almanac";
import { LIVE_VENDORS, vendorById } from "@houyat/lib/catalog";
import {
  inquiryEmailRows,
  inquiryHasRequiredGate,
  inquiryLogEntry,
  resolveInquiryWeddingWhen,
  type InquiryRecord,
} from "@houyat/lib/inquiry";
import { introCodeForLead } from "@houyat/lib/introCode";
import { leadFromSession, sessionCookie, signLead } from "@houyat/lib/session";
import { ATTRIBUTION_COOKIE, VISITOR_COOKIE, readVisitorId } from "@houyat/lib/tracking";
import { isHoneypotFilled } from "@houyat/lib/validate";
import { isVendorSlug } from "@houyat/lib/vendorLinks";

export const runtime = "nodejs";

function attributedVendorFromCookie(value: string | undefined): string | null {
  if (!value || !isVendorSlug(value) || !vendorById(value)) return null;
  return value;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  if (isHoneypotFilled(body.company)) {
    return NextResponse.json({ ok: true });
  }

  try {
    const lead = await leadFromSession();
    if (!lead) return NextResponse.json({ ok: false }, { status: 401 });
    if (!inquiryHasRequiredGate(lead)) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    const ids = Array.isArray(body.vendorIds)
      ? body.vendorIds.filter((id): id is string => typeof id === "string" && Boolean(vendorById(id)))
      : [];
    const unique = [...new Set(ids)].slice(0, LIVE_VENDORS.length);
    if (unique.length === 0) return NextResponse.json({ ok: false }, { status: 400 });

    const budgetLow = Number(body.budgetLow);
    const budgetHigh = Number(body.budgetHigh);
    const low = Number.isFinite(budgetLow) ? Math.max(0, Math.round(budgetLow)) : null;
    const high = Number.isFinite(budgetHigh) ? Math.max(0, Math.round(budgetHigh)) : null;
    const requestedDate =
      typeof body.weddingDate === "string" && isAlmanacDate(body.weddingDate) ? body.weddingDate : null;
    const weddingWhen = resolveInquiryWeddingWhen(lead.weddingWhen, requestedDate);
    const introCode = await introCodeForLead(lead);
    const cookieStore = await cookies();
    const inquiredAt = new Date().toISOString();
    const record: InquiryRecord = {
      inquiredAt,
      introCode,
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      instagram: lead.instagram,
      weddingWhen,
      guestCount: lead.guestCount,
      gtaArea: lead.gtaArea,
      vendorIds: unique,
      vendorNames: unique.map((id) => vendorById(id)?.name ?? id),
      budgetLow: low,
      budgetHigh: high,
      attributedVendor: attributedVendorFromCookie(cookieStore.get(ATTRIBUTION_COOKIE)?.value),
      visitorId: readVisitorId(cookieStore.get(VISITOR_COOKIE)?.value),
    };

    const mailed = await sendStudioEmail({
      subject: `Hou Yat one-click inquiry ${introCode} from ${lead.name}`,
      replyTo: lead.email,
      html: `
        <h2>New Hou Yat one-click inquiry</h2>
        <p>This inquiry was routed through Hou Yat. The HY code is the couple perk and commission reference.</p>
        ${htmlRows(inquiryEmailRows(record))}
      `,
    });

    if (mailed.configured && !mailed.ok) {
      return NextResponse.json({ ok: false }, { status: 502 });
    }

    if (hasDatabase() && lead.id > 0) {
      try {
        await sql(
          `insert into quote_requests
            (couple_lead_id, vendor_ids, wedding_when, guest_count, gta_area, budget_low, budget_high, intro_code, inquired_at, attributed_vendor, visitor_id, vendor_names)
           values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)`,
          [
            lead.id,
            unique.join(","),
            weddingWhen,
            lead.guestCount,
            lead.gtaArea,
            low,
            high,
            introCode,
            inquiredAt,
            record.attributedVendor,
            record.visitorId,
            record.vendorNames.join(", "),
          ],
        );
      } catch {
        console.error("Quote request database save failed");
      }
    }

    if (!mailed.ok && !hasDatabase() && !submissionAcceptedWithoutMail()) {
      return NextResponse.json({ ok: false }, { status: 500 });
    }

    console.info(JSON.stringify(inquiryLogEntry(record)));

    const response = NextResponse.json({ ok: true, introCode, inquiredAt });
    response.cookies.set(
      sessionCookie(
        signLead({
          ...lead,
          introCode,
        }),
      ),
    );
    return response;
  } catch {
    console.error("Quote request error");
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
