export type Vendor = {
  id: string;
  name: string;
  category: string;
  subcategories: string[];
  city: string;
  languages: string[];
  estimatedBudgetTier: string;
  startingPriceNote: string;
  highlights: string[];
  summaryEn: string;
  summaryZh: string;
  summaryHans: string;
  startingPriceNoteZh: string;
  startingPriceNoteHans: string;
  styleTags: string[];
  styleTagsZh: string[];
  styleTagsHans: string[];
  nameHans: string;
  website: string;
  instagram: string;
  verifiedStatus: string;
  sourceUrl: string;
  disclosure: string | null;
  lastChecked: string;
  claimedByOwner?: boolean;
  featured?: boolean;
  petPolicy?: "friendly" | "ask" | null;
  petNoteEn?: string;
  petNoteZh?: string;
  petNoteHans?: string;
  highlightsZh?: string[];
  highlightsHans?: string[];
};

export type StyleTagLegend = {
  id: string;
  group: "hair-makeup" | "photo-video" | "venues";
  en: string;
  zh: string;
  hans: string;
  tag: string;
  descEn: string;
  descZh: string;
  descHans: string;
};

export type CategoryBudgetRange = {
  category: string;
  lowCad: string;
  midCad: string;
  highCad: string;
  lowZh: string;
  midZh: string;
  highZh: string;
  lowHans: string;
  midHans: string;
  highHans: string;
  noteEn: string;
  noteZh: string;
  noteHans: string;
};

export type StageId =
  | "venues"
  | "officiants"
  | "mcs"
  | "dai-kam-jie"
  | "planners"
  | "photo-video"
  | "hair-makeup"
  | "attire"
  | "florals"
  | "cakes"
  | "entertainment"
  | "guo-da-li";

export type Stage = {
  id: StageId;
  category: string;
  en: string;
  zh: string;
  hans: string;
  shortEn: string;
  shortZh: string;
  shortHans: string;
  mark: string;
  markHans: string;
  markEn: string;
  aliases: string[];
};

export type BudgetMode = "table" | "person";

export type VendorEstimate = {
  low: number;
  high: number;
};

export type BudgetInputs = {
  guests: number;
  tables: number;
  mode: BudgetMode;
  priceLow: number;
  priceHigh: number;
  servicePct: number;
  useServiceBand: boolean;
  priceIncludesService: boolean;
};

export type PlanState = {
  ids: string[];
  estimates: Record<string, VendorEstimate>;
  budget: BudgetInputs;
  weddingDate: string | null;
};
