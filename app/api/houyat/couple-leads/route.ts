import { NextResponse } from "next/server";
import { hasDatabase, sql } from "@/lib/db";
import { htmlRows, sendStudioEmail, submissionAcceptedWithoutMail } from "@/lib/resend";
import { GTA_AREAS } from "@houyat/lib/catalog";
import { isIntroCode } from "@houyat/lib/inquiry";
import { leadFromSession, sessionCookie, signLead } from "@houyat/lib/session";
import {
  cleanEmail,
  cleanInstagram,
  cleanPhone,
  cleanText,
  contactOrMissing,
  isHoneypotFilled,
} from "@houyat/lib/validate";

export const runtime = "nodejs";

const AREAS = new Set<string>(GTA_AREAS);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  if (isHoneypotFilled(body.company)) {
    return NextResponse.json({ ok: true, name: "" });
  }

  const name = cleanText(body.name, 120);
  const email = cleanEmail(body.email);
  const phone = cleanPhone(body.phone);
  const instagram = cleanInstagram(body.instagram);
  const weddingWhen = cleanText(body.weddingWhen, 80);
  const guestCount = Number(body.guestCount);
  const gtaArea = cleanText(body.gtaArea, 40);
  const consent = body.consent === true;

  if (
    !name ||
    !email ||
    !weddingWhen ||
    !Number.isInteger(guestCount) ||
    guestCount < 1 ||
    guestCount > 2000 ||
    !AREAS.has(gtaArea) ||
    !consent
  ) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const existing = await leadFromSession();
  const introCode =
    existing && existing.email === email && isIntroCode(existing.introCode) ? existing.introCode : "";
  const mailed = await sendStudioEmail({
    subject: `Hou Yat couple profile: ${name}`,
    replyTo: email,
    html: `
      <h2>New Hou Yat couple profile</h2>
      ${htmlRows([
        ["Full name", name],
        ["Email", email],
        ["Phone / WhatsApp", contactOrMissing(phone)],
        ["Instagram", contactOrMissing(instagram)],
        ["Wedding timing", weddingWhen],
        ["Guest count", guestCount],
        ["GTA area", gtaArea],
      ])}
    `,
  });

  if (mailed.configured && !mailed.ok) {
    return NextResponse.json({ ok: false }, { status: 502 });
  }

  const lead = {
    name,
    email,
    phone,
    instagram,
    weddingWhen,
    guestCount,
    gtaArea,
    introCode,
  };

  if (hasDatabase()) {
    try {
      await sql(
        `insert into couple_leads
          (name, email, phone, instagram, wedding_when, guest_count, gta_area, consent, session_token, intro_code)
         values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
         on conflict (email) do update set
           name = excluded.name,
           phone = excluded.phone,
           instagram = excluded.instagram,
           wedding_when = excluded.wedding_when,
           guest_count = excluded.guest_count,
           gta_area = excluded.gta_area,
           consent = excluded.consent,
           session_token = excluded.session_token,
           intro_code = couple_leads.intro_code,
           updated_at = now()`,
        [
          name,
          email,
          phone || null,
          instagram || null,
          weddingWhen,
          guestCount,
          gtaArea,
          consent,
          signLead(lead),
          null,
        ],
      );
    } catch {
      console.error("Couple lead database save failed");
    }
  }

  if (!mailed.ok && !hasDatabase() && !submissionAcceptedWithoutMail()) {
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  const response = NextResponse.json({ ok: true, name });
  response.cookies.set(sessionCookie(signLead(lead)));
  return response;
}
