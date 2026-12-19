import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Clock,
  Mail,
  MessageCircle,
  Truck,
} from "lucide-react";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { CONCIERGE } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Contact & Gifting Concierge",
  description:
    "Connect with the AthAni Creations Gifting Concierge via WhatsApp or Email Desk. Response commitment within 24 business hours and 10 to 14 day nationwide dispatch.",
};

const FAQ_ITEMS = [
  {
    question: "How do I place an order without online checkout?",
    answer:
      "Add your preferred creations to the Enquiry Bag, submit the enquiry form, or connect directly on WhatsApp. Our concierge confirms availability, customisation, and transparent all-in pricing personally.",
  },
  {
    question: "How does dispatch timing differ from delivery date?",
    answer:
      "Our dependable 10 to 14 day nationwide dispatch window covers production, packaging, and dispatch across Delhi NCR and India. Final courier delivery date depends on your destination.",
  },
  {
    question: "What can be customised at 20+ and 50+ units?",
    answer:
      "At 20+ units, custom tags and organza or boxed favour presentation are available. At 50+ units, you can unlock custom two-tone wax palettes, soap bases, bespoke scents, and bulk floor pricing.",
  },
  {
    question: "What is the difference between M&P and Cold-Process soaps?",
    answer:
      "M&P means melt and pour (ready in approximately 24 hours). CP means cold process (cured for 4 to 6 weeks in advance for a traditional, long-lasting botanical bar).",
  },
] as const;

export default function ContactPage() {
  return (
    <>
      {/* Editorial Header Band */}
      <section className="border-b border-gold/20 bg-sand/50 py-10 lg:py-14">
        <div className="site-container">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-espresso-muted"
          >
            <Link href="/" className="transition-colors hover:text-espresso">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 opacity-60" aria-hidden="true" />
            <span className="text-espresso">Contact</span>
          </nav>

          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-teal">
            Gifting Concierge
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-espresso sm:text-4xl lg:text-5xl">
            Connect With Our Atelier
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-espresso-muted sm:text-base">
            For products, custom orders, corporate gifting, or sample requests, reach our concierge directly. Response commitment: {CONCIERGE.responseCommitment}
          </p>
        </div>
      </section>

      {/* Main 12-Column Concierge Desk */}
      <section className="bg-ivory py-12 lg:py-16">
        <div className="site-container">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Direct Channels & Commitments */}
            <div className="space-y-5 lg:col-span-5">
              <a
                href={CONCIERGE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-sm border border-gold/30 bg-sand/45 p-6 transition-all hover:border-gold hover:bg-sand/75"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-obsidian text-gold">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-espresso-muted transition-colors group-hover:text-terracotta"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-teal">
                  WhatsApp Concierge
                </p>
                <p className="mt-1 font-serif text-2xl font-semibold text-espresso">
                  {CONCIERGE.whatsappDisplay}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-espresso-muted">
                  {CONCIERGE.whatsappScope}
                </p>
              </a>

              <a
                href={CONCIERGE.emailHref}
                className="group block rounded-sm border border-gold/30 bg-sand/45 p-6 transition-all hover:border-gold hover:bg-sand/75"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-obsidian text-gold">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-espresso-muted transition-colors group-hover:text-terracotta"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-teal">
                  Email Desk
                </p>
                <p className="mt-1 break-all font-serif text-2xl font-semibold text-espresso">
                  {CONCIERGE.email}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-espresso-muted">
                  {CONCIERGE.emailScope}
                </p>
              </a>

              {/* Obsidian Commitments Panel */}
              <div className="rounded-sm bg-obsidian p-6 text-ivory">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                  Atelier Commitments
                </p>
                <div className="mt-4 space-y-3.5 text-xs leading-relaxed text-ivory/80">
                  <p className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold text-ivory">Response commitment:</strong>{" "}
                      {CONCIERGE.responseCommitment}
                    </span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <Truck className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    <span>
                      <strong className="font-semibold text-ivory">Nationwide dispatch:</strong>{" "}
                      {CONCIERGE.dispatchWindow} across Delhi NCR and nationwide. This timeframe covers dispatch, not a guaranteed delivery date.
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Right General Enquiry Form */}
            <div className="rounded-sm border border-gold/25 bg-sand/40 p-6 sm:p-8 lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">
                Send a Message
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-espresso">
                General &amp; Product Enquiries
              </h2>
              <p className="mt-1.5 text-xs text-espresso-muted">
                Share your enquiry below to receive a reference ID and personal follow-up from our team.
              </p>

              <div className="mt-6">
                <EnquiryForm
                  type="general"
                  contextLabel="Atelier Concierge Desk"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Helpful Questions */}
      <section className="border-t border-gold/20 bg-sand/40 py-12 lg:py-16">
        <div className="site-container">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal">
              Good to Know
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold text-espresso">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {FAQ_ITEMS.map((item) => (
              <div
                key={item.question}
                className="rounded-sm border border-gold/25 bg-ivory p-6"
              >
                <h3 className="font-serif text-lg font-semibold text-espresso">
                  {item.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-espresso-muted">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Unboxed Centered Bottom CTA */}
      <section className="border-t border-gold/25 bg-obsidian py-14 text-ivory lg:py-16">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-4 h-px w-12 bg-gold" aria-hidden="true" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
              Small-Batch Heritage Craft
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-ivory sm:text-3xl lg:text-4xl">
              Browse Our Small-Batch Catalogue
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-ivory/75">
              Explore all 25 regional candles and botanical soaps, shortlist your favourites in the Enquiry Bag, or connect directly on WhatsApp.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-sm bg-gold px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian transition-colors hover:bg-gold-light"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={CONCIERGE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-gold/45 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-gold transition-colors hover:border-gold hover:bg-gold/10"
              >
                <span>WhatsApp ATHANI</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
