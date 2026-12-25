import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SupabaseBootstrap } from "@/components/providers/SupabaseBootstrap";
import { ToastContainer } from "@/components/ui/ToastContainer";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aogiaitri.vn";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Aogiaitri.vn — Thời trang áo tối giản hiện đại",
    template: "%s | Aogiaitri.vn",
  },
  description:
    "Aogiaitri.vn chuyên các dòng áo thun basic, áo sơ mi linen/oxford, áo polo và hoodie tối giản. Chất liệu bền bỉ, giao hàng toàn quốc, đổi size 30 ngày.",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: siteUrl,
    siteName: "Aogiaitri.vn",
    title: "Aogiaitri.vn — Thời trang áo tối giản hiện đại",
    description:
      "Chuyên áo thun cotton 250GSM, áo sơ mi linen/oxford, áo polo cổ dệt và hoodie 400GSM chuẩn form.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <body className="flex min-h-screen flex-col bg-ivory text-charcoal">
        <SupabaseBootstrap />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
        <ToastContainer />
      </body>
    </html>
  );
}
