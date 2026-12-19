import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowRight, ChevronRight, Flame, Leaf, MessageCircle, Package } from "lucide-react";
import { CollectionCatalog } from "@/components/catalog/CollectionCatalog";
import {
  getAllCollections,
  getAllProductsWithVariants,
  getCollectionBySlug,
} from "@/lib/db/queries";
import { getAssetUrl } from "@/lib/media";
import { buildBespokeWhatsAppUrl } from "@/lib/whatsapp";

function getCraftGuideNotes(slug: string): {
  title: string;
  detail: string;
  icon: "flame" | "leaf" | "package";
}[] {
  if (slug === "heritage-botanical-soaps") {
    return [
      {
        title: "100g Artisanal Bars",
        detail: "Carved and layered heritage soap moulds for bath rituals and gifting.",
        icon: "package",
      },
      {
        title: "Production Time",
        detail: "24h M&P (Standard) / 4–6 wk Cold-Process (Advance).",
        icon: "leaf",
      },
      {
        title: "Botanical Bases",
        detail: "Goat Milk, Aloe-Shea & Clear Glycerin bases disclosed per bar.",
        icon: "flame",
      },
    ];
  }

  if (slug === "architectural-sculptural-candles") {
    return [
      {
        title: "Sculpted Botanical Moulds & Pillars",
        detail: "Intricate 3D carved vines, fluted columns, and celebration keepsakes.",
        icon: "flame",
      },
      {
        title: "20+ Units Customisation",
        detail: "Custom tags with organza or boxed favour presentation.",
        icon: "package",
      },
      {
        title: "50+ Units Atelier Runs",
        detail: "Custom two-tone palettes, soap/candle bases, and bespoke scents.",
        icon: "leaf",
      },
    ];
  }

  return [
    {
      title: "180g 1-Wick · 280g 2-Wick · 420g 3-Wick",
      detail: "Three vessel sizes curated for bedside tables, lounges, and gifting.",
      icon: "package",
    },
    {
      title: "35h to 68h Clean Burn Times",
      detail: "Long-lasting throws tailored by wax formulation and wick count.",
      icon: "flame",
    },
    {
      title: "100% Soy & Soy-Paraffin Blends Disclosed",
      detail: "Exact wax blend listed transparently on every product specification.",
      icon: "leaf",
    },
  ];
}

function CraftIcon({ type }: { type: "flame" | "leaf" | "package" }) {
  if (type === "leaf") {
    return <Leaf className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />;
  }
  if (type === "package") {
    return <Package className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />;
  }
  return <Flame className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" aria-hidden="true" />;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getCollectionBySlug(slug);

  if (!collection) {
    return { title: "Collection Not Found" };
  }

  return {
    title: collection.name,
    description: collection.description,
    openGraph: {
      title: collection.name,
      description: collection.description,
      images: [getAssetUrl(collection.heroImage)],
    },
  };
}

