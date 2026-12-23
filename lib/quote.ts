import type { Lang } from "@/lib/language";

export type EventType =
  | "wedding"
  | "celebration"
  | "brand"
  | "corporate"
  | "other";

export type PackageInterest =
  | "self-service"
  | "tabletop"
  | "backdrop"
  | "booth"
  | "hourly"
  | "brand-half"
  | "brand-full"
  | "unsure";

export type QuoteInput = {
  eventType: EventType;
  guestCount: number;
  packageInterest: PackageInterest;
  bilingual: boolean;
  lang?: Lang;
};

export type QuoteResult = {
  low: number;
  high: number;
  label: string;
  rangeLabel: string;
  summary: string;
  includes: string[];
  suggestion?: string;
  bilingualNote?: string;
};

type PackCopy = Omit<QuoteResult, "rangeLabel" | "bilingualNote" | "suggestion">;

const weddingPackages: Record<
  Lang,
  Record<Exclude<PackageInterest, "brand-half" | "brand-full" | "unsure">, PackCopy>
> = {
  en: {
    "self-service": {
      low: 280,
      high: 380,
      label: "Self-Service Drop-Off",
      summary:
        "Our one white retro video phone, custom greeting, setup instructions, and digital delivery of every raw guest message.",
      includes: [
        "One white retro video phone",
        "Custom recorded greeting",
        "Setup instructions",
        "Raw guest video messages",
      ],
    },
    tabletop: {
      low: 550,
      high: 650,
      label: "Tabletop Experience",
      summary:
        "Tabletop styling for our one white retro video phone, custom greeting and signage, GTA delivery, setup, pickup, and an edited highlight.",
      includes: [
        "One white retro video phone, styled on a table",
        "Custom greeting and signage",
        "GTA delivery, setup, and pickup",
        "Edited highlight delivery",
      ],
    },
    backdrop: {
      low: 800,
      high: 950,
      label: "Backdrop Experience",
      summary:
        "Our one white retro video phone with an editorial backdrop and lighting, welcome signage, full clips, and a highlight reel.",
      includes: [
        "One white retro video phone",
        "Editorial backdrop and lighting",
        "Custom welcome signage",
        "Full clips plus highlight reel",
      ],
    },
    booth: {
      low: 1200,
      high: 1600,
      label: "Immersive Phone Booth",
      summary:
        "A staffed 4–6 hour phone booth built around our one white retro video phone, with an attendant, custom lighting and audio, full gallery, and social-ready edit.",
      includes: [
        "Phone booth around our one white retro video phone",
        "On-site attendant, 4–6 hours",
        "Custom lighting and audio capture",
        "Full gallery and highlight edit",
      ],
    },
    hourly: {
      low: 390,
      high: 500,
      label: "Flexible Hourly Rental",
      summary:
        "Short rentals of our one white retro video phone for showers, cocktail receptions, and intimate parties. Two hours from $390 CAD; four hours from $500 CAD.",
      includes: [
        "One white retro video phone",
        "2 hours from $390 CAD",
        "3 hours from $400 CAD",
        "4 hours from $500 CAD",
        "Optional setup and assist, $120–$150 CAD",
      ],
    },
  },
  zh: {
    "self-service": {
      low: 280,
      high: 380,
      label: "自助送到",
      summary: "呢一部白色復古錄影電話、專屬招呼語、擺設說明，同每位賓客原始留言嘅網上交片。",
      includes: ["一部白色復古錄影電話", "預錄招呼語", "擺設說明", "賓客原始影片留言"],
    },
    tabletop: {
      low: 550,
      high: 650,
      label: "枱面體驗",
      summary: "呢一部白色復古錄影電話嘅枱面佈置、專屬招呼語同枱卡、GTA 運送、擺設、收回，以及精華剪接。",
      includes: ["一部白色復古錄影電話", "專屬招呼語同枱卡", "運送、擺設同收回", "精華剪接"],
    },
    backdrop: {
      low: 800,
      high: 950,
      label: "背景板體驗",
      summary: "呢一部白色復古錄影電話、背景板同燈光、迎賓指示牌、完整影片同精華短片。",
      includes: ["一部白色復古錄影電話", "背景板同燈光", "迎賓指示牌", "完整影片及精華短片"],
    },
    booth: {
      low: 1200,
      high: 1600,
      label: "電話亭體驗",
      summary: "圍繞呢一部白色復古錄影電話、專人駐場四至六小時嘅電話亭，包括燈光收音、完整影片同社交平台精華剪接。",
      includes: ["一部白色復古錄影電話", "專人駐場四至六小時", "燈光同收音", "完整影片及精華剪接"],
    },
    hourly: {
      low: 390,
      high: 500,
      label: "鐘點租用",
      summary: "呢一部白色復古錄影電話，適合派對、酒會同小型聚會。兩小時由 $390 CAD 起；四小時由 $500 CAD 起。",
      includes: [
        "一部白色復古錄影電話",
        "兩小時由 $390 CAD 起",
        "三小時由 $400 CAD 起",
        "四小時由 $500 CAD 起",
        "可另加現場協助，$120–$150 CAD",
      ],
    },
  },
};

