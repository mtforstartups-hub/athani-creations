import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MessageCircle, Truck } from "lucide-react";
import {
  BRAND_CLOSING,
  BRAND_NAME,
  BRAND_TAGLINE,
  CONCIERGE,
  LOGO_EMBLEM_PATH,
} from "@/lib/brand";
import { getAssetUrl } from "@/lib/media";

// Update to the separate Athani Services site URL when ready
const ATHANI_SERVICES_HREF = "/contact";

const EXPLORE_LINKS = [
  { href: "/shop", label: "Shop All Creations" },
  { href: "/bespoke-gifting", label: "Bespoke Gifting" },
  { href: "/our-story", label: "Our Story" },
  { href: "/contact", label: "Contact Concierge" },
] as const;

const COLLECTION_LINKS = [
  { href: "/collections/heritage-botanical-soaps", label: "Heritage Botanical Soaps" },
  {
    href: "/collections/architectural-sculptural-candles",
    label: "Architectural Sculptural Candles",
  },
  {
    href: "/collections/amber-apothecary-jars",
    label: "Amber Apothecary Jar Candles",
  },
  {
    href: "/collections/clear-glass-jars",
    label: "Clear Glass Non-Layered Jar Candles",
  },
  {
    href: "/collections/clear-glass-layered-jars",
    label: "Clear Glass Layered Jar Candles",
  },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-gold/30 bg-obsidian text-ivory">
      <div className="site-container py-12 lg:py-14">
        <div className="rounded-sm border border-gold/35 p-6 sm:p-9 lg:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left 9 Columns: Brand + Links on top, Athani Services strip tucked flush beneath */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-9">
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-9 lg:gap-8">
                {/* Brand Emblem & Closing Copy */}
                <div className="flex flex-col items-start sm:col-span-2 lg:col-span-4">
                  <Image
                    src={getAssetUrl(LOGO_EMBLEM_PATH)}
                    alt={`${BRAND_NAME} official emblem`}
                    width={1100}
                    height={741}
                    unoptimized
                    className="h-24 w-auto object-contain sm:h-28"
                  />
                  <p className="mt-4 font-serif text-lg font-semibold text-gold">
                    {BRAND_TAGLINE}
                  </p>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-ivory/75">
                    {BRAND_CLOSING}
                  </p>
                </div>

                {/* Explore */}
                <div className="lg:col-span-2">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                    Explore
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {EXPLORE_LINKS.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="text-sm text-ivory/80 transition-colors hover:text-gold"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Collections */}
                <div className="lg:col-span-3">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                    Collections
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {COLLECTION_LINKS.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="text-sm text-ivory/80 transition-colors hover:text-gold"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Athani Services Sister-Site CTA Strip */}
              <div className="flex flex-col items-center justify-between gap-4 border-t border-gold/20 pt-6 text-center sm:flex-row sm:text-left">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                    Beyond Our Storefront
                  </p>
                  <p className="mt-1 text-sm text-ivory/75">
                    Explore events, manpower, and bespoke services by Athani.
                  </p>
                </div>
                <Link
                  href={ATHANI_SERVICES_HREF}
                  className="group inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-sm border border-gold bg-gold/10 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-gold transition-colors hover:bg-gold hover:text-obsidian sm:w-auto"
                >
                  <span>Athani Services</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* Right 3 Columns: Gifting Concierge spanning full height flush with bottom strip */}
            <div className="flex flex-col justify-between rounded-sm border border-gold/25 bg-white/[0.03] p-5 lg:col-span-3">
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                  Gifting Concierge
                </h2>
                <div className="mt-4 space-y-4 text-sm">
                  <a
                    href={CONCIERGE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2.5 text-ivory/90 transition-colors hover:text-gold"
                  >
                    <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    <span>
                      <span className="block font-semibold">{CONCIERGE.whatsappDisplay}</span>
                      <span className="block text-xs text-ivory/65">
                        {CONCIERGE.whatsappScope}
                      </span>
                    </span>
                  </a>

                  <a
                    href={CONCIERGE.emailHref}
                    className="flex items-start gap-2.5 text-ivory/90 transition-colors hover:text-gold"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    <span>
                      <span className="block font-semibold">{CONCIERGE.email}</span>
                      <span className="block text-xs text-ivory/65">
                        {CONCIERGE.emailScope}
                      </span>
                    </span>
                  </a>
                </div>
              </div>

              <div className="mt-5 space-y-2 border-t border-gold/20 pt-3.5 text-xs text-ivory/75">
                <p className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-ivory">Response commitment:</strong>{" "}
                    {CONCIERGE.responseCommitment}
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <Truck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-ivory">Nationwide dispatch:</strong>{" "}
                    {CONCIERGE.dispatchWindow}. This timeframe covers dispatch, not a
                    guaranteed delivery date.
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-gold/20 pt-6 text-xs text-ivory/60 sm:flex-row">
            <p>© 2026 {BRAND_NAME}. All rights reserved.</p>
            <p>athani.co.in</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
