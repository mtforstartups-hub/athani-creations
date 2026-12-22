import { eq, type SQL } from "drizzle-orm";
import type { RowDataPacket } from "mysql2/promise";
import { db, hasDatabaseConfig, pool } from "./index";
import { collections, products, productVariants } from "./schema";
import { SEED_COLLECTIONS, SEED_PRODUCTS } from "./seed-data";

let initPromise: Promise<void> | null = null;

export async function seedCatalogData(): Promise<{
  collectionsCount: number;
  productsCount: number;
  variantsCount: number;
}> {
  const now = new Date().toISOString();
  const collectionIdBySlug = new Map<string, number>();

  for (const col of SEED_COLLECTIONS) {
    await db
      .insert(collections)
      .values({
        slug: col.slug,
        name: col.name,
        tagline: col.tagline,
        description: col.description,
        heroImage: col.heroImage,
        sortOrder: col.sortOrder,
        createdAt: now,
        updatedAt: now,
      })
      .onDuplicateKeyUpdate({
        set: {
          name: col.name,
          tagline: col.tagline,
          description: col.description,
          heroImage: col.heroImage,
          sortOrder: col.sortOrder,
          updatedAt: now,
        },
      });

    const [row] = await db
      .select({ id: collections.id })
      .from(collections)
      .where(eq(collections.slug, col.slug))
      .limit(1);

    if (!row) {
      throw new Error(`Failed to resolve collection id for ${col.slug}`);
    }
    collectionIdBySlug.set(col.slug, row.id);
  }

  let variantTotal = 0;

  for (const prod of SEED_PRODUCTS) {
    const collectionId = collectionIdBySlug.get(prod.collectionSlug);
    if (!collectionId) {
      throw new Error(`Unknown collection slug: ${prod.collectionSlug}`);
    }

    const bannerImage = `/images/products/${prod.slug}-banner.webp`;
    const cardImage = `/images/products/${prod.slug}-card.webp`;
    const altImage = `/images/products/${prod.slug}-alt.webp`;

    await db
      .insert(products)
      .values({
        slug: prod.slug,
        collectionId,
        cataloguePage: prod.cataloguePage,
        name: prod.name,
        subtitle: prod.subtitle,
        description: prod.description,
        specificationsJson: JSON.stringify(prod.specifications),
        optionsNote: prod.optionsNote,
        moqNote: prod.moqNote,
        footnote: prod.footnote,
        priceOnEnquiry: prod.priceOnEnquiry,
        region: prod.region,
        scentFamily: prod.scentFamily,
        scentNotesJson: JSON.stringify(prod.scentNotes),
        occasionsJson: JSON.stringify(prod.occasions),
        idealSpace: prod.idealSpace,
        intensity: prod.intensity,
        bannerImage,
        cardImage,
        altImage,
        isFeatured: prod.isFeatured,
        isActive: true,
        sortOrder: prod.sortOrder,
        createdAt: now,
        updatedAt: now,
      })
      .onDuplicateKeyUpdate({
        set: {
          collectionId,
          cataloguePage: prod.cataloguePage,
          name: prod.name,
          subtitle: prod.subtitle,
          description: prod.description,
          specificationsJson: JSON.stringify(prod.specifications),
          optionsNote: prod.optionsNote,
          moqNote: prod.moqNote,
          footnote: prod.footnote,
          priceOnEnquiry: prod.priceOnEnquiry,
          region: prod.region,
          scentFamily: prod.scentFamily,
          scentNotesJson: JSON.stringify(prod.scentNotes),
          occasionsJson: JSON.stringify(prod.occasions),
          idealSpace: prod.idealSpace,
          intensity: prod.intensity,
          bannerImage,
          cardImage,
          altImage,
          isFeatured: prod.isFeatured,
          isActive: true,
          sortOrder: prod.sortOrder,
          updatedAt: now,
        },
      });

    const [productRow] = await db
      .select({ id: products.id })
      .from(products)
      .where(eq(products.slug, prod.slug))
      .limit(1);

    if (!productRow) {
      throw new Error(`Failed to resolve product id for ${prod.slug}`);
    }

    await db
      .delete(productVariants)
      .where(eq(productVariants.productId, productRow.id));

    for (let i = 0; i < prod.variants.length; i += 1) {
      const v = prod.variants[i];
      await db.insert(productVariants).values({
        productId: productRow.id,
        label: v.label,
        sku: v.sku,
        retailPrice: v.retailPrice,
        bulk20Price: v.bulk20Price,
        bulk50Price: v.bulk50Price,
        burnOrProdTime: v.burnOrProdTime,
        sortOrder: i + 1,
      });
      variantTotal += 1;
    }
  }

  return {
    collectionsCount: SEED_COLLECTIONS.length,
    productsCount: SEED_PRODUCTS.length,
    variantsCount: variantTotal,
  };
}

