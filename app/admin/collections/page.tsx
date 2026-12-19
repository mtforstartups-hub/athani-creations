import { Suspense } from "react";
import type { Metadata } from "next";
import { AdminProtectedLayout } from "@/components/admin/AdminProtectedLayout";
import { CollectionsManager } from "@/components/admin/CollectionsManager";
import { requireAdminSession } from "@/lib/auth/admin";
import { getAllCollections } from "@/lib/db/queries";

export const metadata: Metadata = {
  title: "Admin Collections",
  robots: { index: false, follow: false },
};

async function AdminCollectionsContent() {
  await requireAdminSession();
  const collections = await getAllCollections();

  return (
    <AdminProtectedLayout>
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">
          Storefront Sections
        </p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-espresso">
          Collections ({collections.length})
        </h1>
        <p className="mt-1.5 text-sm text-espresso-muted">
          Edit collection names, taglines, descriptions, display order, and hero banners.
        </p>
      </div>

      <div className="mt-7">
        <CollectionsManager initialCollections={collections} />
      </div>
    </AdminProtectedLayout>
  );
}

export default function AdminCollectionsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-ivory text-sm text-espresso-muted">
          Loading collections...
        </div>
      }
    >
      <AdminCollectionsContent />
    </Suspense>
  );
}
