import { BRAND_NAME, BRAND_URL, CONCIERGE } from "@/lib/brand";
import { formatInr } from "@/lib/pricing";
import {
  getBagSummary,
  getEffectiveUnitPrice,
  type EnquiryBagItem,
} from "@/lib/types/enquiry";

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

  return buildWhatsAppUrl(
    `${base}\nPlease share options and transparent all-in quotes.`
  );
}

export function buildBagWhatsAppUrl(
  items: EnquiryBagItem[],
  note?: string
): string {
  const lines = [
    `Hello ${BRAND_NAME} Concierge,`,
    `I would like to enquire about the following selection:`,
    "",
  ];

  items.forEach((item, index) => {
    const details = [item.variantLabel, item.optionLabel]
      .filter(Boolean)
      .join(" · ");
    const { unitPrice, tierTag } = getEffectiveUnitPrice(item);
    const pricePart =
      unitPrice !== null
        ? `${formatInr(unitPrice * item.quantity)}${tierTag ? ` (${tierTag})` : ""}`
        : "Price on Enquiry";

    lines.push(
      `${index + 1}. ${item.name}${details ? ` (${details})` : ""} × ${item.quantity} — ${pricePart}`
    );
  });

  const { totalUnits, estimatedSubtotal, hasPricedItems, hasBespokeItems } =
    getBagSummary(items);

  lines.push("");
  lines.push(`Total Units: ${totalUnits}`);
  if (hasPricedItems) {
    lines.push(
      `Estimated Subtotal: ${formatInr(estimatedSubtotal)}${hasBespokeItems ? " (+ bespoke quote items)" : ""}`
    );
  }
  if (note && note.trim()) {
    lines.push("");
    lines.push(`Notes: ${note.trim()}`);
  }

  return buildWhatsAppUrl(lines.join("\n"));
}

export function buildReferenceWhatsAppUrl(
  referenceCode: string,
  customerName: string,
  contextLabel?: string
): string {
  const lines = [
    `Hello ${BRAND_NAME} Concierge,`,
    `I just submitted an enquiry on the website.`,
    `Reference: ${referenceCode}`,
    `Name: ${customerName}`,
  ];

  if (contextLabel) {
    lines.push(`Regarding: ${contextLabel}`);
  }

  return buildWhatsAppUrl(lines.join("\n"));
}
