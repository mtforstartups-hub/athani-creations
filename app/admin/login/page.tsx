import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { BRAND_NAME, LOGO_EMBLEM_PATH } from "@/lib/brand";
import { getAssetUrl } from "@/lib/media";

export const metadata: Metadata = {
  title: "Admin Sign In",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-obsidian px-4 py-12 text-ivory">
      <div className="w-full max-w-md rounded-sm border border-gold/35 bg-ivory p-7 text-espresso shadow-2xl sm:p-9">
        <div className="flex flex-col items-center text-center">
          <div className="rounded-sm border border-gold/35 bg-obsidian px-4 py-3">
            <Image
              src={getAssetUrl(LOGO_EMBLEM_PATH)}
              alt={BRAND_NAME}
              width={1100}
              height={741}
              unoptimized
              preload
              className="h-14 w-auto object-contain"
            />
          </div>
          <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-teal">
            Atelier Management
          </p>
          <h1 className="mt-1 font-serif text-2xl font-semibold text-espresso">
            {BRAND_NAME} Admin
          </h1>
          <p className="mt-1.5 text-xs text-espresso-muted">
            Sign in to manage products, collections, uploaded media, and enquiries.
          </p>
        </div>

        <div className="mt-6">
          <AdminLoginForm />
        </div>

        <div className="mt-6 border-t border-gold/20 pt-4 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-espresso-muted transition-colors hover:text-espresso"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Storefront</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
