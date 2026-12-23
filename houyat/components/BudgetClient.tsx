"use client";

import { useState } from "react";
import { BudgetContext } from "@houyat/components/BudgetContext";
import { CopyLinkButton } from "@houyat/components/CopyLinkButton";
import { useCoupleAccount } from "@houyat/components/CoupleAccountProvider";
import { useLang } from "@houyat/components/LanguageProvider";
import { usePlan } from "@houyat/components/PlanProvider";
import { calculateBudget, formatCad, formatCadRange, sumEstimates } from "@houyat/lib/budget";
import { vendorById } from "@houyat/lib/catalog";
import { vendorName } from "@houyat/lib/vendorLocale";

export function BudgetClient() {
  const plan = usePlan();
  const { requireAccount } = useCoupleAccount();
  const { lang, t } = useLang();
  const [exported, setExported] = useState(false);
  const vendorTotals = sumEstimates(plan.ids, plan.estimates);
  const result = calculateBudget(plan.budget, vendorTotals);

  return (
    <main className="page">
      <div className="wrap">
        <p className="kicker">{t("budgetPageKicker")}</p>
        <h1 className="page-title">{t("budgetPageTitle")}</h1>
        <p className="lede">{t("budgetPageLede")}</p>
        <BudgetContext />

        <div className="detail-grid" style={{ marginTop: 24 }}>
          <section className="panel">
            <h2>{t("inputs")}</h2>
            <div className="form-grid" style={{ marginTop: 16 }}>
              <div className="field">
                <label htmlFor="guests">{t("guestCount")}</label>
                <input
                  id="guests"
                  type="number"
                  min={0}
                  value={plan.budget.guests}
                  onChange={(event) => plan.setBudget({ guests: Number(event.target.value) })}
                />
              </div>
              <div className="field">
                <label htmlFor="tables">{t("banquetTables")}</label>
                <input
                  id="tables"
                  type="number"
                  min={0}
                  value={plan.budget.tables}
                  onChange={(event) => plan.setBudget({ tables: Number(event.target.value) })}
                />
              </div>
              <div className="field">
                <label htmlFor="mode">{t("priceBasis")}</label>
                <select
                  id="mode"
                  value={plan.budget.mode}
                  onChange={(event) =>
                    plan.setBudget({ mode: event.target.value === "person" ? "person" : "table" })
                  }
                >
                  <option value="table">{t("perTable")}</option>
                  <option value="person">{t("perPerson")}</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="priceLow">{t("priceLow")}</label>
                <input
                  id="priceLow"
                  type="number"
                  min={0}
                  value={plan.budget.priceLow}
                  onChange={(event) => plan.setBudget({ priceLow: Number(event.target.value) })}
                />
              </div>
              <div className="field">
                <label htmlFor="priceHigh">{t("priceHigh")}</label>
                <input
                  id="priceHigh"
                  type="number"
                  min={0}
                  value={plan.budget.priceHigh}
                  onChange={(event) => plan.setBudget({ priceHigh: Number(event.target.value) })}
                />
              </div>
              <div className="field">
                <label htmlFor="servicePct">{t("servicePct")}</label>
                <input
                  id="servicePct"
                  type="number"
                  min={0}
                  max={30}
                  step={0.5}
                  disabled={plan.budget.useServiceBand || plan.budget.priceIncludesService}
                  value={plan.budget.servicePct}
                  onChange={(event) => plan.setBudget({ servicePct: Number(event.target.value) })}
                />
              </div>
            </div>
            <label className="check">
              <input
                type="checkbox"
                checked={plan.budget.useServiceBand}
                onChange={(event) => plan.setBudget({ useServiceBand: event.target.checked })}
              />
              <span>{t("serviceBand")}</span>
            </label>
            <label className="check" style={{ marginTop: 8 }}>
              <input
                type="checkbox"
                checked={plan.budget.priceIncludesService}
                onChange={(event) => plan.setBudget({ priceIncludesService: event.target.checked })}
              />
              <span>{t("priceIncludesService")}</span>
            </label>

            <h2 style={{ marginTop: 28 }}>{t("shortlistEstimates")}</h2>
            {plan.ids.length === 0 ? (
              <p className="muted">{t("saveForEstimates")}</p>
            ) : (
              <div style={{ display: "grid", gap: 12, marginTop: 12 }}>
                {plan.ids.map((id) => {
                  const vendor = vendorById(id);
                  const estimate = plan.estimates[id] ?? { low: 0, high: 0 };
                  if (!vendor) return null;
                  return (
                    <div key={id} className="panel">
                      <strong>{vendorName(vendor, lang)}</strong>
                      <div className="form-grid">
                        <div className="field">
                          <label htmlFor={`${id}-low`}>{t("lowEstimate")}</label>
                          <input
                            id={`${id}-low`}
                            type="number"
                            min={0}
                            value={estimate.low}
                            onChange={(event) =>
                              plan.setEstimate(id, {
                                low: Number(event.target.value),
                                high: estimate.high,
                              })
                            }
                          />
                        </div>
                        <div className="field">
                          <label htmlFor={`${id}-high`}>{t("highEstimate")}</label>
                          <input
                            id={`${id}-high`}
                            type="number"
                            min={0}
                            value={estimate.high}
                            onChange={(event) =>
                              plan.setEstimate(id, {
                                low: estimate.low,
                                high: Number(event.target.value),
                              })
                            }
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          <aside>
            <div className="budget-total">
              <p>{t("estimatedTotal")}</p>
              <strong>{formatCadRange(result.totalLow, result.totalHigh)}</strong>
              <p>{t("totalNote")}</p>
            </div>
            <div className="panel" style={{ marginTop: 12 }}>
              <table className="breakdown">
                <tbody>
                  <tr>
                    <th>{t("banquetBase")}</th>
                    <td>{formatCadRange(result.banquetLow, result.banquetHigh)}</td>
                  </tr>
                  <tr>
                    <th>
                      {t("serviceCharge")} ({result.serviceLowPct}%–{result.serviceHighPct}%)
                    </th>
                    <td>{formatCadRange(result.serviceLow, result.serviceHigh)}</td>
                  </tr>
                  <tr>
                    <th>{t("vendorEstimates")}</th>
                    <td>{formatCadRange(result.vendorsLow, result.vendorsHigh)}</td>
                  </tr>
                  <tr>
                    <th>{t("subtotal")}</th>
                    <td>{formatCadRange(result.pretaxLow, result.pretaxHigh)}</td>
                  </tr>
                  <tr>
                    <th>{t("hst")}</th>
                    <td>{formatCadRange(result.hstLow, result.hstHigh)}</td>
                  </tr>
                  <tr>
                    <th>{t("allInTotal")}</th>
                    <td>{formatCadRange(result.totalLow, result.totalHigh)}</td>
                  </tr>
                </tbody>
              </table>
              <p className="muted" style={{ marginTop: 12 }}>
                {t("using")} {result.units} {plan.budget.mode === "table" ? t("tables") : t("guests")}.{" "}
                {t("exampleCheck")}: {formatCad(1000)} + 18% {t("serviceWord")} = {formatCad(1180)},{" "}
                {t("thenHst")}.
              </p>
              <div className="card-actions">
                <CopyLinkButton path="/houyat/budget" label={t("copyBudget")} />
                <button
                  className="btn-ghost"
                  type="button"
                  onClick={() =>
                    requireAccount(() => {
                      const lines = [
                        `${t("banquetBase")}: ${formatCadRange(result.banquetLow, result.banquetHigh)}`,
                        `${t("serviceCharge")}: ${formatCadRange(result.serviceLow, result.serviceHigh)}`,
                        `${t("vendorEstimates")}: ${formatCadRange(result.vendorsLow, result.vendorsHigh)}`,
                        `${t("hst")}: ${formatCadRange(result.hstLow, result.hstHigh)}`,
                        `${t("allInTotal")}: ${formatCadRange(result.totalLow, result.totalHigh)}`,
                      ];
                      const blob = new Blob([lines.join("\n")], { type: "text/plain" });
                      const url = URL.createObjectURL(blob);
                      const link = document.createElement("a");
                      link.href = url;
                      link.download = "hou-yat-budget.txt";
                      link.click();
                      URL.revokeObjectURL(url);
                      setExported(true);
                    })
                  }
                >
                  {exported ? t("budgetSaved") : t("exportBudget")}
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
