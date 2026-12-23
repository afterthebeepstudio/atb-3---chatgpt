import { NextResponse } from "next/server";
import { hasDatabase, sql } from "@/lib/db";
import { htmlRows, sendStudioEmail, submissionAcceptedWithoutMail } from "@/lib/resend";
import { vendorById } from "@houyat/lib/catalog";
import {
  cleanEmail,
  cleanInstagram,
  cleanPhone,
  cleanText,
  contactOrMissing,
  isHoneypotFilled,
} from "@houyat/lib/validate";

export const runtime = "nodejs";

const TYPES = new Set(["claim", "new", "edit", "removal"]);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (isHoneypotFilled(body.company)) {
    return NextResponse.json({ ok: true });
  }

  const requestType = cleanText(body.requestType, 20);
  const businessName = cleanText(body.businessName, 160);
  const contactName = cleanText(body.contactName, 120);
  const email = cleanEmail(body.email);
  const phone = cleanPhone(body.phone);
  const instagram = cleanInstagram(body.instagram);
  const vendorId = cleanText(body.vendorId, 80);
  const city = cleanText(body.city, 80);
  const category = cleanText(body.category, 160);
  const website = cleanText(body.website, 200);
  const message = cleanText(body.message, 2000);
  const preferredTier = cleanText(body.preferredTier, 20);
  const consent = body.consent === true;
  const tiers = new Set(["", "free", "commission", "boost"]);

  if (
    !TYPES.has(requestType) ||
    !businessName ||
    !contactName ||
    !email ||
    !message ||
    !consent ||
    !tiers.has(preferredTier)
  ) {
    return NextResponse.json(
      { ok: false, error: "Please complete the required fields and consent checkbox." },
      { status: 400 },
    );
  }
  if (vendorId && !vendorById(vendorId)) {
    return NextResponse.json({ ok: false, error: "That listing is not on the live directory." }, { status: 400 });
  }

  const mailed = await sendStudioEmail({
    subject: `Hou Yat vendor ${requestType}: ${businessName}`,
    replyTo: email,
    html: `
      <h2>New Hou Yat vendor request</h2>
      ${htmlRows([
        ["Request type", requestType],
        ["Business", businessName],
        ["Full name", contactName],
        ["Email", email],
        ["Phone / WhatsApp", contactOrMissing(phone)],
        ["Instagram", contactOrMissing(instagram)],
        ["Vendor ID", vendorId || "Not provided"],
        ["City", city || "Not provided"],
        ["Category", category || "Not provided"],
        ["Website", website || "Not provided"],
        ["Preferred tier", preferredTier || "Not provided"],
        ["Message", message],
      ])}
    `,
  });

  if (mailed.configured && !mailed.ok) {
    return NextResponse.json({ ok: false, error: "Could not send this request." }, { status: 502 });
  }

  if (hasDatabase()) {
    try {
      await sql(
        `insert into vendor_requests
          (request_type, business_name, contact_name, email, phone, instagram, vendor_id, city, category, website, message, consent, preferred_tier)
         values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)`,
        [
          requestType,
          businessName,
          contactName,
          email,
          phone || null,
          instagram || null,
          vendorId || null,
          city || null,
          category || null,
          website || null,
          message,
          consent,
          preferredTier || null,
        ],
      );
    } catch (error) {
      console.error("Vendor request database save failed:", error);
      if (!mailed.ok) {
        return NextResponse.json({ ok: false, error: "Could not save this request." }, { status: 500 });
      }
    }
  }

  if (!mailed.ok && !hasDatabase() && !submissionAcceptedWithoutMail()) {
    return NextResponse.json({ ok: false, error: "Email service is not configured yet." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