async function CollectionContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await connection();
  const { slug } = await params;
  const [collection, allCollections, allProducts] = await Promise.all([
    getCollectionBySlug(slug),
    getAllCollections(),
    getAllProductsWithVariants(),
  ]);

  if (!collection) {
    notFound();
  }

  const collectionProducts = allProducts.filter(
    (p) => p.collectionId === collection.id
  );
  const otherCollections = allCollections.filter((c) => c.id !== collection.id);
  const craftNotes = getCraftGuideNotes(collection.slug);

  return (
    <>
      {/* Editorial Collection Hero Banner */}
      <section className="relative overflow-hidden border-b border-gold/25 bg-obsidian text-ivory">
        <div className="relative min-h-[340px] w-full overflow-hidden md:aspect-video md:max-h-[420px] lg:max-h-[460px]">
          <Image
            src={getAssetUrl(collection.heroImage)}
            alt={collection.name}
            fill
            preload
            sizes="100vw"
            className="object-cover object-[76%_center] md:object-center"
          />

          <div
            className="pointer-events-none absolute inset-0 bg-linear-to-r from-obsidian/92 via-obsidian/78 to-obsidian/30 md:inset-y-0 md:right-auto md:w-[68%] md:from-obsidian/90 md:via-obsidian/65 md:to-transparent"
            aria-hidden="true"
          />

          <div className="relative z-10 flex min-h-[340px] items-center py-12 md:absolute md:inset-0 md:min-h-0 md:py-0">
            <div className="site-container">
              <div className="max-w-2xl">
                <nav
                  aria-label="Breadcrumb"
                  className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-ivory/70"
                >
                  <Link href="/" className="transition-colors hover:text-gold">
                    Home
                  </Link>
                  <ChevronRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                  <Link href="/shop" className="transition-colors hover:text-gold">
                    Shop
                  </Link>
                  <ChevronRight className="h-3 w-3 opacity-60" aria-hidden="true" />
                  <span className="text-gold">{collection.name}</span>
                </nav>

                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                  Atelier Collection · {collectionProducts.length}{" "}
                  {collectionProducts.length === 1 ? "Creation" : "Creations"}
                </p>

                <h1 className="mt-2 font-serif text-3xl font-semibold leading-tight text-ivory sm:text-4xl lg:text-5xl">
                  {collection.name}
                </h1>

                <p className="mt-3 text-sm font-medium text-gold-light sm:text-base">
                  {collection.tagline}
                </p>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-ivory/80">
                  {collection.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Collection Craft Guide Strip */}
      <section className="border-b border-gold/20 bg-sand/60 py-6">
        <div className="site-container">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {craftNotes.map((note) => (
              <div key={note.title} className="flex items-start gap-3">
                <CraftIcon type={note.icon} />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-espresso">
                    {note.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-espresso-muted">
                    {note.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Collection Product Grid */}
      <section className="bg-ivory py-12 lg:py-16">
        <div className="site-container">
          <CollectionCatalog
            products={collectionProducts}
            collectionName={collection.name}
          />
        </div>
      </section>

      {/* Explore Other Collections */}
      <section className="border-t border-gold/25 bg-sand/40 py-14">
        <div className="site-container">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal">
                Continue Exploring
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-espresso sm:text-3xl">
                Other Atelier Collections
              </h2>
            </div>
            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-espresso transition-colors hover:text-terracotta"
            >
              <span>View All Creations</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {otherCollections.map((col) => {
              const count = allProducts.filter((p) => p.collectionId === col.id).length;
              return (
                <Link
                  key={col.id}
                  href={`/collections/${col.slug}`}
                  className="group relative aspect-[16/10] overflow-hidden rounded-sm border border-gold/25 bg-obsidian"
                >
                  <Image
                    src={getAssetUrl(col.heroImage)}
                    alt={col.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-right transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-linear-to-t from-obsidian/92 via-obsidian/45 to-obsidian/10"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-gold">
                      {count} {count === 1 ? "Creation" : "Creations"}
                    </p>
                    <p className="mt-1 font-serif text-lg font-semibold leading-snug text-ivory">
                      {col.name}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bespoke & WhatsApp Concierge Callout */}
      <section className="border-t border-gold/25 bg-obsidian py-14 text-ivory lg:py-16">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-4 h-px w-12 bg-gold" aria-hidden="true" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Bespoke &amp; Bulk Enquiries
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-ivory sm:text-3xl lg:text-4xl">
              Curate {collection.name} for Your Event
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-ivory/75">
              Enjoy transparent all-in quotes, personal fragrance consultation, and 10 to 14 day nationwide dispatch for weddings, celebrations, and corporate gifting.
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
                href={buildBespokeWhatsAppUrl(collection.name)}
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

function CollectionFallback() {
  return (
    <section className="bg-ivory py-12 lg:py-16">
      <div className="site-container">
        <div className="h-72 w-full animate-pulse rounded-sm bg-sand" />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="aspect-square animate-pulse rounded-sm bg-sand" />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<CollectionFallback />}>
      <CollectionContent params={params} />
    </Suspense>
  );
}
