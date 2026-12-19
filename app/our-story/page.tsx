import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Flame, Leaf, MapPin } from "lucide-react";
import {
  BRAND_CLOSING,
  BRAND_OVERVIEW,
  BRAND_PILLARS,
  BRAND_POSITIONING,
  BRAND_SUBTITLE,
  BRAND_TAGLINE,
} from "@/lib/brand";
import { getAllProductsWithVariants } from "@/lib/db/queries";
import { getAssetUrl } from "@/lib/media";

export const metadata: Metadata = {
  title: "Our Story & Heritage Craft",
  description: BRAND_OVERVIEW,
};

const ROMAN_NUMERALS = ["I", "II", "III"] as const;

const STORY_MOSAIC = [
  { src: "/images/products/kannauj-card.webp", alt: "Kannauj damask rose candle" },
  { src: "/images/products/rishikesh-card.webp", alt: "Rishikesh carved botanical soap" },
  { src: "/images/products/braj-card.webp", alt: "Braj carved floral vine pillar" },
  { src: "/images/products/jaipur-sunset-card.webp", alt: "Jaipur Sunset layered jar candle" },
] as const;

async function RegionalOriginsGrid() {
  const products = await getAllProductsWithVariants();

  const byRegion = new Map<string, typeof products>();
  for (const product of products) {
    const existing = byRegion.get(product.region) ?? [];
    existing.push(product);
    byRegion.set(product.region, existing);
  }

  const regions = [...byRegion.entries()].sort((a, b) =>
    a[0].localeCompare(b[0])
  );

  return (
    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {regions.map(([region, items]) => (
        <Link
          key={region}
          href={`/shop?region=${encodeURIComponent(region)}`}
          className="group rounded-sm border border-gold/25 bg-ivory p-5 transition-all hover:border-gold hover:bg-sand/50"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-teal">
              <MapPin className="h-3 w-3" aria-hidden="true" />
              {region}
            </span>
            <span className="text-[10px] font-semibold text-espresso-muted">
              {items.length} {items.length === 1 ? "Piece" : "Pieces"}
            </span>
          </div>
          <p className="mt-2 font-serif text-lg font-semibold text-espresso transition-colors group-hover:text-terracotta">
            {items.map((p) => p.name).join(" · ")}
          </p>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-espresso-muted">
            {items.map((p) => p.subtitle).join(" / ")}
          </p>
        </Link>
      ))}
    </div>
  );
}

