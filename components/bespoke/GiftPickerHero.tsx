"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import {
  filterAndSortProducts,
  OCCASION_OPTIONS,
  SCENT_FAMILIES,
} from "@/lib/catalog-filters";
import type { ProductWithVariants } from "@/lib/db/queries";
import { getAssetUrl } from "@/lib/media";

const GIFT_TYPE_OPTIONS = [
  { slug: "heritage-botanical-soaps", label: "Botanical Soaps" },
  { slug: "architectural-sculptural-candles", label: "Sculptural Candles" },
  { slug: "amber-apothecary-jars", label: "Amber Jar Candles" },
  { slug: "clear-glass-jars", label: "Clear Jar Candles" },
  { slug: "clear-glass-layered-jars", label: "Layered Jar Candles" },
] as const;

interface GiftPickerHeroProps {
  products: ProductWithVariants[];
}

export function GiftPickerHero({ products }: GiftPickerHeroProps) {
  const router = useRouter();
  const [occasion, setOccasion] = useState("");
  const [collection, setCollection] = useState("");
  const [scent, setScent] = useState("");

  const matches = useMemo(
    () =>
      filterAndSortProducts(products, {
        occasion: occasion || undefined,
        collection: collection || undefined,
        scent: scent || undefined,
      }),
    [products, occasion, collection, scent]
  );

  const matchCount = matches.length;
  const hasSelection = Boolean(occasion || collection || scent);

  const targetHref = useMemo(() => {
    const params = new URLSearchParams();
    if (occasion) params.set("occasion", occasion);
    if (collection) params.set("collection", collection);
    if (scent) params.set("scent", scent);
    const qs = params.toString();
    return qs ? `/shop?${qs}` : "/shop";
  }, [occasion, collection, scent]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push(targetHref);
  };

  const buttonLabel =
    !hasSelection || matchCount === products.length
      ? "Browse All Gifts"
      : `Show ${matchCount} Matching ${matchCount === 1 ? "Gift" : "Gifts"}`;

  return (
    <section className="relative overflow-hidden border-b border-gold/25 bg-obsidian py-14 text-ivory sm:py-18 lg:py-22">
      <Image
        src={getAssetUrl("/images/products/banaras-festive-banner.webp")}
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover object-center"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-obsidian/80"
        aria-hidden="true"
      />

      <div className="site-container relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ivory/70"
          >
            <Link href="/" className="transition-colors hover:text-gold">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 opacity-60" aria-hidden="true" />
            <span className="text-gold">Bespoke Gifting</span>
          </nav>

          <div className="mx-auto mt-5 h-px w-12 bg-gold" aria-hidden="true" />

          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
            Gifting by AthAni
          </p>

          <h1 className="mt-2.5 font-serif text-3xl font-semibold leading-tight text-ivory sm:text-5xl lg:text-6xl">
            Find the Right Gift in Seconds
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ivory/80 sm:text-base">
            Choose the occasion, gift type, and fragrance mood to see matching candles and soaps.
          </p>

          {/* Centered Gift Picker Card */}
          <form
            onSubmit={handleSubmit}
            className="mt-9 rounded-sm border border-gold/35 bg-ivory p-5 text-left text-espresso shadow-2xl sm:p-7"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="gift-occasion"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-teal"
                >
                  Occasion
                </label>
                <select
                  id="gift-occasion"
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-gold/35 bg-white px-3.5 py-2.5 text-sm font-medium text-espresso focus:border-gold focus:outline-none"
                >
                  <option value="">Any Occasion</option>
                  {OCCASION_OPTIONS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="gift-type"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-teal"
                >
                  Gift Type
                </label>
                <select
                  id="gift-type"
                  value={collection}
                  onChange={(e) => setCollection(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-gold/35 bg-white px-3.5 py-2.5 text-sm font-medium text-espresso focus:border-gold focus:outline-none"
                >
                  <option value="">All Gifts</option>
                  {GIFT_TYPE_OPTIONS.map((opt) => (
                    <option key={opt.slug} value={opt.slug}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="gift-scent"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-teal"
                >
                  Fragrance Mood
                </label>
                <select
                  id="gift-scent"
                  value={scent}
                  onChange={(e) => setScent(e.target.value)}
                  className="mt-1.5 w-full rounded-sm border border-gold/35 bg-white px-3.5 py-2.5 text-sm font-medium text-espresso focus:border-gold focus:outline-none"
                >
                  <option value="">Any Fragrance</option>
                  {SCENT_FAMILIES.map((family) => (
                    <option key={family} value={family}>
                      {family}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-6 flex flex-col items-center gap-3">
              {hasSelection && matchCount === 0 ? (
                <div className="text-center">
                  <p className="text-xs font-medium text-terracotta">
                    No exact match for that combination — try switching one option or browse all gifts.
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setOccasion("");
                        setCollection("");
                        setScent("");
                      }}
                      className="rounded-sm border border-gold/45 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-espresso transition-colors hover:border-obsidian hover:bg-obsidian hover:text-gold"
                    >
                      Reset Choices
                    </button>
                    <Link
                      href="/shop"
                      className="inline-flex items-center gap-2 rounded-sm bg-obsidian px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold transition-colors hover:bg-obsidian/90"
                    >
                      <span>Browse All Gifts</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ) : (
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-obsidian px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold transition-colors hover:bg-obsidian/90"
                >
                  <span>{buttonLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}

              <a
                href="#bespoke-form"
                className="text-xs font-medium text-espresso-muted underline-offset-4 transition-colors hover:text-terracotta hover:underline"
              >
                Want something custom? Request a quote below
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
