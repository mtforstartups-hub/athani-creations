import { Suspense } from "react";
import { connection } from "next/server";
import { AtelierTrustStrip } from "@/components/home/AtelierTrustStrip";
import { BespokeGiftingBand } from "@/components/home/BespokeGiftingBand";
import { BrandPillarsSection } from "@/components/home/BrandPillarsSection";
import { CollectionsShowcase } from "@/components/home/CollectionsShowcase";
import { ConciergeSection } from "@/components/home/ConciergeSection";
import { HeroSection } from "@/components/home/HeroSection";
import { OccasionRegionSection } from "@/components/home/OccasionRegionSection";
import { ScentLibrarySection } from "@/components/home/ScentLibrarySection";
import {
  getAllCollections,
  getAllProductsWithVariants,
} from "@/lib/db/queries";

async function DynamicCatalogSections() {
  await connection();
  const [collections, products] = await Promise.all([
    getAllCollections(),
    getAllProductsWithVariants(),
  ]);

  const countsByCollectionId: Record<number, number> = {};
  for (const product of products) {
    countsByCollectionId[product.collectionId] =
      (countsByCollectionId[product.collectionId] ?? 0) + 1;
  }

  return (
    <>
      <CollectionsShowcase
        collections={collections}
        countsByCollectionId={countsByCollectionId}
      />
      <ScentLibrarySection products={products} />
      <OccasionRegionSection products={products} />
    </>
  );
}

function CatalogSectionsFallback() {
  return (
    <section className="bg-ivory py-16 lg:py-22">
      <div className="site-container">
        <div className="h-8 w-64 animate-pulse rounded-sm bg-sand" />
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="aspect-square animate-pulse rounded-sm bg-sand" />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AtelierTrustStrip />

      <Suspense fallback={<CatalogSectionsFallback />}>
        <DynamicCatalogSections />
      </Suspense>

      <BrandPillarsSection />
      <BespokeGiftingBand />
      <ConciergeSection />
    </>
  );
}
