import vendorFile from "@houyat/data/vendors.json";
import { STAGES } from "@houyat/data/stages";
import type { CategoryBudgetRange, Stage, StageId, StyleTagLegend, Vendor } from "@houyat/lib/types";

export const DATASET_CHECKED = "2026-12-23";
export const LIVE_VENDORS = vendorFile.vendors as Vendor[];
export const STYLE_TAG_LEGEND = vendorFile.styleTagLegend as StyleTagLegend[];
export const CATEGORY_BUDGET_CONTEXT = vendorFile.categoryBudgetContext as {
  currency: string;
  asOf: string;
  noteEn: string;
  noteZh: string;
  noteHans: string;
  categories: CategoryBudgetRange[];
};

export const GTA_AREAS = [
  "Markham",
  "Richmond Hill",
  "Scarborough",
  "North York",
  "Toronto",
  "Vaughan",
  "Mississauga",
  "Milton",
  "Pickering",
  "Ajax",
  "GTA-wide",
] as const;

export type GtaArea = (typeof GTA_AREAS)[number];

export function vendorById(id: string): Vendor | undefined {
  return LIVE_VENDORS.find((vendor) => vendor.id === id);
}

export function stageForVendor(vendor: Vendor): Stage | undefined {
  return STAGES.find((stage) => stage.category === vendor.category);
}

export function vendorOffersStage(vendor: Vendor, stage: Stage): boolean {
  if (vendor.category === stage.category) return true;
  const labels = [vendor.category, ...vendor.subcategories];
  return labels.some(
    (label) => label === stage.category || stage.aliases.includes(label),
  );
}

export const MICRO_TRACK_ID = "micro-weddings";

const MICRO_PACKAGE_LABELS = [
  "Micro / simple wedding package",
  "All-inclusive elopement",
  "Micro wedding venue",
  "Chinese mini wedding package",
  "All-inclusive packages",
  "Micro and destination weddings",
];

const MICRO_PACKAGE_IDS = new Set([
  "pop-up-chapel-co",
  "espace-studio-richmond-hill",
  "bellamy-loft",
  "siruplum-studio",
]);

export function vendorFitsMicroTrack(vendor: Vendor): boolean {
  if (MICRO_PACKAGE_IDS.has(vendor.id)) return true;
  return vendor.subcategories.some((label) => MICRO_PACKAGE_LABELS.includes(label));
}

export function styleTagById(id: string): StyleTagLegend | undefined {
  return STYLE_TAG_LEGEND.find((item) => item.id === id);
}

export function budgetContextForStage(stageId: string): CategoryBudgetRange | undefined {
  const stage = STAGES.find((item) => item.id === stageId);
  if (!stage) return undefined;
  return CATEGORY_BUDGET_CONTEXT.categories.find((item) => item.category === stage.category);
}

export function vendorsForMicroTrack(): Vendor[] {
  return LIVE_VENDORS.filter((vendor) => vendorFitsMicroTrack(vendor));
}

export function vendorsForStage(stageId: StageId): Vendor[] {
  const stage = STAGES.find((item) => item.id === stageId);
  if (!stage) return [];
  return LIVE_VENDORS.filter((vendor) => vendorOffersStage(vendor, stage));
}

export function stageCounts(): Record<StageId, number> {
  return Object.fromEntries(
    STAGES.map((stage) => [stage.id, vendorsForStage(stage.id).length]),
  ) as Record<StageId, number>;
}

export function areasForCity(city: string): GtaArea[] {
  const value = city.toLowerCase();
  const areas: GtaArea[] = [];
  if (value.includes("markham") || value.includes("unionville")) areas.push("Markham");
  if (value.includes("richmond hill")) areas.push("Richmond Hill");
  if (value.includes("scarborough")) areas.push("Scarborough");
  if (value.includes("north york")) areas.push("North York");
  if (
    value.includes("toronto") ||
    value.includes("queen") ||
    value.includes("downtown")
  ) {
    areas.push("Toronto");
  }
  if (value.includes("vaughan")) areas.push("Vaughan");
  if (value.includes("milton")) areas.push("Milton");
  if (value.includes("pickering")) areas.push("Pickering");
  if (value.includes("mississauga")) areas.push("Mississauga");
  if (value.includes("ajax")) areas.push("Ajax");
  if (
    areas.length === 0 ||
    value.includes("gta") ||
    value.includes("serves") ||
    value.includes("southern ontario")
  ) {
    areas.push("GTA-wide");
  }
  return [...new Set(areas)];
}

