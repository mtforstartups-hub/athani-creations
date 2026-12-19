"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { CONCIERGE } from "@/lib/brand";
import type { ProductWithVariants } from "@/lib/db/queries";
import { formatInr } from "@/lib/pricing";

interface AccordionItem {
  id: string;
  title: string;
  body: string[];
}

function getCareAccordions(collectionSlug: string): AccordionItem[] {
  const craftGuide: AccordionItem =
    collectionSlug === "heritage-botanical-soaps"
      ? {
          id: "craft",
          title: "Craft, Curing & Soap Care",
          body: [
            "Melt & Pour (M&P) bars are ready in approximately 24 hours; Cold-Process (CP) batches cure for 4 to 6 weeks for a harder, longer-lasting botanical bar.",
            "Keep your bar on a slatted, well-draining soap dish away from standing water between uses to preserve botanical aroma and carved relief details.",
          ],
        }
      : collectionSlug === "architectural-sculptural-candles"
        ? {
            id: "craft",
            title: "Sculptural Candle Display & Care",
            body: [
              "Always place sculptural pillars and carved keepsakes on a level, heat-resistant plate or tray to catch natural wax drips while burning.",
              "Trim the wick to approximately 5 mm before each lighting, avoid drafts, and never leave a lit candle unattended.",
            ],
          }
        : {
            id: "craft",
            title: "Burn Guide & Wax Care",
            body: [
              "On the first lighting, allow the wax pool to reach the edge of the glass vessel (typically 2 to 3 hours) to establish an even memory ring and prevent tunnelling.",
              "Trim wicks to approximately 5 mm before every burn, and discontinue use when roughly 1 cm of wax remains at the base of the jar.",
            ],
          };

  return [
    craftGuide,
    {
      id: "bespoke",
      title: "Bespoke Gifting & MOQ Tiers (20+ / 50+)",
      body: [
        "20+ Units: Custom event tags, organza or boxed favour presentation, and curated fragrance pairing for weddings, haldi/mehendi, and intimate celebrations.",
        "50+ Units: Custom two-tone palettes, bespoke soap bases and scents, and dedicated bulk floor pricing with transparent all-in quotes.",
      ],
    },
    {
      id: "dispatch",
      title: "Dispatch & Concierge Timeline",
      body: [
        `Small-batch orders are coordinated for dependable nationwide dispatch in ${CONCIERGE.dispatchWindow} across Delhi NCR and India.`,
        `This timeframe covers dispatch only and does not represent a guaranteed delivery date. Our concierge responds ${CONCIERGE.responseCommitment.toLowerCase()}`,
      ],
    },
  ];
}

interface ProductDetailsSectionProps {
  product: ProductWithVariants;
}

export function ProductDetailsSection({ product }: ProductDetailsSectionProps) {
  const accordions = getCareAccordions(product.collectionSlug);
  const [openId, setOpenId] = useState<string>("craft");

  const activeSkus = product.variants
    .map((v) => v.sku)
    .filter((s): s is string => Boolean(s));

  return (
    <section className="border-y border-gold/20 bg-sand/45 py-12 lg:py-16">
      <div className="site-container">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Verbatim Specifications & Variant Table */}
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal">
              Transparent Specifications
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-espresso sm:text-3xl">
              Materials &amp; Craft Details
            </h2>

            <dl className="mt-6 divide-y divide-gold/25 rounded-sm border border-gold/25 bg-ivory/85">
              {product.specifications.map((spec) => (
                <div
                  key={`${spec.label}-${spec.value}`}
                  className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-3 sm:gap-4"
                >
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-espresso-muted">
                    {spec.label}
                  </dt>
                  <dd className="text-sm font-medium text-espresso sm:col-span-2">
                    {spec.value}
                  </dd>
                </div>
              ))}

              {activeSkus.length > 0 && (
                <div className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-3 sm:gap-4">
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-espresso-muted">
                    SKU
                  </dt>
                  <dd className="font-mono text-xs font-medium text-espresso sm:col-span-2">
                    {activeSkus.join(", ")}
                  </dd>
                </div>
              )}

              {product.cataloguePage !== null && (
                <div className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-3 sm:gap-4">
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-espresso-muted">
                    Catalogue Reference
                  </dt>
                  <dd className="text-sm text-espresso sm:col-span-2">
                    Catalogue page {product.cataloguePage}
                  </dd>
                </div>
              )}
            </dl>

            {(product.optionsNote || product.moqNote || product.footnote) && (
              <div className="mt-4 space-y-1.5 text-xs leading-relaxed text-espresso-muted">
                {product.optionsNote && <p>{product.optionsNote}</p>}
                {product.moqNote && (
                  <p className="font-medium text-terracotta">{product.moqNote}</p>
                )}
                {product.footnote && <p className="italic">{product.footnote}</p>}
              </div>
            )}

            {/* Multi-Size Comparison Table for Jar Candles */}
            {product.variants.length > 1 && (
              <div className="mt-7 overflow-hidden rounded-sm border border-gold/25 bg-ivory/85">
                <div className="border-b border-gold/25 bg-sand/50 px-5 py-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-espresso">
                    Size, Burn Time &amp; Bulk Tier Guide
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-gold/20 text-[10px] uppercase tracking-[0.12em] text-espresso-muted">
                        <th className="px-5 py-3 font-semibold">Size &amp; Wicks</th>
                        <th className="px-4 py-3 font-semibold">Burn Time</th>
                        <th className="px-4 py-3 font-semibold">Retail</th>
                        <th className="px-5 py-3 font-semibold">50+ Bulk</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gold/15">
                      {product.variants.map((variant) => (
                        <tr key={variant.id} className="text-espresso">
                          <td className="px-5 py-3 font-medium">{variant.label}</td>
                          <td className="px-4 py-3 text-espresso-muted">
                            {variant.burnOrProdTime ?? "—"}
                          </td>
                          <td className="px-4 py-3 font-semibold">
                            {variant.retailPrice !== null
                              ? formatInr(variant.retailPrice)
                              : "—"}
                          </td>
                          <td className="px-5 py-3 font-medium text-terracotta">
                            {variant.bulk50Price !== null
                              ? formatInr(variant.bulk50Price)
                              : "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Right: Interactive Care & Gifting Accordions */}
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal">
              Atelier Notes
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-espresso sm:text-3xl">
              Care, Customisation &amp; Dispatch
            </h2>

            <div className="mt-6 divide-y divide-gold/25 rounded-sm border border-gold/25 bg-ivory/85">
              {accordions.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? "" : item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-sand/35"
                    >
                      <span className="font-serif text-lg font-semibold text-espresso">
                        {item.title}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-gold transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="space-y-2.5 px-5 pb-5 text-sm leading-relaxed text-espresso-muted">
                        {item.body.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
