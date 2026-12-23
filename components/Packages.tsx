"use client";

import { useState } from "react";
import { useCopy } from "@/components/LanguageProvider";

export function Packages() {
  const copy = useCopy();
  const [track, setTrack] = useState<"wedding" | "brand">("wedding");
  const items = track === "wedding" ? copy.packages.wedding : copy.packages.brand;

  return (
    <section className="packages" id="packages">
      <div className="section-intro">
        <p className="eyebrow">{copy.packages.eyebrow}</p>
        <h2>
          {copy.packages.titleLead}
          <br />
          <em>{copy.packages.titleEm}</em>
        </h2>
        <p className="lede">{copy.packages.body}</p>
      </div>

      <div className="toggle" role="tablist" aria-label={copy.packageTrack}>
        <button
          type="button"
          role="tab"
          aria-selected={track === "wedding"}
          className={track === "wedding" ? "active" : ""}
          onClick={() => setTrack("wedding")}
        >
          {copy.packages.weddingTab}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={track === "brand"}
          className={track === "brand" ? "active" : ""}
          onClick={() => setTrack("brand")}
        >
          {copy.packages.brandTab}
        </button>
      </div>

      <div className="package-table" aria-label={copy.packages.eyebrow}>
        {items.map((item) => (
          <article className="package-row" key={item.name}>
            <figure className="package-photo">
              <img src={item.image} alt={item.imageAlt} width={1152} height={864} />
            </figure>
            <div className="package-copy">
              <h3>{item.name}</h3>
              <p className="package-price package-price-inline">{item.price}</p>
              <p className="package-blurb">{item.blurb}</p>
              <p>{item.detail}</p>
              <p className="package-range">{item.range}</p>
            </div>
            <p className="package-price package-price-col">{item.price}</p>
          </article>
        ))}
      </div>

      <p className="package-cta-wrap">
        <a className="btn dark" href="#inquire">
          {track === "brand" ? copy.packages.brandCta : copy.packages.weddingCta}
        </a>
      </p>
    </section>
  );
}
