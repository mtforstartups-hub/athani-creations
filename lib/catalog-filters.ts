import type { ProductWithVariants } from "@/lib/db/queries";

export const SCENT_FAMILIES = [
  "Floral & Sacred",
  "Woody & Resinous",
  "Spiced & Gourmand",
  "Fresh & Herbal",
] as const;

export const OCCASION_OPTIONS = [
  "Wedding Favours",
  "Haldi & Mehendi",
  "Festive & Diwali",
  "Housewarming",
  "Corporate Gifting",
  "Daily Ritual",
] as const;

export type SortOption = "featured" | "price-asc" | "price-desc" | "name-asc";
export type PricingFilter = "all" | "retail" | "bespoke";

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name-asc", label: "Name: A to Z" },
];

export interface CatalogFilters {
  collection?: string;
  scent?: string;
  occasion?: string;
  region?: string;
  pricing?: PricingFilter;
  q?: string;
  sort?: SortOption;
}

export function getComparableRetailPrice(
  product: ProductWithVariants
): number | null {
  if (product.priceOnEnquiry) return null;
  const prices = product.variants
    .map((v) => v.retailPrice)
    .filter((p): p is number => typeof p === "number");
  return prices.length > 0 ? Math.min(...prices) : null;
}

export function sortProducts(
  products: ProductWithVariants[],
  sort: SortOption = "featured"
): ProductWithVariants[] {
  const list = [...products];

  switch (sort) {
    case "price-asc":
      return list.sort((a, b) => {
        const pa = getComparableRetailPrice(a);
        const pb = getComparableRetailPrice(b);
        if (pa === null && pb === null) return a.sortOrder - b.sortOrder;
        if (pa === null) return 1;
        if (pb === null) return -1;
        if (pa !== pb) return pa - pb;
        return a.name.localeCompare(b.name);
      });

    case "price-desc":
      return list.sort((a, b) => {
        const pa = getComparableRetailPrice(a);
        const pb = getComparableRetailPrice(b);
        if (pa === null && pb === null) return a.sortOrder - b.sortOrder;
        if (pa === null) return 1;
        if (pb === null) return -1;
        if (pa !== pb) return pb - pa;
        return a.name.localeCompare(b.name);
      });

    case "name-asc":
      return list.sort((a, b) => {
        const byName = a.name.localeCompare(b.name);
        return byName !== 0 ? byName : a.sortOrder - b.sortOrder;
      });

    case "featured":
    default:
      return list.sort((a, b) => {
        if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
        return a.sortOrder - b.sortOrder;
      });
  }
}

export function filterAndSortProducts(
  products: ProductWithVariants[],
  filters: CatalogFilters
): ProductWithVariants[] {
  const query = filters.q?.trim().toLowerCase() ?? "";

  const filtered = products.filter((product) => {
    if (filters.collection && product.collectionSlug !== filters.collection) {
      return false;
    }

    if (filters.scent && product.scentFamily !== filters.scent) {
      return false;
    }

    if (filters.occasion && !product.occasions.includes(filters.occasion)) {
      return false;
    }

    if (filters.region && product.region !== filters.region) {
      return false;
    }

    if (filters.pricing === "retail" && product.priceOnEnquiry) {
      return false;
    }

    if (filters.pricing === "bespoke" && !product.priceOnEnquiry) {
      return false;
    }

    if (query) {
      const haystack = [
        product.name,
        product.subtitle,
        product.description,
        product.region,
        product.collectionName,
        product.scentFamily,
        ...product.scentNotes,
        ...product.occasions,
      ]
        .join(" ")
        .toLowerCase();

      if (!haystack.includes(query)) {
        return false;
      }
    }

    return true;
  });

  return sortProducts(filtered, filters.sort ?? "featured");
}
