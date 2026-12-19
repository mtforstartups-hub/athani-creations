"use client";

import { MessageCircle } from "lucide-react";
import { CONCIERGE } from "@/lib/brand";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    "Hello Athani Creations Concierge,\nI would like to enquire about your candles, botanical soaps, or bespoke gifting."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp Concierge (${CONCIERGE.whatsappDisplay})`}
      title={`WhatsApp Concierge (${CONCIERGE.whatsappDisplay})`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-obsidian px-3.5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold shadow-lg transition-all duration-300 hover:bg-gold hover:text-obsidian sm:px-4"
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
