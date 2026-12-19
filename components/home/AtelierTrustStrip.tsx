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
        <div className="grid grid-cols-3 divide-x divide-gold/35 md:flex md:flex-wrap md:items-center md:justify-center md:gap-x-10 md:gap-y-2.5 md:divide-x-0">
          {TRUST_ITEMS.map(({ label, icon: Icon }, idx) => (
            <div
              key={label}
              className="flex items-center justify-center md:gap-x-10"
            >
              <div className="flex flex-col items-center justify-center gap-1.5 px-2 text-center md:flex-row md:gap-2.5 md:px-0 md:text-left">
                <Icon
                  className="h-4 w-4 shrink-0 text-gold stroke-[1.7]"
                  aria-hidden="true"
                />
                <span className="text-[9.5px] font-semibold uppercase leading-snug tracking-[0.12em] text-espresso sm:text-[10px] md:text-[11px] md:tracking-[0.2em]">
                  {label}
                </span>
              </div>
              {idx < TRUST_ITEMS.length - 1 && (
                <span
                  className="hidden h-3.5 w-px bg-gold/45 md:inline-block"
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
