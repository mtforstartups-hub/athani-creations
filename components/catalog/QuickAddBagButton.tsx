"use client";

import { ShoppingBag } from "lucide-react";
import { useEnquiryBag } from "@/components/bag/EnquiryBagProvider";
import type { ProductWithVariants } from "@/lib/db/queries";

interface QuickAddBagButtonProps {
  product: ProductWithVariants;
}

export function QuickAddBagButton({ product }: QuickAddBagButtonProps) {
  const { addItem } = useEnquiryBag();
  const defaultVariant = product.variants[0];

  const handleClick = () => {
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        subtitle: product.subtitle,
        collectionName: product.collectionName,
        cardImage: product.cardImage,
        variantLabel: defaultVariant?.label ?? null,
        optionLabel: null,
        sku: defaultVariant?.sku ?? null,
        quantity: 1,
        retailPrice: defaultVariant?.retailPrice ?? null,
        bulk20Price: defaultVariant?.bulk20Price ?? null,
        bulk50Price: defaultVariant?.bulk50Price ?? null,
        priceOnEnquiry: product.priceOnEnquiry,
      },
      { openDrawer: true }
    );
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-gold/30 text-espresso-muted transition-colors hover:border-gold hover:bg-obsidian hover:text-gold"
      aria-label={`Add ${product.name} to Enquiry Bag`}
      title={`Add ${product.name} to Enquiry Bag`}
    >
      <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
    </button>
  );
}
