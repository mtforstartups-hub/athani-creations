"use client";

import { useMemo, useState } from "react";
import {
  Clock,
  FileText,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { useEnquiryBag } from "@/components/bag/EnquiryBagProvider";
import { CONCIERGE } from "@/lib/brand";
import type { ProductWithVariants } from "@/lib/db/queries";
import { formatInr } from "@/lib/pricing";
import { buildProductWhatsAppUrl } from "@/lib/whatsapp";

const PRODUCT_OPTION_CHOICES: Record<string, string[]> = {
  pushkar: ["M&P (Standard)", "Cold-Process (Advance)"],
  munnar: ["M&P", "Cold-Process"],
  "mysore-bath-bar": ["M&P (Standard)", "Cold-Process (Advance)"],
  "malabar-bath-bar": ["M&P (Standard)", "Cold-Process (Advance)"],
  "nilgiri-bath-bar": ["M&P (Standard)", "Cold-Process (Advance)"],
  "kashmir-bath-bar": ["Clear Glycerin", "Goat Milk Base"],
  braj: ["Festive Yellow-Rose (Original)", "Warm Ivory Edition"],
  panna: ["Botanical Soap", "Paraffin/Soy Candle (On Request)"],
};

const INTENSITY_LEVELS = {
  Subtle: 1,
  Balanced: 2,
  Rich: 3,
} as const;

interface ProductPurchasePanelProps {
  product: ProductWithVariants;
}

export function ProductPurchasePanel({ product }: ProductPurchasePanelProps) {
  const { addItem, openQuickEnquiry } = useEnquiryBag();
  const [selectedVariantId, setSelectedVariantId] = useState<number>(
    product.variants[0]?.id ?? 0
  );
  const optionChoices = PRODUCT_OPTION_CHOICES[product.slug] ?? [];
  const [selectedOption, setSelectedOption] = useState<string>(
    optionChoices[0] ?? ""
  );
  const [quantity, setQuantity] = useState<number>(1);

  const selectedVariant = useMemo(
    () =>
      product.variants.find((v) => v.id === selectedVariantId) ??
      product.variants[0],
    [product.variants, selectedVariantId]
  );

  const intensityScore = INTENSITY_LEVELS[product.intensity] ?? 2;

  const variantSummaryLabel = useMemo(() => {
    const parts: string[] = [];
    if (selectedVariant?.label) parts.push(selectedVariant.label);
    if (selectedOption) parts.push(selectedOption);
    return parts.join(" · ") || undefined;
  }, [selectedVariant, selectedOption]);

  const whatsappUrl = buildProductWhatsAppUrl(
    { name: product.name, subtitle: product.subtitle, slug: product.slug },
    variantSummaryLabel,
    quantity
  );

  const retailPrice = selectedVariant?.retailPrice ?? null;
  const bulk20Price = selectedVariant?.bulk20Price ?? null;
  const bulk50Price = selectedVariant?.bulk50Price ?? null;

  const tierEstimate = useMemo(() => {
    if (product.priceOnEnquiry || retailPrice === null) {
      return {
        tierLabel:
          quantity >= 50
            ? "50+ Custom Atelier Run"
            : quantity >= 20
              ? "20+ Celebration Favours"
              : "Bespoke Enquiry",
        unitPrice: null as number | null,
        total: null as number | null,
        note:
          quantity >= 50
            ? "Custom palettes, bases, scents & dedicated quote available on enquiry."
            : quantity >= 20
              ? "Custom tags & favour packaging available — request a tailored quote."
              : "Share your preferred quantity, finish, or occasion for a transparent quote.",
      };
    }

    if (quantity >= 50) {
      const unit = bulk50Price ?? retailPrice;
      return {
        tierLabel: "50+ Custom Atelier Run",
        unitPrice: unit,
        total: unit * quantity,
        note:
          bulk50Price !== null
            ? "Floor bulk estimate applied · Custom palettes, scents & packaging available."
            : "50+ custom quote available on enquiry.",
      };
    }

    if (quantity >= 20) {
      const unit = bulk20Price ?? retailPrice;
      return {
        tierLabel: "20+ Celebration Favours",
        unitPrice: unit,
        total: unit * quantity,
        note:
          bulk20Price !== null
            ? "20+ bulk estimate applied · Custom tags & favour packaging available."
            : "20+ bulk quote available on enquiry · Custom tags & favour packaging available.",
      };
    }

    return {
      tierLabel: "Retail Estimate",
      unitPrice: retailPrice,
      total: retailPrice * quantity,
      note: "Select 20+ or 50+ below to preview favour & bulk tier perks.",
    };
  }, [product.priceOnEnquiry, retailPrice, bulk20Price, bulk50Price, quantity]);

  const buildSelectionPayload = () => ({
    productId: product.id,
    slug: product.slug,
    name: product.name,
    subtitle: product.subtitle,
    collectionName: product.collectionName,
    cardImage: product.cardImage,
    variantLabel: selectedVariant?.label ?? null,
    optionLabel: selectedOption || null,
    sku: selectedVariant?.sku ?? null,
    quantity,
    retailPrice: selectedVariant?.retailPrice ?? null,
    bulk20Price: selectedVariant?.bulk20Price ?? null,
    bulk50Price: selectedVariant?.bulk50Price ?? null,
    priceOnEnquiry: product.priceOnEnquiry,
  });

  const handleStep = (delta: number) => {
    setQuantity((prev) => Math.max(1, prev + delta));
  };

  return (
    <div className="flex flex-col">
      {/* Eyebrow & Verbatim Headings */}
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">
        {product.collectionName}
        <span className="mx-1.5 text-espresso-muted/45">·</span>
        {product.region}
      </p>

      <h1 className="mt-2 font-serif text-3xl font-semibold leading-tight text-espresso sm:text-4xl lg:text-[44px]">
        {product.name}
      </h1>

      <p className="mt-2 text-base font-medium text-terracotta">
        {product.subtitle}
      </p>

      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-espresso-muted sm:text-base">
        {product.description}
      </p>

      {/* Sensory Fragrance Profile Box */}
      <div className="mt-6 rounded-sm border border-gold/25 bg-sand/45 p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-teal">
              Fragrance Mood
            </p>
            <p className="mt-1 text-xs font-semibold text-espresso">
              {product.scentFamily}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-teal">
              Ideal Space
            </p>
            <p className="mt-1 text-xs font-semibold text-espresso">
              {product.idealSpace}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-teal">
              Scent Throw
            </p>
            <div className="mt-1.5 flex items-center gap-2">
              <div
                className="flex items-center gap-1"
                aria-label={`${product.intensity} scent throw`}
              >
                {[1, 2, 3].map((dot) => (
                  <span
                    key={dot}
                    className={`h-2 w-2 rounded-full ${
                      dot <= intensityScore ? "bg-gold" : "bg-espresso/20"
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="text-xs font-semibold text-espresso">
                {product.intensity}
              </span>
            </div>
          </div>
        </div>

        {product.scentNotes.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5 border-t border-gold/20 pt-3.5">
            {product.scentNotes.map((note) => (
              <span
                key={note}
                className="rounded-sm border border-gold/20 bg-ivory/85 px-2.5 py-1 text-[11px] font-medium text-espresso"
              >
                {note}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Live Price Display */}
      <div className="mt-6 border-b border-gold/25 pb-5">
        {product.priceOnEnquiry || retailPrice === null ? (
          <div>
            <p className="font-serif text-2xl font-semibold text-espresso sm:text-3xl">
              Price on Enquiry
            </p>
            {product.moqNote && (
              <p className="mt-1.5 text-xs font-medium text-terracotta">
                {product.moqNote}
              </p>
            )}
          </div>
        ) : (
          <div>
            <div className="flex flex-wrap items-baseline gap-3">
              <p className="font-serif text-3xl font-semibold text-espresso">
                {formatInr(retailPrice)}
              </p>
              <span className="text-xs font-medium uppercase tracking-[0.12em] text-espresso-muted">
                Retail · per unit
              </span>
              {selectedVariant?.burnOrProdTime && (
                <span className="ml-auto rounded-sm bg-sand px-2.5 py-1 text-[11px] font-medium text-espresso">
                  {selectedVariant.burnOrProdTime}
                </span>
              )}
            </div>

            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs font-medium text-terracotta">
              {bulk20Price !== null && (
                <span>20+ bulk: {formatInr(bulk20Price)} / unit</span>
              )}
              {bulk50Price !== null && (
                <span>Bulk tier: {formatInr(bulk50Price)} / unit for 50+ units</span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Multi-Variant Size Selector (Jar Candles) */}
      {product.variants.length > 1 && (
        <div className="mt-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-espresso">
            Select Size &amp; Wicks
          </p>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {product.variants.map((variant) => {
              const isSelected = variant.id === selectedVariant?.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedVariantId(variant.id)}
                  aria-pressed={isSelected}
                  className={`rounded-sm border p-3.5 text-left transition-all ${
                    isSelected
                      ? "border-obsidian bg-obsidian text-ivory"
                      : "border-gold/30 bg-ivory text-espresso hover:border-gold"
                  }`}
                >
                  <p
                    className={`text-xs font-semibold ${
                      isSelected ? "text-gold" : "text-espresso"
                    }`}
                  >
                    {variant.label}
                  </p>
                  {variant.burnOrProdTime && (
                    <p
                      className={`mt-1 text-[11px] ${
                        isSelected ? "text-ivory/75" : "text-espresso-muted"
                      }`}
                    >
                      {variant.burnOrProdTime} burn
                    </p>
                  )}
                  {variant.retailPrice !== null && (
                    <p
                      className={`mt-2 text-sm font-semibold ${
                        isSelected ? "text-ivory" : "text-espresso"
                      }`}
                    >
                      {formatInr(variant.retailPrice)}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Option Chips (Process / Base / Edition / Format) */}
      {optionChoices.length > 0 && (
        <div className="mt-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-espresso">
            Preferred Option
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2.5">
            {optionChoices.map((choice) => {
              const isSelected = choice === selectedOption;
              return (
                <button
                  key={choice}
                  type="button"
                  onClick={() => setSelectedOption(choice)}
                  aria-pressed={isSelected}
                  className={`rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors ${
                    isSelected
                      ? "border-obsidian bg-obsidian font-semibold text-gold"
                      : "border-gold/35 bg-ivory text-espresso hover:border-gold"
                  }`}
                >
                  {choice}
                </button>
              );
            })}
          </div>
          {product.optionsNote && (
            <p className="mt-2 text-xs text-espresso-muted">
              {product.optionsNote}
            </p>
          )}
        </div>
      )}

      {optionChoices.length === 0 && product.optionsNote && (
        <p className="mt-5 text-xs text-espresso-muted">{product.optionsNote}</p>
      )}

      {/* Quantity Stepper & Interactive Bulk / Favour Tier Estimator */}
      <div className="mt-6 rounded-sm border border-gold/25 bg-sand/35 p-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-espresso">
              Quantity Estimator
            </p>
            <p className="mt-0.5 text-[11px] text-espresso-muted">
              {tierEstimate.tierLabel}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Stepper */}
            <div className="inline-flex items-center rounded-sm border border-gold/40 bg-ivory">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                className="inline-flex h-9 w-9 items-center justify-center text-espresso transition-colors hover:bg-sand"
                aria-label="Decrease quantity"
              >
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <input
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => {
                  const parsed = Number.parseInt(e.target.value, 10);
                  setQuantity(Number.isFinite(parsed) && parsed >= 1 ? parsed : 1);
                }}
                aria-label="Quantity"
                className="h-9 w-14 border-x border-gold/25 bg-transparent text-center text-sm font-semibold text-espresso focus:outline-none"
              />
              <button
                type="button"
                onClick={() => handleStep(1)}
                className="inline-flex h-9 w-9 items-center justify-center text-espresso transition-colors hover:bg-sand"
                aria-label="Increase quantity"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Tier Quick-Picks */}
        <div className="mt-3.5 flex flex-wrap gap-2">
          {[
            { qty: 1, label: "1 · Retail" },
            { qty: 20, label: "20+ · Favours" },
            { qty: 50, label: "50+ · Bulk Floor" },
          ].map((preset) => {
            const isActive =
              (preset.qty === 1 && quantity < 20) ||
              (preset.qty === 20 && quantity >= 20 && quantity < 50) ||
              (preset.qty === 50 && quantity >= 50);
            return (
              <button
                key={preset.qty}
                type="button"
                onClick={() => setQuantity(preset.qty)}
                className={`rounded-sm border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                  isActive
                    ? "border-obsidian bg-obsidian text-gold"
                    : "border-gold/30 bg-ivory text-espresso-muted hover:border-gold hover:text-espresso"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        {/* Live Summary */}
        <div className="mt-3.5 border-t border-gold/20 pt-3">
          {tierEstimate.unitPrice !== null && tierEstimate.total !== null ? (
            <p className="text-xs font-semibold text-espresso">
              {formatInr(tierEstimate.unitPrice)} × {quantity} ={" "}
              <span className="text-sm text-obsidian">
                {formatInr(tierEstimate.total)}
              </span>{" "}
              <span className="font-normal text-espresso-muted">(estimated)</span>
            </p>
          ) : null}
          <p className="mt-1 text-[11px] leading-relaxed text-espresso-muted">
            {tierEstimate.note}
          </p>
          {product.moqNote && !product.priceOnEnquiry && (
            <p className="mt-1 text-[11px] font-medium text-terracotta">
              {product.moqNote}
            </p>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 space-y-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-obsidian px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-gold transition-colors hover:bg-obsidian/90"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Enquire on WhatsApp</span>
        </a>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => addItem(buildSelectionPayload(), { openDrawer: true })}
            className="inline-flex items-center justify-center gap-2 rounded-sm border border-gold/55 bg-ivory px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-espresso transition-colors hover:border-obsidian hover:bg-obsidian hover:text-gold"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>Add to Enquiry Bag</span>
          </button>

          <button
            type="button"
            onClick={() => openQuickEnquiry(buildSelectionPayload())}
            className="inline-flex items-center justify-center gap-2 rounded-sm border border-espresso/25 bg-sand/50 px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-espresso transition-colors hover:border-obsidian hover:bg-obsidian hover:text-gold"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>Enquire via Form</span>
          </button>
        </div>
      </div>

      {/* Atelier Concierge Micro-Guarantees */}
      <div className="mt-6 space-y-2 border-t border-gold/25 pt-4 text-xs text-espresso-muted">
        <p className="flex items-start gap-2.5">
          <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-espresso">Response commitment:</strong>{" "}
            {CONCIERGE.responseCommitment}
          </span>
        </p>
        <p className="flex items-start gap-2.5">
          <Truck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-espresso">Nationwide dispatch:</strong>{" "}
            {CONCIERGE.dispatchWindow}. This timeframe covers dispatch, not a guaranteed delivery date.
          </span>
        </p>
      </div>
    </div>
  );
}
