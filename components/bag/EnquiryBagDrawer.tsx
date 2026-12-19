"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useEnquiryBag } from "@/components/bag/EnquiryBagProvider";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { getAssetUrl } from "@/lib/media";
import { formatInr } from "@/lib/pricing";
import { getBagSummary, getEffectiveUnitPrice } from "@/lib/types/enquiry";
import { buildBagWhatsAppUrl } from "@/lib/whatsapp";

export function EnquiryBagDrawer() {
  const {
    items,
    drawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearBag,
  } = useEnquiryBag();

  const [mode, setMode] = useState<"review" | "form">("review");
  const modeResetTimerRef = useRef<number | null>(null);

  const scheduleModeReset = () => {
    if (modeResetTimerRef.current !== null) {
      window.clearTimeout(modeResetTimerRef.current);
    }
    modeResetTimerRef.current = window.setTimeout(() => {
      setMode("review");
      modeResetTimerRef.current = null;
    }, 300);
  };

  const handleClose = () => {
    closeDrawer();
    scheduleModeReset();
  };

  useEffect(() => {
    if (drawerOpen && modeResetTimerRef.current !== null) {
      window.clearTimeout(modeResetTimerRef.current);
      modeResetTimerRef.current = null;
    }

    if (!drawerOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDrawer();
        scheduleModeReset();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen, closeDrawer]);

  useEffect(() => {
    return () => {
      if (modeResetTimerRef.current !== null) {
        window.clearTimeout(modeResetTimerRef.current);
      }
    };
  }, []);

  const { totalUnits, estimatedSubtotal, hasPricedItems, hasBespokeItems } =
    getBagSummary(items);
  const whatsappUrl = buildBagWhatsAppUrl(items);

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-end transition-opacity duration-300 ease-out motion-reduce:transition-none ${
        drawerOpen
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Enquiry Bag"
      aria-hidden={!drawerOpen}
      inert={!drawerOpen}
    >
      {/* Animated Backdrop */}
      <div
        className="absolute inset-0 bg-obsidian/70 backdrop-blur-xs"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Sliding Drawer Panel */}
      <div
        className={`relative z-10 flex h-full w-full max-w-lg flex-col border-l border-gold/30 bg-ivory text-espresso shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-gold/25 bg-obsidian px-5 py-4 text-ivory sm:px-6">
          <div className="flex items-center gap-3">
            {mode === "form" && (
              <button
                type="button"
                onClick={() => setMode("review")}
                className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-gold/30 text-gold transition-colors hover:border-gold"
                aria-label="Back to bag items"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                {mode === "form" ? "Complete Enquiry" : "Your Shortlist"}
              </p>
              <h2 className="font-serif text-xl font-semibold text-ivory">
                Enquiry Bag ({totalUnits})
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 text-ivory/80 transition-colors hover:border-gold hover:text-gold"
            aria-label="Close Enquiry Bag"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {mode === "form" ? (
            <div>
              <div className="mb-5 rounded-sm border border-gold/25 bg-sand/50 p-3.5 text-xs">
                <p className="font-semibold text-espresso">
                  {items.length} {items.length === 1 ? "selection" : "selections"} ·{" "}
                  {totalUnits} total {totalUnits === 1 ? "unit" : "units"}
                </p>
                {hasPricedItems && (
                  <p className="mt-1 text-espresso-muted">
                    Estimated subtotal:{" "}
                    <strong className="text-espresso">
                      {formatInr(estimatedSubtotal)}
                    </strong>
                    {hasBespokeItems ? " (+ bespoke quote items)" : ""}
                  </p>
                )}
              </div>

              <EnquiryForm
                type="bag"
                items={items}
                contextLabel={`Enquiry Bag (${totalUnits} units)`}
                compact
                onSubmitted={() => {
                  clearBag();
                }}
              />
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/30 bg-sand/50 text-gold">
                <ShoppingBag className="h-7 w-7 stroke-[1.5]" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-serif text-2xl font-semibold text-espresso">
                Your Enquiry Bag is empty
              </h3>
              <p className="mt-2 max-w-xs text-sm text-espresso-muted">
                Shortlist your favourite botanical soaps, sculptural pillars, or jar candles to enquire in one step.
              </p>
              <Link
                href="/shop"
                onClick={handleClose}
                className="mt-6 rounded-sm bg-obsidian px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-gold transition-colors hover:bg-obsidian/90"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-gold/20">
              {items.map((item) => {
                const { unitPrice, tierTag } = getEffectiveUnitPrice(item);
                const details = [item.variantLabel, item.optionLabel]
                  .filter(Boolean)
                  .join(" · ");

                return (
                  <li key={item.key} className="flex gap-4 py-4 first:pt-0">
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={handleClose}
                      className="relative h-20 w-20 shrink-0 overflow-hidden rounded-sm border border-gold/25 bg-sand"
                    >
                      <Image
                        src={getAssetUrl(item.cardImage)}
                        alt={item.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            href={`/products/${item.slug}`}
                            onClick={handleClose}
                            className="font-serif text-base font-semibold text-espresso transition-colors hover:text-terracotta"
                          >
                            {item.name}
                          </Link>
                          <p className="truncate text-[11px] text-espresso-muted">
                            {details || item.subtitle}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          className="p-1 text-espresso-muted/75 transition-colors hover:text-terracotta"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-sm border border-gold/35 bg-white/80">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity - 1)
                            }
                            className="inline-flex h-7 w-7 items-center justify-center text-espresso hover:bg-sand"
                            aria-label={`Decrease quantity for ${item.name}`}
                          >
                            <Minus className="h-3 w-3" aria-hidden="true" />
                          </button>
                          <span className="min-w-8 px-1.5 text-center text-xs font-semibold text-espresso">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity + 1)
                            }
                            className="inline-flex h-7 w-7 items-center justify-center text-espresso hover:bg-sand"
                            aria-label={`Increase quantity for ${item.name}`}
                          >
                            <Plus className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="text-right">
                          {unitPrice !== null ? (
                            <>
                              <p className="text-xs font-semibold text-espresso">
                                {formatInr(unitPrice * item.quantity)}
                              </p>
                              {tierTag && (
                                <p className="text-[10px] font-medium text-terracotta">
                                  {tierTag}
                                </p>
                              )}
                            </>
                          ) : (
                            <p className="text-[11px] font-medium text-terracotta">
                              Price on Enquiry
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Sticky Footer (Review Mode with Items) */}
        {mode === "review" && items.length > 0 && (
          <div className="border-t border-gold/25 bg-sand/55 px-5 py-4 sm:px-6">
            <div className="flex items-baseline justify-between gap-2 text-sm">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-espresso-muted">
                Estimated Total ({totalUnits} units)
              </span>
              <span className="font-serif text-xl font-semibold text-espresso">
                {hasPricedItems ? formatInr(estimatedSubtotal) : "Quote on Enquiry"}
              </span>
            </div>
            {hasBespokeItems && hasPricedItems && (
              <p className="mt-1 text-[11px] text-terracotta">
                + bespoke quote items included in your selection
              </p>
            )}

            <div className="mt-4 space-y-2.5">
              <button
                type="button"
                onClick={() => setMode("form")}
                className="w-full rounded-sm bg-obsidian px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold transition-colors hover:bg-obsidian/90"
              >
                Submit Enquiry Form
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-gold/55 bg-ivory px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-espresso transition-colors hover:border-obsidian hover:bg-obsidian hover:text-gold"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send Selection on WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