async function runInitialization(): Promise<void> {
  if (!hasDatabaseConfig()) {
    throw new Error(
      "Database is not configured. Set DATABASE_URL (mysql://...) or DB_HOST/DB_NAME/DB_USER/DB_PASSWORD."
    );
  }

  await pool.query(`
    CREATE TABLE IF NOT EXISTS collections (
      id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
      slug VARCHAR(191) NOT NULL UNIQUE,
      name VARCHAR(255) NOT NULL,
      tagline TEXT NOT NULL,
      description TEXT NOT NULL,
      hero_image TEXT NOT NULL,
      sort_order INT NOT NULL DEFAULT 0,
      created_at VARCHAR(64) NOT NULL,
      updated_at VARCHAR(64) NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
      slug VARCHAR(191) NOT NULL UNIQUE,
      collection_id INT NOT NULL,
      catalogue_page INT NULL,
      name VARCHAR(255) NOT NULL,
      subtitle TEXT NOT NULL,
      description TEXT NOT NULL,
      specifications_json LONGTEXT NOT NULL,
      options_note TEXT NULL,
      moq_note TEXT NULL,
      footnote TEXT NULL,
      price_on_enquiry TINYINT(1) NOT NULL DEFAULT 0,
      region VARCHAR(191) NOT NULL,
      scent_family VARCHAR(191) NOT NULL,
      scent_notes_json TEXT NOT NULL,
      occasions_json TEXT NOT NULL,
      ideal_space TEXT NOT NULL,
      intensity VARCHAR(32) NOT NULL,
      banner_image TEXT NOT NULL,
      card_image TEXT NOT NULL,
      alt_image TEXT NOT NULL,
      is_featured TINYINT(1) NOT NULL DEFAULT 0,
      is_active TINYINT(1) NOT NULL DEFAULT 1,
      sort_order INT NOT NULL DEFAULT 0,
      created_at VARCHAR(64) NOT NULL,
      updated_at VARCHAR(64) NOT NULL,
      CONSTRAINT fk_products_collection
        FOREIGN KEY (collection_id) REFERENCES collections(id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS product_variants (
      id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
      product_id INT NOT NULL,
      label VARCHAR(255) NOT NULL,
      sku VARCHAR(191) NULL,
      retail_price INT NULL,
      bulk_20_price INT NULL,
      bulk_50_price INT NULL,
      burn_or_prod_time VARCHAR(191) NULL,
      sort_order INT NOT NULL DEFAULT 0,
      CONSTRAINT fk_product_variants_product
        FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS media (
      id VARCHAR(191) NOT NULL PRIMARY KEY,
      filename VARCHAR(255) NOT NULL,
      mime_type VARCHAR(128) NOT NULL,
      data MEDIUMBLOB NOT NULL,
      width INT NULL,
      height INT NULL,
      size_bytes INT NOT NULL,
      created_at VARCHAR(64) NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS enquiries (
      id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
      reference_code VARCHAR(191) NOT NULL UNIQUE,
      type VARCHAR(64) NOT NULL,
      customer_name VARCHAR(255) NOT NULL,
      phone VARCHAR(64) NOT NULL,
      email VARCHAR(255) NULL,
      city VARCHAR(191) NULL,
      occasion VARCHAR(191) NULL,
      estimated_quantity VARCHAR(191) NULL,
      target_dispatch_date VARCHAR(128) NULL,
      message TEXT NULL,
      items_json LONGTEXT NULL,
      status VARCHAR(64) NOT NULL DEFAULT 'new',
      internal_notes TEXT NULL,
      created_at VARCHAR(64) NOT NULL,
      updated_at VARCHAR(64) NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
      email VARCHAR(191) NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      name VARCHAR(255) NOT NULL,
      created_at VARCHAR(64) NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  const [countRows] = await pool.query<RowDataPacket[]>(
    "SELECT COUNT(*) AS total FROM collections"
  );
  const existingCollections = Number(countRows[0]?.total ?? 0);

  if (existingCollections === 0) {
    await seedCatalogData();
  } else {
    // Idempotent data migration: rename legacy "Braj" product/region/assets to "Brij"
    await pool.query(
      `UPDATE collections
       SET hero_image = '/images/products/brij-banner.webp'
       WHERE hero_image = '/images/products/braj-banner.webp'`
    );
    await pool.query(
      `UPDATE products
       SET slug = 'brij',
           name = 'Brij',
           banner_image = '/images/products/brij-banner.webp',
           card_image = '/images/products/brij-card.webp',
           alt_image = '/images/products/brij-alt.webp'
       WHERE slug = 'braj'`
    );
    await pool.query(
      `UPDATE products
       SET region = 'Brij'
       WHERE region = 'Braj'`
    );
  }
}

export async function ensureDatabaseTables(): Promise<void> {
  if (!initPromise) {
    initPromise = runInitialization().catch((err) => {
      initPromise = null;
      throw err;
    });
  }
  return initPromise;
}

export type { SQL };