export function languageTags(vendor: Vendor): string[] {
  const tags = new Set<string>();
  for (const language of vendor.languages) {
    const value = language.toLowerCase();
    if (value.includes("cantonese")) tags.add("Cantonese");
    if (value.includes("mandarin")) tags.add("Mandarin");
    if (value.includes("english")) tags.add("English");
  }
  return [...tags];
}

export function languageLabel(vendor: Vendor): string {
  if (vendor.languages.length === 0) return "Languages not stated";
  return vendor.languages.join(" · ");
}

export function budgetTier(vendor: Vendor): string {
  const tier = vendor.estimatedBudgetTier.trim();
  if (tier === "$" || tier === "$$" || tier === "$$$") return tier;
  return "Unknown";
}

export function hasPublishedStarterPrice(vendor: Vendor): boolean {
  const note = vendor.startingPriceNote.trim();
  if (!note || note.toLowerCase() === "not published") return false;
  if (!/\$\d/.test(note)) return false;
  const lower = note.toLowerCase();
  if (lower.includes("referenced") || lower.includes("previously published") || lower.includes("confirm the current")) {
    return false;
  }
  return true;
}

export function priceNote(vendor: Vendor): string | null {
  const note = vendor.startingPriceNote.trim();
  if (!note || note.toLowerCase() === "not published") return null;
  return note;
}

export function parseStartingAmount(note: string): number | null {
  const match = note.replace(/,/g, "").match(/\$(\d+(?:\.\d+)?)/);
  if (!match) return null;
  const amount = Number(match[1]);
  return Number.isFinite(amount) ? amount : null;
}

export function safeHttpUrl(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  try {
    const url = new URL(trimmed);
    if (url.protocol === "http:" || url.protocol === "https:") return url.toString();
    return null;
  } catch {
    return null;
  }
}

export function instagramUrl(handle: string): string | null {
  const trimmed = handle.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return safeHttpUrl(trimmed);
  }
  const clean = trimmed.replace(/^@/, "");
  if (!/^[A-Za-z0-9._]+$/.test(clean)) return null;
  return `https://www.instagram.com/${clean}/`;
}

export type DirectoryFilters = {
  q: string;
  stage: string;
  area: string;
  language: string;
  budget: string;
  style: string;
  pet: string;
};

export function filterVendors(filters: DirectoryFilters): Vendor[] {
  const query = filters.q.trim().toLowerCase();
  const stage = STAGES.find((item) => item.id === filters.stage);
  const micro = filters.stage === MICRO_TRACK_ID;
  const style = styleTagById(filters.style);

  return LIVE_VENDORS.filter((vendor) => {
    if (micro && !vendorFitsMicroTrack(vendor)) return false;
    if (stage && !vendorOffersStage(vendor, stage)) return false;
    if (style && !vendor.styleTags.includes(style.tag)) return false;
    if (filters.pet === "friendly" && vendor.petPolicy !== "friendly") return false;
    if (filters.area && !areasForCity(vendor.city).includes(filters.area as GtaArea)) {
      return false;
    }
    if (filters.language) {
      const tags = languageTags(vendor);
      if (!tags.includes(filters.language)) return false;
    }
    if (filters.budget && budgetTier(vendor) !== filters.budget) return false;
    if (!query) return true;
    const haystack = [
      vendor.name,
      vendor.category,
      vendor.city,
      vendor.startingPriceNote,
      vendor.languages.join(" "),
      vendor.subcategories.join(" "),
      vendor.highlights.join(" "),
      (vendor.highlightsZh ?? []).join(" "),
      (vendor.highlightsHans ?? []).join(" "),
      vendor.nameHans,
      vendor.summaryEn,
      vendor.summaryZh,
      vendor.summaryHans,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  }).sort((a, b) => a.city.localeCompare(b.city) || a.name.localeCompare(b.name));
}
