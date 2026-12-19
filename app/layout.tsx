import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { EnquiryBagDrawer } from "@/components/bag/EnquiryBagDrawer";
import { EnquiryBagProvider } from "@/components/bag/EnquiryBagProvider";
import { QuickEnquiryModal } from "@/components/enquiry/QuickEnquiryModal";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { BRAND_NAME, BRAND_OVERVIEW, BRAND_SUBTITLE, BRAND_URL } from "@/lib/brand";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || BRAND_URL),
  title: {
    default: `${BRAND_NAME} — ${BRAND_SUBTITLE}`,
    template: `%s | ${BRAND_NAME}`,
  },
  description: BRAND_OVERVIEW,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-espresso font-sans overflow-x-hidden">
        <EnquiryBagProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <EnquiryBagDrawer />
          <QuickEnquiryModal />
          <FloatingWhatsApp />
        </EnquiryBagProvider>
      </body>
    </html>
  );
}
