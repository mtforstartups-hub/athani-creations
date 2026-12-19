"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import { EnquiryBagDrawer } from "@/components/bag/EnquiryBagDrawer";
import { EnquiryBagProvider } from "@/components/bag/EnquiryBagProvider";
import { QuickEnquiryModal } from "@/components/enquiry/QuickEnquiryModal";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

function StorefrontOnly({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return null;
  }
  return <>{children}</>;
}

export function StorefrontChrome({ children }: { children: React.ReactNode }) {
  return (
    <EnquiryBagProvider>
      <Suspense fallback={null}>
        <StorefrontOnly>
          <Navbar />
        </StorefrontOnly>
      </Suspense>
      <div className="flex flex-1 flex-col">{children}</div>
      <Suspense fallback={null}>
        <StorefrontOnly>
          <Footer />
          <EnquiryBagDrawer />
          <QuickEnquiryModal />
          <FloatingWhatsApp />
        </StorefrontOnly>
      </Suspense>
    </EnquiryBagProvider>
  );
}
