"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { useEnquiryBag } from "@/components/bag/EnquiryBagProvider";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { getAssetUrl } from "@/lib/media";
import { formatInr } from "@/lib/pricing";
import { getEffectiveUnitPrice } from "@/lib/types/enquiry";

export function QuickEnquiryModal() {
  const { quickEnquiryItem, closeQuickEnquiry } = useEnquiryBag();

  useEffect(() => {
    if (!quickEnquiryItem) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeQuickEnquiry();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [quickEnquiryItem, closeQuickEnquiry]);

  if (!quickEnquiryItem) return null;

  const { unitPrice, tierTag } = getEffectiveUnitPrice(quickEnquiryItem);
  const details = [quickEnquiryItem.variantLabel, quickEnquiryItem.optionLabel]
    .filter(Boolean)
    .join(" · ");

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={`Enquire about ${quickEnquiryItem.name}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeQuickEnquiry();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-sm border border-gold/35 bg-ivory p-5 shadow-2xl sm:p-7">
        <button
          type="button"
          onClick={closeQuickEnquiry}
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 text-espresso-muted transition-colors hover:border-obsidian hover:bg-obsidian hover:text-gold"
          aria-label="Close enquiry modal"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-teal">
          Direct Product Enquiry
        </p>
        <h2 className="mt-1 font-serif text-2xl font-semibold text-espresso">
          Enquire About {quickEnquiryItem.name}
        </h2>

        {/* Selected Product Summary */}
        <div className="mt-4 flex items-center gap-3.5 rounded-sm border border-gold/25 bg-sand/45 p-3">
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-sm border border-gold/20 bg-sand">
            <Image
              src={getAssetUrl(quickEnquiryItem.cardImage)}
              alt={quickEnquiryItem.name}
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-serif text-base font-semibold text-espresso">
              {quickEnquiryItem.name}
            </p>
            <p className="truncate text-xs text-espresso-muted">
              {details || quickEnquiryItem.subtitle}
            </p>
            <p className="mt-1 text-xs font-semibold text-espresso">
              Qty: {quickEnquiryItem.quantity}
              <span className="mx-1.5 text-espresso-muted/50">·</span>
              {unitPrice !== null ? (
                <>
                  {formatInr(unitPrice * quickEnquiryItem.quantity)}
                  {tierTag && (
                    <span className="ml-1.5 text-[10px] font-medium text-terracotta">
                      ({tierTag})
                    </span>
                  )}
                </>
              ) : (
                <span className="text-terracotta">Price on Enquiry</span>
              )}
            </p>
          </div>
        </div>

        <div className="mt-5">
          <EnquiryForm
            type="product"
            items={[quickEnquiryItem]}
            contextLabel={`${quickEnquiryItem.name}${details ? ` (${details})` : ""}`}
            compact
          />
        </div>
      </div>
    </div>
  );
}
