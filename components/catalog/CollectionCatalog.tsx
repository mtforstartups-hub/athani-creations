"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/catalog/ProductCard";
import {
  filterAndSortProducts,
  SORT_OPTIONS,
  type PricingFilter,
  type SortOption,
} from "@/lib/catalog-filters";
import type { ProductWithVariants } from "@/lib/db/queries";

interface CollectionCatalogProps {
  products: ProductWithVariants[];
  collectionName: string;
}

export function CollectionCatalog({
  products,
  collectionName,
}: CollectionCatalogProps) {
  const [selectedScent, setSelectedScent] = useState<string>("all");
  const [pricing, setPricing] = useState<PricingFilter>("all");
  const [sort, setSort] = useState<SortOption>("featured");

  const availableScents = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of products) {
      counts.set(p.scentFamily, (counts.get(p.scentFamily) ?? 0) + 1);
    }
    return [...counts.entries()];
  }, [products]);

  const hasBothPricingTypes = useMemo(() => {
    const hasRetail = products.some((p) => !p.priceOnEnquiry);
    const hasBespoke = products.some((p) => p.priceOnEnquiry);
    return hasRetail && hasBespoke;
  }, [products]);

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(products, {
        scent: selectedScent === "all" ? undefined : selectedScent,
        pricing,
        sort,
      }),
    [products, selectedScent, pricing, sort]
  );

  return (
    <div>
      {/* Lightweight Collection Filter Bar */}
      <div className="flex flex-col gap-5 border-b border-gold/25 pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div
          className="flex flex-wrap gap-x-6 gap-y-2.5"
          role="tablist"
          aria-label={`Filter ${collectionName} by fragrance mood`}
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedScent === "all"}
            onClick={() => setSelectedScent("all")}
            className={`relative pb-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
              selectedScent === "all"
                ? "text-obsidian after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-gold"
                : "text-espresso-muted hover:text-espresso"
            }`}
          >
            All
            <span className="ml-1.5 text-[10px] font-medium opacity-70">
              ({products.length})
            </span>
          </button>

          {availableScents.map(([family, count]) => {
            const isActive = selectedScent === family;
            return (
              <button
                key={family}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedScent(family)}
                className={`relative pb-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? "text-obsidian after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-gold"
                    : "text-espresso-muted hover:text-espresso"
                }`}
              >
                {family}
                <span className="ml-1.5 text-[10px] font-medium opacity-70">
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {hasBothPricingTypes && (
            <div
              className="inline-flex rounded-sm border border-gold/35 bg-sand/40 p-0.5 text-[11px]"
              role="group"
              aria-label="Filter by pricing type"
            >
              {(
                [
                  { value: "all", label: "All" },
                  { value: "retail", label: "Retail" },
                  { value: "bespoke", label: "Bespoke" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setPricing(opt.value)}
                  className={`rounded-sm px-2.5 py-1 font-semibold uppercase tracking-[0.1em] transition-colors ${
                    pricing === opt.value
                      ? "bg-obsidian text-gold"
                      : "text-espresso-muted hover:text-espresso"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}

          <label className="inline-flex items-center gap-2 text-xs text-espresso-muted">
            <span className="hidden font-semibold uppercase tracking-[0.12em] sm:inline">
              Sort
            </span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="rounded-sm border border-gold/35 bg-white/80 px-3 py-1.5 text-xs font-medium text-espresso focus:border-gold focus:outline-none"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              showBulkHint={false}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-sm border border-gold/25 bg-sand/40 px-6 py-12 text-center">
          <p className="font-serif text-xl font-semibold text-espresso">
            No creations match these filters
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedScent("all");
              setPricing("all");
            }}
            className="mt-4 rounded-sm bg-obsidian px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold"
          >
            Show All {products.length} Creations
          </button>
        </div>
      )}
    </div>
  );
}
