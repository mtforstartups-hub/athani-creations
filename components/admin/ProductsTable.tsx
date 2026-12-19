"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Pencil, Plus, Search, Star, Trash2 } from "lucide-react";
import type { CollectionRecord, ProductWithVariants } from "@/lib/db/queries";
import { getAssetUrl } from "@/lib/media";
import { getProductPriceSummary } from "@/lib/pricing";

interface ProductsTableProps {
  initialProducts: ProductWithVariants[];
  collections: CollectionRecord[];
}

export function ProductsTable({
  initialProducts,
  collections,
}: ProductsTableProps) {
  const router = useRouter();
  const [products, setProducts] = useState(initialProducts);
  const [query, setQuery] = useState("");
  const [collectionFilter, setCollectionFilter] = useState("");
  const [busyId, setBusyId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (collectionFilter && p.collectionSlug !== collectionFilter) return false;
      if (q) {
        const hay = `${p.name} ${p.subtitle} ${p.region} ${p.collectionName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [products, query, collectionFilter]);

  const toUpdatePayload = (
    p: ProductWithVariants,
    overrides: Partial<{ isActive: boolean; isFeatured: boolean }>
  ) => ({
    slug: p.slug,
    collectionId: p.collectionId,
    cataloguePage: p.cataloguePage,
    name: p.name,
    subtitle: p.subtitle,
    description: p.description,
    specifications: p.specifications,
    optionsNote: p.optionsNote,
    moqNote: p.moqNote,
    footnote: p.footnote,
    priceOnEnquiry: p.priceOnEnquiry,
    region: p.region,
    scentFamily: p.scentFamily,
    scentNotes: p.scentNotes,
    occasions: p.occasions,
    idealSpace: p.idealSpace,
    intensity: p.intensity,
    bannerImage: p.bannerImage,
    cardImage: p.cardImage,
    altImage: p.altImage,
    isFeatured: overrides.isFeatured ?? p.isFeatured,
    isActive: overrides.isActive ?? p.isActive,
    sortOrder: p.sortOrder,
    variants: p.variants.map((v) => ({
      label: v.label,
      sku: v.sku,
      retailPrice: v.retailPrice,
      bulk20Price: v.bulk20Price,
      bulk50Price: v.bulk50Price,
      burnOrProdTime: v.burnOrProdTime,
    })),
  });

  const handleToggle = async (
    product: ProductWithVariants,
    field: "isActive" | "isFeatured"
  ) => {
    setBusyId(product.id);
    setError(null);
    const nextValue = !product[field];

    try {
      const response = await fetch(`/api/admin/products/${product.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toUpdatePayload(product, { [field]: nextValue })),
      });
      const payload = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !payload.ok) {
        setError(payload.error ?? "Failed to update product.");
        return;
      }

      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? { ...p, [field]: nextValue } : p))
      );
      router.refresh();
    } catch {
      setError("Network error while updating product.");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (product: ProductWithVariants) => {
    const confirmed = window.confirm(
      `Delete "${product.name}" permanently? This cannot be undone.`
    );
    if (!confirmed) return;

    setBusyId(product.id);
    setError(null);
    try {
      const response = await fetch(`/api/admin/products/${product.id}`, {
        method: "DELETE",
      });
      const payload = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !payload.ok) {
        setError(payload.error ?? "Failed to delete product.");
        return;
      }
      setProducts((prev) => prev.filter((p) => p.id !== product.id));
      router.refresh();
    } catch {
      setError("Network error while deleting product.");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      {/* Header Toolbar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">
            Catalogue Manager
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-espresso">
            Products ({products.length})
          </h1>
        </div>

        <Link
          href="/admin/products/new"
          className="inline-flex items-center justify-center gap-2 rounded-sm bg-obsidian px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold transition-colors hover:bg-obsidian/90"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add New Product</span>
        </Link>
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-sm">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-sm border border-gold/35 bg-white py-2 pl-9 pr-3 text-sm text-espresso focus:border-gold focus:outline-none"
          />
        </div>

        <select
          value={collectionFilter}
          onChange={(e) => setCollectionFilter(e.target.value)}
          className="rounded-sm border border-gold/35 bg-white px-3 py-2 text-sm text-espresso focus:border-gold focus:outline-none"
        >
          <option value="">All Collections</option>
          {collections.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-4 rounded-sm border border-terracotta/40 bg-terracotta/10 px-4 py-2.5 text-xs font-medium text-espresso"
        >
          {error}
        </div>
      )}

      {/* Table */}
      <div className="mt-6 overflow-hidden rounded-sm border border-gold/25 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-xs">
            <thead className="border-b border-gold/25 bg-sand/55 text-[10px] uppercase tracking-[0.14em] text-espresso-muted">
              <tr>
                <th className="px-4 py-3 font-semibold">Product</th>
                <th className="px-4 py-3 font-semibold">Collection</th>
                <th className="px-4 py-3 font-semibold">Pricing</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold text-center">Featured</th>
                <th className="px-4 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gold/15">
              {filtered.map((product) => {
                const { retailLabel, bulkLabel } = getProductPriceSummary(product);
                const isBusy = busyId === product.id;

                return (
                  <tr
                    key={product.id}
                    className={`transition-colors hover:bg-sand/20 ${
                      !product.isActive ? "opacity-60" : ""
                    }`}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-sm border border-gold/20 bg-sand">
                          <Image
                            src={getAssetUrl(product.cardImage)}
                            alt={product.name}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-serif text-sm font-semibold text-espresso">
                            {product.name}
                          </p>
                          <p className="truncate text-[11px] text-espresso-muted">
                            {product.region} · {product.subtitle}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-3 text-espresso-muted">
                      {product.collectionName}
                    </td>

                    <td className="px-4 py-3">
                      <p className="font-semibold text-espresso">{retailLabel}</p>
                      {bulkLabel && (
                        <p className="text-[10px] text-terracotta">{bulkLabel}</p>
                      )}
                    </td>

                    <td className="px-4 py-3">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleToggle(product, "isActive")}
                        className={`rounded-sm border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                          product.isActive
                            ? "border-teal/40 bg-teal/10 text-teal hover:bg-teal/20"
                            : "border-espresso/20 bg-sand/70 text-espresso-muted hover:text-espresso"
                        }`}
                      >
                        {product.isActive ? "Active" : "Hidden"}
                      </button>
                    </td>

                    <td className="px-4 py-3 text-center">
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleToggle(product, "isFeatured")}
                        aria-label={
                          product.isFeatured
                            ? `Unfeature ${product.name}`
                            : `Feature ${product.name}`
                        }
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-sm border transition-colors ${
                          product.isFeatured
                            ? "border-gold bg-gold/15 text-gold"
                            : "border-gold/25 text-espresso-muted/50 hover:border-gold hover:text-gold"
                        }`}
                      >
                        <Star
                          className={`h-3.5 w-3.5 ${
                            product.isFeatured ? "fill-gold" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </td>

                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-2">
                        <Link
                          href={`/admin/products/${product.id}`}
                          className="inline-flex items-center gap-1 rounded-sm border border-gold/40 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-espresso transition-colors hover:border-obsidian hover:bg-obsidian hover:text-gold"
                        >
                          <Pencil className="h-3 w-3" aria-hidden="true" />
                          <span>Edit</span>
                        </Link>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleDelete(product)}
                          aria-label={`Delete ${product.name}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-sm border border-terracotta/30 text-terracotta transition-colors hover:bg-terracotta hover:text-white disabled:opacity-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-10 text-center text-sm text-espresso-muted"
                  >
                    No products match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
