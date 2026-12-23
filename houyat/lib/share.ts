import { isAlmanacDate } from "@houyat/lib/almanac";
import { DEFAULT_BUDGET } from "@houyat/lib/budget";
import { LIVE_VENDORS } from "@houyat/lib/catalog";
import type { BudgetInputs, PlanState, VendorEstimate } from "@houyat/lib/types";

const LIVE_IDS = new Set(LIVE_VENDORS.map((vendor) => vendor.id));

function num(value: string | null, fallback: number): number {
  if (value == null || value === "") return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export function encodePlan(state: PlanState): string {
  const params = new URLSearchParams();
  if (state.ids.length) params.set("ids", state.ids.join(","));
  params.set("guests", String(state.budget.guests));
  params.set("tables", String(state.budget.tables));
  params.set("mode", state.budget.mode);
  params.set("low", String(state.budget.priceLow));
  params.set("high", String(state.budget.priceHigh));
  params.set("service", String(state.budget.servicePct));
  params.set("band", state.budget.useServiceBand ? "1" : "0");
  params.set("incl", state.budget.priceIncludesService ? "1" : "0");
  const estimateParts = state.ids
    .map((id) => {
      const estimate = state.estimates[id];
      if (!estimate) return null;
      return `${id}:${estimate.low}:${estimate.high}`;
    })
    .filter(Boolean);
  if (estimateParts.length) params.set("est", estimateParts.join("|"));
  if (state.weddingDate) params.set("date", state.weddingDate);
  return params.toString();
}

export function decodePlan(search: string): PlanState | null {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const shareKeys = ["ids", "guests", "tables", "mode", "low", "high", "service", "band", "incl", "est", "date"];
  if (!shareKeys.some((key) => params.has(key))) return null;

  const ids = (params.get("ids") ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter((id) => LIVE_IDS.has(id));

  const estimates: Record<string, VendorEstimate> = {};
  for (const part of (params.get("est") ?? "").split("|")) {
    if (!part) continue;
    const [id, lowRaw, highRaw] = part.split(":");
    if (!id || !LIVE_IDS.has(id)) continue;
    const low = num(lowRaw ?? null, 0);
    const high = num(highRaw ?? null, low);
    estimates[id] = { low: Math.max(0, low), high: Math.max(0, high) };
  }

  const budget: BudgetInputs = {
    guests: num(params.get("guests"), DEFAULT_BUDGET.guests),
    tables: num(params.get("tables"), DEFAULT_BUDGET.tables),
    mode: params.get("mode") === "person" ? "person" : "table",
    priceLow: Math.max(0, num(params.get("low"), DEFAULT_BUDGET.priceLow)),
    priceHigh: Math.max(0, num(params.get("high"), DEFAULT_BUDGET.priceHigh)),
    servicePct: num(params.get("service"), DEFAULT_BUDGET.servicePct),
    useServiceBand: params.get("band") !== "0",
    priceIncludesService: params.get("incl") === "1",
  };

  const date = params.get("date");
  return { ids, estimates, budget, weddingDate: date && isAlmanacDate(date) ? date : null };
}

export function shareUrl(origin: string, path: string, state: PlanState): string {
  const query = encodePlan(state);
  return `${origin}${path}${query ? `?${query}` : ""}`;
}
