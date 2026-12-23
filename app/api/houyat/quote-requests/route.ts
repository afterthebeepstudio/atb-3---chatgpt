import { NextResponse } from "next/server";
import { hasDatabase, sql } from "@/lib/db";
import { htmlRows, sendStudioEmail, submissionAcceptedWithoutMail } from "@/lib/resend";
import { isAlmanacDate } from "@houyat/lib/almanac";
import { LIVE_VENDORS, vendorById } from "@houyat/lib/catalog";
import { introCodeForLead } from "@houyat/lib/introCode";
import { leadFromSession, sessionCookie, signLead } from "@houyat/lib/session";
import { contactOrMissing, isHoneypotFilled } from "@houyat/lib/validate";

export const runtime = "nodejs";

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

    const ids = Array.isArray(body.vendorIds)
      ? body.vendorIds.filter((id): id is string => typeof id === "string" && Boolean(vendorById(id)))
      : [];
    const unique = [...new Set(ids)].slice(0, LIVE_VENDORS.length);
    if (unique.length === 0) return NextResponse.json({ ok: false }, { status: 400 });

    const budgetLow = Number(body.budgetLow);
    const budgetHigh = Number(body.budgetHigh);
    const low = Number.isFinite(budgetLow) ? Math.max(0, Math.round(budgetLow)) : null;
    const high = Number.isFinite(budgetHigh) ? Math.max(0, Math.round(budgetHigh)) : null;
    const weddingDate = typeof body.weddingDate === "string" && isAlmanacDate(body.weddingDate) ? body.weddingDate : null;
    const weddingWhen = weddingDate ?? lead.weddingWhen;
    const introCode = await introCodeForLead(lead);
    const vendorNames = unique.map((id) => vendorById(id)?.name ?? id).join(", ");

    const mailed = await sendStudioEmail({
      subject: `Hou Yat quote request ${introCode} from ${lead.name}`,
      replyTo: lead.email,
      html: `
        <h2>New Hou Yat quote request</h2>
        ${htmlRows([
          ["Intro code", introCode],
          ["Full name", lead.name],
          ["Email", lead.email],
          ["Phone / WhatsApp", contactOrMissing(lead.phone)],
          ["Instagram", contactOrMissing(lead.instagram)],
          ["Wedding timing", weddingWhen],
          ["Guest count", lead.guestCount],
          ["GTA area", lead.gtaArea],
          ["Vendors", vendorNames],
          ["Budget low", low],
          ["Budget high", high],
        ])}
      `,
    });

    if (mailed.configured && !mailed.ok) {
      return NextResponse.json({ ok: false }, { status: 502 });
    }

    if (hasDatabase() && lead.id > 0) {
      try {
        await sql(
          `insert into quote_requests
            (couple_lead_id, vendor_ids, wedding_when, guest_count, gta_area, budget_low, budget_high, intro_code)
           values ($1,$2,$3,$4,$5,$6,$7,$8)`,
          [lead.id, unique.join(","), weddingWhen, lead.guestCount, lead.gtaArea, low, high, introCode],
        );
      } catch (error) {
        console.error("Quote request database save failed:", error);
      }
    }

    if (!mailed.ok && !hasDatabase() && !submissionAcceptedWithoutMail()) {
      return NextResponse.json({ ok: false }, { status: 500 });
    }

    const response = NextResponse.json({ ok: true, introCode });
    response.cookies.set(
      sessionCookie(
        signLead({
          ...lead,
          introCode,
        }),
      ),
    );
    return response;
  } catch (error) {
    console.error("Quote request error:", error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
