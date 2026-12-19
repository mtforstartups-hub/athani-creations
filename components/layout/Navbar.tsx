"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, MessageCircle, Search, ShoppingBag, X } from "lucide-react";
import { useEnquiryBag } from "@/components/bag/EnquiryBagProvider";
import { BRAND_NAME, CONCIERGE, LOGO_EMBLEM_PATH } from "@/lib/brand";
import { getAssetUrl } from "@/lib/media";

const NAV_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/shop#collections", label: "Collections" },
  { href: "/bespoke-gifting", label: "Bespoke Gifting" },
  { href: "/our-story", label: "Our Story" },
  { href: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalUnits, openDrawer } = useEnquiryBag();

  return (
    <header className="sticky top-0 z-50 bg-obsidian/95 text-ivory backdrop-blur-md">
      {/* Slim Desktop Utility Strip */}
      <div className="hidden border-b border-gold/15 lg:block">
        <div className="site-container flex h-8 items-center justify-between text-[11px] tracking-[0.06em] text-ivory/70">
          <p>
            Small-Batch Hand-Poured <span className="mx-2 text-gold/50">·</span>{" "}
            Nationwide Dispatch: {CONCIERGE.dispatchWindow}
          </p>
          <p className="flex items-center gap-4">
            <a
              href={CONCIERGE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-gold"
            >
              Concierge: {CONCIERGE.whatsappDisplay}
            </a>
            <span className="text-gold/40">·</span>
            <a
              href={CONCIERGE.emailHref}
              className="transition-colors hover:text-gold"
            >
              {CONCIERGE.email}
            </a>
          </p>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="border-b border-gold/25">
        <div className="site-container flex h-16 items-center justify-between gap-6 sm:h-20 lg:gap-8">
          {/* Brand Logo — full uncropped emblem seamlessly blended on Obsidian */}
          <Link
            href="/"
            className="flex shrink-0 items-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
            aria-label={`${BRAND_NAME} home`}
          >
            <Image
              src={getAssetUrl(LOGO_EMBLEM_PATH)}
              alt={BRAND_NAME}
              width={64}
              height={64}
              preload
              className="h-14 w-14 object-contain mix-blend-lighten sm:h-16 sm:w-16"
            />
          </Link>

          {/* Centered Editorial Links */}
          <nav
            className="hidden items-center gap-8 lg:flex xl:gap-10"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative py-1 text-[12px] font-medium uppercase tracking-[0.18em] text-ivory/85 transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:text-gold hover:after:w-full"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Minimal Unboxed Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/shop"
              className="p-2 text-ivory/80 transition-colors hover:text-gold"
              aria-label="Search catalogue"
              title="Search catalogue"
            >
              <Search className="h-[18px] w-[18px] stroke-[1.6]" aria-hidden="true" />
            </Link>

            <a
              href={CONCIERGE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-ivory/80 transition-colors hover:text-gold lg:hidden"
              aria-label={`WhatsApp Concierge ${CONCIERGE.whatsappDisplay}`}
              title={`WhatsApp Concierge ${CONCIERGE.whatsappDisplay}`}
            >
              <MessageCircle className="h-[18px] w-[18px] stroke-[1.6]" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={openDrawer}
              className="flex items-center gap-2 py-2 pl-2 text-ivory/90 transition-colors hover:text-gold"
              aria-label={`Enquiry Bag (${totalUnits} ${totalUnits === 1 ? "item" : "items"})`}
            >
              <ShoppingBag className="h-[18px] w-[18px] stroke-[1.6]" aria-hidden="true" />
              <span className="hidden text-[11px] font-medium uppercase tracking-[0.16em] sm:inline">
                Bag
              </span>
              <span className="text-[11px] font-semibold text-gold">
                ({totalUnits})
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="ml-1 inline-flex h-10 w-10 items-center justify-center text-ivory/85 transition-colors hover:text-gold lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Slide-Down Menu */}
      {mobileOpen && (
        <div className="border-b border-gold/25 bg-obsidian lg:hidden">
          <nav
            className="site-container flex flex-col divide-y divide-gold/10 py-3"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-ivory/90 transition-colors hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-2 pt-4 pb-2 text-xs text-ivory/75">
              <a
                href={CONCIERGE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-gold"
              >
                <MessageCircle className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
                <span>Concierge: {CONCIERGE.whatsappDisplay}</span>
              </a>
              <a href={CONCIERGE.emailHref} className="hover:text-gold">
                {CONCIERGE.email}
              </a>
              <p className="text-[11px] text-ivory/55">
                Nationwide Dispatch: {CONCIERGE.dispatchWindow}
              </p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