function formatCad(low: number, high: number, lang: Lang) {
  if (lang === "zh") {
    if (low === high) return `$${low.toLocaleString("en-CA")} CAD`;
    return `$${low.toLocaleString("en-CA")}–$${high.toLocaleString("en-CA")} CAD`;
  }
  if (low === high) return `$${low.toLocaleString("en-CA")} CAD`;
  return `$${low.toLocaleString("en-CA")}–$${high.toLocaleString("en-CA")} CAD`;
}

function recommendWedding(guestCount: number): PackageInterest {
  if (guestCount <= 40) return "self-service";
  if (guestCount <= 90) return "tabletop";
  if (guestCount <= 160) return "backdrop";
  return "booth";
}

export const EVENT_TYPES: { value: EventType; label: string }[] = [
  { value: "wedding", label: "Wedding" },
  { value: "celebration", label: "Celebration / party" },
  { value: "brand", label: "Brand activation" },
  { value: "corporate", label: "Corporate event" },
  { value: "other", label: "Other gathering" },
];

export function isBrandEvent(eventType: EventType) {
  return eventType === "brand" || eventType === "corporate";
}

export function estimateQuote(input: QuoteInput): QuoteResult {
  const lang: Lang = input.lang === "zh" ? "zh" : "en";
  const guests = Math.max(1, Math.min(2000, Math.round(input.guestCount) || 1));
  const brand = isBrandEvent(input.eventType);
  let interest = input.packageInterest;
  const packs = weddingPackages[lang];

  if (interest === "unsure") {
    interest = brand ? (guests > 150 ? "brand-full" : "brand-half") : recommendWedding(guests);
  }

  if (brand && (interest === "self-service" || interest === "tabletop" || interest === "hourly")) {
    interest = guests > 150 ? "brand-full" : "brand-half";
  }

  let result: QuoteResult;

  if (interest === "brand-half" || (brand && interest === "backdrop")) {
    result =
      lang === "zh"
        ? {
            low: 800,
            high: 1200,
            label: "半日品牌快閃",
            rangeLabel: formatCad(800, 1200, lang),
            summary: "呢一部白色復古錄影電話，配品牌電話亭或背景板、度身訂造提示語、現場錄影，以及四十八小時內交直式短片。",
            includes: ["一部白色復古錄影電話", "品牌設計同指示牌", "度身訂造品牌提示語", "四十八小時直式短片"],
          }
        : {
            low: 800,
            high: 1200,
            label: "Custom Brand Activation · Half-Day",
            rangeLabel: formatCad(800, 1200, lang),
            summary:
              "Our one white retro video phone with a custom-branded booth or backdrop, tailored prompt, live capture, and 48-hour vertical cutdowns.",
            includes: [
              "One white retro video phone",
              "Custom branding and signage",
              "Tailored brand prompt",
              "On-site capture support",
              "48-hour vertical social cutdowns",
            ],
          };
  } else if (interest === "brand-full" || (brand && interest === "booth")) {
    result =
      lang === "zh"
        ? {
            low: 1200,
            high: 1800,
            label: "全日專人品牌電話亭",
            rangeLabel: "由 $1,200 CAD 起",
            summary: "為發佈、品牌快閃同企業活動而設，圍繞呢一部白色復古錄影電話嘅專人品牌電話亭，包括度身訂造提示語同快速社交剪接。",
            includes: ["一部白色復古錄影電話", "專人駐場", "現場錄影", "四十八小時社交平台剪接"],
          }
        : {
            low: 1200,
            high: 1800,
            label: "Full Staffed Brand Booth",
            rangeLabel: "From $1,200 CAD",
            summary:
              "A fully staffed branded phone booth built around our one white retro video phone, for launches, pop-ups, and corporate events, with custom prompts and rapid social edits.",
            includes: [
              "One white retro video phone",
              "Custom-branded phone booth",
              "Dedicated brand ambassador",
              "Live-event video capture",
              "48-hour social-ready edits",
            ],
          };
  } else {
    const pack = packs[interest as keyof typeof packs] ?? packs.tabletop;
    result = {
      ...pack,
      rangeLabel: formatCad(pack.low, pack.high, lang),
    };
  }

  if (!brand && input.packageInterest !== "unsure") {
    const recommended = recommendWedding(guests);
    if (recommended !== input.packageInterest && input.packageInterest !== "hourly") {
      const rec = packs[recommended as keyof typeof packs];
      if (rec) {
        result.suggestion =
          lang === "zh"
            ? `大約 ${guests} 位賓客，好多主人家都會考慮${rec.label}（${formatCad(rec.low, rec.high, lang)}）。`
            : `For about ${guests} guests, many hosts also look at ${rec.label} (${formatCad(rec.low, rec.high, lang)}).`;
      }
    }
  }

  if (input.packageInterest === "unsure") {
    result.suggestion =
      lang === "zh"
        ? brand
          ? "我哋按品牌或企業活動配對咗呢個起步範圍。確認場地大細同時數之後，會再俾度身報價。"
          : `我哋按大約 ${guests} 位賓客配對咗呢個起步範圍。確認檔期時仍然可以改方案。`
        : brand
          ? "We matched this starting range to a brand or corporate event. A custom quote follows once we know the footprint and hours."
          : `We matched this starting range to a gathering of about ${guests} guests. You can still change the package when we confirm the date.`;
  }

  if (input.bilingual) {
    result.bilingualNote =
      lang === "zh"
        ? "已包括英文同廣東話支援：招呼提示、枱卡，同對父母同長輩嘅貼心接待。"
        : "Bilingual English and Cantonese support is included: greeting prompts, table signage, and a warm welcome for parents and older relatives.";
  }

  return result;
}

