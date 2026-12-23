"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { DEFAULT_BUDGET } from "@houyat/lib/budget";
import { parseStartingAmount, priceNote, vendorById } from "@houyat/lib/catalog";
import { isAlmanacDate } from "@houyat/lib/almanac";
import { decodePlan, encodePlan } from "@houyat/lib/share";
import type { BudgetInputs, PlanState, VendorEstimate } from "@houyat/lib/types";

const STORAGE_KEY = "houyat.plan.v1";

type PlanContextValue = PlanState & {
  ready: boolean;
  toggle: (id: string) => void;
  remove: (id: string) => void;
  setEstimate: (id: string, estimate: VendorEstimate) => void;
  setBudget: (patch: Partial<BudgetInputs>) => void;
  setWeddingDate: (date: string | null) => void;
  replacePlan: (next: PlanState) => void;
  shareQuery: string;
};

const PlanContext = createContext<PlanContextValue | null>(null);

function defaultEstimate(id: string): VendorEstimate {
  const vendor = vendorById(id);
  const note = vendor ? priceNote(vendor) : null;
  const amount = note ? parseStartingAmount(note) : null;
  if (amount == null) return { low: 0, high: 0 };
  return { low: amount, high: amount };
}

function readStored(): PlanState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ids: [], estimates: {}, budget: DEFAULT_BUDGET, weddingDate: null };
    const parsed = JSON.parse(raw) as PlanState;
    return {
      ids: Array.isArray(parsed.ids) ? parsed.ids.filter((id) => vendorById(id)) : [],
      estimates: parsed.estimates ?? {},
      budget: { ...DEFAULT_BUDGET, ...(parsed.budget ?? {}) },
      weddingDate: parsed.weddingDate && isAlmanacDate(parsed.weddingDate) ? parsed.weddingDate : null,
    };
  } catch {
    return { ids: [], estimates: {}, budget: DEFAULT_BUDGET, weddingDate: null };
  }
}

export function PlanProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PlanState>({
    ids: [],
    estimates: {},
    budget: DEFAULT_BUDGET,
    weddingDate: null,
  });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const fromUrl = decodePlan(window.location.search);
    const stored = readStored();
    const urlDate = new URLSearchParams(window.location.search).get("date");
    const weddingDate = urlDate && isAlmanacDate(urlDate) ? urlDate : stored.weddingDate;
    if (fromUrl && (fromUrl.ids.length > 0 || window.location.search.includes("guests="))) {
      setState({
        ids: fromUrl.ids,
        estimates: { ...stored.estimates, ...fromUrl.estimates },
        budget: fromUrl.budget,
        weddingDate:
          fromUrl.weddingDate && isAlmanacDate(fromUrl.weddingDate) ? fromUrl.weddingDate : weddingDate,
      });
    } else {
      setState({ ...stored, weddingDate });
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [ready, state]);

  const toggle = useCallback((id: string) => {
    if (!vendorById(id)) return;
    setState((current) => {
      const exists = current.ids.includes(id);
      const ids = exists ? current.ids.filter((item) => item !== id) : [...current.ids, id];
      const estimates = { ...current.estimates };
      if (!exists && !estimates[id]) estimates[id] = defaultEstimate(id);
      return { ...current, ids, estimates };
    });
  }, []);

  const remove = useCallback((id: string) => {
    setState((current) => ({
      ...current,
      ids: current.ids.filter((item) => item !== id),
    }));
  }, []);

  const setEstimate = useCallback((id: string, estimate: VendorEstimate) => {
    setState((current) => ({
      ...current,
      estimates: { ...current.estimates, [id]: estimate },
    }));
  }, []);

  const setBudget = useCallback((patch: Partial<BudgetInputs>) => {
    setState((current) => ({
      ...current,
      budget: { ...current.budget, ...patch },
    }));
  }, []);

  const setWeddingDate = useCallback((date: string | null) => {
    setState((current) => ({
      ...current,
      weddingDate: date && isAlmanacDate(date) ? date : null,
    }));
  }, []);

  const replacePlan = useCallback((next: PlanState) => {
    setState({
      ...next,
      weddingDate: next.weddingDate && isAlmanacDate(next.weddingDate) ? next.weddingDate : null,
    });
  }, []);

  const value = useMemo<PlanContextValue>(
    () => ({
      ...state,
      ready,
      toggle,
      remove,
      setEstimate,
      setBudget,
      setWeddingDate,
      replacePlan,
      shareQuery: encodePlan(state),
    }),
    [state, ready, toggle, remove, setEstimate, setBudget, setWeddingDate, replacePlan],
  );

  return <PlanContext.Provider value={value}>{children}</PlanContext.Provider>;
}

export function usePlan() {
  const value = useContext(PlanContext);
  if (!value) throw new Error("usePlan must be used within PlanProvider");
  return value;
}
