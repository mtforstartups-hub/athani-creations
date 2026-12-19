"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  MessageCircle,
  Save,
  Search,
  Trash2,
} from "lucide-react";
import type { EnquiryRecord } from "@/lib/db/queries";
import { formatInr } from "@/lib/pricing";
import { getEffectiveUnitPrice } from "@/lib/types/enquiry";
import { ENQUIRY_STATUSES } from "@/lib/validation/admin";

interface EnquiriesInboxProps {
  initialEnquiries: EnquiryRecord[];
}

function buildCustomerReplyWhatsAppUrl(enquiry: EnquiryRecord): string {
  const digits = enquiry.phone.replace(/\D/g, "");
  const normalizedPhone = digits.length === 10 ? `91${digits}` : digits;
  const text = `Hello ${enquiry.customerName}, thank you for contacting Athani Creations regarding your enquiry (${enquiry.referenceCode}).`;
  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(text)}`;
}

const STATUS_BADGES: Record<string, string> = {
  new: "border-gold/50 bg-gold/15 text-obsidian",
  contacted: "border-teal/40 bg-teal/10 text-teal",
  quoted: "border-terracotta/40 bg-terracotta/10 text-terracotta",
  closed: "border-espresso/20 bg-sand text-espresso-muted",
};

export function EnquiriesInbox({ initialEnquiries }: EnquiriesInboxProps) {
  const router = useRouter();
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(
    initialEnquiries[0]?.id ?? null
  );
  const [notesDraft, setNotesDraft] = useState<Record<number, string>>({});
  const [busyId, setBusyId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return enquiries.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (q) {
        const hay = `${item.referenceCode} ${item.customerName} ${item.phone} ${item.email ?? ""} ${item.occasion ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [enquiries, statusFilter, query]);

  const handleUpdate = async (
    id: number,
    updates: { status?: string; internalNotes?: string }
  ) => {
    setBusyId(id);
    setError(null);
    try {
      const response = await fetch(`/api/admin/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      const payload = (await response.json()) as {
        ok?: boolean;
        error?: string;
      };
      if (!response.ok || !payload.ok) {
        setError(payload.error ?? "Failed to update enquiry.");
        return;
      }

      setEnquiries((prev) =>
        prev.map((row) =>
          row.id === id
            ? {
                ...row,
                status: updates.status ?? row.status,
                internalNotes:
                  updates.internalNotes !== undefined
                    ? updates.internalNotes
                    : row.internalNotes,
              }
            : row
        )
      );
      router.refresh();
    } catch {
      setError("Network error while updating enquiry.");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (enquiry: EnquiryRecord) => {
    const confirmed = window.confirm(
      `Delete enquiry ${enquiry.referenceCode} from ${enquiry.customerName}?`
    );
    if (!confirmed) return;

    setBusyId(enquiry.id);
    setError(null);
    try {
      const response = await fetch(`/api/admin/enquiries/${enquiry.id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        setError("Could not delete enquiry.");
        return;
      }
      setEnquiries((prev) => prev.filter((row) => row.id !== enquiry.id));
      router.refresh();
    } catch {
      setError("Network error while deleting enquiry.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      {/* Filter Tabs & Search */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {(["all", ...ENQUIRY_STATUSES] as const).map((status) => {
            const count =
              status === "all"
                ? enquiries.length
                : enquiries.filter((e) => e.status === status).length;
            const isActive = statusFilter === status;

            return (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`rounded-sm border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                  isActive
                    ? "border-obsidian bg-obsidian text-gold"
                    : "border-gold/30 bg-white text-espresso-muted hover:border-gold hover:text-espresso"
                }`}
              >
                {status} ({count})
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search reference, name, phone..."
            className="w-full rounded-sm border border-gold/35 bg-white py-2 pl-9 pr-3 text-sm text-espresso focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-4 rounded-sm border border-terracotta/40 bg-terracotta/10 px-4 py-2.5 text-xs font-medium text-espresso"
        >
          {error}
        </div>
      )}

      {/* Enquiries List */}
      <div className="mt-6 space-y-4">
        {filtered.map((enquiry) => {
          const isOpen = expandedId === enquiry.id;
          const isBusy = busyId === enquiry.id;
          const draftNote =
            notesDraft[enquiry.id] ?? enquiry.internalNotes ?? "";

          return (
            <div
              key={enquiry.id}
              className="overflow-hidden rounded-sm border border-gold/25 bg-white"
            >
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : enquiry.id)}
                className="flex w-full flex-wrap items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-sand/25"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs font-semibold text-obsidian">
                    {enquiry.referenceCode}
                  </span>
                  <span
                    className={`rounded-sm border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] ${
                      STATUS_BADGES[enquiry.status] ?? STATUS_BADGES.new
                    }`}
                  >
                    {enquiry.status}
                  </span>
                  <span className="font-serif text-base font-semibold text-espresso">
                    {enquiry.customerName}
                  </span>
                  <span className="text-xs text-espresso-muted">
                    {enquiry.phone}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="rounded-sm bg-sand/70 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-espresso-muted">
                    {enquiry.type}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-gold transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-gold/20 bg-sand/20 p-5">
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    {/* Customer Details & Message */}
                    <div className="space-y-4 lg:col-span-7">
                      <dl className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
                        <div>
                          <dt className="font-semibold uppercase tracking-[0.12em] text-espresso-muted">
                            Email
                          </dt>
                          <dd className="mt-0.5 text-espresso">
                            {enquiry.email || "—"}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-semibold uppercase tracking-[0.12em] text-espresso-muted">
                            City
                          </dt>
                          <dd className="mt-0.5 text-espresso">
                            {enquiry.city || "—"}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-semibold uppercase tracking-[0.12em] text-espresso-muted">
                            Occasion
                          </dt>
                          <dd className="mt-0.5 text-espresso">
                            {enquiry.occasion || "—"}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-semibold uppercase tracking-[0.12em] text-espresso-muted">
                            Target Dispatch Date
                          </dt>
                          <dd className="mt-0.5 text-espresso">
                            {enquiry.targetDispatchDate || "—"}
                          </dd>
                        </div>
                        {enquiry.estimatedQuantity && (
                          <div>
                            <dt className="font-semibold uppercase tracking-[0.12em] text-espresso-muted">
                              Estimated Quantity
                            </dt>
                            <dd className="mt-0.5 text-espresso">
                              {enquiry.estimatedQuantity}
                            </dd>
                          </div>
                        )}
                      </dl>

                      {enquiry.message && (
                        <div className="rounded-sm border border-gold/20 bg-white p-3.5 text-xs leading-relaxed text-espresso">
                          <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-teal">
                            Customer Message
                          </p>
                          <p>{enquiry.message}</p>
                        </div>
                      )}

                      {enquiry.items.length > 0 && (
                        <div className="rounded-sm border border-gold/20 bg-white p-3.5">
                          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-teal">
                            Shortlisted Items ({enquiry.items.length})
                          </p>
                          <ul className="divide-y divide-gold/15 text-xs">
                            {enquiry.items.map((item, idx) => {
                              const { unitPrice } = getEffectiveUnitPrice(item);
                              return (
                                <li
                                  key={`${item.key}-${idx}`}
                                  className="flex items-center justify-between gap-3 py-2"
                                >
                                  <span>
                                    <strong className="font-semibold text-espresso">
                                      {item.name}
                                    </strong>{" "}
                                    <span className="text-espresso-muted">
                                      ({[item.variantLabel, item.optionLabel].filter(Boolean).join(" · ") || "Standard"}) × {item.quantity}
                                    </span>
                                  </span>
                                  <span className="shrink-0 font-medium text-espresso">
                                    {unitPrice !== null
                                      ? formatInr(unitPrice * item.quantity)
                                      : "Quote"}
                                  </span>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      )}
                    </div>

                    {/* Status, Notes & Actions */}
                    <div className="space-y-4 lg:col-span-5">
                      <div>
                        <label className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-espresso-muted">
                          Status
                        </label>
                        <select
                          value={enquiry.status}
                          disabled={isBusy}
                          onChange={(e) =>
                            handleUpdate(enquiry.id, { status: e.target.value })
                          }
                          className="mt-1 w-full rounded-sm border border-gold/35 bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-espresso focus:border-gold focus:outline-none"
                        >
                          {ENQUIRY_STATUSES.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-espresso-muted">
                          Internal Notes
                        </label>
                        <textarea
                          rows={3}
                          value={draftNote}
                          onChange={(e) =>
                            setNotesDraft((prev) => ({
                              ...prev,
                              [enquiry.id]: e.target.value,
                            }))
                          }
                          placeholder="Proposal sent, sample requested, follow-up date..."
                          className="mt-1 w-full rounded-sm border border-gold/35 bg-white px-3 py-2 text-xs text-espresso focus:border-gold focus:outline-none"
                        />
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() =>
                            handleUpdate(enquiry.id, {
                              internalNotes: draftNote,
                            })
                          }
                          className="mt-2 inline-flex items-center gap-1.5 rounded-sm border border-gold/45 bg-ivory px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-espresso transition-colors hover:border-obsidian hover:bg-obsidian hover:text-gold disabled:opacity-50"
                        >
                          <Save className="h-3 w-3" aria-hidden="true" />
                          <span>Save Notes</span>
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 border-t border-gold/20 pt-4">
                        <a
                          href={buildCustomerReplyWhatsAppUrl(enquiry)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-obsidian px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold transition-colors hover:bg-obsidian/90"
                        >
                          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Reply on WhatsApp</span>
                        </a>

                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleDelete(enquiry)}
                          aria-label={`Delete enquiry ${enquiry.referenceCode}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-terracotta/35 text-terracotta transition-colors hover:bg-terracotta hover:text-white disabled:opacity-50"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="rounded-sm border border-gold/25 bg-white px-6 py-12 text-center text-sm text-espresso-muted">
            No enquiries found for this filter.
          </div>
        )}
      </div>
    </div>
  );
}
