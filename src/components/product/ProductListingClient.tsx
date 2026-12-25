"use client";

import {
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import {
  ALL_SIZES,
  CATEGORIES,
  COLOR_PALETTE,
} from "@/lib/data/products";
import { productRepository } from "@/lib/data/repository";
import { useShopStore } from "@/lib/store/useShopStore";
import type {
  CategorySlug,
  ProductFilterQuery,
  ShirtSize,
  SortOption,
} from "@/types";

const PRICE_RANGES = [
  { value: "", label: "Tất cả mức giá" },
  { value: "under-300", label: "Dưới 300.000₫" },
  { value: "300-450", label: "300.000₫ – 450.000₫" },
  { value: "over-450", label: "Trên 450.000₫" },
] as const;

const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: "newest", label: "Mới nhất" },
  { value: "bestseller", label: "Bán chạy nhất" },
  { value: "price-asc", label: "Giá tăng dần" },
  { value: "price-desc", label: "Giá giảm dần" },
];

export function ProductListingClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const products = useShopStore((s) => s.products);

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Đọc bộ lọc từ URL query params
  const filterState: ProductFilterQuery = useMemo(() => {
    const q = searchParams.get("q") ?? "";
    const category = (searchParams.get("category") ?? "") as CategorySlug | "";
    const size = (searchParams.get("size") ?? "") as ShirtSize | "";
    const color = searchParams.get("color") ?? "";
    const priceRange = (searchParams.get("price") ?? "") as NonNullable<
      ProductFilterQuery["priceRange"]
    >;
    const sort = (searchParams.get("sort") ?? "newest") as SortOption;

    return { q, category, size, color, priceRange, sort };
  }, [searchParams]);

  const [keywordInput, setKeywordInput] = useState(filterState.q ?? "");

  useEffect(() => {
    setKeywordInput(filterState.q ?? "");
  }, [filterState.q]);

  const updateQueryParams = useCallback(
    (patch: Partial<Record<"q" | "category" | "size" | "color" | "price" | "sort", string>>) => {
      const next = new URLSearchParams(searchParams.toString());
      for (const [key, val] of Object.entries(patch)) {
        if (!val || (key === "sort" && val === "newest")) {
          next.delete(key);
        } else {
          next.set(key, val);
        }
      }
      const queryString = next.toString();
      router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
        scroll: false,
      });
    },
    [pathname, router, searchParams]
  );

  // Debounce nhẹ ô tìm kiếm để đồng bộ mượt vào URL
  useEffect(() => {
    const trimmed = keywordInput.trim();
    const currentQ = (filterState.q ?? "").trim();
    if (trimmed === currentQ) return;
    const timer = window.setTimeout(() => {
      updateQueryParams({ q: trimmed });
    }, 250);
    return () => window.clearTimeout(timer);
  }, [keywordInput, filterState.q, updateQueryParams]);

  const clearAllFilters = () => {
    setKeywordInput("");
    router.replace(pathname, { scroll: false });
  };

  const filteredProducts = useMemo(
    () => productRepository.query(filterState, products),
    [filterState, products]
  );

  const activeFilterCount = [
    filterState.q,
    filterState.category,
    filterState.size,
    filterState.color,
    filterState.priceRange,
  ].filter(Boolean).length;

  const filterPanelContent = (
    <div className="space-y-6">
      {/* Tìm kiếm */}
      <div>
        <label
          htmlFor="catalog-search"
          className="text-xs font-semibold uppercase tracking-wider text-zinc-600"
        >
          Tìm kiếm
        </label>
        <div className="relative mt-2">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            id="catalog-search"
            type="search"
            value={keywordInput}
            onChange={(e) => setKeywordInput(e.target.value)}
            placeholder="Tên áo, chất liệu..."
            className="h-10 w-full rounded-lg border border-zinc-300 bg-white pl-9 pr-3 text-sm text-charcoal placeholder:text-zinc-400 focus:border-olive focus:outline-none focus:ring-1 focus:ring-olive"
          />
        </div>
      </div>

      {/* Danh mục */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-600">
          Danh mục áo
        </p>
        <div className="mt-2.5 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => updateQueryParams({ category: "" })}
            className={`flex items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
              !filterState.category
                ? "bg-olive font-medium text-white"
                : "text-zinc-700 hover:bg-zinc-200/70"
            }`}
          >
            <span>Tất cả danh mục</span>
            <span className="text-xs opacity-80">{products.length}</span>
          </button>
          {CATEGORIES.map((cat) => {
            const isActive = filterState.category === cat.slug;
            const count = products.filter((p) => p.category === cat.slug).length;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() =>
                  updateQueryParams({ category: isActive ? "" : cat.slug })
                }
                className={`flex items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                  isActive
                    ? "bg-olive font-medium text-white"
                    : "text-zinc-700 hover:bg-zinc-200/70"
                }`}
              >
                <span>{cat.name}</span>
                <span className="text-xs opacity-80">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Size còn hàng */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-600">
          Size còn hàng
        </p>
        <div className="mt-2.5 grid grid-cols-4 gap-2">
          {ALL_SIZES.map((size) => {
            const isActive = filterState.size === size;
            return (
              <button
                key={size}
                type="button"
                onClick={() => updateQueryParams({ size: isActive ? "" : size })}
                className={`h-9 rounded-lg border text-sm font-medium transition-colors ${
                  isActive
                    ? "border-olive bg-olive text-white"
                    : "border-zinc-300 bg-white text-charcoal hover:border-charcoal"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Màu sắc */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-600">
          Màu sắc
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {COLOR_PALETTE.map((color) => {
            const isActive = filterState.color === color.slug;
            return (
              <button
                key={color.slug}
                type="button"
                onClick={() =>
                  updateQueryParams({ color: isActive ? "" : color.slug })
                }
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-olive bg-olive-light text-olive"
                    : "border-zinc-300 bg-white text-zinc-700 hover:border-zinc-500"
                }`}
              >
                <span
                  className="h-3 w-3 rounded-full border border-black/15"
                  style={{ backgroundColor: color.hex }}
                />
                <span>{color.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Khoảng giá */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-600">
          Khoảng giá
        </p>
        <div className="mt-2.5 space-y-1.5">
          {PRICE_RANGES.map((range) => {
            const isActive = (filterState.priceRange ?? "") === range.value;
            return (
              <button
                key={range.value || "all"}
                type="button"
                onClick={() => updateQueryParams({ price: range.value })}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                  isActive
                    ? "bg-olive-light font-semibold text-olive"
                    : "text-zinc-700 hover:bg-zinc-200/60"
                }`}
              >
                <span>{range.label}</span>
                {isActive ? (
                  <span className="h-2 w-2 rounded-full bg-olive" />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      {activeFilterCount > 0 ? (
        <Button
          variant="outline"
          size="sm"
          fullWidth
          onClick={clearAllFilters}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Xóa bộ lọc ({activeFilterCount})
        </Button>
      ) : null}
    </div>
  );

  return (
    <div className="container-shell py-8 sm:py-10">
      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
            Bộ sưu tập Aogiaitri.vn
          </p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
            {filterState.category
              ? CATEGORIES.find((c) => c.slug === filterState.category)?.name ??
                "Tất cả sản phẩm"
              : "Tất cả sản phẩm áo"}
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Hiển thị <strong className="text-charcoal">{filteredProducts.length}</strong>{" "}
            sản phẩm phù hợp
          </p>
        </div>

        {/* Controls: Mobile Filter Button + Sort */}
        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setMobileFilterOpen(true)}
            className="h-10 lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Bộ lọc
            {activeFilterCount > 0 ? (
              <span className="rounded-full bg-olive px-1.5 py-0.5 text-[11px] font-semibold text-white">
                {activeFilterCount}
              </span>
            ) : null}
          </Button>

          <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="text-xs font-medium text-zinc-600">
              Sắp xếp:
            </label>
            <select
              id="sort-select"
              value={filterState.sort ?? "newest"}
              onChange={(e) => updateQueryParams({ sort: e.target.value })}
              className="h-10 rounded-lg border border-zinc-300 bg-white px-3 text-sm text-charcoal focus:border-olive focus:outline-none focus:ring-1 focus:ring-olive"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Active Filter Chips */}
      {activeFilterCount > 0 ? (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {filterState.q ? (
            <button
              type="button"
              onClick={() => {
                setKeywordInput("");
                updateQueryParams({ q: "" });
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-olive-light px-3 py-1 text-xs font-medium text-olive"
            >
              <span>Từ khóa: &ldquo;{filterState.q}&rdquo;</span>
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
          {filterState.category ? (
            <button
              type="button"
              onClick={() => updateQueryParams({ category: "" })}
              className="inline-flex items-center gap-1.5 rounded-full bg-olive-light px-3 py-1 text-xs font-medium text-olive"
            >
              <span>
                Danh mục:{" "}
                {CATEGORIES.find((c) => c.slug === filterState.category)?.name}
              </span>
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
          {filterState.size ? (
            <button
              type="button"
              onClick={() => updateQueryParams({ size: "" })}
              className="inline-flex items-center gap-1.5 rounded-full bg-olive-light px-3 py-1 text-xs font-medium text-olive"
            >
              <span>Size còn hàng: {filterState.size}</span>
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
          {filterState.color ? (
            <button
              type="button"
              onClick={() => updateQueryParams({ color: "" })}
              className="inline-flex items-center gap-1.5 rounded-full bg-olive-light px-3 py-1 text-xs font-medium text-olive"
            >
              <span>
                Màu:{" "}
                {COLOR_PALETTE.find((c) => c.slug === filterState.color)?.name}
              </span>
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
          {filterState.priceRange ? (
            <button
              type="button"
              onClick={() => updateQueryParams({ price: "" })}
              className="inline-flex items-center gap-1.5 rounded-full bg-olive-light px-3 py-1 text-xs font-medium text-olive"
            >
              <span>
                Giá:{" "}
                {
                  PRICE_RANGES.find((r) => r.value === filterState.priceRange)
                    ?.label
                }
              </span>
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
          <button
            type="button"
            onClick={clearAllFilters}
            className="text-xs font-medium text-zinc-600 underline hover:text-charcoal"
          >
            Xóa tất cả
          </button>
        </div>
      ) : null}

      {/* Main Content: Sidebar + Grid */}
      <div className="mt-7 grid gap-8 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 rounded-2xl border border-zinc-200 bg-white p-5">
            {filterPanelContent}
          </div>
        </aside>

        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <EmptyState
              icon={<Search className="h-6 w-6" />}
              title="Không tìm thấy sản phẩm phù hợp"
              description="Thử điều chỉnh lại từ khóa, bỏ bớt màu sắc hoặc khoảng giá để khám phá thêm các mẫu áo tối giản khác của Aogiaitri.vn."
              action={
                <Button variant="primary" onClick={clearAllFilters}>
                  <RotateCcw className="h-4 w-4" />
                  Xóa bộ lọc
                </Button>
              }
            />
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen ? (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-charcoal/45 backdrop-blur-[2px] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Bộ lọc sản phẩm"
          onClick={() => setMobileFilterOpen(false)}
        >
          <div
            className="flex h-full w-[88vw] max-w-sm flex-col bg-ivory shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4">
              <h2 className="text-base font-semibold text-charcoal">
                Bộ lọc sản phẩm
              </h2>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Đóng bộ lọc"
                className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-200/70 hover:text-charcoal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{filterPanelContent}</div>
            <div className="border-t border-zinc-200 bg-white p-4">
              <Button
                variant="primary"
                fullWidth
                onClick={() => setMobileFilterOpen(false)}
              >
                Xem {filteredProducts.length} sản phẩm
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
