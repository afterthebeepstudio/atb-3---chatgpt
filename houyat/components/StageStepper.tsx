"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useLang } from "@houyat/components/LanguageProvider";
import { STAGES } from "@houyat/data/stages";
import { MICRO_TRACK_ID } from "@houyat/lib/catalog";
import { stageShort } from "@houyat/lib/locale";
import type { StageId } from "@houyat/lib/types";

export function StageStepper({
  active,
  counts,
  includeAll = false,
  microCount,
}: {
  active?: string;
  counts?: Record<StageId, number>;
  includeAll?: boolean;
  microCount?: number;
}) {
  const { lang, t } = useLang();
  const journeyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const activePill = journeyRef.current?.querySelector(".journey-pill.active");
    activePill?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [active]);

  return (
    <div className="journey" aria-label={t("journeyLabel")} ref={journeyRef}>
      {includeAll ? (
        <Link className={!active ? "journey-pill active" : "journey-pill"} href="/houyat/directory">
          <span className="journey-index">00</span>
          <span>{t("allStages")}</span>
        </Link>
      ) : null}
      <Link
        className={active === MICRO_TRACK_ID ? "journey-pill active" : "journey-pill"}
        href={`/houyat/directory?stage=${MICRO_TRACK_ID}`}
      >
        <span className="journey-index">M</span>
        <span>{t("microPill")}</span>
        {microCount != null ? <span className="journey-count">{microCount}</span> : null}
      </Link>
      {STAGES.map((stage) => {
        const href = `/houyat/directory?stage=${stage.id}`;
        const selected = active === stage.id;
        return (
          <Link key={stage.id} className={selected ? "journey-pill active" : "journey-pill"} href={href}>
            <span className="journey-index">{stage.markEn}</span>
            <span>{stageShort(stage, lang)}</span>
            {counts ? <span className="journey-count">{counts[stage.id]}</span> : null}
          </Link>
        );
      })}
    </div>
  );
}
