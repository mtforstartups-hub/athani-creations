import { BRAND_NAME, BRAND_URL, CONCIERGE } from "@/lib/brand";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONCIERGE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppUrl(
  product: { name: string; subtitle: string; slug: string },
  variantLabel?: string,
  qty?: number
): string {
  const lines = [
    `Hello ${BRAND_NAME} Concierge,`,
    `I would like to enquire about: ${product.name} — ${product.subtitle}.`,
  ];

  if (variantLabel) {
    lines.push(`Option / Size: ${variantLabel}`);
  }
  if (qty && qty > 0) {
    lines.push(`Estimated Quantity: ${qty}`);
  }
  lines.push(`Product Link: ${BRAND_URL}/products/${product.slug}`);

  return buildWhatsAppUrl(lines.join("\n"));
}

export function buildBespokeWhatsAppUrl(occasion?: string): string {
  const base = occasion
    ? `Hello ${BRAND_NAME} Concierge,\nI would like to enquire about bespoke gifting for ${occasion}.`
    : `Hello ${BRAND_NAME} Concierge,\nI would like to plan a bespoke or bulk gifting order.`;

  return buildWhatsAppUrl(`${base}\nPlease share options and transparent all-in quotes.`);
}
