"use client";

import { useState } from "react";
import { useCopy } from "@/components/LanguageProvider";

export function Faq() {
  const copy = useCopy();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="faq" id="faq">
      <div className="section-intro">
        <p className="eyebrow">{copy.faq.eyebrow}</p>
        <h2>
          {copy.faq.titleLead}
          <br />
          <em>{copy.faq.titleEm}</em>
        </h2>
      </div>
      <div className="faq-list">
        {copy.faq.items.map((item, index) => {
          const expanded = open === index;
          return (
            <article className={expanded ? "faq-item open" : "faq-item"} key={item.q}>
              <h3>
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? null : index)}
                >
                  <span>{item.q}</span>
                  <i aria-hidden="true">{expanded ? "–" : "+"}</i>
                </button>
              </h3>
              {expanded ? <p>{item.a}</p> : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
