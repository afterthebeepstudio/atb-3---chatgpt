import { NextResponse } from "next/server";
import { leadFromSession } from "@houyat/lib/session";

export const runtime = "nodejs";

export async function GET() {
  try {
    const lead = await leadFromSession();
    if (!lead) return NextResponse.json({ ok: false });
    return NextResponse.json({
      ok: true,
      name: lead.name,
      email: lead.email,
      weddingWhen: lead.weddingWhen,
      guestCount: lead.guestCount,
      gtaArea: lead.gtaArea,
      introCode: lead.introCode || "",
    });
  } catch {
    return NextResponse.json({ ok: false });
  }
}
