"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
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
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  }, [activeTab]);

  const scrollTrack = (direction: -1 | 1) => {
    trackRef.current?.scrollBy({ left: 280 * direction, behavior: "smooth" });
  };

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
  const mobileCtaLabel =
    filteredProducts.length > displayedProducts.length
      ? `View All ${filteredProducts.length} Creations`
      : "Explore All in Shop";

  return (
    <section className="border-y border-gold/20 bg-sand/55 py-14 md:py-16 lg:py-22">
      <div className="site-container">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="text-center md:text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal">
              Indian Botanical Scent Library
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-espresso sm:text-4xl">
              Discover by Fragrance Mood
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-espresso-muted md:mx-0">
              Explore small-batch hand-poured creations grouped by botanical family so you can choose the right aroma for every room, bath ritual, or celebration.
            </p>
          </div>

          <Link
            href={viewAllHref}
            className="group hidden shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-espresso transition-colors hover:text-terracotta md:inline-flex"
          >
            <span>Explore All in Shop</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Scrollable Pills on Mobile / Editorial Underline Tabs on Desktop */}
        <div
          className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:mt-8 md:flex-wrap md:gap-x-7 md:gap-y-3 md:overflow-visible md:border-b md:border-gold/25 md:px-0 md:pb-0"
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
                className={`relative shrink-0 whitespace-nowrap rounded-sm border px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors md:rounded-none md:border-0 md:bg-transparent md:px-0 md:pt-0 md:pb-3 md:text-xs md:tracking-[0.14em] ${
                  isActive
                    ? "border-obsidian bg-obsidian text-gold md:bg-transparent md:text-obsidian md:after:absolute md:after:bottom-0 md:after:left-0 md:after:right-0 md:after:h-[2px] md:after:bg-gold"
                    : "border-gold/35 bg-ivory/85 text-espresso hover:border-gold md:bg-transparent md:text-espresso-muted md:hover:text-espresso"
                }`}
              >
                {tab.label}
                <span
                  className={`ml-1.5 text-[10px] font-medium ${
                    isActive
                      ? "text-gold/80 md:text-espresso-muted/75"
                      : "text-espresso-muted/75"
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Swipeable Snap Carousel on Mobile / Grid on Tablet & Desktop */}
        <div
          ref={trackRef}
          className="-mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:mt-8 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4"
        >
          {displayedProducts.map((product) => (
            <div
              key={product.id}
              className="w-[82vw] max-w-[300px] shrink-0 snap-start sm:w-auto sm:max-w-none"
            >
              <ProductCard product={product} showBulkHint={false} />
            </div>
          ))}
        </div>

        {/* Mobile-Only Swipe Controls */}
        <div className="mt-4 flex items-center justify-between sm:hidden">
          <p className="text-[11px] font-medium tracking-[0.04em] text-espresso-muted">
            Swipe to explore · {displayedProducts.length} creations
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-gold/45 bg-ivory text-espresso transition-colors hover:border-obsidian hover:bg-obsidian hover:text-gold"
              aria-label="Scroll creations left"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-gold/45 bg-ivory text-espresso transition-colors hover:border-obsidian hover:bg-obsidian hover:text-gold"
              aria-label="Scroll creations right"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Mobile-Only Bottom CTA */}
        <div className="mt-6 text-center md:hidden">
          <Link
            href={viewAllHref}
            className="inline-flex items-center gap-2 rounded-sm border border-gold/50 bg-ivory/80 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-espresso transition-colors hover:border-obsidian hover:bg-obsidian hover:text-gold"
          >
            <span>{mobileCtaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Desktop Conditional CTA */}
        {filteredProducts.length > displayedProducts.length && (
          <div className="mt-10 hidden text-center md:block">
            <Link
              href={viewAllHref}
              className="inline-flex items-center gap-2 rounded-sm border border-gold/50 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-espresso transition-colors hover:border-obsidian hover:bg-obsidian hover:text-gold"
            >
              <span>View All {filteredProducts.length} Creations</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
