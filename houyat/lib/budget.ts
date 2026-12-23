import type { BudgetInputs, VendorEstimate } from "@houyat/lib/types";

export const HST_RATE = 0.13;
export const DEFAULT_BUDGET: BudgetInputs = {
  guests: 120,
  tables: 12,
  mode: "table",
  priceLow: 0,
  priceHigh: 0,
  servicePct: 18,
  useServiceBand: true,
  priceIncludesService: false,
};

export type BudgetBreakdown = {
  units: number;
  banquetLow: number;
  banquetHigh: number;
  serviceLow: number;
  serviceHigh: number;
  vendorsLow: number;
  vendorsHigh: number;
  pretaxLow: number;
  pretaxHigh: number;
  hstLow: number;
  hstHigh: number;
  totalLow: number;
  totalHigh: number;
  serviceLowPct: number;
  serviceHighPct: number;
};

function money(value: number): number {
  if (!Number.isFinite(value) || value < 0) return 0;
  return Math.round(value * 100) / 100;
}

export function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function sumEstimates(
  ids: string[],
  estimates: Record<string, VendorEstimate>,
): VendorEstimate {
  return ids.reduce(
    (sum, id) => {
      const estimate = estimates[id];
      if (!estimate) return sum;
      return {
        low: sum.low + money(estimate.low),
        high: sum.high + money(Math.max(estimate.high, estimate.low)),
      };
    },
    { low: 0, high: 0 },
  );
}

export function calculateBudget(
  inputs: BudgetInputs,
  vendorTotals: VendorEstimate,
): BudgetBreakdown {
  const guests = clampNumber(inputs.guests, 0, 2000);
  const tables = clampNumber(inputs.tables, 0, 200);
  const units = inputs.mode === "table" ? tables : guests;
  const priceLow = money(inputs.priceLow);
  const priceHigh = money(Math.max(inputs.priceHigh, inputs.priceLow));
  const banquetLow = money(units * priceLow);
  const banquetHigh = money(units * priceHigh);

  const serviceLowPct = inputs.priceIncludesService
    ? 0
    : inputs.useServiceBand
      ? 15
      : clampNumber(inputs.servicePct, 0, 30);
  const serviceHighPct = inputs.priceIncludesService
    ? 0
    : inputs.useServiceBand
      ? 18
      : clampNumber(inputs.servicePct, 0, 30);

  const serviceLow = money(banquetLow * (serviceLowPct / 100));
  const serviceHigh = money(banquetHigh * (serviceHighPct / 100));
  const vendorsLow = money(vendorTotals.low);
  const vendorsHigh = money(Math.max(vendorTotals.high, vendorTotals.low));
  const pretaxLow = money(banquetLow + serviceLow + vendorsLow);
  const pretaxHigh = money(banquetHigh + serviceHigh + vendorsHigh);
  const hstLow = money(pretaxLow * HST_RATE);
  const hstHigh = money(pretaxHigh * HST_RATE);

  return {
    units,
    banquetLow,
    banquetHigh,
    serviceLow,
    serviceHigh,
    vendorsLow,
    vendorsHigh,
    pretaxLow,
    pretaxHigh,
    hstLow,
    hstHigh,
    totalLow: money(pretaxLow + hstLow),
    totalHigh: money(pretaxHigh + hstHigh),
    serviceLowPct,
    serviceHighPct,
  };
}

export function formatCad(value: number): string {
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatCadRange(low: number, high: number): string {
  if (low === high) return formatCad(low);
  return `${formatCad(low)} – ${formatCad(high)}`;
}
