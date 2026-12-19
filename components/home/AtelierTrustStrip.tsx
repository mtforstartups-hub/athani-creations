import { Flame, Landmark, Truck } from "lucide-react";

const TRUST_ITEMS = [
  { label: "ARTISANAL INTEGRITY", icon: Flame },
  { label: "HERITAGE PROVENANCE", icon: Landmark },
  { label: "PAN-INDIA DELIVERY", icon: Truck },
] as const;

export function AtelierTrustStrip() {
  return (
    <section
      className="border-b border-gold/25 bg-sand/65 text-espresso"
      aria-label="Atelier guarantees"
    >
      <div className="site-container py-4">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 sm:gap-x-10">
          {TRUST_ITEMS.map(({ label, icon: Icon }, idx) => (
            <div key={label} className="flex items-center gap-x-6 sm:gap-x-10">
              <div className="flex items-center gap-2.5">
                <Icon
                  className="h-4 w-4 shrink-0 text-gold stroke-[1.7]"
                  aria-hidden="true"
                />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-espresso">
                  {label}
                </span>
              </div>
              {idx < TRUST_ITEMS.length - 1 && (
                <span
                  className="hidden h-3.5 w-px bg-gold/45 sm:inline-block"
                  aria-hidden="true"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
