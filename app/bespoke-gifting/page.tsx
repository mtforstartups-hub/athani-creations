import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GiftPickerHero } from "@/components/bespoke/GiftPickerHero";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { getAllProductsWithVariants } from "@/lib/db/queries";
import { getAssetUrl } from "@/lib/media";
import { buildBespokeWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Gifting & Custom Orders",
  description:
    "Find the right candle or botanical soap gift by occasion, gift type, and fragrance mood, or request a tailored proposal for weddings, events, and corporate gifting.",
};

const GIFT_CATEGORY_CARDS = [
  {
    title: "Wedding Return Gifts",
    occasion: "Wedding Favours",
    subtitle: "Candles and botanical soaps crafted for wedding guests.",
    image: "/images/products/kannauj-banner.webp",
  },
  {
    title: "Haldi & Mehendi Favours",
    occasion: "Haldi & Mehendi",
    subtitle: "Pastel carved candles and keepsake heart favours.",
    image: "/images/products/udaipur-dawn-banner.webp",
  },
  {
    title: "Diwali & Festive Hampers",
    occasion: "Festive & Diwali",
    subtitle: "Warm saffron, marigold, and jasmine festive pours.",
    image: "/images/products/banaras-festive-banner.webp",
  },
  {
    title: "Corporate & Client Gifting",
    occasion: "Corporate Gifting",
    subtitle: "Amber jar candles and herbal soaps for teams and clients.",
    image: "/images/products/mysore-banner.webp",
  },
  {
    title: "Housewarming Gifts",
    occasion: "Housewarming",
    subtitle: "Sculptural pillars and calming scents for new homes.",
    image: "/images/products/hampi-banner.webp",
  },
  {
    title: "Everyday Self-Care Gifts",
    occasion: "Daily Ritual",
    subtitle: "Handcrafted botanical bath bars and crisp room candles.",
    image: "/images/products/rishikesh-banner.webp",
  },
] as const;

const HOW_IT_WORKS_STEPS = [
  {
    number: "01",
    text: "Share your requirement, location, budget and preferred dates.",
  },
  {
    number: "02",
    text: "We discuss the scope and prepare a tailored proposal.",
  },
  {
    number: "03",
    text: "Confirm the details and terms before coordination begins.",
  },
] as const;

const FAQ_ITEMS = [
  {
    question: "How is the service priced?",
    answer:
      "Varies as per client requirement. Final scope, applicable charges and terms are confirmed in your proposal.",
  },
  {
    question: "What information should I share?",
    answer:
      "Share your requirement, location, quantity or scale, budget and preferred dates. Include any specific expectations.",
  },
  {
    question: "Can the scope be customised?",
    answer:
      "Yes. We discuss your requirements and confirm what can be included in the agreed scope.",
  },
  {
    question: "Can I browse products first?",
    answer:
      "Explore candles, soaps and gifting products, then ask for a quote for your chosen quantity and presentation.",
  },
] as const;

async function GiftingDynamicContent() {
  await connection();
  const products = await getAllProductsWithVariants();

  return (
    <>
      <GiftPickerHero products={products} />

      {/* Imaged Gift Category Cards */}
      <section className="bg-ivory py-14 lg:py-18">
        <div className="site-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal">
              Gift Ideas
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-espresso sm:text-4xl">
              Shop Gifts by Occasion
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-espresso-muted">
              Pick an occasion below to browse matching candles and botanical soaps.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {GIFT_CATEGORY_CARDS.map((card) => {
              const count = products.filter((p) =>
                p.occasions.includes(card.occasion)
              ).length;

              return (
                <Link
                  key={card.title}
                  href={`/shop?occasion=${encodeURIComponent(card.occasion)}`}
                  className="group relative aspect-[16/10] overflow-hidden rounded-sm border border-gold/25 bg-obsidian"
                >
                  <Image
                    src={getAssetUrl(card.image)}
                    alt={card.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-right transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-linear-to-t from-obsidian/92 via-obsidian/45 to-obsidian/10 transition-opacity duration-500 group-hover:from-obsidian/95"
                    aria-hidden="true"
                  />

                  <span className="absolute left-4 top-4 rounded-sm border border-gold/35 bg-obsidian/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold backdrop-blur-xs">
                    {count} {count === 1 ? "Gift" : "Gifts"}
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <h3 className="font-serif text-xl font-semibold text-ivory sm:text-2xl">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ivory/80 sm:text-sm">
                      {card.subtitle}
                    </p>
                    <span className="mt-3.5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold transition-colors group-hover:text-gold-light">
                      <span>Explore Gifts</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

function GiftingDynamicFallback() {
  return (
    <section className="border-b border-gold/25 bg-obsidian py-20 text-ivory">
      <div className="site-container">
        <div className="mx-auto max-w-4xl space-y-4 text-center">
          <div className="mx-auto h-10 w-72 animate-pulse rounded-sm bg-white/10" />
          <div className="mx-auto h-40 w-full animate-pulse rounded-sm bg-white/10" />
        </div>
      </div>
    </section>
  );
}

export default function BespokeGiftingPage() {
  return (
    <>
      <Suspense fallback={<GiftingDynamicFallback />}>
        <GiftingDynamicContent />
      </Suspense>

      {/* How It Works + Quote Form */}
      <section className="border-y border-gold/20 bg-sand/50 py-14 lg:py-18">
        <div className="site-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal">
              How It Works
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-espresso sm:text-4xl">
              Simple From Enquiry to Delivery
            </h2>
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-sm border border-gold/25 bg-ivory p-6 text-center sm:p-7"
              >
                <span className="font-serif text-3xl font-semibold text-gold">
                  {step.number}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-espresso">
                  {step.text}
                </p>
              </div>
            ))}
          </div>

          <div
            id="bespoke-form"
            className="mx-auto mt-14 max-w-3xl scroll-mt-24 rounded-sm border border-gold/25 bg-ivory p-6 sm:p-10"
          >
            <div className="text-center">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">
                Custom Orders
              </p>
              <h3 className="mt-1.5 font-serif text-2xl font-semibold text-espresso sm:text-3xl">
                Request a Custom Quote
              </h3>
              <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-espresso-muted sm:text-sm">
                Tell us about your occasion and quantity, and we will prepare a tailored proposal.
              </p>
            </div>

            <div className="mt-7">
              <EnquiryForm
                type="bespoke"
                contextLabel="Gifting & Custom Order"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section Right Before CTA */}
      <section className="bg-ivory py-14 lg:py-18">
        <div className="site-container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal">
              Questions &amp; Answers
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-espresso sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-2">
            {FAQ_ITEMS.map((item) => (
              <div
                key={item.question}
                className="rounded-sm border border-gold/25 bg-sand/40 p-6"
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
              Personal Support
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-ivory sm:text-3xl lg:text-4xl">
              Prefer to Discuss Directly?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-ivory/75">
              Reach out on WhatsApp for gift suggestions, custom orders, or a quick proposal.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={buildBespokeWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-gold px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian transition-colors hover:bg-gold-light"
              >
                <span>WhatsApp ATHANI</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-sm border border-gold/45 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-gold transition-colors hover:border-gold hover:bg-gold/10"
              >
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
