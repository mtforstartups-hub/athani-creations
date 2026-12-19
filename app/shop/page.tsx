import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowRight, ChevronRight, MessageCircle } from "lucide-react";
import { ShopCatalog } from "@/components/catalog/ShopCatalog";
import { BRAND_DESCRIPTOR } from "@/lib/brand";
import {
  getAllCollections,
  getAllProductsWithVariants,
} from "@/lib/db/queries";
import { buildBespokeWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Shop All Creations",
  description: BRAND_DESCRIPTOR,
};

async function ShopContent() {
  await connection();
  const [collections, products] = await Promise.all([
    getAllCollections(),
    getAllProductsWithVariants(),
  ]);

  return (
    <>
      {/* Quick Collections Anchor Strip */}
      <section
        id="collections"
        className="scroll-mt-24 border-b border-gold/20 bg-ivory py-6"
        aria-label="Browse by collection"
      >
        <div className="site-container">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {collections.map((collection) => {
              const count = products.filter(
                (p) => p.collectionId === collection.id
              ).length;
              return (
                <Link
                  key={collection.id}
                  href={`/collections/${collection.slug}`}
                  className="group flex items-center justify-between gap-3 rounded-sm border border-gold/25 bg-sand/35 px-4 py-3 transition-all hover:border-gold hover:bg-obsidian hover:text-ivory"
                >
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-teal transition-colors group-hover:text-gold">
                      {count} {count === 1 ? "Creation" : "Creations"}
                    </p>
                    <p className="mt-0.5 truncate font-serif text-sm font-semibold text-espresso transition-colors group-hover:text-ivory">
                      {collection.name}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 text-espresso-muted transition-all group-hover:translate-x-0.5 group-hover:text-gold"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Filterable Catalogue */}
      <section className="bg-ivory py-12 lg:py-16">
        <div className="site-container">
          <Suspense
            fallback={
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="aspect-square animate-pulse rounded-sm bg-sand"
                  />
                ))}
              </div>
            }
          >
            <ShopCatalog collections={collections} products={products} />
          </Suspense>
        </div>
      </section>
    </>
  );
}

function ShopContentFallback() {
  return (
    <section className="bg-ivory py-12 lg:py-16">
      <div className="site-container">
        <div className="h-10 w-72 animate-pulse rounded-sm bg-sand" />
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="aspect-square animate-pulse rounded-sm bg-sand"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ShopPage() {
  return (
    <>
      {/* Editorial Header Band */}
      <section className="border-b border-gold/20 bg-sand/50 py-10 lg:py-14">
        <div className="site-container">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-espresso-muted"
          >
            <Link href="/" className="transition-colors hover:text-espresso">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 opacity-60" aria-hidden="true" />
            <span className="text-espresso">Shop</span>
          </nav>

          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-teal">
            The Athani Catalogue
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-espresso sm:text-4xl lg:text-5xl">
            Small-Batch Creations
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-espresso-muted sm:text-base">
            {BRAND_DESCRIPTOR}
          </p>
        </div>
      </section>

      <Suspense fallback={<ShopContentFallback />}>
        <ShopContent />
      </Suspense>

      {/* Bottom Bespoke Strip */}
      <section className="border-t border-gold/25 bg-obsidian py-14 text-ivory lg:py-16">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-4 h-px w-12 bg-gold" aria-hidden="true" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Modular Bespoke Gifting
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-ivory sm:text-3xl lg:text-4xl">
              20+ &amp; 50+ Units · Custom Tags, Palettes &amp; Scents
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-ivory/75">
              Planning wedding favours, haldi and mehendi keepsakes, festive hampers, or corporate gifting? Request transparent all-in quotes directly from our concierge.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/bespoke-gifting"
                className="inline-flex items-center gap-2 rounded-sm bg-gold px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian transition-colors hover:bg-gold-light"
              >
                <span>Plan Bespoke Gifting</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={buildBespokeWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-gold/45 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-gold transition-colors hover:border-gold hover:bg-gold/10"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Consult on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
