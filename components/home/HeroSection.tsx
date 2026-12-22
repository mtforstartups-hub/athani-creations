"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { getAssetUrl } from "@/lib/media";

const HERO_SLIDES = [
  {
    category: "Jar Candles",
    name: "Kannauj",
    subtitle: "Damask Rose & Vetiver",
    image: "/images/products/kannauj-banner.webp",
    slug: "kannauj",
  },
  {
    category: "Botanical Soaps",
    name: "Rishikesh",
    subtitle: "Carved Tree of Life Herbal Soap",
    image: "/images/products/rishikesh-banner.webp",
    slug: "rishikesh",
  },
  {
    category: "Sculptural Candles",
    name: "Brij",
    subtitle: "Carved Floral Vine Pillar",
    image: "/images/products/brij-banner.webp",
    slug: "brij",
  },
] as const;

const AUTOPLAY_INTERVAL_MS = 4500;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex]);

  const goToPrevious = () => {
    setActiveIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length,
    );
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      className="relative overflow-hidden border-b border-gold/25 bg-obsidian text-ivory"
      aria-label="Featured collections carousel"
    >
      {/* Full-Width 16:9 Banner Stage (Taller Overlaid Frame on Mobile) */}
      <div className="relative min-h-125 w-full overflow-hidden bg-obsidian sm:min-h-135 md:min-h-0 md:aspect-video md:max-h-135 lg:max-h-150 xl:max-h-210">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.slug}
            aria-hidden={idx !== activeIndex}
            className={`absolute inset-0 transition-opacity duration-700 ${
              idx === activeIndex
                ? "opacity-100"
                : "pointer-events-none opacity-0"
            }`}
          >
            <Image
              src={getAssetUrl(slide.image)}
              alt={`${slide.name} — ${slide.subtitle}`}
              fill
              preload={idx === 0}
              sizes="100vw"
              className="object-cover object-[76%_center] md:object-center"
            />
          </div>
        ))}

        {/* Directional Gradient Scrim */}
        <div
          className="pointer-events-none absolute inset-0 bg-linear-to-b from-obsidian/65 via-obsidian/70 to-obsidian/85 md:inset-y-0 md:right-auto md:w-[60%] md:bg-linear-to-r md:from-obsidian/85 md:via-obsidian/55 md:to-transparent"
          aria-hidden="true"
        />

        {/* Overlay Copy */}
        <div className="relative z-10 flex min-h-125 items-center pt-12 pb-20 sm:min-h-135 md:absolute md:inset-0 md:min-h-0 md:py-0">
          <div className="site-container px-5 sm:px-8 md:pl-12 lg:pl-14">
            <div className="mx-auto max-w-md text-center md:mx-0 md:max-w-xl md:text-left lg:max-w-2xl">
              <div className="flex items-center justify-center gap-3 md:justify-start">
                <span
                  className="h-px w-6 bg-gold md:w-8 lg:w-10"
                  aria-hidden="true"
                />
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold md:tracking-[0.22em] lg:text-[11px]">
                  CRAFTED WITH CARE. CREATED FOR YOU.
                </p>
                <span
                  className="h-px w-6 bg-gold md:hidden"
                  aria-hidden="true"
                />
              </div>

              <h1 className="mt-3.5 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-ivory sm:text-5xl md:mt-4 md:text-4xl lg:mt-5 lg:text-8xl">
                Luxury within reach.
              </h1>

              <p className="mt-3.5 text-xs font-medium leading-relaxed tracking-[0.04em] text-gold-light sm:text-sm md:mt-4 md:tracking-normal lg:mt-5 lg:text-lg">
                CONTEMPORARY INDIAN. THOUGHTFULLY PERSONAL.
              </p>

              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ivory/80 md:mx-0 md:line-clamp-2 lg:mt-4 lg:line-clamp-none lg:text-base">
                Thoughtfully crafted products and trusted services, bringing a
                more personal expression of luxury to everyday life,
                celebrations and business.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start md:gap-3.5 lg:mt-8 lg:gap-4">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 rounded-sm bg-gold px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-obsidian transition-colors hover:bg-gold-light md:gap-2.5 md:px-5 md:py-3 md:text-xs lg:px-6 lg:py-3.5"
                >
                  <span>Explore Collection</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 md:h-4 md:w-4"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="/bespoke-gifting"
                  className="inline-flex items-center gap-2 rounded-sm border border-gold/55 bg-obsidian/45 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory backdrop-blur-xs transition-colors hover:border-gold hover:text-gold md:gap-2.5 md:px-5 md:py-3 md:text-xs lg:px-6 lg:py-3.5"
                >
                  <span>Bespoke Gifting</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile-Only Bottom Carousel Controls */}
        <div className="absolute inset-x-0 bottom-4 z-20 flex items-center justify-center gap-4 md:hidden">
          <button
            type="button"
            onClick={goToPrevious}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-gold/45 bg-obsidian/65 text-ivory backdrop-blur-xs transition-colors hover:border-gold hover:bg-obsidian/85 hover:text-gold"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Featured collection slides"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Slide ${idx + 1}: ${slide.category}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-6 bg-gold"
                      : "w-2 bg-ivory/50 hover:bg-ivory/85"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={goToNext}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-gold/45 bg-obsidian/65 text-ivory backdrop-blur-xs transition-colors hover:border-gold hover:bg-obsidian/85 hover:text-gold"
            aria-label="Next slide"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Left Side Carousel Button (Desktop) */}
        <button
          type="button"
          onClick={goToPrevious}
          className="absolute left-2 top-1/2 z-20 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-obsidian/55 text-ivory backdrop-blur-xs transition-colors hover:border-gold hover:bg-obsidian/85 hover:text-gold sm:left-4 sm:h-9 sm:w-9 md:left-5 md:inline-flex md:h-11 md:w-11"
          aria-label="Previous slide"
        >
          <ChevronLeft
            className="h-3.5 w-3.5 sm:h-4 sm:w-4 md:h-5 md:w-5"
            aria-hidden="true"
          />
        </button>

        {/* Right Side Carousel Button (Desktop) */}
        <button
          type="button"
          onClick={goToNext}
          className="absolute right-2 top-1/2 z-20 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-obsidian/55 text-ivory backdrop-blur-xs transition-colors hover:border-gold hover:bg-obsidian/85 hover:text-gold sm:right-4 sm:h-9 sm:w-9 md:right-5 md:inline-flex md:h-11 md:w-11"
          aria-label="Next slide"
        >
          <ChevronRight
            className="h-3.5 w-3.5 sm:h-4 sm:w-4 md:h-5 md:w-5"
            aria-hidden="true"
          />
        </button>

        {/* Bottom-Right Dotted Switcher (Desktop) */}
        <div
          className="absolute bottom-2.5 right-3 z-20 hidden items-center gap-2 sm:bottom-4 sm:right-5 sm:gap-2.5 md:bottom-6 md:right-7 md:flex"
          role="tablist"
          aria-label="Featured collection slides"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Slide ${idx + 1}: ${slide.category}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  isActive ? "w-7 bg-gold" : "w-2 bg-ivory/50 hover:bg-ivory/85"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