export function packagesForEvent(eventType: EventType, lang: Lang = "en") {
  const copy =
    lang === "zh"
      ? {
          wedding: [
            { value: "unsure" as const, label: "未決定" },
            { value: "self-service" as const, label: "自助送到 · 由 $280 起" },
            { value: "tabletop" as const, label: "枱面體驗 · 由 $550 起" },
            { value: "backdrop" as const, label: "背景板 · 由 $800 起" },
            { value: "booth" as const, label: "電話亭 · 由 $1,200 起" },
            { value: "hourly" as const, label: "鐘點租用 · 由 $390 起" },
          ],
          brand: [
            { value: "unsure" as const, label: "未決定" },
            { value: "brand-half" as const, label: "半日品牌快閃 · 由 $800 起" },
            { value: "brand-full" as const, label: "專人電話亭 · 由 $1,200 起" },
            { value: "backdrop" as const, label: "品牌背景板 · 由 $800 起" },
          ],
        }
      : {
          wedding: [
            { value: "unsure" as const, label: "Not sure yet" },
            { value: "self-service" as const, label: "Self-Service · from $280" },
            { value: "tabletop" as const, label: "Tabletop · from $550" },
            { value: "backdrop" as const, label: "Backdrop · from $800" },
            { value: "booth" as const, label: "Phone Booth · from $1,200" },
            { value: "hourly" as const, label: "Hourly rental · from $390" },
          ],
          brand: [
            { value: "unsure" as const, label: "Not sure yet" },
            { value: "brand-half" as const, label: "Half-day activation · from $800" },
            { value: "brand-full" as const, label: "Full staffed booth · from $1,200" },
            { value: "backdrop" as const, label: "Branded backdrop · from $800" },
          ],
        };

  return isBrandEvent(eventType) ? copy.brand : copy.wedding;
}
