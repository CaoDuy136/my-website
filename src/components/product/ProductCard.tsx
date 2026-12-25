"use client";

import Link from "next/link";
import { useState } from "react";
import { Badge, getProductBadgeTone } from "@/components/ui/Badge";
import { formatVND, getDiscountPercent, getEffectivePrice } from "@/lib/format";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [selectedColorSlug, setSelectedColorSlug] = useState(
    product.colors[0]?.slug ?? ""
  );

  const activeColor =
    product.colors.find((c) => c.slug === selectedColorSlug) ??
    product.colors[0];
  const imageSrc = activeColor?.images[0] ?? "/images/sachthethao/ao-hoodie-sugoi-cristiano-hero-lung-f1.jpg";

  const effectivePrice = getEffectivePrice(product);
  const discountPercent = getDiscountPercent(
    product.originalPrice,
    product.salePrice
  );

  const totalStock = product.variants.reduce((sum, v) => sum + v.stock, 0);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200/90 bg-white transition-all hover:border-zinc-300 hover:shadow-md">
      <Link
        href={`/san-pham/${product.slug}`}
        className="relative block aspect-[4/5] overflow-hidden bg-zinc-100"
      >
        <img
          src={imageSrc}
          alt={`${product.name} - ${activeColor?.name ?? ""}`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />

        {product.badges.length > 0 ? (
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            {product.badges.map((badge) => (
              <Badge
                key={badge}
                label={
                  badge === "Giảm giá" && discountPercent
                    ? `-${discountPercent}%`
                    : badge
                }
                tone={getProductBadgeTone(badge)}
              />
            ))}
          </div>
        ) : null}

        {totalStock === 0 ? (
          <div className="absolute inset-0 flex items-center justify-center bg-charcoal/35">
            <span className="rounded-full bg-white px-3.5 py-1 text-xs font-semibold text-charcoal">
              Tạm hết hàng
            </span>
          </div>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
            {product.categoryLabel}
          </span>
          <span className="text-[11px] text-zinc-500">
            Đã bán {product.soldCount}
          </span>
        </div>

        <Link
          href={`/san-pham/${product.slug}`}
          className="mt-1.5 line-clamp-2 text-sm font-semibold leading-snug text-charcoal transition-colors hover:text-olive sm:text-[15px]"
        >
          {product.name}
        </Link>

        <p className="mt-1 line-clamp-1 text-xs text-zinc-500">
          {product.material}
        </p>

        {/* Color Swatches */}
        <div className="mt-3 flex items-center gap-1.5">
          {product.colors.map((color) => {
            const isSelected = color.slug === activeColor?.slug;
            return (
              <button
                key={color.slug}
                type="button"
                onClick={() => setSelectedColorSlug(color.slug)}
                aria-label={`Xem màu ${color.name} của ${product.name}`}
                title={color.name}
                className={`flex h-5 w-5 items-center justify-center rounded-full border transition-all ${
                  isSelected
                    ? "border-olive ring-2 ring-olive/30"
                    : "border-zinc-300 hover:border-zinc-500"
                }`}
              >
                <span
                  className="h-3.5 w-3.5 rounded-full border border-black/10"
                  style={{ backgroundColor: color.hex }}
                />
              </button>
            );
          })}
          <span className="ml-1 text-[11px] text-zinc-500">
            {activeColor?.name}
          </span>
        </div>

        {/* Price */}
        <div className="mt-auto flex items-baseline gap-2 pt-3.5">
          <span className="text-base font-bold text-charcoal">
            {formatVND(effectivePrice)}
          </span>
          {product.salePrice ? (
            <span className="text-xs text-zinc-400 line-through">
              {formatVND(product.originalPrice)}
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