export default function OurStoryPage() {
  return (
    <>
      {/* Editorial Hero Banner */}
      <section className="relative overflow-hidden border-b border-gold/25 bg-obsidian text-ivory">
        <div className="relative min-h-[360px] w-full overflow-hidden md:aspect-video md:max-h-[440px]">
          <Image
            src={getAssetUrl("/images/products/mysore-banner.webp")}
            alt="Mysore royal sandalwood and cardamom amber jar candle"
            fill
            preload
            sizes="100vw"
            className="object-cover object-[76%_center] md:object-center"
          />

          <div
            className="pointer-events-none absolute inset-0 bg-linear-to-r from-obsidian/92 via-obsidian/80 to-obsidian/30 md:inset-y-0 md:right-auto md:w-[68%] md:from-obsidian/90 md:via-obsidian/68 md:to-transparent"
            aria-hidden="true"
          />

          <div className="relative z-10 flex min-h-[360px] items-center py-12 md:absolute md:inset-0 md:min-h-0 md:py-0">
            <div className="site-container">
              <div className="max-w-2xl">
                <nav
                  aria-label="Breadcrumb"
                  className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ivory/70"
                >
                  <Link href="/" className="transition-colors hover:text-gold">
                    Home
                  </Link>
                  <ChevronRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                  <span className="text-gold">Our Story</span>
                </nav>

                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                  {BRAND_SUBTITLE}
                </p>

                <h1 className="mt-2 font-serif text-3xl font-semibold leading-tight text-ivory sm:text-4xl lg:text-5xl">
                  {BRAND_TAGLINE}
                </h1>

                <p className="mt-3 text-sm font-medium text-gold-light sm:text-base">
                  {BRAND_POSITIONING}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Atelier Narrative & Mosaic */}
      <section className="bg-ivory py-14 lg:py-18">
        <div className="site-container">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal">
                The Atelier
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight text-espresso sm:text-4xl">
                Indian Botanical Storytelling in Small Batches
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-espresso sm:text-base">
                {BRAND_OVERVIEW}
              </p>
              <p className="mt-4 border-l-2 border-gold pl-4 font-serif text-lg italic leading-relaxed text-espresso-muted">
                {BRAND_CLOSING}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-6">
              {STORY_MOSAIC.map((item) => (
                <div
                  key={item.src}
                  className="relative aspect-square overflow-hidden rounded-sm border border-gold/25 bg-sand"
                >
                  <Image
                    src={getAssetUrl(item.src)}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The Three Brand Pillars */}
      <section className="border-y border-gold/20 bg-sand/55 py-14 lg:py-18">
        <div className="site-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal">
              What Guides Every Pour
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-espresso sm:text-4xl">
              Our Three Brand Pillars
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {BRAND_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="rounded-sm border border-gold/25 bg-ivory p-7"
              >
                <span className="font-serif text-3xl font-semibold text-gold">
                  {ROMAN_NUMERALS[idx] ?? idx + 1}
                </span>
                <h3 className="mt-3 font-serif text-xl font-semibold text-espresso">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-espresso-muted">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ingredient & Craft Transparency */}
      <section className="bg-ivory py-14 lg:py-18">
        <div className="site-container">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal">
              Transparent &amp; Direct
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-espresso sm:text-4xl">
              Ingredient &amp; Craft Transparency
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-sm border border-gold/25 bg-sand/45 p-7">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-obsidian text-gold">
                <Flame className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-espresso">
                Candle Craft &amp; Wax Blends
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-espresso-muted">
                Every candle lists its exact wax blend upfront — whether 100% Soy Wax for smooth botanical pours, Soy-Paraffin blends tuned for richer scent throw and crisp colour layering, or Paraffin-Palm hard blends suited to sculpted relief pillars.
              </p>
              <p className="mt-3 text-xs font-medium text-espresso">
                Jar candles are offered in 180g 1-Wick, 280g 2-Wick, and 420g 3-Wick vessels with 35h to 68h burn times disclosed per product.
              </p>
            </div>

            <div className="rounded-sm border border-gold/25 bg-sand/45 p-7">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-obsidian text-gold">
                <Leaf className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-serif text-2xl font-semibold text-espresso">
                Botanical Soap Craft
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-espresso-muted">
                Our 100g heritage soap bars are made across Goat Milk, Aloe-Shea, and Clear Glycerin bases infused with regional botanicals like neem, sacred tulsi, Kannauj damask rose, Mysore sandalwood, Coorg coffee grounds, and Kashmiri saffron.
              </p>
              <p className="mt-3 text-xs font-medium text-espresso">
                Choose Melt &amp; Pour (24h Standard) or Cold-Process (4–6 week Advance curing) depending on your timeline and event schedule.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Botanical Origins */}
      <section className="border-t border-gold/20 bg-sand/45 py-14 lg:py-16">
        <div className="site-container">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal">
                Indian Botanical Scent Library
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-semibold text-espresso">
                Regional Origins Across India
              </h2>
            </div>
            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-espresso transition-colors hover:text-terracotta"
            >
              <span>Filter All Regions</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <Suspense
            fallback={
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-28 animate-pulse rounded-sm bg-sand"
                  />
                ))}
              </div>
            }
          >
            <RegionalOriginsGrid />
          </Suspense>
        </div>
      </section>

      {/* Unboxed Centered Bottom CTA */}
      <section className="border-t border-gold/25 bg-obsidian py-14 text-ivory lg:py-16">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-4 h-px w-12 bg-gold" aria-hidden="true" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Experience the Craft
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-ivory sm:text-3xl lg:text-4xl">
              Explore Our Regional Scent Library
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-ivory/75">
              Discover small-batch candles and botanical soaps designed for everyday rituals, weddings, and thoughtful gifting.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-sm bg-gold px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian transition-colors hover:bg-gold-light"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/bespoke-gifting"
                className="inline-flex items-center gap-2 rounded-sm border border-gold/45 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-gold transition-colors hover:border-gold hover:bg-gold/10"
              >
                <span>Bespoke Gifting</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
