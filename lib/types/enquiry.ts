export interface EnquiryBagItem {
  key: string;
  productId: number;
  slug: string;
  name: string;
  subtitle: string;
  collectionName: string;
  cardImage: string;
  variantLabel: string | null;
  optionLabel: string | null;
  sku: string | null;
  quantity: number;
  retailPrice: number | null;
  bulk20Price: number | null;
  bulk50Price: number | null;
  priceOnEnquiry: boolean;
}

export function buildBagItemKey(
  slug: string,
  variantLabel?: string | null,
  optionLabel?: string | null
): string {
  return [
    slug.trim().toLowerCase(),
    (variantLabel ?? "default").trim().toLowerCase(),
    (optionLabel ?? "standard").trim().toLowerCase(),
  ].join("::");
}

export function getEffectiveUnitPrice(item: EnquiryBagItem): {
  unitPrice: number | null;
  tierTag: string | null;
} {
  if (item.priceOnEnquiry || item.retailPrice === null) {
    return { unitPrice: null, tierTag: "Bespoke Quote" };
  }

  if (item.quantity >= 50 && item.bulk50Price !== null) {
    return { unitPrice: item.bulk50Price, tierTag: "50+ Bulk Floor" };
  }

  if (item.quantity >= 20 && item.bulk20Price !== null) {
    return { unitPrice: item.bulk20Price, tierTag: "20+ Bulk" };
  }

  return {
    unitPrice: item.retailPrice,
    tierTag: item.quantity >= 20 ? "Bulk Quote Eligible" : null,
  };
}

export function getBagSummary(items: EnquiryBagItem[]): {
  totalUnits: number;
  estimatedSubtotal: number;
  hasPricedItems: boolean;
  hasBespokeItems: boolean;
} {
  let totalUnits = 0;
  let estimatedSubtotal = 0;
  let hasPricedItems = false;
  let hasBespokeItems = false;

  for (const item of items) {
    totalUnits += item.quantity;
    const { unitPrice } = getEffectiveUnitPrice(item);
    if (unitPrice !== null) {
      hasPricedItems = true;
      estimatedSubtotal += unitPrice * item.quantity;
    } else {
      hasBespokeItems = true;
    }
  }

  return {
    totalUnits,
    estimatedSubtotal,
    hasPricedItems,
    hasBespokeItems,
  };
}
