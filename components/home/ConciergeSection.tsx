import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CONCIERGE } from "@/lib/brand";

export function ConciergeSection() {
  return (
    <section className="bg-ivory py-16 lg:py-22">
      <div className="site-container">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mb-5 h-px w-12 bg-gold" aria-hidden="true" />

          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-teal">
            LET’S CREATE SOMETHING MEANINGFUL
          </p>

          <h2 className="mt-3 font-serif text-3xl font-semibold text-espresso sm:text-4xl lg:text-5xl">
            Something special starts here.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-espresso-muted sm:text-base">
            For products, custom orders, corporate gifting, manpower or events,
            connect with ATHANI.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-sm border border-obsidian bg-obsidian px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold transition-colors hover:bg-obsidian/90"
            >
              <span>Make an Enquiry</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href={CONCIERGE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-gold/60 bg-sand/40 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-espresso transition-colors hover:border-obsidian hover:bg-obsidian hover:text-gold"
            >
              <span>WhatsApp ATHANI</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
