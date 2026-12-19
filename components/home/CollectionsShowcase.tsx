import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CollectionRecord } from "@/lib/db/queries";
import { getAssetUrl } from "@/lib/media";

interface CollectionsShowcaseProps {
  collections: CollectionRecord[];
  countsByCollectionId: Record<number, number>;
}

export function CollectionsShowcase({
  collections,
  countsByCollectionId,
}: CollectionsShowcaseProps) {
  const totalProducts = Object.values(countsByCollectionId).reduce(
    (sum, count) => sum + count,
    0
  );

  // Place flagship collections in the top 2 wide slots, remaining 3 in the bottom row
  const ordered = [...collections].sort((a, b) => a.sortOrder - b.sortOrder);
  const flagshipSlugs = new Set([
    "heritage-botanical-soaps",
    "amber-apothecary-jars",
  ]);
  const topRow = ordered.filter((c) => flagshipSlugs.has(c.slug));
  const bottomRow = ordered.filter((c) => !flagshipSlugs.has(c.slug));
  const bentoCollections = [...topRow, ...bottomRow];

  return (
    <section id="collections" className="bg-ivory py-16 lg:py-22">
      <div className="site-container">
        <div className="flex flex-col gap-4 border-b border-gold/25 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal">
              The Atelier Collections
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-espresso sm:text-4xl">
              Five Expressions of Indian Craft
            </h2>
          </div>

          <Link
            href="/shop"
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-espresso transition-colors hover:text-terracotta"
          >
            <span>View All {totalProducts} Creations</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {bentoCollections.map((collection, idx) => {
            const isWide = idx < 2;
            const count = countsByCollectionId[collection.id] ?? 0;

            return (
              <Link
                key={collection.id}
                href={`/collections/${collection.slug}`}
                className={`group relative overflow-hidden rounded-sm border border-gold/20 bg-obsidian ${
                  isWide
                    ? "aspect-[16/10] lg:col-span-6"
                    : "aspect-[4/3] lg:col-span-4"
                }`}
              >
                <Image
                  src={getAssetUrl(collection.heroImage)}
                  alt={collection.name}
                  fill
                  sizes={
                    isWide
                      ? "(max-width: 1024px) 100vw, 50vw"
                      : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  }
                  className="object-cover object-right transition-transform duration-700 group-hover:scale-105"
                />

                <div
                  className="absolute inset-0 bg-gradient-to-t from-obsidian/92 via-obsidian/45 to-obsidian/10 transition-opacity duration-500 group-hover:from-obsidian/95"
                  aria-hidden="true"
                />

                <span className="absolute left-5 top-5 rounded-sm border border-gold/35 bg-obsidian/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-gold backdrop-blur-xs">
                  {count} {count === 1 ? "Creation" : "Creations"}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                  <h3 className="font-serif text-2xl font-semibold text-ivory sm:text-[26px]">
                    {collection.name}
                  </h3>
                  <p className="mt-1.5 max-w-md text-xs leading-relaxed text-ivory/80 sm:text-sm">
                    {collection.tagline}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold transition-colors group-hover:text-gold-light">
                    <span>Explore Collection</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
