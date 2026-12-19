import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ArrowRight, ChevronRight, MessageCircle } from "lucide-react";
import { ProductCard } from "@/components/catalog/ProductCard";
import { ProductDetailsSection } from "@/components/product/ProductDetailsSection";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductPurchasePanel } from "@/components/product/ProductPurchasePanel";
import {
  getAllProductsWithVariants,
  getProductBySlug,
  type ProductWithVariants,
} from "@/lib/db/queries";
import { getAssetUrl } from "@/lib/media";
import { buildProductWhatsAppUrl } from "@/lib/whatsapp";

function pickRelatedProducts(
  current: ProductWithVariants,
  allProducts: ProductWithVariants[]
): ProductWithVariants[] {
  const others = allProducts.filter((p) => p.id !== current.id);
  const sameCollection = others.filter(
    (p) => p.collectionId === current.collectionId
  );
  const sameScent = others.filter(
    (p) =>
      p.collectionId !== current.collectionId &&
      p.scentFamily === current.scentFamily
  );
  const remaining = others.filter(
    (p) =>
      p.collectionId !== current.collectionId &&
      p.scentFamily !== current.scentFamily
  );

  return [...sameCollection, ...sameScent, ...remaining].slice(0, 4);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return { title: "Creation Not Found" };
  }

  return {
    title: `${product.name} — ${product.subtitle}`,
    description: product.description,
    openGraph: {
      title: `${product.name} — ${product.subtitle}`,
      description: product.description,
      images: [getAssetUrl(product.bannerImage)],
    },
  };
}

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await connection();
  const { slug } = await params;
  const [product, allProducts] = await Promise.all([
    getProductBySlug(slug),
    getAllProductsWithVariants(),
  ]);

  if (!product) {
    notFound();
  }

  const relatedProducts = pickRelatedProducts(product, allProducts);
  const bespokeWhatsappUrl = buildProductWhatsAppUrl({
    name: product.name,
    subtitle: product.subtitle,
    slug: product.slug,
  });

  return (
    <>
      {/* Breadcrumb Strip */}
      <div className="border-b border-gold/20 bg-sand/40 py-3.5">
        <div className="site-container">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-espresso-muted"
          >
            <Link href="/" className="transition-colors hover:text-espresso">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 opacity-60" aria-hidden="true" />
            <Link href="/shop" className="transition-colors hover:text-espresso">
              Shop
            </Link>
            <ChevronRight className="h-3 w-3 opacity-60" aria-hidden="true" />
            <Link
              href={`/collections/${product.collectionSlug}`}
              className="transition-colors hover:text-espresso"
            >
              {product.collectionName}
            </Link>
            <ChevronRight className="h-3 w-3 opacity-60" aria-hidden="true" />
            <span className="text-espresso">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Main Product Showcase */}
      <section className="bg-ivory py-10 lg:py-14">
        <div className="site-container">
          <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:gap-14 xl:grid-cols-[minmax(0,1fr)_minmax(0,540px)]">
            <div className="lg:sticky lg:top-28">
              <ProductGallery
                name={product.name}
                subtitle={product.subtitle}
                cardImage={product.cardImage}
                altImage={product.altImage}
                bannerImage={product.bannerImage}
                region={product.region}
                priceOnEnquiry={product.priceOnEnquiry}
              />
            </div>

            <div>
              <ProductPurchasePanel product={product} />
            </div>
          </div>
        </div>
      </section>

      {/* Verbatim Specifications & Care Accordions */}
      <ProductDetailsSection product={product} />

      {/* Related Creations */}
      {relatedProducts.length > 0 && (
        <section className="bg-ivory py-14 lg:py-16">
          <div className="site-container">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal">
                  Complementary Creations
                </p>
                <h2 className="mt-1.5 font-serif text-2xl font-semibold text-espresso sm:text-3xl">
                  You May Also Appreciate
                </h2>
              </div>

              <Link
                href={`/collections/${product.collectionSlug}`}
                className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-espresso transition-colors hover:text-terracotta"
              >
                <span>View {product.collectionName}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((related) => (
                <ProductCard
                  key={related.id}
                  product={related}
                  showBulkHint={false}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Unboxed Centered Bottom CTA */}
      <section className="border-t border-gold/25 bg-obsidian py-14 text-ivory lg:py-16">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-4 h-px w-12 bg-gold" aria-hidden="true" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Personal Concierge
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-ivory sm:text-3xl lg:text-4xl">
              Looking to Customise {product.name}?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-ivory/75">
              Request custom tags, gift boxes, two-tone palettes, or transparent all-in quotes for weddings, celebrations, and corporate gifting.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={bespokeWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-gold px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian transition-colors hover:bg-gold-light"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Consult on WhatsApp</span>
              </a>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-sm border border-gold/45 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-gold transition-colors hover:border-gold hover:bg-gold/10"
              >
                <span>Browse All Creations</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ProductDetailFallback() {
  return (
    <section className="bg-ivory py-12 lg:py-16">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="aspect-square animate-pulse rounded-sm bg-sand" />
          <div className="space-y-4">
            <div className="h-6 w-40 animate-pulse rounded-sm bg-sand" />
            <div className="h-12 w-3/4 animate-pulse rounded-sm bg-sand" />
            <div className="h-24 w-full animate-pulse rounded-sm bg-sand" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<ProductDetailFallback />}>
      <ProductDetailContent params={params} />
    </Suspense>
  );
}
