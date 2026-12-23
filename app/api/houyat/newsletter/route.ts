import { NextResponse } from "next/server";
import { hasDatabase, sql } from "@/lib/db";
import { htmlRows, sendStudioEmail, submissionAcceptedWithoutMail } from "@/lib/resend";
import { cleanEmail, cleanText, contactOrMissing, isHoneypotFilled } from "@houyat/lib/validate";

export const runtime = "nodejs";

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

  const name = cleanText(body.name, 120);
  const email = cleanEmail(body.email);
  const languagePref = cleanText(body.languagePref, 16) || "both";
  const consent = body.consent === true;
  if (!email || !consent) {
    return NextResponse.json(
      { ok: false, error: "A valid email and consent are required." },
      { status: 400 },
    );
  }

  const mailed = await sendStudioEmail({
    subject: `Hou Yat newsletter signup: ${name || email}`,
    replyTo: email,
    html: `
      <h2>New Hou Yat newsletter signup</h2>
      ${htmlRows([
        ["Name", contactOrMissing(name)],
        ["Email", email],
        ["Language preference", languagePref],
      ])}
    `,
  });

  if (mailed.configured && !mailed.ok) {
    return NextResponse.json({ ok: false, error: "Could not send this signup." }, { status: 502 });
  }

  if (hasDatabase()) {
    try {
      await sql(
        `insert into newsletter_signups (name, email, language_pref, consent)
         values ($1, $2, $3, $4)
         on conflict (email) do update set
           name = coalesce(excluded.name, newsletter_signups.name),
           language_pref = excluded.language_pref,
           consent = excluded.consent`,
        [name || null, email, languagePref, consent],
      );
    } catch (error) {
      console.error("Newsletter database save failed:", error);
      if (!mailed.ok) {
        return NextResponse.json({ ok: false, error: "Could not save this signup." }, { status: 500 });
      }
    }
  }

  if (!mailed.ok && !hasDatabase() && !submissionAcceptedWithoutMail()) {
    return NextResponse.json({ ok: false, error: "Email service is not configured yet." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
