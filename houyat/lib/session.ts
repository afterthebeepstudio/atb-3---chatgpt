import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { hasDatabase, sql } from "@/lib/db";

export const SESSION_COOKIE = "houyat_session";

export type CoupleLead = {
  id: number;
  name: string;
  email: string;
  phone: string;
  instagram: string;
  weddingWhen: string;
  guestCount: number;
  gtaArea: string;
  introCode: string;
};

function sessionSecret() {
  return (
    process.env.SESSION_SECRET?.trim() ||
    process.env.RESEND_API_KEY?.trim() ||
    "houyat-local-session-secret"
  );
}

export function newSessionToken(): string {
  return randomBytes(32).toString("hex");
}

export function newIntroCode(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = randomBytes(4);
  let code = "HY-";
  for (const byte of bytes) code += alphabet[byte % alphabet.length];
  return code;
}

export function signLead(lead: Omit<CoupleLead, "id"> & { id?: number }): string {
  const payload = Buffer.from(
    JSON.stringify({
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      instagram: lead.instagram,
      weddingWhen: lead.weddingWhen,
      guestCount: lead.guestCount,
      gtaArea: lead.gtaArea,
      introCode: lead.introCode,
    }),
  ).toString("base64url");
  const signature = createHmac("sha256", sessionSecret()).update(payload).digest("base64url");
  return `${payload}.${signature}`;
}

export function readSignedLead(token: string): CoupleLead | null {
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  const expected = createHmac("sha256", sessionSecret()).update(payload).digest("base64url");
  const left = Buffer.from(signature);
  const right = Buffer.from(expected);
  if (left.length !== right.length || !timingSafeEqual(left, right)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as Partial<CoupleLead>;
    if (
      !data.name ||
      !data.email ||
      !data.weddingWhen ||
      !data.gtaArea ||
      !Number.isInteger(data.guestCount)
    ) {
      return null;
    }
    return {
      id: 0,
      name: String(data.name),
      email: String(data.email),
      phone: typeof data.phone === "string" ? data.phone : "",
      instagram: typeof data.instagram === "string" ? data.instagram : "",
      weddingWhen: String(data.weddingWhen),
      guestCount: Number(data.guestCount),
      gtaArea: String(data.gtaArea),
      introCode: typeof data.introCode === "string" ? data.introCode : "",
    };
  } catch {
    return null;
  }
}

export async function leadFromSession(): Promise<CoupleLead | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value ?? "";
  if (!token) return null;

  const signed = readSignedLead(token);
  if (signed) return signed;

  if (!hasDatabase() || !/^[a-f0-9]{64}$/.test(token)) return null;

  try {
    const rows = await sql<{
      id: number;
      name: string;
      email: string;
      phone: string | null;
      instagram: string | null;
      wedding_when: string;
      guest_count: number;
      gta_area: string;
      intro_code: string | null;
    }>(
      `select id, name, email, phone, instagram, wedding_when, guest_count, gta_area, intro_code
       from couple_leads
       where session_token = $1
       limit 1`,
      [token],
    );
    const row = rows[0];
    if (!row) return null;
    return {
      id: Number(row.id),
      name: row.name,
      email: row.email,
      phone: row.phone ?? "",
      instagram: row.instagram ?? "",
      weddingWhen: row.wedding_when,
      guestCount: Number(row.guest_count),
      gtaArea: row.gta_area,
      introCode: row.intro_code ?? "",
    };
  } catch {
    return null;
  }
}

export function sessionCookie(token: string) {
  return {
    name: SESSION_COOKIE,
    value: token,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 180,
  };
}
