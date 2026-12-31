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
import { LeadCaptureModal } from "@houyat/components/LeadCaptureModal";

type CoupleSession = {
  name: string;
  email: string;
  weddingWhen: string;
  guestCount: number;
  gtaArea: string;
  introCode: string;
};

type CoupleAccountValue = CoupleSession & {
  signedIn: boolean;
  requireAccount: (action: () => void) => void;
  refreshAccount: () => Promise<void>;
};

const CoupleAccountContext = createContext<CoupleAccountValue | null>(null);
const STORAGE_KEY = "houyat.couple.v1";

const EMPTY_SESSION: CoupleSession = {
  name: "",
  email: "",
  weddingWhen: "",
  guestCount: 0,
  gtaArea: "",
  introCode: "",
};

export function CoupleAccountProvider({ children }: { children: ReactNode }) {
  const [signedIn, setSignedIn] = useState(false);
  const [session, setSession] = useState<CoupleSession>(EMPTY_SESSION);
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState<(() => void) | null>(null);

  const applySession = useCallback((payload: Partial<CoupleSession> & { ok?: boolean; name?: string }) => {
    if (payload.ok && payload.name) {
      const next: CoupleSession = {
        name: payload.name,
        email: typeof payload.email === "string" ? payload.email : "",
        weddingWhen: typeof payload.weddingWhen === "string" ? payload.weddingWhen : "",
        guestCount: typeof payload.guestCount === "number" ? payload.guestCount : 0,
        gtaArea: typeof payload.gtaArea === "string" ? payload.gtaArea : "",
        introCode: typeof payload.introCode === "string" ? payload.introCode : "",
      };
      setSignedIn(true);
      setSession(next);
      localStorage.setItem(STORAGE_KEY, next.name);
      return;
    }
    setSignedIn(false);
    setSession(EMPTY_SESSION);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const refreshAccount = useCallback(async () => {
    try {
      const response = await fetch("/api/houyat/couple-session");
      const payload = (await response.json()) as Partial<CoupleSession> & { ok?: boolean; name?: string };
      applySession(payload);
    } catch {
      // Keep the current browser state if the session check fails.
    }
  }, [applySession]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setSignedIn(true);
      setSession((current) => ({ ...current, name: stored }));
    }
    void refreshAccount();
  }, [refreshAccount]);

  const requireAccount = useCallback(
    (action: () => void) => {
      if (signedIn) {
        action();
        return;
      }
      setPending(() => action);
      setOpen(true);
    },
    [signedIn],
  );

  const onSaved = useCallback(
    (nextName: string) => {
      setSignedIn(true);
      setSession((current) => ({ ...current, name: nextName }));
      localStorage.setItem(STORAGE_KEY, nextName);
      setOpen(false);
      void refreshAccount().then(() => {
        pending?.();
        setPending(null);
      });
    },
    [pending, refreshAccount],
  );

  const value = useMemo(
    () => ({ ...session, signedIn, requireAccount, refreshAccount }),
    [session, signedIn, requireAccount, refreshAccount],
  );

  return (
    <CoupleAccountContext.Provider value={value}>
      {children}
      <LeadCaptureModal open={open} onClose={() => setOpen(false)} onSaved={onSaved} />
    </CoupleAccountContext.Provider>
  );
}

export function useCoupleAccount() {
  const value = useContext(CoupleAccountContext);
  if (!value) throw new Error("useCoupleAccount must be used within CoupleAccountProvider");
  return value;
}
