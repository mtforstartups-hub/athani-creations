"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  X,
} from "lucide-react";
import { BRAND_NAME, LOGO_EMBLEM_PATH } from "@/lib/brand";
import { getAssetUrl } from "@/lib/media";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/products", label: "Products", icon: Package, exact: false },
  {
    href: "/admin/collections",
    label: "Collections",
    icon: FolderKanban,
    exact: false,
  },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox, exact: false },
] as const;

interface AdminShellProps {
  adminName: string;
  adminEmail: string;
  children: React.ReactNode;
}

export function AdminShell({
  adminName,
  adminEmail,
  children,
}: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  const navContent = (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-center gap-3 border-b border-gold/20 px-5 py-5">
          <Image
            src={getAssetUrl(LOGO_EMBLEM_PATH)}
            alt={BRAND_NAME}
            width={1100}
            height={741}
            unoptimized
            className="h-10 w-auto shrink-0 object-contain"
          />
          <div className="min-w-0">
            <p className="truncate font-serif text-base font-semibold text-gold">
              Athani CMS
            </p>
            <p className="truncate text-[10px] uppercase tracking-[0.16em] text-ivory/60">
              Atelier Admin
            </p>
          </div>
        </div>

        <nav className="space-y-1 p-4" aria-label="Admin navigation">
          {NAV_ITEMS.map(({ href, label, icon: Icon, exact }) => {
            const isActive = exact
              ? pathname === href
              : pathname?.startsWith(href);

            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 rounded-sm px-3.5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? "border-l-2 border-gold bg-white/[0.07] text-gold"
                    : "text-ivory/80 hover:bg-white/[0.04] hover:text-gold"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3 border-t border-gold/20 p-4">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between rounded-sm border border-gold/25 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-light transition-colors hover:border-gold hover:text-gold"
        >
          <span>View Storefront</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>

        <div className="px-1">
          <p className="truncate text-xs font-semibold text-ivory">
            {adminName}
          </p>
          <p className="truncate text-[11px] text-ivory/55">{adminEmail}</p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="flex w-full items-center justify-center gap-2 rounded-sm border border-ivory/20 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory/80 transition-colors hover:border-terracotta hover:bg-terracotta/15 hover:text-ivory disabled:opacity-60"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{loggingOut ? "Signing Out..." : "Sign Out"}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-ivory text-espresso lg:flex">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-gold/25 bg-obsidian text-ivory lg:block">
        {navContent}
      </aside>

      {/* Mobile Topbar */}
      <div className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-gold/25 bg-obsidian px-4 text-ivory lg:hidden">
        <div className="flex items-center gap-2.5">
          <Image
            src={getAssetUrl(LOGO_EMBLEM_PATH)}
            alt={BRAND_NAME}
            width={1100}
            height={741}
            unoptimized
            className="h-8 w-auto object-contain"
          />
          <span className="font-serif text-base font-semibold text-gold">
            Athani CMS
          </span>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-gold/30 text-gold"
          aria-label={mobileOpen ? "Close admin menu" : "Open admin menu"}
        >
          {mobileOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex bg-obsidian/70 backdrop-blur-xs lg:hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileOpen(false);
          }}
        >
          <aside className="h-full w-64 border-r border-gold/25 bg-obsidian text-ivory shadow-2xl">
            {navContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="min-w-0 flex-1 px-4 py-7 sm:px-6 lg:px-10 lg:py-9">
        <div className="mx-auto max-w-[1440px]">{children}</div>
      </main>
    </div>
  );
}
