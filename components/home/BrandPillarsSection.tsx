import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Flame, Leaf } from "lucide-react";
import {
  BRAND_OVERVIEW,
  BRAND_PILLARS,
  BRAND_POSITIONING,
} from "@/lib/brand";
import { getAssetUrl } from "@/lib/media";

const ROMAN_NUMERALS = ["I", "II", "III"] as const;

export function BrandPillarsSection() {
  return (
    <section className="border-y border-gold/20 bg-sand/60 py-16 lg:py-22">
      <div className="site-container">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Column + Collage */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal">
              Our Atelier Philosophy
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight text-espresso sm:text-4xl">
              {BRAND_POSITIONING}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-espresso-muted sm:text-base">
              {BRAND_OVERVIEW}
            </p>

            <div className="mt-7 grid grid-cols-2 gap-4">
              <div className="relative aspect-square overflow-hidden rounded-sm border border-gold/25 bg-sand">
                <Image
                  src={getAssetUrl("/images/products/rishikesh-card.webp")}
                  alt="Rishikesh carved botanical soap"
                  fill
                  sizes="(max-width: 1024px) 50vw, 22vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-sm border border-gold/25 bg-sand">
                <Image
                  src={getAssetUrl("/images/products/udaipur-card.webp")}
                  alt="Udaipur 100% soy wax clear jar candle"
                  fill
                  sizes="(max-width: 1024px) 50vw, 22vw"
                  className="object-cover"
                />
              </div>
            </div>

            <Link
              href="/our-story"
              className="group mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-espresso transition-colors hover:text-terracotta"
            >
              <span>Read Our Story</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Right Brand Pillars + Craft Transparency */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-gold/30 rounded-sm border border-gold/25 bg-ivory/80">
              {BRAND_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="flex flex-col gap-3 p-6 sm:flex-row sm:items-start sm:gap-6 sm:p-8"
                >
                  <span className="font-serif text-3xl font-semibold leading-none text-gold sm:w-12 sm:shrink-0">
                    {ROMAN_NUMERALS[idx] ?? idx + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-espresso sm:text-2xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-espresso-muted">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Craft & Wax Transparency Strip */}
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3.5 rounded-sm border border-gold/25 bg-ivory/75 p-4">
                <Flame
                  className="mt-0.5 h-5 w-5 shrink-0 text-terracotta"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-espresso">
                    Transparent Wax Blends
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-espresso-muted">
                    100% Soy Wax and Soy-Paraffin blends disclosed on every product specification.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-sm border border-gold/25 bg-ivory/75 p-4">
                <Leaf
                  className="mt-0.5 h-5 w-5 shrink-0 text-teal"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-espresso">
                    Botanical Soap Craft
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-espresso-muted">
                    24h Melt &amp; Pour (Standard) or 4–6 week cured Cold-Process (Advance).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
