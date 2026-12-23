import { NextResponse } from "next/server";
import { leadFromSession } from "@houyat/lib/session";

export const runtime = "nodejs";

export async function GET() {
  try {
    const lead = await leadFromSession();
    if (!lead) return NextResponse.json({ ok: false });
    return NextResponse.json({ ok: true, name: lead.name });
  } catch {
    return NextResponse.json({ ok: false });
  }
}
