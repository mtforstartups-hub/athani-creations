import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { getAssetUrl } from "@/lib/media";
import { buildBespokeWhatsAppUrl } from "@/lib/whatsapp";

const BESPOKE_SHOWCASE = [
  {
    slug: "brij",
    name: "Brij",
    caption: "Carved Floral Vine Pillar",
    image: "/images/products/brij-card.webp",
  },
  {
    slug: "udaipur-dawn",
    name: "Udaipur Dawn",
    caption: "20+ Organza / Boxed Favour",
    image: "/images/products/udaipur-dawn-card.webp",
  },
  {
    slug: "panna",
    name: "Panna",
    caption: "Soap or Candle Keepsake",
    image: "/images/products/panna-card.webp",
  },
  {
    slug: "vrindavan-bloom",
    name: "Vrindavan Bloom",
    caption: "Custom Two-Tone Palette",
    image: "/images/products/vrindavan-bloom-card.webp",
  },
] as const;

export function BespokeGiftingBand() {
  return (
    <section className="bg-obsidian py-16 text-ivory lg:py-22">
      <div className="site-container">
        <div className="rounded-sm border border-gold/35 p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Content & MOQ Tiers */}
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                Modular Bespoke Gifting
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-ivory sm:text-4xl lg:text-[42px]">
                Weddings, Celebrations &amp; Corporate Hampers
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory/75 sm:text-base">
                Personal consultation paired with transparent all-in quotes and dependable 10 to 14 day nationwide dispatch for intimate gatherings, haldi and mehendi favours, festive hampers, and corporate gifting.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-sm border border-gold/30 bg-white/[0.03] p-5">
                  <p className="font-serif text-2xl font-semibold text-gold">
                    20+ Units
                  </p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory/70">
                    Celebration Favours
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-ivory/75">
                    Custom tags, organza or boxed favours, curated scent pairing, and bulk pricing options.
                  </p>
                </div>

                <div className="rounded-sm border border-gold/30 bg-white/[0.03] p-5">
                  <p className="font-serif text-2xl font-semibold text-gold">
                    50+ Units
                  </p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory/70">
                    Custom Atelier Runs
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-ivory/75">
                    Custom two-tone wax palettes, bespoke soap bases and scents, and dedicated floor pricing.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/bespoke-gifting"
                  className="inline-flex items-center gap-2.5 rounded-sm bg-gold px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian transition-colors hover:bg-gold-light"
                >
                  <span>Plan Bespoke Gifting</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href={buildBespokeWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-gold/45 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold transition-colors hover:border-gold hover:bg-gold/10"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Consult on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right 2x2 Keepsake Mosaic */}
            <div className="grid grid-cols-2 gap-4 lg:col-span-6">
              {BESPOKE_SHOWCASE.map((item) => (
                <Link
                  key={item.slug}
                  href={`/products/${item.slug}`}
                  className="group relative aspect-square overflow-hidden rounded-sm border border-gold/25 bg-black"
                >
                  <Image
                    src={getAssetUrl(item.image)}
                    alt={`${item.name} — ${item.caption}`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/20 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
                    <p className="font-serif text-base font-semibold text-ivory sm:text-lg">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-gold-light/90">{item.caption}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
