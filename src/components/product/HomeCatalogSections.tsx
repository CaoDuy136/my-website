"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { productRepository } from "@/lib/data/repository";
import { useShopStore } from "@/lib/store/useShopStore";

export function HomeCatalogSections() {
  const products = useShopStore((s) => s.products);

  const bestsellers = productRepository.getBestsellers(4, products);
  const newArrivals = productRepository.getNewArrivals(4, products);

  return (
    <>
      {/* Sản phẩm bán chạy */}
      <section className="container-shell py-12 sm:py-16">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
              Được chọn nhiều nhất
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
              Sản phẩm bán chạy
            </h2>
          </div>
          <Link
            href="/san-pham?sort=bestseller"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-olive hover:underline"
          >
            Xem tất cả bán chạy
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {bestsellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Sản phẩm mới về */}
      <section className="border-y border-zinc-200/80 bg-white/70 py-12 sm:py-16">
        <div className="container-shell">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
                Bộ sưu tập mới 2026
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
                Sản phẩm mới về
              </h2>
            </div>
            <Link
              href="/san-pham?sort=newest"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-olive hover:underline"
            >
              Khám phá hàng mới
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
