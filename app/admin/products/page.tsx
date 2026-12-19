import { Suspense } from "react";
import type { Metadata } from "next";
import { AdminProtectedLayout } from "@/components/admin/AdminProtectedLayout";
import { ProductsTable } from "@/components/admin/ProductsTable";
import { requireAdminSession } from "@/lib/auth/admin";
import {
  getAllCollections,
  getAllProductsWithVariants,
} from "@/lib/db/queries";

export const metadata: Metadata = {
  title: "Admin Products",
  robots: { index: false, follow: false },
};

async function AdminProductsContent() {
  await requireAdminSession();
  const [products, collections] = await Promise.all([
    getAllProductsWithVariants({ includeInactive: true }),
    getAllCollections(),
  ]);

  return (
    <AdminProtectedLayout>
      <ProductsTable initialProducts={products} collections={collections} />
    </AdminProtectedLayout>
  );
}

export default function AdminProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-ivory text-sm text-espresso-muted">
          Loading products...
        </div>
      }
    >
      <AdminProductsContent />
    </Suspense>
  );
}
