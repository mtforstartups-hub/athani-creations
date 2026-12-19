import { blob, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const collections = sqliteTable("collections", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  tagline: text("tagline").notNull(),
  description: text("description").notNull(),
  heroImage: text("hero_image").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

export const products = sqliteTable("products", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  collectionId: integer("collection_id")
    .notNull()
    .references(() => collections.id),
  cataloguePage: integer("catalogue_page"),
  name: text("name").notNull(),
  subtitle: text("subtitle").notNull(),
  description: text("description").notNull(),
  specificationsJson: text("specifications_json").notNull(),
  optionsNote: text("options_note"),
  moqNote: text("moq_note"),
  footnote: text("footnote"),
  priceOnEnquiry: integer("price_on_enquiry", { mode: "boolean" })
    .notNull()
    .default(false),
  region: text("region").notNull(),
  scentFamily: text("scent_family").notNull(),
  scentNotesJson: text("scent_notes_json").notNull(),
  occasionsJson: text("occasions_json").notNull(),
  idealSpace: text("ideal_space").notNull(),
  intensity: text("intensity").notNull(), // "Subtle" | "Balanced" | "Rich"
  bannerImage: text("banner_image").notNull(),
  cardImage: text("card_image").notNull(),
  altImage: text("alt_image").notNull(),
  isFeatured: integer("is_featured", { mode: "boolean" })
    .notNull()
    .default(false),
  isActive: integer("is_active", { mode: "boolean" }).notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

export const productVariants = sqliteTable("product_variants", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  productId: integer("product_id")
    .notNull()
    .references(() => products.id, { onDelete: "cascade" }),
  label: text("label").notNull(),
  sku: text("sku"),
  retailPrice: integer("retail_price"),
  bulk20Price: integer("bulk_20_price"),
  bulk50Price: integer("bulk_50_price"),
  burnOrProdTime: text("burn_or_prod_time"),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const media = sqliteTable("media", {
  id: text("id").primaryKey(),
  filename: text("filename").notNull(),
  mimeType: text("mime_type").notNull(),
  data: blob("data", { mode: "buffer" }).notNull(),
  width: integer("width"),
  height: integer("height"),
  sizeBytes: integer("size_bytes").notNull(),
  createdAt: text("created_at").notNull(),
});

export const enquiries = sqliteTable("enquiries", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  referenceCode: text("reference_code").notNull().unique(),
  type: text("type").notNull(),
  customerName: text("customer_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  city: text("city"),
  occasion: text("occasion"),
  estimatedQuantity: text("estimated_quantity"),
  targetDispatchDate: text("target_dispatch_date"),
  message: text("message"),
  itemsJson: text("items_json"),
  status: text("status").notNull().default("new"),
  internalNotes: text("internal_notes"),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

export const adminUsers = sqliteTable("admin_users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  name: text("name").notNull(),
  createdAt: text("created_at").notNull(),
});
