import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductListingClient } from "@/components/product/ProductListingClient";

export const metadata: Metadata = {
  title: "Danh sách sản phẩm",
  description:
    "Khám phá và lọc các mẫu áo thun basic, áo sơ mi, áo polo, hoodie/sweater của Aogiaitri.vn theo màu sắc, size còn hàng và khoảng giá.",
};

function CatalogFallback() {
  return (
    <div className="container-shell py-10">
      <div className="animate-pulse space-y-6">
        <div className="h-9 w-64 rounded-lg bg-zinc-200" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="space-y-3">
              <div className="aspect-[4/5] rounded-2xl bg-zinc-200" />
              <div className="h-4 w-3/4 rounded bg-zinc-200" />
              <div className="h-4 w-1/3 rounded bg-zinc-200" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<CatalogFallback />}>
      <ProductListingClient />
    </Suspense>
  );
}
