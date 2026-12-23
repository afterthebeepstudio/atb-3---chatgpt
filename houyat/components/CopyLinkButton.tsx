"use client";

import { useState } from "react";
import { useCoupleAccount } from "@houyat/components/CoupleAccountProvider";
import { useLang } from "@houyat/components/LanguageProvider";
import { usePlan } from "@houyat/components/PlanProvider";
import { shareUrl } from "@houyat/lib/share";

export function CopyLinkButton({
  path,
  label,
}: {
  path: string;
  label: string;
}) {
  const plan = usePlan();
  const { requireAccount } = useCoupleAccount();
  const { t } = useLang();
  const [copied, setCopied] = useState(false);

  async function copy() {
    const url = shareUrl(window.location.origin, path, {
      ids: plan.ids,
      estimates: plan.estimates,
      budget: plan.budget,
      weddingDate: plan.weddingDate,
    });
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.prompt(t("copyPrompt"), url);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button className="btn" type="button" onClick={() => requireAccount(() => void copy())}>
      {copied ? t("linkCopied") : label}
    </button>
  );
}
