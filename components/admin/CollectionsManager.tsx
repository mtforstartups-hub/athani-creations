"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save } from "lucide-react";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import type { CollectionRecord } from "@/lib/db/queries";

interface CollectionsManagerProps {
  initialCollections: CollectionRecord[];
}

export function CollectionsManager({
  initialCollections,
}: CollectionsManagerProps) {
  const router = useRouter();
  const [items, setItems] = useState(initialCollections);
  const [savingId, setSavingId] = useState<number | null>(null);
  const [statusById, setStatusById] = useState<
    Record<number, { type: "ok" | "error"; text: string }>
  >({});

  const updateField = <K extends keyof CollectionRecord>(
    id: number,
    key: K,
    value: CollectionRecord[K]
  ) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [key]: value } : item))
    );
  };

  const handleSave = async (col: CollectionRecord) => {
    setSavingId(col.id);
    setStatusById((prev) => {
      const copy = { ...prev };
      delete copy[col.id];
      return copy;
    });

    try {
      const response = await fetch(`/api/admin/collections/${col.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: col.name,
          tagline: col.tagline,
          description: col.description,
          heroImage: col.heroImage,
          sortOrder: col.sortOrder,
        }),
      });
      const payload = (await response.json()) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        setStatusById((prev) => ({
          ...prev,
          [col.id]: {
            type: "error",
            text: payload.error ?? "Failed to update collection.",
          },
        }));
        return;
      }

      setStatusById((prev) => ({
        ...prev,
        [col.id]: {
          type: "ok",
          text: "Saved & storefront refreshed.",
        },
      }));
      router.refresh();
    } catch {
      setStatusById((prev) => ({
        ...prev,
        [col.id]: {
          type: "error",
          text: "Network error while saving.",
        },
      }));
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {items.map((col) => {
        const isSaving = savingId === col.id;
        const status = statusById[col.id];

        return (
          <div
            key={col.id}
            className="grid grid-cols-1 gap-6 rounded-sm border border-gold/25 bg-white p-6 lg:grid-cols-12"
          >
            <div className="lg:col-span-4">
              <ImageUploadField
                label="Hero Banner (16:9)"
                value={col.heroImage}
                onChange={(url) => updateField(col.id, "heroImage", url)}
                preset="banner"
              />
            </div>

            <div className="space-y-4 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-[11px] text-teal">/{col.slug}</p>
                <div className="flex items-center gap-3">
                  {status && (
                    <span
                      className={`text-xs font-medium ${
                        status.type === "ok" ? "text-teal" : "text-terracotta"
                      }`}
                    >
                      {status.text}
                    </span>
                  )}
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={() => handleSave(col)}
                    className="inline-flex items-center gap-2 rounded-sm bg-obsidian px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold transition-colors hover:bg-obsidian/90 disabled:opacity-60"
                  >
                    {isSaving ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    ) : (
                      <Save className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{isSaving ? "Saving..." : "Save Changes"}</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                <div className="sm:col-span-3">
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-espresso">
                    Collection Name
                  </label>
                  <input
                    value={col.name}
                    onChange={(e) => updateField(col.id, "name", e.target.value)}
                    className="mt-1 w-full rounded-sm border border-gold/35 bg-white px-3 py-2 text-sm text-espresso focus:border-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-espresso">
                    Sort Order
                  </label>
                  <input
                    type="number"
                    value={col.sortOrder}
                    onChange={(e) =>
                      updateField(
                        col.id,
                        "sortOrder",
                        Number.parseInt(e.target.value, 10) || 0
                      )
                    }
                    className="mt-1 w-full rounded-sm border border-gold/35 bg-white px-3 py-2 text-sm text-espresso focus:border-gold focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-espresso">
                  Tagline
                </label>
                <input
                  value={col.tagline}
                  onChange={(e) => updateField(col.id, "tagline", e.target.value)}
                  className="mt-1 w-full rounded-sm border border-gold/35 bg-white px-3 py-2 text-sm text-espresso focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-espresso">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={col.description}
                  onChange={(e) =>
                    updateField(col.id, "description", e.target.value)
                  }
                  className="mt-1 w-full rounded-sm border border-gold/35 bg-white px-3 py-2 text-sm text-espresso focus:border-gold focus:outline-none"
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
