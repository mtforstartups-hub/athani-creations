import { Suspense } from "react";
import type { Metadata } from "next";
import { AdminProtectedLayout } from "@/components/admin/AdminProtectedLayout";
import { ProductEditorForm } from "@/components/admin/ProductEditorForm";
import { requireAdminSession } from "@/lib/auth/admin";
import { getAllCollections } from "@/lib/db/queries";

export const metadata: Metadata = {
  title: "Add New Product",
  robots: { index: false, follow: false },
};

async function NewProductContent() {
  await requireAdminSession();
  const collections = await getAllCollections();

  return (
    <AdminProtectedLayout>
      <ProductEditorForm collections={collections} />
    </AdminProtectedLayout>
  );
}

export default function AdminNewProductPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-ivory text-sm text-espresso-muted">
          Loading editor...
        </div>
      }
    >
      <NewProductContent />
    </Suspense>
  );
}
