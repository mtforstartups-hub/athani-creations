import { z } from "zod";

export const adminLoginSchema = z.object({
  email: z.string().trim().min(3, "Please enter your email"),
  password: z.string().min(1, "Please enter your password"),
});

export const adminVariantSchema = z.object({
  label: z.string().trim().min(1, "Variant label is required").max(160),
  sku: z.string().trim().max(100).optional().nullable(),
  retailPrice: z.number().int().nonnegative().optional().nullable(),
  bulk20Price: z.number().int().nonnegative().optional().nullable(),
  bulk50Price: z.number().int().nonnegative().optional().nullable(),
  burnOrProdTime: z.string().trim().max(120).optional().nullable(),
});

export const adminSpecificationSchema = z.object({
  label: z.string().trim().min(1).max(80),
  value: z.string().trim().min(1).max(300),
});

export const adminProductSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2, "Slug is required")
    .max(120)
    .regex(/^[a-z0-9-]+$/, "Slug may only contain lowercase letters, numbers, and hyphens"),
  collectionId: z.number().int().positive("Please select a collection"),
  cataloguePage: z.number().int().positive().optional().nullable(),
  name: z.string().trim().min(1, "Product name is required").max(160),
  subtitle: z.string().trim().min(1, "Subtitle is required").max(220),
  description: z.string().trim().min(1, "Description is required").max(2000),
  specifications: z.array(adminSpecificationSchema).max(20),
  optionsNote: z.string().trim().max(500).optional().nullable(),
  moqNote: z.string().trim().max(500).optional().nullable(),
  footnote: z.string().trim().max(500).optional().nullable(),
  priceOnEnquiry: z.boolean(),
  region: z.string().trim().min(1, "Region is required").max(100),
  scentFamily: z.string().trim().min(1, "Scent family is required").max(100),
  scentNotes: z.array(z.string().trim().min(1).max(100)).max(20),
  occasions: z.array(z.string().trim().min(1).max(100)).max(12),
  idealSpace: z.string().trim().min(1, "Ideal space is required").max(100),
  intensity: z.enum(["Subtle", "Balanced", "Rich"]),
  bannerImage: z.string().trim().min(1, "Banner image is required").max(400),
  cardImage: z.string().trim().min(1, "Card image is required").max(400),
  altImage: z.string().trim().min(1, "Alternate image is required").max(400),
  isFeatured: z.boolean(),
  isActive: z.boolean(),
  sortOrder: z.number().int().default(0),
  variants: z.array(adminVariantSchema).min(1, "Add at least one variant").max(20),
});

export const adminCollectionSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(160),
  tagline: z.string().trim().min(1, "Tagline is required").max(240),
  description: z.string().trim().min(1, "Description is required").max(2000),
  heroImage: z.string().trim().min(1, "Hero image is required").max(400),
  sortOrder: z.number().int().default(0),
});

export const ENQUIRY_STATUSES = ["new", "contacted", "quoted", "closed"] as const;
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export const adminEnquiryUpdateSchema = z.object({
  status: z.enum(ENQUIRY_STATUSES).optional(),
  internalNotes: z.string().trim().max(2000).optional().nullable(),
});
