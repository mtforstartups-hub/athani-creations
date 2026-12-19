"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { CONCIERGE } from "@/lib/brand";
import { OCCASION_OPTIONS } from "@/lib/catalog-filters";
import type { EnquiryBagItem } from "@/lib/types/enquiry";
import { buildReferenceWhatsAppUrl } from "@/lib/whatsapp";

interface EnquiryFormProps {
  type: "product" | "bag" | "bespoke" | "general";
  items?: EnquiryBagItem[];
  contextLabel?: string;
  compact?: boolean;
  onSubmitted?: (referenceCode: string) => void;
}

export function EnquiryForm({
  type,
  items,
  contextLabel,
  compact = false,
  onSubmitted,
}: EnquiryFormProps) {
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [occasion, setOccasion] = useState("");
  const [estimatedQuantity, setEstimatedQuantity] = useState("");
  const [targetDispatchDate, setTargetDispatchDate] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    setFieldErrors({});

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          customerName,
          phone,
          email,
          city,
          occasion,
          estimatedQuantity,
          targetDispatchDate,
          message,
          items: items && items.length > 0 ? items : undefined,
          website,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        referenceCode?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !payload.ok || !payload.referenceCode) {
        if (payload.fieldErrors) setFieldErrors(payload.fieldErrors);
        setError(
          payload.error ??
            "Could not submit your enquiry. Please try again or reach us on WhatsApp."
        );
        return;
      }

      setSubmittedRef(payload.referenceCode);
      onSubmitted?.(payload.referenceCode);
    } catch {
      setError(
        "Network error while submitting your enquiry. Please try again or reach us on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    const followUpUrl = buildReferenceWhatsAppUrl(
      submittedRef,
      customerName || "Guest",
      contextLabel ??
        (items && items.length === 1 ? items[0].name : undefined)
    );

    return (
      <div className="rounded-sm border border-gold/35 bg-sand/45 p-6 text-center">
        <CheckCircle2
          className="mx-auto h-10 w-10 text-teal"
          aria-hidden="true"
        />
        <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">
          Enquiry Received
        </p>
        <h3 className="mt-1.5 font-serif text-2xl font-semibold text-espresso">
          Thank you, {customerName}
        </h3>
        <p className="mt-2 text-xs text-espresso-muted">
          Reference Code:
        </p>
        <p className="mt-1 inline-block rounded-sm border border-gold/40 bg-ivory px-4 py-1.5 font-mono text-sm font-semibold tracking-wider text-obsidian">
          {submittedRef}
        </p>
        <p className="mx-auto mt-4 max-w-sm text-xs leading-relaxed text-espresso-muted">
          Our concierge has saved your enquiry and will respond{" "}
          <strong className="font-semibold text-espresso">
            {CONCIERGE.responseCommitment.toLowerCase()}
          </strong>
        </p>

        <a
          href={followUpUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-sm bg-obsidian px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold transition-colors hover:bg-obsidian/90"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Follow up on WhatsApp</span>
        </a>
      </div>
    );
  }

  const inputClass =
    "mt-1.5 w-full rounded-sm border border-gold/35 bg-white/90 px-3.5 py-2.5 text-sm text-espresso placeholder:text-espresso-muted/65 focus:border-gold focus:outline-none";
  const labelClass =
    "block text-[11px] font-semibold uppercase tracking-[0.14em] text-espresso";

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* Hidden Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`website-${type}`}>Website</label>
        <input
          id={`website-${type}`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-sm border border-terracotta/40 bg-terracotta/10 px-3.5 py-2.5 text-xs font-medium text-espresso"
        >
          {error}
        </div>
      )}

      <div className={`grid grid-cols-1 gap-4 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"}`}>
        <div>
          <label htmlFor={`name-${type}`} className={labelClass}>
            Full Name <span className="text-terracotta">*</span>
          </label>
          <input
            id={`name-${type}`}
            type="text"
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Your name"
            className={inputClass}
          />
          {fieldErrors.customerName && (
            <p className="mt-1 text-xs text-terracotta">
              {fieldErrors.customerName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`phone-${type}`} className={labelClass}>
            Phone / WhatsApp <span className="text-terracotta">*</span>
          </label>
          <input
            id={`phone-${type}`}
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className={inputClass}
          />
          {fieldErrors.phone && (
            <p className="mt-1 text-xs text-terracotta">{fieldErrors.phone}</p>
          )}
        </div>
      </div>

      <div className={`grid grid-cols-1 gap-4 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"}`}>
        <div>
          <label htmlFor={`email-${type}`} className={labelClass}>
            Email <span className="font-normal text-espresso-muted">(Optional)</span>
          </label>
          <input
            id={`email-${type}`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputClass}
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-terracotta">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor={`city-${type}`} className={labelClass}>
            City <span className="font-normal text-espresso-muted">(Optional)</span>
          </label>
          <input
            id={`city-${type}`}
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Delhi NCR, Mumbai..."
            className={inputClass}
          />
        </div>
      </div>

      <div className={`grid grid-cols-1 gap-4 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"}`}>
        <div>
          <label htmlFor={`occasion-${type}`} className={labelClass}>
            Occasion <span className="font-normal text-espresso-muted">(Optional)</span>
          </label>
          <select
            id={`occasion-${type}`}
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
            className={inputClass}
          >
            <option value="">Select occasion</option>
            {OCCASION_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
            <option value="Custom Event / Other">Custom Event / Other</option>
          </select>
        </div>

        <div>
          <label htmlFor={`dispatch-${type}`} className={labelClass}>
            Target Dispatch Date{" "}
            <span className="font-normal text-espresso-muted">(Optional)</span>
          </label>
          <input
            id={`dispatch-${type}`}
            type="date"
            value={targetDispatchDate}
            onChange={(e) => setTargetDispatchDate(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-[10px] text-espresso-muted">
            Standard nationwide dispatch window: {CONCIERGE.dispatchWindow}.
          </p>
        </div>
      </div>

      {type === "bespoke" && (
        <div>
          <label htmlFor={`qty-${type}`} className={labelClass}>
            Estimated Quantity{" "}
            <span className="font-normal text-espresso-muted">(Optional)</span>
          </label>
          <input
            id={`qty-${type}`}
            type="text"
            value={estimatedQuantity}
            onChange={(e) => setEstimatedQuantity(e.target.value)}
            placeholder="e.g. 25, 50, 150+ units"
            className={inputClass}
          />
        </div>
      )}

      <div>
        <label htmlFor={`message-${type}`} className={labelClass}>
          Customisation or Notes{" "}
          <span className="font-normal text-espresso-muted">(Optional)</span>
        </label>
        <textarea
          id={`message-${type}`}
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Custom tags, packaging preference, scent pairing, or any questions..."
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-obsidian px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold transition-colors hover:bg-obsidian/90 disabled:cursor-not-allowed disabled:opacity-65"
      >
        {submitting && (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        )}
        <span>{submitting ? "Submitting Enquiry..." : "Submit Enquiry"}</span>
      </button>

      <p className="text-center text-[11px] text-espresso-muted">
        Response commitment: {CONCIERGE.responseCommitment}
      </p>
    </form>
  );
}
