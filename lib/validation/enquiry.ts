import { z } from "zod";

export const enquiryItemSchema = z.object({
  key: z.string().min(1).max(300),
  productId: z.number().int().positive(),
  slug: z.string().min(1).max(160),
  name: z.string().min(1).max(160),
  subtitle: z.string().max(240),
  collectionName: z.string().max(160),
  cardImage: z.string().max(300),
  variantLabel: z.string().max(160).nullable(),
  optionLabel: z.string().max(160).nullable(),
  sku: z.string().max(100).nullable(),
  quantity: z.number().int().min(1).max(100000),
  retailPrice: z.number().int().nonnegative().nullable(),
  bulk20Price: z.number().int().nonnegative().nullable(),
  bulk50Price: z.number().int().nonnegative().nullable(),
  priceOnEnquiry: z.boolean(),
});

export const createEnquirySchema = z.object({
  type: z.enum(["product", "bag", "bespoke", "general"]),
  customerName: z
    .string()
    .trim()
    .min(2, "Please enter your name")
    .max(120, "Name is too long"),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone or WhatsApp number")
    .max(25, "Phone number is too long"),
  email: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
      "Please enter a valid email address"
    )
    .optional(),
  city: z.string().trim().max(100).optional(),
  occasion: z.string().trim().max(100).optional(),
  estimatedQuantity: z.string().trim().max(60).optional(),
  targetDispatchDate: z.string().trim().max(60).optional(),
  message: z.string().trim().max(2000).optional(),
  items: z.array(enquiryItemSchema).max(50).optional(),
  website: z.string().max(200).optional(),
});

export type CreateEnquiryInput = z.infer<typeof createEnquirySchema>;
