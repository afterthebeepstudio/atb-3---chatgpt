import { NextResponse } from "next/server";
import { hasDatabase, sql } from "@/lib/db";
import { htmlRows, sendStudioEmail, submissionAcceptedWithoutMail } from "@/lib/resend";
import { vendorById } from "@houyat/lib/catalog";
import { leadFromSession } from "@houyat/lib/session";
import { cleanText, contactOrMissing, isHoneypotFilled } from "@houyat/lib/validate";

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

    const introCode = cleanText(body.introCode, 12).toUpperCase();
    const vendorId = cleanText(body.vendorId, 80);
    const note = cleanText(body.note, 500);
    if (!/^HY-[A-Z0-9]{4}$/.test(introCode) || !vendorById(vendorId)) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }
    if (lead.introCode && lead.introCode !== introCode) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    if (hasDatabase() && lead.id > 0) {
      const owned = await sql<{ intro_code: string }>(
        `select intro_code from couple_leads where id = $1 and intro_code = $2`,
        [lead.id, introCode],
      );
      if (!owned[0] && lead.introCode !== introCode) {
        return NextResponse.json({ ok: false }, { status: 400 });
      }
    } else if (!lead.introCode) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    const vendor = vendorById(vendorId);
    const mailed = await sendStudioEmail({
      subject: `Hou Yat booking report ${introCode}`,
      replyTo: lead.email,
      html: `
        <h2>New Hou Yat booking report</h2>
        ${htmlRows([
          ["Intro code", introCode],
          ["Full name", lead.name],
          ["Email", lead.email],
          ["Phone / WhatsApp", contactOrMissing(lead.phone)],
          ["Instagram", contactOrMissing(lead.instagram)],
          ["Wedding timing", lead.weddingWhen],
          ["Guest count", lead.guestCount],
          ["GTA area", lead.gtaArea],
          ["Vendor", vendor?.name ?? vendorId],
          ["Note", note || "None"],
        ])}
      `,
    });

    if (mailed.configured && !mailed.ok) {
      return NextResponse.json({ ok: false }, { status: 502 });
    }

    if (hasDatabase() && lead.id > 0) {
      try {
        await sql(
          `insert into booking_reports (couple_lead_id, intro_code, vendor_id, note)
           values ($1,$2,$3,$4)`,
          [lead.id, introCode, vendorId, note || null],
        );
      } catch (error) {
        console.error("Booking report database save failed:", error);
      }
    }

    if (!mailed.ok && !hasDatabase() && !submissionAcceptedWithoutMail()) {
      return NextResponse.json({ ok: false }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Booking report error:", error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
