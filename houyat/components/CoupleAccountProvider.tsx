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

type CoupleAccountValue = {
  signedIn: boolean;
  name: string;
  requireAccount: (action: () => void) => void;
};

const CoupleAccountContext = createContext<CoupleAccountValue | null>(null);
const STORAGE_KEY = "houyat.couple.v1";

export function CoupleAccountProvider({ children }: { children: ReactNode }) {
  const [signedIn, setSignedIn] = useState(false);
  const [name, setName] = useState("");
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState<(() => void) | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setSignedIn(true);
      setName(stored);
    }
    fetch("/api/houyat/couple-session")
      .then((response) => response.json())
      .then((payload: { ok?: boolean; name?: string }) => {
        if (payload.ok && payload.name) {
          setSignedIn(true);
          setName(payload.name);
          localStorage.setItem(STORAGE_KEY, payload.name);
        } else {
          setSignedIn(false);
          setName("");
          localStorage.removeItem(STORAGE_KEY);
        }
      })
      .catch(() => undefined);
  }, []);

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
      setName(nextName);
      localStorage.setItem(STORAGE_KEY, nextName);
      setOpen(false);
      pending?.();
      setPending(null);
    },
    [pending],
  );

  const value = useMemo(
    () => ({ signedIn, name, requireAccount }),
    [signedIn, name, requireAccount],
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
