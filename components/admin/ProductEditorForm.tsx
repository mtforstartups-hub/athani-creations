"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2, Plus, Save, Trash2 } from "lucide-react";
import { ImageUploadField } from "@/components/admin/ImageUploadField";
import { OCCASION_OPTIONS, SCENT_FAMILIES } from "@/lib/catalog-filters";
import type {
  CollectionRecord,
  ProductSpecification,
  ProductWithVariants,
} from "@/lib/db/queries";

interface VariantDraft {
  label: string;
  sku: string;
  retailPrice: string;
  bulk20Price: string;
  bulk50Price: string;
  burnOrProdTime: string;
}

interface ProductEditorFormProps {
  collections: CollectionRecord[];
  initialProduct?: ProductWithVariants;
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parseOptionalInt(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const num = Number.parseInt(trimmed, 10);
  return Number.isFinite(num) && num >= 0 ? num : null;
}

export function ProductEditorForm({
  collections,
  initialProduct,
}: ProductEditorFormProps) {
  const router = useRouter();
  const isEditing = Boolean(initialProduct);

  const [name, setName] = useState(initialProduct?.name ?? "");
  const [slug, setSlug] = useState(initialProduct?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(initialProduct));
  const [collectionId, setCollectionId] = useState(
    initialProduct?.collectionId ?? collections[0]?.id ?? 1
  );
  const [cataloguePage, setCataloguePage] = useState(
    initialProduct?.cataloguePage ? String(initialProduct.cataloguePage) : ""
  );
  const [subtitle, setSubtitle] = useState(initialProduct?.subtitle ?? "");
  const [description, setDescription] = useState(
    initialProduct?.description ?? ""
  );
  const [region, setRegion] = useState(initialProduct?.region ?? "");
  const [scentFamily, setScentFamily] = useState<string>(
    initialProduct?.scentFamily ?? SCENT_FAMILIES[0]
  );
  const [idealSpace, setIdealSpace] = useState(
    initialProduct?.idealSpace ?? "Evening Lounge"
  );
  const [intensity, setIntensity] = useState<"Subtle" | "Balanced" | "Rich">(
    initialProduct?.intensity ?? "Balanced"
  );
  const [scentNotesText, setScentNotesText] = useState(
    initialProduct?.scentNotes.join(", ") ?? ""
  );
  const [occasions, setOccasions] = useState<string[]>(
    initialProduct?.occasions ?? []
  );
  const [optionsNote, setOptionsNote] = useState(
    initialProduct?.optionsNote ?? ""
  );
  const [moqNote, setMoqNote] = useState(initialProduct?.moqNote ?? "");
  const [footnote, setFootnote] = useState(initialProduct?.footnote ?? "");
  const [priceOnEnquiry, setPriceOnEnquiry] = useState(
    initialProduct?.priceOnEnquiry ?? false
  );
  const [isFeatured, setIsFeatured] = useState(
    initialProduct?.isFeatured ?? false
  );
  const [isActive, setIsActive] = useState(initialProduct?.isActive ?? true);
  const [sortOrder, setSortOrder] = useState(
    String(initialProduct?.sortOrder ?? 0)
  );

  const [cardImage, setCardImage] = useState(initialProduct?.cardImage ?? "");
  const [altImage, setAltImage] = useState(initialProduct?.altImage ?? "");
  const [bannerImage, setBannerImage] = useState(
    initialProduct?.bannerImage ?? ""
  );

  const [specs, setSpecs] = useState<ProductSpecification[]>(
    initialProduct?.specifications.length
      ? initialProduct.specifications
      : [{ label: "Material", value: "" }]
  );

  const [variants, setVariants] = useState<VariantDraft[]>(
    initialProduct?.variants.length
      ? initialProduct.variants.map((v) => ({
          label: v.label,
          sku: v.sku ?? "",
          retailPrice: v.retailPrice !== null ? String(v.retailPrice) : "",
          bulk20Price: v.bulk20Price !== null ? String(v.bulk20Price) : "",
          bulk50Price: v.bulk50Price !== null ? String(v.bulk50Price) : "",
          burnOrProdTime: v.burnOrProdTime ?? "",
        }))
      : [
          {
            label: "Standard",
            sku: "",
            retailPrice: "",
            bulk20Price: "",
            bulk50Price: "",
            burnOrProdTime: "",
          },
        ]
  );

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  const toggleOccasion = (item: string) => {
    setOccasions((prev) =>
      prev.includes(item) ? prev.filter((o) => o !== item) : [...prev, item]
    );
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError(null);
    setSavedMessage(null);

    const payload = {
      slug: slug.trim(),
      collectionId,
      cataloguePage: parseOptionalInt(cataloguePage),
      name: name.trim(),
      subtitle: subtitle.trim(),
      description: description.trim(),
      specifications: specs.filter(
        (s) => s.label.trim().length > 0 && s.value.trim().length > 0
      ),
      optionsNote: optionsNote.trim() || null,
      moqNote: moqNote.trim() || null,
      footnote: footnote.trim() || null,
      priceOnEnquiry,
      region: region.trim(),
      scentFamily,
      scentNotes: scentNotesText
        .split(",")
        .map((n) => n.trim())
        .filter(Boolean),
      occasions,
      idealSpace: idealSpace.trim(),
      intensity,
      bannerImage: bannerImage.trim(),
      cardImage: cardImage.trim(),
      altImage: altImage.trim(),
      isFeatured,
      isActive,
      sortOrder: Number.parseInt(sortOrder, 10) || 0,
      variants: variants
        .filter((v) => v.label.trim().length > 0)
        .map((v) => ({
          label: v.label.trim(),
          sku: v.sku.trim() || null,
          retailPrice: parseOptionalInt(v.retailPrice),
          bulk20Price: parseOptionalInt(v.bulk20Price),
          bulk50Price: parseOptionalInt(v.bulk50Price),
          burnOrProdTime: v.burnOrProdTime.trim() || null,
        })),
    };

    try {
      const endpoint = isEditing
        ? `/api/admin/products/${initialProduct?.id}`
        : "/api/admin/products";
      const response = await fetch(endpoint, {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        id?: number;
        error?: string;
      };

      if (!response.ok || !result.ok) {
        setError(result.error ?? "Failed to save product.");
        return;
      }

      if (isEditing) {
        setSavedMessage("Product updated and storefront refreshed.");
        router.refresh();
      } else {
        router.push("/admin/products");
        router.refresh();
      }
    } catch {
      setError("Network error while saving product.");
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "mt-1 w-full rounded-sm border border-gold/35 bg-white px-3 py-2 text-sm text-espresso focus:border-gold focus:outline-none";
  const labelClass =
    "block text-[11px] font-semibold uppercase tracking-[0.12em] text-espresso";

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-espresso-muted hover:text-espresso"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Products</span>
          </Link>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-espresso">
            {isEditing ? `Edit ${initialProduct?.name}` : "Add New Product"}
          </h1>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 rounded-sm bg-obsidian px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold transition-colors hover:bg-obsidian/90 disabled:opacity-65"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Save className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{saving ? "Saving..." : "Save Product"}</span>
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-sm border border-terracotta/40 bg-terracotta/10 px-4 py-3 text-xs font-medium text-espresso"
        >
          {error}
        </div>
      )}

      {savedMessage && (
        <div
          role="status"
          className="rounded-sm border border-teal/40 bg-teal/10 px-4 py-3 text-xs font-medium text-teal"
        >
          {savedMessage}
        </div>
      )}

      {/* Core Information */}
      <section className="rounded-sm border border-gold/25 bg-white p-6">
        <h2 className="font-serif text-xl font-semibold text-espresso">
          Core Details
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <label htmlFor="prod-name" className={labelClass}>
              Product Name *
            </label>
            <input
              id="prod-name"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (!slugTouched) setSlug(slugify(e.target.value));
              }}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="prod-slug" className={labelClass}>
              URL Slug *
            </label>
            <input
              id="prod-slug"
              required
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(e.target.value);
              }}
              className={`${inputClass} font-mono text-xs`}
            />
          </div>

          <div>
            <label htmlFor="prod-col" className={labelClass}>
              Collection *
            </label>
            <select
              id="prod-col"
              value={collectionId}
              onChange={(e) => setCollectionId(Number(e.target.value))}
              className={inputClass}
            >
              {collections.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="prod-subtitle" className={labelClass}>
              Subtitle / Key Notes *
            </label>
            <input
              id="prod-subtitle"
              required
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="prod-region" className={labelClass}>
              Region *
            </label>
            <input
              id="prod-region"
              required
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              placeholder="Kannauj, Mysore..."
              className={inputClass}
            />
          </div>

          <div className="md:col-span-2 lg:col-span-3">
            <label htmlFor="prod-desc" className={labelClass}>
              Description *
            </label>
            <textarea
              id="prod-desc"
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="prod-scent" className={labelClass}>
              Fragrance Mood *
            </label>
            <select
              id="prod-scent"
              value={scentFamily}
              onChange={(e) => setScentFamily(e.target.value)}
              className={inputClass}
            >
              {SCENT_FAMILIES.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="prod-space" className={labelClass}>
              Ideal Space *
            </label>
            <input
              id="prod-space"
              required
              value={idealSpace}
              onChange={(e) => setIdealSpace(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="prod-intensity" className={labelClass}>
              Scent Throw
            </label>
            <select
              id="prod-intensity"
              value={intensity}
              onChange={(e) =>
                setIntensity(e.target.value as "Subtle" | "Balanced" | "Rich")
              }
              className={inputClass}
            >
              <option value="Subtle">Subtle</option>
              <option value="Balanced">Balanced</option>
              <option value="Rich">Rich</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="prod-notes" className={labelClass}>
              Scent Notes (comma separated)
            </label>
            <input
              id="prod-notes"
              value={scentNotesText}
              onChange={(e) => setScentNotesText(e.target.value)}
              placeholder="Damask Rose, Vetiver, Wild Amber"
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="prod-page" className={labelClass}>
                Cat. Page
              </label>
              <input
                id="prod-page"
                type="number"
                value={cataloguePage}
                onChange={(e) => setCataloguePage(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="prod-sort" className={labelClass}>
                Sort Order
              </label>
              <input
                id="prod-sort"
                type="number"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* Occasions */}
        <div className="mt-5">
          <p className={labelClass}>Occasions</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {OCCASION_OPTIONS.map((item) => {
              const checked = occasions.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleOccasion(item)}
                  className={`rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors ${
                    checked
                      ? "border-obsidian bg-obsidian text-gold"
                      : "border-gold/30 bg-sand/35 text-espresso hover:border-gold"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Toggles */}
        <div className="mt-6 flex flex-wrap gap-6 border-t border-gold/20 pt-5 text-xs font-semibold text-espresso">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="h-4 w-4 accent-obsidian"
            />
            <span>Active (visible on storefront)</span>
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
              className="h-4 w-4 accent-gold"
            />
            <span>Featured on Homepage</span>
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={priceOnEnquiry}
              onChange={(e) => setPriceOnEnquiry(e.target.checked)}
              className="h-4 w-4 accent-terracotta"
            />
            <span>Price on Enquiry (Bespoke quote)</span>
          </label>
        </div>
      </section>

      {/* Product Images (Auto-compressed to WebP in SQLite) */}
      <section className="rounded-sm border border-gold/25 bg-white p-6">
        <h2 className="font-serif text-xl font-semibold text-espresso">
          Product Images
        </h2>
        <p className="mt-1 text-xs text-espresso-muted">
          Uploaded images are automatically resized and compressed to WebP inside the database — no separate object storage needed.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
          <ImageUploadField
            label="Primary Image (Square)"
            value={cardImage}
            onChange={setCardImage}
            preset="card"
          />
          <ImageUploadField
            label="Alternate Angle (Square)"
            value={altImage}
            onChange={setAltImage}
            preset="alt"
          />
          <ImageUploadField
            label="Wide Banner (16:9)"
            value={bannerImage}
            onChange={setBannerImage}
            preset="banner"
          />
        </div>
      </section>

      {/* Variants & Pricing */}
      <section className="rounded-sm border border-gold/25 bg-white p-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-serif text-xl font-semibold text-espresso">
            Variants &amp; Pricing
          </h2>
          <button
            type="button"
            onClick={() =>
              setVariants((prev) => [
                ...prev,
                {
                  label: "",
                  sku: "",
                  retailPrice: "",
                  bulk20Price: "",
                  bulk50Price: "",
                  burnOrProdTime: "",
                },
              ])
            }
            className="inline-flex items-center gap-1.5 rounded-sm border border-gold/45 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-espresso hover:border-obsidian hover:bg-obsidian hover:text-gold"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add Variant</span>
          </button>
        </div>

        <div className="mt-4 space-y-4">
          {variants.map((variant, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 gap-3 rounded-sm border border-gold/20 bg-sand/30 p-4 sm:grid-cols-2 lg:grid-cols-6"
            >
              <div className="lg:col-span-2">
                <label className={labelClass}>Label *</label>
                <input
                  required
                  value={variant.label}
                  onChange={(e) => {
                    const next = [...variants];
                    next[idx] = { ...next[idx], label: e.target.value };
                    setVariants(next);
                  }}
                  placeholder="180g 1-Wick"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>SKU</label>
                <input
                  value={variant.sku}
                  onChange={(e) => {
                    const next = [...variants];
                    next[idx] = { ...next[idx], sku: e.target.value };
                    setVariants(next);
                  }}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Retail (₹)</label>
                <input
                  type="number"
                  value={variant.retailPrice}
                  onChange={(e) => {
                    const next = [...variants];
                    next[idx] = { ...next[idx], retailPrice: e.target.value };
                    setVariants(next);
                  }}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>20+ Bulk (₹)</label>
                <input
                  type="number"
                  value={variant.bulk20Price}
                  onChange={(e) => {
                    const next = [...variants];
                    next[idx] = { ...next[idx], bulk20Price: e.target.value };
                    setVariants(next);
                  }}
                  className={inputClass}
                />
              </div>
              <div className="flex items-end gap-2">
                <div className="flex-1">
                  <label className={labelClass}>50+ Floor (₹)</label>
                  <input
                    type="number"
                    value={variant.bulk50Price}
                    onChange={(e) => {
                      const next = [...variants];
                      next[idx] = { ...next[idx], bulk50Price: e.target.value };
                      setVariants(next);
                    }}
                    className={inputClass}
                  />
                </div>
                {variants.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setVariants((prev) => prev.filter((_, i) => i !== idx))
                    }
                    className="mb-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-terracotta/35 text-terracotta hover:bg-terracotta hover:text-white"
                    aria-label="Remove variant"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
              <div className="sm:col-span-2 lg:col-span-6">
                <label className={labelClass}>Burn / Production Time</label>
                <input
                  value={variant.burnOrProdTime}
                  onChange={(e) => {
                    const next = [...variants];
                    next[idx] = { ...next[idx], burnOrProdTime: e.target.value };
                    setVariants(next);
                  }}
                  placeholder="35h / 24h M&P / 4-6wk CP"
                  className={inputClass}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Specifications & Notes */}
      <section className="rounded-sm border border-gold/25 bg-white p-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-serif text-xl font-semibold text-espresso">
            Specifications &amp; Notes
          </h2>
          <button
            type="button"
            onClick={() =>
              setSpecs((prev) => [...prev, { label: "", value: "" }])
            }
            className="inline-flex items-center gap-1.5 rounded-sm border border-gold/45 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-espresso hover:border-obsidian hover:bg-obsidian hover:text-gold"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add Spec</span>
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {specs.map((spec, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <input
                value={spec.label}
                onChange={(e) => {
                  const next = [...specs];
                  next[idx] = { ...next[idx], label: e.target.value };
                  setSpecs(next);
                }}
                placeholder="Label (e.g. Wax)"
                className="w-1/3 rounded-sm border border-gold/35 bg-white px-3 py-2 text-sm text-espresso focus:border-gold focus:outline-none"
              />
              <input
                value={spec.value}
                onChange={(e) => {
                  const next = [...specs];
                  next[idx] = { ...next[idx], value: e.target.value };
                  setSpecs(next);
                }}
                placeholder="Value (e.g. 100% Soy Wax)"
                className="flex-1 rounded-sm border border-gold/35 bg-white px-3 py-2 text-sm text-espresso focus:border-gold focus:outline-none"
              />
              <button
                type="button"
                onClick={() =>
                  setSpecs((prev) => prev.filter((_, i) => i !== idx))
                }
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-terracotta/35 text-terracotta hover:bg-terracotta hover:text-white"
                aria-label="Remove specification"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label htmlFor="prod-optnote" className={labelClass}>
              Options Note
            </label>
            <input
              id="prod-optnote"
              value={optionsNote}
              onChange={(e) => setOptionsNote(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="prod-moqnote" className={labelClass}>
              MOQ Note
            </label>
            <input
              id="prod-moqnote"
              value={moqNote}
              onChange={(e) => setMoqNote(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="prod-footnote" className={labelClass}>
              Footnote
            </label>
            <input
              id="prod-footnote"
              value={footnote}
              onChange={(e) => setFootnote(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
      </section>
    </form>
  );
}
