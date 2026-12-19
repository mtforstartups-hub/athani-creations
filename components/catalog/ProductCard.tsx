import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { QuickAddBagButton } from "@/components/catalog/QuickAddBagButton";
import type { ProductWithVariants } from "@/lib/db/queries";
import { getAssetUrl } from "@/lib/media";
import { getProductPriceSummary } from "@/lib/pricing";
import { buildProductWhatsAppUrl } from "@/lib/whatsapp";

interface ProductCardProps {
  product: ProductWithVariants;
  showBulkHint?: boolean;
}

export function ProductCard({
  product,
  showBulkHint = false,
}: ProductCardProps) {
  const { retailLabel, bulkLabel, variantCount } = getProductPriceSummary(product);
  const whatsappUrl = buildProductWhatsAppUrl({
    name: product.name,
    subtitle: product.subtitle,
    slug: product.slug,
  });

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-gold/20 bg-ivory transition-all duration-300 hover:border-gold/65 hover:shadow-[0_14px_34px_-22px_rgba(15,15,18,0.4)]">
      {/* Square Dual-Angle Image Frame */}
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-square overflow-hidden bg-sand"
        aria-label={`View ${product.name} — ${product.subtitle}`}
      >
        <Image
          src={getAssetUrl(product.cardImage)}
          alt={`${product.name} — ${product.subtitle}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-all duration-500 group-hover:scale-[1.03] group-hover:opacity-0"
        />
        <Image
          src={getAssetUrl(product.altImage)}
          alt={`${product.name} — close-up alternate angle`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover opacity-0 transition-all duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
        />

        <span className="absolute left-3 top-3 rounded-sm bg-obsidian/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold backdrop-blur-xs">
          {product.region}
        </span>

        {product.priceOnEnquiry && (
          <span className="absolute right-3 top-3 rounded-sm border border-gold/40 bg-ivory/90 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-espresso backdrop-blur-xs">
            Bespoke
          </span>
        )}
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col border-t border-sand/90 p-4 sm:p-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-teal">
          {product.scentFamily}
          <span className="mx-1.5 text-espresso-muted/45">·</span>
          {product.idealSpace}
        </p>

        <h3 className="mt-1.5 font-serif text-xl font-semibold leading-snug text-espresso">
          <Link
            href={`/products/${product.slug}`}
            className="transition-colors hover:text-terracotta"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-1 text-xs leading-relaxed text-espresso-muted">
          {product.subtitle}
        </p>

        {product.scentNotes.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {product.scentNotes.slice(0, 3).map((note) => (
              <span
                key={note}
                className="rounded-sm bg-sand/75 px-2 py-0.5 text-[11px] text-espresso-muted"
              >
                {note}
              </span>
            ))}
          </div>
        )}

        {/* Footer Price & Actions */}
        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-2 border-t border-sand pt-3.5">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-espresso">{retailLabel}</p>
              {variantCount > 1 && (
                <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-espresso-muted">
                  {variantCount} sizes
                </p>
              )}
              {showBulkHint && bulkLabel && (
                <p className="mt-0.5 text-[11px] font-medium text-terracotta">
                  {bulkLabel}
                </p>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <QuickAddBagButton product={product} />
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-gold/30 text-espresso-muted transition-colors hover:border-gold hover:bg-obsidian hover:text-gold"
                aria-label={`Enquire on WhatsApp about ${product.name}`}
                title={`Enquire on WhatsApp about ${product.name}`}
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <Link
                href={`/products/${product.slug}`}
                className="inline-flex h-8 items-center gap-1 rounded-sm border border-espresso/20 px-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-espresso transition-colors hover:border-obsidian hover:bg-obsidian hover:text-gold"
              >
                <span>Explore</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
