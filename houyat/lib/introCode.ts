import { hasDatabase, sql } from "@/lib/db";
import { isIntroCode } from "@houyat/lib/inquiry";
import { newIntroCode, type CoupleLead } from "@houyat/lib/session";

export async function introCodeForLead(lead: CoupleLead): Promise<string> {
  if (isIntroCode(lead.introCode)) return lead.introCode;
  if (!hasDatabase() || lead.id <= 0) return newIntroCode();

  const existing = await sql<{ intro_code: string | null }>(
    `select intro_code from couple_leads where id = $1`,
    [lead.id],
  );
  if (existing[0]?.intro_code && isIntroCode(existing[0].intro_code)) {
    return existing[0].intro_code;
  }

  for (let attempt = 0; attempt < 8; attempt += 1) {
    const code = newIntroCode();
    try {
      const updated = await sql<{ intro_code: string }>(
        `update couple_leads
         set intro_code = $2, updated_at = now()
         where id = $1 and (intro_code is null or intro_code = '')
         returning intro_code`,
        [lead.id, code],
      );
      if (updated[0]?.intro_code) return updated[0].intro_code;
      const again = await sql<{ intro_code: string | null }>(
        `select intro_code from couple_leads where id = $1`,
        [lead.id],
      );
      if (again[0]?.intro_code) return again[0].intro_code;
    } catch {
      // Unique collision: try another code.
    }
  }
  throw new Error("Could not allocate an intro code");
}
