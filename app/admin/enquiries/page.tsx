import { Suspense } from "react";
import type { Metadata } from "next";
import { AdminProtectedLayout } from "@/components/admin/AdminProtectedLayout";
import { EnquiriesInbox } from "@/components/admin/EnquiriesInbox";
import { requireAdminSession } from "@/lib/auth/admin";
import { getAllEnquiries } from "@/lib/db/queries";

export const metadata: Metadata = {
  title: "Admin Enquiries",
  robots: { index: false, follow: false },
};

async function AdminEnquiriesContent() {
  await requireAdminSession();
  const enquiries = await getAllEnquiries();

  return (
    <AdminProtectedLayout>
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">
          Concierge Inbox
        </p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-espresso">
          Enquiries ({enquiries.length})
        </h1>
        <p className="mt-1.5 text-sm text-espresso-muted">
          Review customer submissions, track proposal status, save internal notes, and reply directly on WhatsApp.
        </p>
      </div>

      <div className="mt-7">
        <EnquiriesInbox initialEnquiries={enquiries} />
      </div>
    </AdminProtectedLayout>
  );
}

export default function AdminEnquiriesPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-ivory text-sm text-espresso-muted">
          Loading enquiries...
        </div>
      }
    >
      <AdminEnquiriesContent />
    </Suspense>
  );
}
