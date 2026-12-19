"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  MessageCircle,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { ProductCard } from "@/components/catalog/ProductCard";
import {
  filterAndSortProducts,
  OCCASION_OPTIONS,
  SCENT_FAMILIES,
  SORT_OPTIONS,
  type PricingFilter,
  type SortOption,
} from "@/lib/catalog-filters";
import type { CollectionRecord, ProductWithVariants } from "@/lib/db/queries";
import { buildBespokeWhatsAppUrl } from "@/lib/whatsapp";

interface ShopCatalogProps {
  collections: CollectionRecord[];
  products: ProductWithVariants[];
}

export function ShopCatalog({ collections, products }: ShopCatalogProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const collection = searchParams.get("collection") ?? "";
  const scent = searchParams.get("scent") ?? "";
  const occasion = searchParams.get("occasion") ?? "";
  const region = searchParams.get("region") ?? "";
  const rawPricing = searchParams.get("pricing") ?? "all";
  const pricing: PricingFilter =
    rawPricing === "retail" || rawPricing === "bespoke" ? rawPricing : "all";
  const q = searchParams.get("q") ?? "";
  const rawSort = searchParams.get("sort") ?? "featured";
  const sort: SortOption =
    rawSort === "price-asc" ||
    rawSort === "price-desc" ||
    rawSort === "name-asc"
      ? rawSort
      : "featured";

  const updateParams = (updates: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (!value || (key === "pricing" && value === "all") || (key === "sort" && value === "featured")) {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const resetAllFilters = () => {
    router.replace(pathname, { scroll: false });
  };

  const uniqueRegions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of products) {
      counts.set(p.region, (counts.get(p.region) ?? 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [products]);

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(products, {
        collection: collection || undefined,
        scent: scent || undefined,
        occasion: occasion || undefined,
        region: region || undefined,
        pricing,
        q,
        sort,
      }),
    [products, collection, scent, occasion, region, pricing, q, sort]
  );

  const activeChips = useMemo(() => {
    const chips: { key: string; label: string; value: string }[] = [];
    if (collection) {
      const match = collections.find((c) => c.slug === collection);
      chips.push({
        key: "collection",
        label: "Collection",
        value: match?.name ?? collection,
      });
    }
    if (scent) {
      chips.push({ key: "scent", label: "Mood", value: scent });
    }
    if (occasion) {
      chips.push({ key: "occasion", label: "Occasion", value: occasion });
    }
    if (region) {
      chips.push({ key: "region", label: "Region", value: region });
    }
    if (pricing !== "all") {
      chips.push({
        key: "pricing",
        label: "Pricing",
        value: pricing === "retail" ? "Retail Priced" : "Bespoke Quote",
      });
    }
    if (q.trim()) {
      chips.push({ key: "q", label: "Search", value: q.trim() });
    }
    return chips;
  }, [collection, collections, scent, occasion, region, pricing, q]);

  const filterSidebarContent = (
    <div className="space-y-7">
      {/* Collections */}
      <div className="border-b border-gold/25 pb-6">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">
          Collections
        </h3>
        <ul className="mt-3.5 space-y-1.5">
          <li>
            <button
              type="button"
              onClick={() => updateParams({ collection: null })}
              className={`flex w-full items-center justify-between rounded-sm px-2.5 py-1.5 text-left text-xs transition-colors ${
                !collection
                  ? "bg-obsidian font-semibold text-gold"
                  : "text-espresso hover:bg-sand/70"
              }`}
            >
              <span>All Collections</span>
              <span className="text-[10px] opacity-75">{products.length}</span>
            </button>
          </li>
          {collections.map((col) => {
            const count = products.filter((p) => p.collectionId === col.id).length;
            const isActive = collection === col.slug;
            return (
              <li key={col.id}>
                <button
                  type="button"
                  onClick={() =>
                    updateParams({ collection: isActive ? null : col.slug })
                  }
                  className={`flex w-full items-center justify-between gap-2 rounded-sm px-2.5 py-1.5 text-left text-xs transition-colors ${
                    isActive
                      ? "bg-obsidian font-semibold text-gold"
                      : "text-espresso hover:bg-sand/70"
                  }`}
                >
                  <span className="leading-snug">{col.name}</span>
                  <span className="shrink-0 text-[10px] opacity-75">{count}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Fragrance Mood */}
      <div className="border-b border-gold/25 pb-6">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">
          Fragrance Mood
        </h3>
        <ul className="mt-3.5 space-y-1.5">
          {SCENT_FAMILIES.map((family) => {
            const count = products.filter((p) => p.scentFamily === family).length;
            const isActive = scent === family;
            return (
              <li key={family}>
                <button
                  type="button"
                  onClick={() => updateParams({ scent: isActive ? null : family })}
                  className={`flex w-full items-center justify-between rounded-sm px-2.5 py-1.5 text-left text-xs transition-colors ${
                    isActive
                      ? "bg-obsidian font-semibold text-gold"
                      : "text-espresso hover:bg-sand/70"
                  }`}
                >
                  <span>{family}</span>
                  <span className="text-[10px] opacity-75">{count}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Occasion */}
      <div className="border-b border-gold/25 pb-6">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">
          Occasion
        </h3>
        <ul className="mt-3.5 space-y-1.5">
          {OCCASION_OPTIONS.map((item) => {
            const count = products.filter((p) => p.occasions.includes(item)).length;
            const isActive = occasion === item;
            return (
              <li key={item}>
                <button
                  type="button"
                  onClick={() =>
                    updateParams({ occasion: isActive ? null : item })
                  }
                  className={`flex w-full items-center justify-between rounded-sm px-2.5 py-1.5 text-left text-xs transition-colors ${
                    isActive
                      ? "bg-obsidian font-semibold text-gold"
                      : "text-espresso hover:bg-sand/70"
                  }`}
                >
                  <span>{item}</span>
                  <span className="text-[10px] opacity-75">{count}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Pricing Type */}
      <div className="border-b border-gold/25 pb-6">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">
          Pricing Type
        </h3>
        <div className="mt-3.5 space-y-1.5">
          {(
            [
              { value: "all", label: "All Creations" },
              { value: "retail", label: "Retail Priced" },
              { value: "bespoke", label: "Bespoke / Price on Enquiry" },
            ] as const
          ).map((opt) => {
            const count =
              opt.value === "all"
                ? products.length
                : opt.value === "retail"
                  ? products.filter((p) => !p.priceOnEnquiry).length
                  : products.filter((p) => p.priceOnEnquiry).length;
            const isActive = pricing === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => updateParams({ pricing: opt.value })}
                className={`flex w-full items-center justify-between rounded-sm px-2.5 py-1.5 text-left text-xs transition-colors ${
                  isActive
                    ? "bg-obsidian font-semibold text-gold"
                    : "text-espresso hover:bg-sand/70"
                }`}
              >
                <span>{opt.label}</span>
                <span className="text-[10px] opacity-75">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Indian Regions */}
      <div>
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">
          Indian Region
        </h3>
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {uniqueRegions.map(([regName, count]) => {
            const isActive = region === regName;
            return (
              <button
                key={regName}
                type="button"
                onClick={() =>
                  updateParams({ region: isActive ? null : regName })
                }
                className={`inline-flex items-center gap-1 rounded-sm border px-2.5 py-1 text-[11px] transition-colors ${
                  isActive
                    ? "border-obsidian bg-obsidian font-semibold text-gold"
                    : "border-gold/25 bg-sand/40 text-espresso hover:border-gold"
                }`}
              >
                <span>{regName}</span>
                <span className="text-[10px] opacity-70">{count}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div>
      {/* Top Control Bar */}
      <div className="flex flex-col gap-4 border-b border-gold/25 pb-6 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={q}
            onChange={(e) => updateParams({ q: e.target.value || null })}
            placeholder="Search by name, botanical note, or region..."
            aria-label="Search catalogue"
            className="w-full rounded-sm border border-gold/35 bg-white/80 py-2.5 pl-10 pr-9 text-sm text-espresso placeholder:text-espresso-muted/70 focus:border-gold focus:outline-none"
          />
          {q && (
            <button
              type="button"
              onClick={() => updateParams({ q: null })}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-espresso-muted hover:text-espresso"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 md:justify-end">
          <p className="text-xs font-medium text-espresso-muted">
            Showing <span className="font-semibold text-espresso">{filteredProducts.length}</span>{" "}
            of <span className="font-semibold text-espresso">{products.length}</span> creations
          </p>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-sm border border-gold/40 bg-sand/50 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-espresso lg:hidden"
            aria-expanded={mobileFiltersOpen}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Filters</span>
            {activeChips.length > 0 && (
              <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-obsidian px-1 text-[10px] text-gold">
                {activeChips.length}
              </span>
            )}
          </button>

          <label className="inline-flex items-center gap-2 text-xs text-espresso-muted">
            <span className="hidden font-semibold uppercase tracking-[0.12em] sm:inline">
              Sort
            </span>
            <select
              value={sort}
              onChange={(e) => updateParams({ sort: e.target.value })}
              className="rounded-sm border border-gold/35 bg-white/80 px-3 py-2 text-xs font-medium text-espresso focus:border-gold focus:outline-none"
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

      {/* Active Filter Chips */}
      {activeChips.length > 0 && (
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={() => updateParams({ [chip.key]: null })}
              className="inline-flex items-center gap-1.5 rounded-sm border border-gold/40 bg-sand/70 px-2.5 py-1 text-xs text-espresso transition-colors hover:border-obsidian hover:bg-obsidian hover:text-gold"
            >
              <span className="text-[10px] font-semibold uppercase tracking-[0.1em] opacity-70">
                {chip.label}:
              </span>
              <span className="font-medium">{chip.value}</span>
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          ))}
          <button
            type="button"
            onClick={resetAllFilters}
            className="ml-1 text-xs font-semibold uppercase tracking-[0.12em] text-terracotta underline-offset-4 hover:underline"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Collapsible Mobile Filters */}
      {mobileFiltersOpen && (
        <div className="mt-6 rounded-sm border border-gold/30 bg-sand/40 p-5 lg:hidden">
          <div className="mb-4 flex items-center justify-between border-b border-gold/25 pb-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-espresso">
              Filter Catalogue
            </p>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="p-1 text-espresso-muted hover:text-espresso"
              aria-label="Close filters"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          {filterSidebarContent}
        </div>
      )}

      {/* Desktop Sidebar + Grid */}
      <div className="mt-8 flex flex-col gap-10 lg:flex-row lg:items-start">
        <aside className="hidden w-64 shrink-0 rounded-sm border border-gold/25 bg-sand/35 p-5 lg:block xl:w-72">
          {filterSidebarContent}
        </aside>

        <div className="min-w-0 flex-1">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  showBulkHint={false}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-sm border border-gold/30 bg-sand/45 px-6 py-16 text-center">
              <p className="font-serif text-2xl font-semibold text-espresso">
                No creations match your selection
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-espresso-muted">
                Try clearing a filter or searching another botanical note, or reach out to our concierge for custom scents and bespoke hampers.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="rounded-sm bg-obsidian px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold transition-colors hover:bg-obsidian/90"
                >
                  Reset All Filters
                </button>
                <a
                  href={buildBespokeWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-gold/50 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-espresso transition-colors hover:border-obsidian hover:bg-obsidian hover:text-gold"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Consult on WhatsApp</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
