import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import type { ProductWithVariants } from "@/lib/db/queries";
import { getAssetUrl } from "@/lib/media";

const OCCASIONS = [
  {
    name: "Wedding Favours",
    cue: "20+ custom tags & keepsake favours",
    fallbackSlug: "kannauj",
  },
  {
    name: "Haldi & Mehendi",
    cue: "Pastel & festive sculptural bars",
    fallbackSlug: "udaipur-dawn",
  },
  {
    name: "Festive & Diwali",
    cue: "Layered saffron, marigold & oudh",
    fallbackSlug: "banaras-festive",
  },
  {
    name: "Housewarming",
    cue: "Warm apothecary & pillar gifts",
    fallbackSlug: "hampi",
  },
  {
    name: "Corporate Gifting",
    cue: "Transparent all-in quotes · 50+ tiers",
    fallbackSlug: "mysore",
  },
  {
    name: "Daily Ritual",
    cue: "Botanical bath bars & crisp jars",
    fallbackSlug: "rishikesh",
  },
] as const;

interface OccasionRegionSectionProps {
  products: ProductWithVariants[];
}

export function OccasionRegionSection({ products }: OccasionRegionSectionProps) {
  const bySlug = new Map(products.map((p) => [p.slug, p]));

  const regionCounts = new Map<string, number>();
  for (const product of products) {
    regionCounts.set(product.region, (regionCounts.get(product.region) ?? 0) + 1);
  }
  const sortedRegions = [...regionCounts.entries()].sort((a, b) => {
    if (b[1] !== a[1]) return b[1] - a[1];
    return a[0].localeCompare(b[0]);
  });

  return (
    <section className="bg-ivory py-16 lg:py-22">
      <div className="site-container">
        {/* Part A — Shop by Occasion */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal">
              Curated for Every Ritual
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-espresso sm:text-4xl">
              Shop by Occasion
            </h2>
          </div>
          <Link
            href="/bespoke-gifting"
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-espresso transition-colors hover:text-terracotta"
          >
            <span>Explore Modular Gifting</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {OCCASIONS.map((occasion) => {
            const matching = products.filter((p) =>
              p.occasions.includes(occasion.name)
            );
            const representative =
              bySlug.get(occasion.fallbackSlug) ?? matching[0];

            return (
              <Link
                key={occasion.name}
                href={`/shop?occasion=${encodeURIComponent(occasion.name)}`}
                className="group flex flex-col overflow-hidden rounded-sm border border-gold/20 bg-sand/35 transition-all duration-300 hover:border-gold/65 hover:bg-sand/70"
              >
                {representative && (
                  <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                    <Image
                      src={getAssetUrl(representative.cardImage)}
                      alt={occasion.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 17vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-teal">
                    {matching.length} {matching.length === 1 ? "Piece" : "Pieces"}
                  </p>
                  <h3 className="mt-1 font-serif text-lg font-semibold text-espresso group-hover:text-terracotta transition-colors">
                    {occasion.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-espresso-muted">
                    {occasion.cue}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Part B — Regional Origins */}
        <div className="mt-14 border-t border-gold/25 pt-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-md">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal">
                Regional Origins
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-espresso sm:text-3xl">
                Scent Stories Across India
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-espresso-muted">
                Every fragrance and botanical bar connects to the geography, ingredients, and scent traditions of its region.
              </p>
            </div>

            <div className="flex max-w-4xl flex-wrap gap-2.5">
              {sortedRegions.map(([region, count]) => (
                <Link
                  key={region}
                  href={`/shop?region=${encodeURIComponent(region)}`}
                  className="group inline-flex items-center gap-2 rounded-sm border border-gold/25 bg-sand/45 px-3.5 py-2 text-xs font-medium text-espresso transition-colors hover:border-gold hover:bg-obsidian hover:text-gold"
                >
                  <MapPin
                    className="h-3 w-3 text-teal transition-colors group-hover:text-gold"
                    aria-hidden="true"
                  />
                  <span>{region}</span>
                  <span className="text-[10px] font-semibold text-espresso-muted group-hover:text-gold/75">
                    {count}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
