import type { ProductWithVariants } from "@/lib/db/queries";

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export interface ProductPriceSummary {
  retailLabel: string;
  bulkLabel: string | null;
  minRetail: number | null;
  minBulk50: number | null;
  variantCount: number;
}

export function getProductPriceSummary(
  product: ProductWithVariants
): ProductPriceSummary {
  const variantCount = product.variants.length;

  if (product.priceOnEnquiry) {
    return {
      retailLabel: "Price on Enquiry",
      bulkLabel: product.moqNote,
      minRetail: null,
      minBulk50: null,
      variantCount,
    };
  }

  const retailPrices = product.variants
    .map((v) => v.retailPrice)
    .filter((p): p is number => typeof p === "number");
  const bulk50Prices = product.variants
    .map((v) => v.bulk50Price)
    .filter((p): p is number => typeof p === "number");

  const minRetail = retailPrices.length > 0 ? Math.min(...retailPrices) : null;
  const maxRetail = retailPrices.length > 0 ? Math.max(...retailPrices) : null;
  const minBulk50 = bulk50Prices.length > 0 ? Math.min(...bulk50Prices) : null;

  let retailLabel = "Price on Enquiry";
  if (minRetail !== null && maxRetail !== null) {
    retailLabel =
      minRetail === maxRetail
        ? formatInr(minRetail)
        : `From ${formatInr(minRetail)}`;
  }

  const bulkLabel =
    minBulk50 !== null
      ? `Bulk from ${formatInr(minBulk50)} (50+)`
      : product.moqNote;

  return {
    retailLabel,
    bulkLabel,
    minRetail,
    minBulk50,
    variantCount,
  };
}
