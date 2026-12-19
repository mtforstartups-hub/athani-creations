import {
  boolean,
  customType,
  int,
  longtext,
  mysqlTable,
  text,
  varchar,
} from "drizzle-orm/mysql-core";

const mediumblob = customType<{ data: Buffer; driverData: Buffer }>({
  dataType() {
    return "mediumblob";
  },
});

export const collections = mysqlTable("collections", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 191 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  tagline: text("tagline").notNull(),
  description: text("description").notNull(),
  heroImage: text("hero_image").notNull(),
  sortOrder: int("sort_order").notNull().default(0),
  createdAt: varchar("created_at", { length: 64 }).notNull(),
  updatedAt: varchar("updated_at", { length: 64 }).notNull(),
});

export const products = mysqlTable("products", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 191 }).notNull().unique(),
  collectionId: int("collection_id")
    .notNull()
    .references(() => collections.id),
  cataloguePage: int("catalogue_page"),
  name: varchar("name", { length: 255 }).notNull(),
  subtitle: text("subtitle").notNull(),
  description: text("description").notNull(),
  specificationsJson: longtext("specifications_json").notNull(),
  optionsNote: text("options_note"),
  moqNote: text("moq_note"),
  footnote: text("footnote"),
  priceOnEnquiry: boolean("price_on_enquiry").notNull().default(false),
  region: varchar("region", { length: 191 }).notNull(),
  scentFamily: varchar("scent_family", { length: 191 }).notNull(),
  scentNotesJson: text("scent_notes_json").notNull(),
  occasionsJson: text("occasions_json").notNull(),
  idealSpace: text("ideal_space").notNull(),
  intensity: varchar("intensity", { length: 32 }).notNull(), // "Subtle" | "Balanced" | "Rich"
  bannerImage: text("banner_image").notNull(),
  cardImage: text("card_image").notNull(),
  altImage: text("alt_image").notNull(),
  isFeatured: boolean("is_featured").notNull().default(false),
  isActive: boolean("is_active").notNull().default(true),
  sortOrder: int("sort_order").notNull().default(0),
  createdAt: varchar("created_at", { length: 64 }).notNull(),
  updatedAt: varchar("updated_at", { length: 64 }).notNull(),
});

export const productVariants = mysqlTable("product_variants", {
  id: int("id").autoincrement().primaryKey(),
  productId: int("product_id")
    .notNull()
    .references(() => products.id, { onDelete: "cascade" }),
  label: varchar("label", { length: 255 }).notNull(),
  sku: varchar("sku", { length: 191 }),
  retailPrice: int("retail_price"),
  bulk20Price: int("bulk_20_price"),
  bulk50Price: int("bulk_50_price"),
  burnOrProdTime: varchar("burn_or_prod_time", { length: 191 }),
  sortOrder: int("sort_order").notNull().default(0),
});

export const media = mysqlTable("media", {
  id: varchar("id", { length: 191 }).primaryKey(),
  filename: varchar("filename", { length: 255 }).notNull(),
  mimeType: varchar("mime_type", { length: 128 }).notNull(),
  data: mediumblob("data").notNull(),
  width: int("width"),
  height: int("height"),
  sizeBytes: int("size_bytes").notNull(),
  createdAt: varchar("created_at", { length: 64 }).notNull(),
});

export const enquiries = mysqlTable("enquiries", {
  id: int("id").autoincrement().primaryKey(),
  referenceCode: varchar("reference_code", { length: 191 }).notNull().unique(),
  type: varchar("type", { length: 64 }).notNull(),
  customerName: varchar("customer_name", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 64 }).notNull(),
  email: varchar("email", { length: 255 }),
  city: varchar("city", { length: 191 }),
  occasion: varchar("occasion", { length: 191 }),
  estimatedQuantity: varchar("estimated_quantity", { length: 191 }),
  targetDispatchDate: varchar("target_dispatch_date", { length: 128 }),
  message: text("message"),
  itemsJson: longtext("items_json"),
  status: varchar("status", { length: 64 }).notNull().default("new"),
  internalNotes: text("internal_notes"),
  createdAt: varchar("created_at", { length: 64 }).notNull(),
  updatedAt: varchar("updated_at", { length: 64 }).notNull(),
});

export const adminUsers = mysqlTable("admin_users", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 191 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  createdAt: varchar("created_at", { length: 64 }).notNull(),
});
