"use client";

import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Gift,
  Globe,
  Layers,
  MessageCircle,
  Sliders,
  Sparkles,
} from "lucide-react";

const WHY_ATHANI_ITEMS = [
  {
    title: "Thoughtfully crafted",
    description: "Products made with attention, not volume.",
    icon: Sparkles,
  },
  {
    title: "Premium presentation",
    description: "Every order is designed to feel like a gift.",
    icon: Gift,
  },
  {
    title: "Personalised experiences",
    description: "Custom candles, gifting and services shaped around you.",
    icon: Sliders,
  },
  {
    title: "One-stop solutions",
    description: "Products, gifting, events and manpower under one brand.",
    icon: Layers,
  },
  {
    title: "Customer-first service",
    description: "A real person to talk to at every step.",
    icon: MessageCircle,
  },
  {
    title: "Contemporary Indian identity",
    description: "Rooted in India, designed for a global eye.",
    icon: Globe,
  },
] as const;

const AUTOPLAY_INTERVAL_MS = 4000;

export function WhyAthaniCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = WHY_ATHANI_ITEMS.length;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex, total]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const visibleIndices = [
    activeIndex,
    (activeIndex + 1) % total,
    (activeIndex + 2) % total,
  ];

  return (
    <section className="bg-ivory py-16 lg:py-22">
      <div className="site-container">
        {/* Centered Header (Proper Casing, Brand Guideline Typography) */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-sans text-sm font-semibold tracking-[0.06em] text-teal sm:text-[15px]">
            The Details Make the Difference
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-espresso sm:text-[36px]">
            Why Athani.
          </h2>
          <div className="mx-auto mt-4 h-px w-12 bg-gold" aria-hidden="true" />
        </div>

        {/* Circular 1:1 Synced Small-Card Carousel */}
        <div className="relative mx-auto mt-10 max-w-5xl px-10 sm:px-14">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous card"
            className="absolute left-0 top-1/2 z-10 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gold/45 bg-ivory text-espresso shadow-xs transition-colors hover:border-obsidian hover:bg-obsidian hover:text-gold sm:h-10 sm:w-10"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next card"
            className="absolute right-0 top-1/2 z-10 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gold/45 bg-ivory text-espresso shadow-xs transition-colors hover:border-obsidian hover:bg-obsidian hover:text-gold sm:h-10 sm:w-10"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleIndices.map((itemIndex, slot) => {
              const item = WHY_ATHANI_ITEMS[itemIndex];
              const Icon = item.icon;
              const isLead = slot === 0;
              const visibilityClass =
                slot === 1
                  ? "hidden sm:flex"
                  : slot === 2
                    ? "hidden lg:flex"
                    : "flex";

              return (
                <article
                  key={`${slot}-${item.title}`}
                  className={`${visibilityClass} flex-col items-center rounded-sm border px-6 py-7 text-center transition-all duration-300 ${
                    isLead
                      ? "border-gold bg-sand/60"
                      : "border-gold/25 bg-sand/35 hover:border-gold/60"
                  }`}
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/35 bg-obsidian text-gold">
                    <Icon className="h-4 w-4 stroke-[1.7]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-espresso">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 font-sans text-sm font-normal leading-relaxed text-espresso-muted">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>

          {/* 6 Dots — Exact 1:1 Sync With All 6 Cards */}
          <div
            className="mt-7 flex items-center justify-center gap-2.5"
            aria-label="Carousel slide indicators"
          >
            {WHY_ATHANI_ITEMS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show ${item.title}`}
                  aria-pressed={isActive}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-7 bg-gold"
                      : "w-2 bg-espresso/25 hover:bg-espresso/50"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
