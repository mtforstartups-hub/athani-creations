import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  FolderKanban,
  ImageIcon,
  Inbox,
  Package,
  Plus,
} from "lucide-react";
import { AdminProtectedLayout } from "@/components/admin/AdminProtectedLayout";
import { requireAdminSession } from "@/lib/auth/admin";
import { getAdminDashboardStats, getAllEnquiries } from "@/lib/db/queries";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

const STATUS_BADGES: Record<string, string> = {
  new: "border-gold/50 bg-gold/15 text-obsidian",
  contacted: "border-teal/40 bg-teal/10 text-teal",
  quoted: "border-terracotta/40 bg-terracotta/10 text-terracotta",
  closed: "border-espresso/20 bg-sand text-espresso-muted",
};

async function DashboardContent() {
  await requireAdminSession();
  const [stats, enquiries] = await Promise.all([
    getAdminDashboardStats(),
    getAllEnquiries(),
  ]);

  const recentEnquiries = enquiries.slice(0, 5);

  return (
    <AdminProtectedLayout>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">
            Atelier Overview
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-espresso">
            Dashboard
          </h1>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/products/new"
            className="inline-flex items-center gap-2 rounded-sm bg-obsidian px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold transition-colors hover:bg-obsidian/90"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add New Product</span>
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-sm border border-gold/25 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-espresso-muted">
              Active Products
            </p>
            <Package className="h-4 w-4 text-gold" aria-hidden="true" />
          </div>
          <p className="mt-3 font-serif text-3xl font-semibold text-espresso">
            {stats.activeProducts}
          </p>
          <p className="mt-1 text-xs text-espresso-muted">
            of {stats.totalProducts} total in catalogue
          </p>
        </div>

        <div className="rounded-sm border border-gold/25 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-espresso-muted">
              Collections
            </p>
            <FolderKanban className="h-4 w-4 text-gold" aria-hidden="true" />
          </div>
          <p className="mt-3 font-serif text-3xl font-semibold text-espresso">
            {stats.totalCollections}
          </p>
          <p className="mt-1 text-xs text-espresso-muted">
            Curated storefront collections
          </p>
        </div>

        <div className="rounded-sm border border-gold/25 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-espresso-muted">
              New Enquiries
            </p>
            <Inbox className="h-4 w-4 text-teal" aria-hidden="true" />
          </div>
          <p className="mt-3 font-serif text-3xl font-semibold text-espresso">
            {stats.newEnquiries}
          </p>
          <p className="mt-1 text-xs text-espresso-muted">
            of {stats.totalEnquiries} total received
          </p>
        </div>

        <div className="rounded-sm border border-gold/25 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-espresso-muted">
              Uploaded WebP Media
            </p>
            <ImageIcon className="h-4 w-4 text-terracotta" aria-hidden="true" />
          </div>
          <p className="mt-3 font-serif text-3xl font-semibold text-espresso">
            {stats.uploadedMediaCount}
          </p>
          <p className="mt-1 text-xs text-espresso-muted">
            Stored compressed in SQLite
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
        <Link
          href="/admin/products/new"
          className="group flex items-center justify-between rounded-sm border border-gold/25 bg-sand/45 p-4 transition-colors hover:border-gold hover:bg-sand/80"
        >
          <div>
            <p className="font-serif text-lg font-semibold text-espresso">
              Add New Product
            </p>
            <p className="text-xs text-espresso-muted">
              Upload WebP images, variants &amp; specs
            </p>
          </div>
          <ArrowRight
            className="h-4 w-4 text-espresso-muted transition-transform group-hover:translate-x-0.5 group-hover:text-obsidian"
            aria-hidden="true"
          />
        </Link>

        <Link
          href="/admin/enquiries"
          className="group flex items-center justify-between rounded-sm border border-gold/25 bg-sand/45 p-4 transition-colors hover:border-gold hover:bg-sand/80"
        >
          <div>
            <p className="font-serif text-lg font-semibold text-espresso">
              Review Enquiries
            </p>
            <p className="text-xs text-espresso-muted">
              Update statuses &amp; reply on WhatsApp
            </p>
          </div>
          <ArrowRight
            className="h-4 w-4 text-espresso-muted transition-transform group-hover:translate-x-0.5 group-hover:text-obsidian"
            aria-hidden="true"
          />
        </Link>

        <Link
          href="/admin/collections"
          className="group flex items-center justify-between rounded-sm border border-gold/25 bg-sand/45 p-4 transition-colors hover:border-gold hover:bg-sand/80"
        >
          <div>
            <p className="font-serif text-lg font-semibold text-espresso">
              Manage Collections
            </p>
            <p className="text-xs text-espresso-muted">
              Edit hero banners, taglines &amp; order
            </p>
          </div>
          <ArrowRight
            className="h-4 w-4 text-espresso-muted transition-transform group-hover:translate-x-0.5 group-hover:text-obsidian"
            aria-hidden="true"
          />
        </Link>
      </div>

      {/* Recent 5 Enquiries */}
      <section className="mt-8 rounded-sm border border-gold/25 bg-white">
        <div className="flex items-center justify-between border-b border-gold/20 px-5 py-4">
          <div>
            <h2 className="font-serif text-xl font-semibold text-espresso">
              Recent Enquiries
            </h2>
            <p className="text-xs text-espresso-muted">
              Latest 5 customer submissions from the storefront
            </p>
          </div>
          <Link
            href="/admin/enquiries"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-teal hover:text-espresso"
          >
            View All →
          </Link>
        </div>

        {recentEnquiries.length === 0 ? (
          <div className="px-5 py-10 text-center text-sm text-espresso-muted">
            No enquiries submitted yet. Submissions from the Enquiry Bag, Product Modal, Gifting, and Contact pages will appear here.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-xs">
              <thead className="border-b border-gold/20 bg-sand/40 text-[10px] uppercase tracking-[0.14em] text-espresso-muted">
                <tr>
                  <th className="px-5 py-3 font-semibold">Reference</th>
                  <th className="px-4 py-3 font-semibold">Customer</th>
                  <th className="px-4 py-3 font-semibold">Phone</th>
                  <th className="px-4 py-3 font-semibold">Type</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold/15">
                {recentEnquiries.map((item) => (
                  <tr key={item.id} className="hover:bg-sand/15">
                    <td className="px-5 py-3 font-mono font-semibold text-obsidian">
                      {item.referenceCode}
                    </td>
                    <td className="px-4 py-3 font-medium text-espresso">
                      {item.customerName}
                    </td>
                    <td className="px-4 py-3 text-espresso-muted">
                      {item.phone}
                    </td>
                    <td className="px-4 py-3 uppercase tracking-[0.1em] text-espresso-muted">
                      {item.type}
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={`rounded-sm border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] ${
                          STATUS_BADGES[item.status] ?? STATUS_BADGES.new
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </AdminProtectedLayout>
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-ivory text-sm text-espresso-muted">
          Loading dashboard...
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}
