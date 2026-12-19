import { asc, eq } from "drizzle-orm";
import { db } from "./index";
import { ensureDatabaseTables } from "./init";
import { collections, products, productVariants } from "./schema";

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface CollectionRecord {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  heroImage: string;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface VariantRecord {
  id: number;
  productId: number;
  label: string;
  sku: string | null;
  retailPrice: number | null;
  bulk20Price: number | null;
  bulk50Price: number | null;
  burnOrProdTime: string | null;
  sortOrder: number;
}

export interface ProductWithVariants {
  id: number;
  slug: string;
  collectionId: number;
  collectionSlug: string;
  collectionName: string;
  cataloguePage: number | null;
  name: string;
  subtitle: string;
  description: string;
  specifications: ProductSpecification[];
  optionsNote: string | null;
  moqNote: string | null;
  footnote: string | null;
  priceOnEnquiry: boolean;
  region: string;
  scentFamily: string;
  scentNotes: string[];
  occasions: string[];
  idealSpace: string;
  intensity: "Subtle" | "Balanced" | "Rich";
  bannerImage: string;
  cardImage: string;
  altImage: string;
  isFeatured: boolean;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
  variants: VariantRecord[];
}

function safeParseJson<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function getAllCollections(): Promise<CollectionRecord[]> {
  await ensureDatabaseTables();
  return db.select().from(collections).orderBy(asc(collections.sortOrder), asc(collections.id));
}

export async function getCollectionBySlug(slug: string): Promise<CollectionRecord | null> {
  await ensureDatabaseTables();
  const rows = await db
    .select()
    .from(collections)
    .where(eq(collections.slug, slug))
    .limit(1);
  return rows[0] ?? null;
}

export async function getAllProductsWithVariants(options?: {
  includeInactive?: boolean;
}): Promise<ProductWithVariants[]> {
  await ensureDatabaseTables();

  const [allCollections, allProducts, allVariants] = await Promise.all([
    db.select().from(collections).orderBy(asc(collections.sortOrder), asc(collections.id)),
    options?.includeInactive
      ? db.select().from(products).orderBy(asc(products.sortOrder), asc(products.id))
      : db
          .select()
          .from(products)
          .where(eq(products.isActive, true))
          .orderBy(asc(products.sortOrder), asc(products.id)),
    db.select().from(productVariants).orderBy(asc(productVariants.sortOrder), asc(productVariants.id)),
  ]);

  const collectionMap = new Map(allCollections.map((c) => [c.id, c]));
  const variantsByProduct = new Map<number, VariantRecord[]>();

  for (const variant of allVariants) {
    const existing = variantsByProduct.get(variant.productId) ?? [];
    existing.push(variant);
    variantsByProduct.set(variant.productId, existing);
  }

  return allProducts.map((product) => {
    const col = collectionMap.get(product.collectionId);
    const intensityValue =
      product.intensity === "Subtle" ||
      product.intensity === "Balanced" ||
      product.intensity === "Rich"
        ? product.intensity
        : "Balanced";

    return {
      id: product.id,
      slug: product.slug,
      collectionId: product.collectionId,
      collectionSlug: col?.slug ?? "",
      collectionName: col?.name ?? "",
      cataloguePage: product.cataloguePage,
      name: product.name,
      subtitle: product.subtitle,
      description: product.description,
      specifications: safeParseJson<ProductSpecification[]>(product.specificationsJson, []),
      optionsNote: product.optionsNote,
      moqNote: product.moqNote,
      footnote: product.footnote,
      priceOnEnquiry: product.priceOnEnquiry,
      region: product.region,
      scentFamily: product.scentFamily,
      scentNotes: safeParseJson<string[]>(product.scentNotesJson, []),
      occasions: safeParseJson<string[]>(product.occasionsJson, []),
      idealSpace: product.idealSpace,
      intensity: intensityValue,
      bannerImage: product.bannerImage,
      cardImage: product.cardImage,
      altImage: product.altImage,
      isFeatured: product.isFeatured,
      isActive: product.isActive,
      sortOrder: product.sortOrder,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
      variants: variantsByProduct.get(product.id) ?? [],
    };
  });
}

export async function getProductBySlug(slug: string): Promise<ProductWithVariants | null> {
  await ensureDatabaseTables();
  const rows = await db
    .select()
    .from(products)
    .where(eq(products.slug, slug))
    .limit(1);

  const product = rows[0];
  if (!product) return null;

  const [colRows, variantRows] = await Promise.all([
    db
      .select()
      .from(collections)
      .where(eq(collections.id, product.collectionId))
      .limit(1),
    db
      .select()
      .from(productVariants)
      .where(eq(productVariants.productId, product.id))
      .orderBy(asc(productVariants.sortOrder), asc(productVariants.id)),
  ]);

  const col = colRows[0];
  const intensityValue =
    product.intensity === "Subtle" ||
    product.intensity === "Balanced" ||
    product.intensity === "Rich"
      ? product.intensity
      : "Balanced";

  return {
    id: product.id,
    slug: product.slug,
    collectionId: product.collectionId,
    collectionSlug: col?.slug ?? "",
    collectionName: col?.name ?? "",
    cataloguePage: product.cataloguePage,
    name: product.name,
    subtitle: product.subtitle,
    description: product.description,
    specifications: safeParseJson<ProductSpecification[]>(product.specificationsJson, []),
    optionsNote: product.optionsNote,
    moqNote: product.moqNote,
    footnote: product.footnote,
    priceOnEnquiry: product.priceOnEnquiry,
    region: product.region,
    scentFamily: product.scentFamily,
    scentNotes: safeParseJson<string[]>(product.scentNotesJson, []),
    occasions: safeParseJson<string[]>(product.occasionsJson, []),
    idealSpace: product.idealSpace,
    intensity: intensityValue,
    bannerImage: product.bannerImage,
    cardImage: product.cardImage,
    altImage: product.altImage,
    isFeatured: product.isFeatured,
    isActive: product.isActive,
    sortOrder: product.sortOrder,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
    variants: variantRows,
  };
}
