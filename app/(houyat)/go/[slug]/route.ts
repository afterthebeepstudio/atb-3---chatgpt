import { NextRequest } from "next/server";
import { handleVendorGo } from "@houyat/lib/goRedirect";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  return handleVendorGo(request, slug);
}
