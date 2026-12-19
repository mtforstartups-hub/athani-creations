"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/catalog/ProductCard";
import type { ProductWithVariants } from "@/lib/db/queries";

const SCENT_TABS = [
  { id: "featured", label: "Signature Featured" },
  { id: "Floral & Sacred", label: "Floral & Sacred" },
  { id: "Woody & Resinous", label: "Woody & Resinous" },
  { id: "Spiced & Gourmand", label: "Spiced & Gourmand" },
  { id: "Fresh & Herbal", label: "Fresh & Herbal" },
] as const;

interface ScentLibrarySectionProps {
  products: ProductWithVariants[];
}

export function ScentLibrarySection({ products }: ScentLibrarySectionProps) {
  const [activeTab, setActiveTab] = useState<string>("featured");

  const filteredProducts = useMemo(() => {
    if (activeTab === "featured") {
      const featured = products.filter((p) => p.isFeatured);
      return featured.length > 0 ? featured : products.slice(0, 8);
    }
    return products.filter((p) => p.scentFamily === activeTab);
  }, [activeTab, products]);

  const displayedProducts = filteredProducts.slice(0, 8);
  const viewAllHref =
    activeTab === "featured"
      ? "/shop"
      : `/shop?scent=${encodeURIComponent(activeTab)}`;

  return (
    <section className="border-y border-gold/20 bg-sand/55 py-16 lg:py-22">
      <div className="site-container">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal">
              Indian Botanical Scent Library
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-espresso sm:text-4xl">
              Discover by Fragrance Mood
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-espresso-muted">
              Explore small-batch hand-poured creations grouped by botanical family so you can choose the right aroma for every room, bath ritual, or celebration.
            </p>
          </div>

          <Link
            href={viewAllHref}
            className="group inline-flex shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-espresso transition-colors hover:text-terracotta"
          >
            <span>Explore All in Shop</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Minimal Editorial Underline Tabs */}
        <div
          className="mt-8 flex flex-wrap gap-x-7 gap-y-3 border-b border-gold/25"
          role="tablist"
          aria-label="Filter by fragrance mood"
        >
          {SCENT_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            const count =
              tab.id === "featured"
                ? products.filter((p) => p.isFeatured).length
                : products.filter((p) => p.scentFamily === tab.id).length;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative pb-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? "text-obsidian after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-gold"
                    : "text-espresso-muted hover:text-espresso"
                }`}
              >
                {tab.label}
                <span className="ml-1.5 text-[10px] font-medium text-espresso-muted/75">
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} showBulkHint={false} />
          ))}
        </div>

        {filteredProducts.length > displayedProducts.length && (
          <div className="mt-10 text-center">
            <Link
              href={viewAllHref}
              className="inline-flex items-center gap-2 rounded-sm border border-gold/50 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-espresso transition-colors hover:border-obsidian hover:bg-obsidian hover:text-gold"
            >
              <span>
                View All {filteredProducts.length} Creations
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
