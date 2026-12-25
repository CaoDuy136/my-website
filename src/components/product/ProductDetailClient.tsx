"use client";

import {
  Check,
  ChevronRight,
  Minus,
  PackageCheck,
  Plus,
  RefreshCw,
  Ruler,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { SizeGuideModal } from "@/components/product/SizeGuideModal";
import { Badge, getProductBadgeTone } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ALL_SIZES } from "@/lib/data/products";
import { productRepository } from "@/lib/data/repository";
import {
  formatVND,
  getDiscountPercent,
  getEffectivePrice,
  LOW_STOCK_THRESHOLD,
} from "@/lib/format";
import { useShopStore } from "@/lib/store/useShopStore";
import type { ShirtSize } from "@/types";

interface ProductDetailClientProps {
  slug: string;
}

export function ProductDetailClient({ slug }: ProductDetailClientProps) {
  const products = useShopStore((s) => s.products);
  const addToCart = useShopStore((s) => s.addToCart);

  const product = useMemo(
    () => productRepository.getBySlug(slug, products),
    [slug, products]
  );

  const [selectedColorSlug, setSelectedColorSlug] = useState<string>(
    () => product?.colors[0]?.slug ?? ""
  );
  const [selectedSize, setSelectedSize] = useState<ShirtSize | null>(() => {
    if (!product) return null;
    const defaultColor = product.colors[0]?.slug ?? "";
    const firstInStock = product.variants.find(
      (v) => v.colorSlug === defaultColor && v.stock > 0
    );
    return firstInStock?.size ?? null;
  });
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  // Đồng bộ lại lựa chọn khi người dùng chuyển sang slug sản phẩm khác
  const productId = product?.id;
  useEffect(() => {
    if (!productId) return;
    const currentProduct = productRepository.getBySlug(slug, products);
    if (!currentProduct) return;
    const defaultColor = currentProduct.colors[0]?.slug ?? "";
    setSelectedColorSlug(defaultColor);
    const firstInStock = currentProduct.variants.find(
      (v) => v.colorSlug === defaultColor && v.stock > 0
    );
    setSelectedSize(firstInStock?.size ?? null);
    setActiveImageIndex(0);
    setQuantity(1);
    // Chỉ reset khi đổi sang sản phẩm khác (productId/slug thay đổi)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId, slug]);

  if (!product) {
    return (
      <div className="container-shell py-20 text-center">
        <h1 className="text-2xl font-bold text-charcoal">
          Không tìm thấy sản phẩm
        </h1>
        <p className="mt-2 text-sm text-zinc-600">
          Sản phẩm có thể đã bị gỡ hoặc đường dẫn không chính xác.
        </p>
        <Link href="/san-pham" className="mt-6 inline-block">
          <Button variant="primary">Quay lại danh sách áo</Button>
        </Link>
      </div>
    );
  }

  const activeColor =
    product.colors.find((c) => c.slug === selectedColorSlug) ??
    product.colors[0];

  const colorVariants = product.variants.filter(
    (v) => v.colorSlug === activeColor?.slug
  );

  const selectedVariant =
    colorVariants.find((v) => v.size === selectedSize) ?? null;

  const images = activeColor?.images ?? [];
  const mainImage = images[activeImageIndex] ?? images[0] ?? "/images/sachthethao/ao-hoodie-sugoi-cristiano-hero-lung-f1.jpg";

  const effectivePrice = getEffectivePrice(
    product,
    selectedVariant ?? undefined
  );
  const discountPercent = getDiscountPercent(
    product.originalPrice,
    product.salePrice
  );

  const maxStock = selectedVariant?.stock ?? 0;

  const handleSelectColor = (colorSlug: string) => {
    setSelectedColorSlug(colorSlug);
    setActiveImageIndex(0);
    // Giữ size hiện tại nếu còn hàng ở màu mới, ngược lại tự chuyển sang size còn hàng đầu tiên
    const nextColorVariants = product.variants.filter(
      (v) => v.colorSlug === colorSlug
    );
    const currentSizeStillAvailable = nextColorVariants.find(
      (v) => v.size === selectedSize && v.stock > 0
    );
    if (currentSizeStillAvailable) {
      setQuantity((q) => Math.min(q, currentSizeStillAvailable.stock));
    } else {
      const firstAvailable = nextColorVariants.find((v) => v.stock > 0);
      setSelectedSize(firstAvailable?.size ?? null);
      setQuantity(1);
    }
  };

  const handleSelectSize = (size: ShirtSize) => {
    const variant = colorVariants.find((v) => v.size === size);
    if (!variant || variant.stock <= 0) return;
    setSelectedSize(size);
    setQuantity((q) => Math.max(1, Math.min(q, variant.stock)));
  };

  const handleAddToCart = () => {
    if (!selectedVariant || selectedVariant.stock <= 0) return;
    const safeQty = Math.max(1, Math.min(quantity, selectedVariant.stock));
    addToCart(product, selectedVariant, safeQty, { openDrawer: true });
  };

  const relatedProducts = productRepository.getRelated(product, 4, products);

  return (
    <div className="container-shell py-8 sm:py-10">
      {/* Breadcrumb */}
      <nav
        aria-label="Điều hướng đường dẫn"
        className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-zinc-500"
      >
        <Link href="/" className="hover:text-olive">
          Trang chủ
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/san-pham" className="hover:text-olive">
          Sản phẩm
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link
          href={`/san-pham?category=${product.category}`}
          className="hover:text-olive"
        >
          {product.categoryLabel}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-medium text-charcoal">{product.name}</span>
      </nav>

      {/* Main Product Grid */}
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: Gallery */}
        <div className="space-y-3 lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-zinc-200 bg-white">
            <img
              src={mainImage}
              alt={`${product.name} - màu ${activeColor?.name ?? ""}`}
              className="h-full w-full object-cover"
            />
            {product.badges.length > 0 ? (
              <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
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
          </div>

          {images.length > 1 ? (
            <div className="grid grid-cols-4 gap-3">
              {images.map((imgUrl, idx) => (
                <button
                  key={imgUrl}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`Xem ảnh ${idx + 1} của ${product.name}`}
                  className={`aspect-[4/5] overflow-hidden rounded-xl border-2 bg-white transition-all ${
                    activeImageIndex === idx
                      ? "border-olive ring-2 ring-olive/20"
                      : "border-zinc-200 hover:border-zinc-400"
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.name} góc nhìn ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Right: Details & Variant Selector */}
        <div className="space-y-6 lg:col-span-6">
          <div className="border-b border-zinc-200 pb-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-olive">
                {product.categoryLabel}
              </span>
              <span className="text-xs text-zinc-500">
                SKU:{" "}
                <strong className="font-mono text-charcoal">
                  {selectedVariant?.sku ?? "Đang chọn"}
                </strong>
              </span>
            </div>

            <h1 className="mt-2 text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
              {product.name}
            </h1>

            <div className="mt-3 flex flex-wrap items-baseline gap-3">
              <span className="text-2xl font-bold text-charcoal sm:text-3xl">
                {formatVND(effectivePrice)}
              </span>
              {product.salePrice ? (
                <>
                  <span className="text-base text-zinc-400 line-through">
                    {formatVND(product.originalPrice)}
                  </span>
                  {discountPercent ? (
                    <span className="rounded-md bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">
                      Tiết kiệm {discountPercent}%
                    </span>
                  ) : null}
                </>
              ) : null}
            </div>

            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              {product.shortDescription}
            </p>
          </div>

          {/* Chọn màu sắc */}
          <div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-charcoal">
                Màu sắc:{" "}
                <strong className="text-olive">{activeColor?.name}</strong>
              </span>
              <span className="text-xs text-zinc-500">
                {product.colors.length} tùy chọn màu
              </span>
            </div>

            <div className="mt-3 flex flex-wrap gap-2.5">
              {product.colors.map((color) => {
                const isSelected = color.slug === activeColor?.slug;
                return (
                  <button
                    key={color.slug}
                    type="button"
                    onClick={() => handleSelectColor(color.slug)}
                    className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium transition-all ${
                      isSelected
                        ? "border-olive bg-olive-light text-charcoal ring-1 ring-olive"
                        : "border-zinc-300 bg-white text-zinc-700 hover:border-charcoal"
                    }`}
                  >
                    <span
                      className="flex h-4 w-4 items-center justify-center rounded-full border border-black/15"
                      style={{ backgroundColor: color.hex }}
                    >
                      {isSelected ? (
                        <Check
                          className={`h-2.5 w-2.5 ${
                            color.slug === "trang-nga" || color.slug === "be-cat"
                              ? "text-charcoal"
                              : "text-white"
                          }`}
                        />
                      ) : null}
                    </span>
                    <span>{color.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Chọn Size */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-medium text-charcoal">
                Kích cỡ (Size):{" "}
                <strong className="text-olive">
                  {selectedSize ? `Size ${selectedSize}` : "Chưa chọn"}
                </strong>
              </span>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-olive underline-offset-4 hover:underline"
              >
                <Ruler className="h-3.5 w-3.5" />
                Bảng hướng dẫn chọn size
              </button>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {ALL_SIZES.map((size) => {
                const variant = colorVariants.find((v) => v.size === size);
                const stock = variant?.stock ?? 0;
                const isOutOfStock = stock <= 0;
                const isSelected = selectedSize === size && !isOutOfStock;

                return (
                  <button
                    key={size}
                    type="button"
                    disabled={isOutOfStock}
                    onClick={() => handleSelectSize(size)}
                    className={`relative flex flex-col items-center justify-center rounded-xl border px-3 py-2.5 transition-all ${
                      isOutOfStock
                        ? "cursor-not-allowed border-zinc-200 bg-zinc-100/90 text-zinc-400"
                        : isSelected
                          ? "border-olive bg-olive text-white shadow-sm"
                          : "border-zinc-300 bg-white text-charcoal hover:border-charcoal"
                    }`}
                  >
                    <span
                      className={`text-sm font-semibold ${
                        isOutOfStock ? "line-through" : ""
                      }`}
                    >
                      {size}
                    </span>
                    <span
                      className={`mt-0.5 text-[11px] ${
                        isOutOfStock
                          ? "font-medium text-rose-500"
                          : isSelected
                            ? "text-white/90"
                            : "text-zinc-500"
                      }`}
                    >
                      {isOutOfStock ? "Hết hàng" : `Còn ${stock}`}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Trạng thái tồn kho biến thể */}
            <div className="mt-3 text-xs">
              {selectedVariant && selectedVariant.stock > 0 ? (
                selectedVariant.stock <= LOW_STOCK_THRESHOLD ? (
                  <p className="font-medium text-amber-700">
                    Sắp hết hàng — chỉ còn {selectedVariant.stock} chiếc cho màu{" "}
                    {selectedVariant.colorName} size {selectedVariant.size}.
                  </p>
                ) : (
                  <p className="text-zinc-600">
                    Còn hàng ({selectedVariant.stock} chiếc sẵn sàng giao ngay).
                  </p>
                )
              ) : (
                <p className="font-medium text-rose-600">
                  Màu này hiện tạm hết hàng hoặc chưa chọn size khả dụng.
                </p>
              )}
            </div>
          </div>

          {/* Số lượng & CTA Thêm vào giỏ */}
          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
            <div className="inline-flex h-12 w-fit items-center rounded-xl border border-zinc-300 bg-white">
              <button
                type="button"
                disabled={quantity <= 1 || maxStock <= 0}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Giảm số lượng mua"
                className="flex h-full w-11 items-center justify-center text-zinc-600 hover:text-charcoal disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-12 text-center text-sm font-semibold text-charcoal">
                {maxStock > 0 ? quantity : 0}
              </span>
              <button
                type="button"
                disabled={quantity >= maxStock || maxStock <= 0}
                onClick={() => setQuantity((q) => Math.min(maxStock, q + 1))}
                aria-label="Tăng số lượng mua"
                className="flex h-full w-11 items-center justify-center text-zinc-600 hover:text-charcoal disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <Button
              variant="primary"
              size="lg"
              fullWidth
              disabled={!selectedVariant || maxStock <= 0}
              onClick={handleAddToCart}
              className="flex-1 rounded-xl"
            >
              <ShoppingBag className="h-4 w-4" />
              {selectedVariant && maxStock > 0
                ? `Thêm vào giỏ hàng · ${formatVND(effectivePrice * quantity)}`
                : "Tạm hết hàng"}
            </Button>
          </div>

          {/* Mini Service Strip */}
          <div className="grid grid-cols-1 gap-2.5 rounded-2xl border border-zinc-200 bg-white p-4 text-xs text-zinc-600 sm:grid-cols-3">
            <div className="flex items-center gap-2">
              <RefreshCw className="h-4 w-4 shrink-0 text-olive" />
              <span>Đổi size 30 ngày</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="h-4 w-4 shrink-0 text-olive" />
              <span>Freeship từ 500.000₫</span>
            </div>
            <div className="flex items-center gap-2">
              <PackageCheck className="h-4 w-4 shrink-0 text-olive" />
              <span>Kiểm hàng khi nhận</span>
            </div>
          </div>

          {/* Mô tả, Chất liệu & Bảo quản */}
          <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5">
            <div>
              <h2 className="flex items-center gap-1.5 text-sm font-semibold text-charcoal">
                <Sparkles className="h-4 w-4 text-olive" />
                Chi tiết sản phẩm
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                {product.description}
              </p>
              <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                <div className="rounded-xl bg-ivory p-3">
                  <dt className="text-xs font-medium text-zinc-500">
                    Chất liệu
                  </dt>
                  <dd className="mt-0.5 font-medium text-charcoal">
                    {product.material}
                  </dd>
                </div>
                <div className="rounded-xl bg-ivory p-3">
                  <dt className="text-xs font-medium text-zinc-500">
                    Phom dáng
                  </dt>
                  <dd className="mt-0.5 font-medium text-charcoal">
                    {product.fit}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="border-t border-zinc-200 pt-4">
              <h3 className="text-sm font-semibold text-charcoal">
                Hướng dẫn bảo quản
              </h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-zinc-600">
                {product.careInstructions.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Sản phẩm liên quan */}
      {relatedProducts.length > 0 ? (
        <section className="mt-16 border-t border-zinc-200 pt-12">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
                Gợi ý cùng dòng
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-charcoal">
                Sản phẩm liên quan
              </h2>
            </div>
            <Link
              href={`/san-pham?category=${product.category}`}
              className="text-sm font-medium text-olive hover:underline"
            >
              Xem thêm {product.categoryLabel.toLowerCase()}
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      ) : null}

      <SizeGuideModal
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        categoryLabel={product.categoryLabel}
      />
    </div>
  );
}
