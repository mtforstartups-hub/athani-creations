import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminProtectedLayout } from "@/components/admin/AdminProtectedLayout";
import { ProductEditorForm } from "@/components/admin/ProductEditorForm";
import { requireAdminSession } from "@/lib/auth/admin";
import { getAllCollections, getProductById } from "@/lib/db/queries";

export const metadata: Metadata = {
  title: "Edit Product",
  robots: { index: false, follow: false },
};

async function EditProductContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdminSession();
  const { id: rawId } = await params;
  const id = Number.parseInt(rawId, 10);
  if (!Number.isFinite(id) || id <= 0) {
    notFound();
  }

  const [product, collections] = await Promise.all([
    getProductById(id),
    getAllCollections(),
  ]);

  if (!product) {
    notFound();
  }

  return (
    <AdminProtectedLayout>
      <ProductEditorForm collections={collections} initialProduct={product} />
    </AdminProtectedLayout>
  );
}

export default function AdminEditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-ivory text-sm text-espresso-muted">
          Loading product editor...
        </div>
      }
    >
      <EditProductContent params={params} />
    </Suspense>
  );
}
