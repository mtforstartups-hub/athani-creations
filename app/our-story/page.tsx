import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Flame, Leaf, Truck } from "lucide-react";
import { ParallaxBand } from "@/components/story/ParallaxBand";
import { WhyAthaniCarousel } from "@/components/story/WhyAthaniCarousel";
import {
  BRAND_OVERVIEW,
  BRAND_PILLARS,
  BRAND_POSITIONING,
  BRAND_SUBTITLE,
  BRAND_TAGLINE,
} from "@/lib/brand";
import { getAssetUrl } from "@/lib/media";

export const metadata: Metadata = {
  title: "Our Story & Heritage Craft",
  description: BRAND_OVERVIEW,
};

const PILLAR_ICONS = [Flame, Leaf, Truck] as const;

const STORY_MOSAIC = [
  { src: "/images/products/kannauj-card.webp", alt: "Kannauj damask rose candle" },
  { src: "/images/products/rishikesh-card.webp", alt: "Rishikesh carved botanical soap" },
  { src: "/images/products/brij-card.webp", alt: "Brij carved floral vine pillar" },
  { src: "/images/products/jaipur-sunset-card.webp", alt: "Jaipur Sunset layered jar candle" },
] as const;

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

      {/* The Belief Behind Athani (Founder Section) */}
      <section className="bg-ivory py-14 lg:py-20">
        <div className="site-container">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal">
                THE BELIEF BEHIND ATHANI
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight text-espresso sm:text-4xl">
                World-class doesn’t have to feel distant.
              </h2>

              <blockquote className="mt-6 rounded-sm border-l-2 border-gold bg-sand/50 px-5 py-4">
                <p className="font-serif text-xl italic leading-relaxed text-espresso sm:text-2xl">
                  “Everyone deserves luxury and world-class services.”
                </p>
                <footer className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-terracotta">
                  Smt. Beena Sharma, Founder
                </footer>
              </blockquote>

              <p className="mt-5 text-sm leading-relaxed text-espresso sm:text-base">
                ATHANI was started on a simple belief: premium experiences should feel approachable and personal, not reserved for a few. Every product and service is shaped by that idea.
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

      {/* Mini Parallax Editorial Band — Rooted in Craft */}
      <ParallaxBand
        imageSrc="/images/products/awadh-banner.webp"
        imageAlt="Awadh saffron and oudh amber candle"
      >
        <div className="site-container py-20 lg:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-4 h-px w-12 bg-gold" aria-hidden="true" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              What Guides Every Pour
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ivory sm:text-4xl lg:text-[42px]">
              Rooted in Craft
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 divide-y divide-gold/30 border-y border-gold/30 md:grid-cols-3 md:divide-x md:divide-y-0">
            {BRAND_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx] ?? Flame;
              return (
                <div
                  key={pillar.title}
                  className="flex flex-col items-start py-8 md:px-8 md:py-10 lg:px-10"
                >
                  <Icon
                    className="h-6 w-6 stroke-[1.6] text-gold"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-serif text-xl font-semibold text-ivory sm:text-2xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/80">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </ParallaxBand>

      {/* Centered Small-Card Carousel — Why Athani. */}
      <WhyAthaniCarousel />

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
