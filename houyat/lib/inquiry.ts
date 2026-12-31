export const INTRO_CODE_PATTERN = /^HY-[A-Z0-9]{4}$/;

export type InquiryLead = {
  name: string;
  email: string;
  phone: string;
  instagram: string;
  weddingWhen: string;
  guestCount: number;
  gtaArea: string;
};

export type InquiryRecord = InquiryLead & {
  inquiredAt: string;
  introCode: string;
  vendorIds: string[];
  vendorNames: string[];
  budgetLow: number | null;
  budgetHigh: number | null;
  attributedVendor: string | null;
  visitorId: string | null;
};

export function isIntroCode(value: string): boolean {
  return INTRO_CODE_PATTERN.test(value);
}

export function inquiryHasRequiredGate(lead: {
  email?: string | null;
  weddingWhen?: string | null;
  guestCount?: number | null;
}): boolean {
  const email = typeof lead.email === "string" ? lead.email.trim() : "";
  const weddingWhen = typeof lead.weddingWhen === "string" ? lead.weddingWhen.trim() : "";
  const guestCount = lead.guestCount;
  return Boolean(
    email &&
      weddingWhen &&
      typeof guestCount === "number" &&
      Number.isInteger(guestCount) &&
      guestCount >= 1 &&
      guestCount <= 2000,
  );
}

export function resolveInquiryWeddingWhen(
  sessionWeddingWhen: string,
  requestedWeddingDate: string | null,
): string {
  return requestedWeddingDate?.trim() || sessionWeddingWhen;
}

export function inquiryLogEntry(record: InquiryRecord) {
  return {
    type: "houyat_inquiry" as const,
    inquiredAt: record.inquiredAt,
    introCode: record.introCode,
    vendorIds: record.vendorIds,
    attributedVendor: record.attributedVendor,
    visitorId: record.visitorId,
    guestCount: record.guestCount,
    weddingWhen: record.weddingWhen,
    gtaArea: record.gtaArea,
  };
}

export function inquiryEmailRows(
  record: InquiryRecord,
): Array<[string, string | number | null]> {
  return [
    ["Inquired at", record.inquiredAt],
    ["Intro / commission code", record.introCode],
    ["Full name", record.name],
    ["Email", record.email],
    ["Phone / WhatsApp", record.phone || "Not provided"],
    ["Instagram", record.instagram || "Not provided"],
    ["Wedding timing", record.weddingWhen],
    ["Guest count", record.guestCount],
    ["GTA area", record.gtaArea],
    ["Vendors", record.vendorNames.join(", ")],
    ["Vendor IDs", record.vendorIds.join(", ")],
    ["Budget low", record.budgetLow],
    ["Budget high", record.budgetHigh],
    ["Day 2 attributed vendor", record.attributedVendor ?? "None"],
    ["Visitor id", record.visitorId ?? "None"],
  ];
}

export function inquiryLogContainsContact(
  entry: Record<string, unknown>,
  record: InquiryRecord,
): boolean {
  const haystack = JSON.stringify(entry).toLowerCase();
  const needles = [record.name, record.email, record.phone, record.instagram]
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);
  return needles.some((needle) => haystack.includes(needle));
}
