import { NextResponse } from "next/server";
import { hasDatabase, sql } from "@/lib/db";
import {
  estimateQuote,
  type EventType,
  type PackageInterest,
} from "@/lib/quote";
import { htmlRows, sendStudioEmail, submissionAcceptedWithoutMail } from "@/lib/resend";

export const runtime = "nodejs";

const EVENT_TYPES = new Set(["wedding", "celebration", "brand", "corporate", "other"]);
const PACKAGES = new Set([
  "self-service",
  "tabletop",
  "backdrop",
  "booth",
  "hourly",
  "brand-half",
  "brand-full",
  "unsure",
]);

const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= 8) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

function clean(value: unknown, max: number) {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? "0");
  if (length > 20_000) {
    return NextResponse.json({ error: "Inquiry is too large." }, { status: 413 });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Please wait a few minutes before sending another inquiry." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Please send the form again." }, { status: 400 });
  }

  if (clean(body.companyWebsite, 200)) {
    return NextResponse.json({ ok: true });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 180).toLowerCase();
  const eventDate = clean(body.eventDate, 20);
  const eventType = clean(body.eventType, 40) as EventType;
  const packageInterest = clean(body.packageInterest, 40) as PackageInterest;
  const venue = clean(body.venue, 180);
  const notes = clean(body.notes, 2000);
  const guestCount = Number(body.guestCount);
  const bilingual = Boolean(body.bilingual);
  const lang = body.lang === "zh" ? "zh" : "en";

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please add a name and a valid email." }, { status: 400 });
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(eventDate)) {
    return NextResponse.json({ error: "Please choose an event date." }, { status: 400 });
  }
  if (!EVENT_TYPES.has(eventType) || !PACKAGES.has(packageInterest)) {
    return NextResponse.json({ error: "Please choose an event type and package." }, { status: 400 });
  }
  if (!Number.isFinite(guestCount) || guestCount < 1 || guestCount > 2000) {
    return NextResponse.json({ error: "Please add a guest count between 1 and 2,000." }, { status: 400 });
  }

  const quote = estimateQuote({
    eventType,
    guestCount,
    packageInterest,
    bilingual,
    lang,
  });
  const storedQuote =
    lang === "en"
      ? quote
      : estimateQuote({
          eventType,
          guestCount,
          packageInterest,
          bilingual,
          lang: "en",
        });

  const mailed = await sendStudioEmail({
    subject: `New After the Beep inquiry from ${name}`,
    replyTo: email,
    html: `
      <h2>New After the Beep inquiry</h2>
      ${htmlRows([
        ["Name", name],
        ["Email", email],
        ["Event date", eventDate],
        ["Event type", eventType],
        ["Guests", Math.round(guestCount)],
        ["Package", packageInterest],
        ["Bilingual greeting", bilingual ? "Yes" : "No"],
        ["Venue", venue || "Not provided"],
        ["Estimate", storedQuote.label],
        ["Notes", notes || "None"],
      ])}
    `,
  });

  if (mailed.configured && !mailed.ok) {
    return NextResponse.json(
      { error: "We could not send your message. Please try again.", quote },
      { status: 502 },
    );
  }

  if (hasDatabase()) {
    try {
      await sql(
        `insert into inquiries
          (name, email, event_date, event_type, guest_count, package_interest, bilingual, venue, notes, estimate_low, estimate_high, estimate_label)
         values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)`,
        [
          name,
          email,
          eventDate,
          eventType,
          Math.round(guestCount),
          packageInterest,
          bilingual,
          venue || null,
          notes || null,
          quote.low,
          quote.high,
          storedQuote.label,
        ],
      );
    } catch (error) {
      console.error("Inquiry database save failed:", error);
      if (!mailed.ok) {
        return NextResponse.json(
          { error: "We could not save the inquiry just now.", quote },
          { status: 500 },
        );
      }
    }
  }

  if (!mailed.ok && !hasDatabase() && !submissionAcceptedWithoutMail()) {
    return NextResponse.json(
      { error: "Email service is not configured yet.", quote },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true, quote });
}
