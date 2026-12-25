"use client";

import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { CouponBox } from "@/components/cart/CouponBox";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import {
  calculateOrderTotals,
  formatVND,
  FREE_SHIPPING_THRESHOLD,
} from "@/lib/format";
import { useShopStore } from "@/lib/store/useShopStore";

export default function CartPage() {
  const cart = useShopStore((s) => s.cart);
  const hasHydrated = useShopStore((s) => s.hasHydrated);
  const updateCartQuantity = useShopStore((s) => s.updateCartQuantity);
  const removeFromCart = useShopStore((s) => s.removeFromCart);
  const clearCart = useShopStore((s) => s.clearCart);
  const getVariantStock = useShopStore((s) => s.getVariantStock);
  const appliedCouponCode = useShopStore((s) => s.appliedCouponCode);
  const coupons = useShopStore((s) => s.coupons);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const coupon = appliedCouponCode
    ? coupons.find((c) => c.code === appliedCouponCode && c.active) ?? null
    : null;
  const totals = calculateOrderTotals(subtotal, coupon);
  const remainingForFreeShip = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  if (!hasHydrated) {
    return (
      <div className="container-shell py-12">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-48 rounded-lg bg-zinc-200" />
          <div className="h-44 rounded-2xl bg-zinc-200" />
        </div>
      </div>
    );
  }

  return (
    <div className="container-shell py-8 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
            Aogiaitri.vn Bag
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
            Giỏ hàng của bạn
          </h1>
        </div>
        {cart.length > 0 ? (
          <button
            type="button"
            onClick={clearCart}
            className="text-xs font-medium text-zinc-500 underline hover:text-rose-600"
          >
            Làm trống giỏ hàng
          </button>
        ) : null}
      </div>

      {cart.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            icon={<ShoppingBag className="h-6 w-6" />}
            title="Giỏ hàng chưa có sản phẩm nào"
            description="Hãy chọn cho mình những mẫu áo thun, sơ mi, polo hoặc hoodie tối giản phù hợp nhất."
            action={
              <Link href="/san-pham">
                <Button variant="primary">Khám phá sản phẩm</Button>
              </Link>
            }
          />
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Left: Cart Items */}
          <div className="space-y-4 lg:col-span-8">
            <div className="rounded-2xl border border-olive/25 bg-olive-light px-4 py-3 text-sm text-charcoal">
              {remainingForFreeShip > 0 ? (
                <>
                  Mua thêm{" "}
                  <strong className="text-olive">
                    {formatVND(remainingForFreeShip)}
                  </strong>{" "}
                  để được miễn phí vận chuyển tự động (hoặc nhập mã{" "}
                  <strong>FREESHIP</strong>).
                </>
              ) : (
                <span className="font-medium text-olive">
                  Chúc mừng! Đơn hàng của bạn được miễn phí vận chuyển toàn quốc.
                </span>
              )}
            </div>

            <div className="divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-white">
              {cart.map((item) => {
                const maxStock = getVariantStock(item.variantId);
                return (
                  <div
                    key={item.variantId}
                    className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5"
                  >
                    <Link
                      href={`/san-pham/${item.productSlug}`}
                      className="h-28 w-24 shrink-0 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100"
                    >
                      <img
                        src={item.image}
                        alt={item.productName}
                        className="h-full w-full object-cover"
                      />
                    </Link>

                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/san-pham/${item.productSlug}`}
                          className="text-base font-semibold text-charcoal hover:text-olive"
                        >
                          {item.productName}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.variantId)}
                          aria-label={`Xóa ${item.productName} khỏi giỏ hàng`}
                          className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-600">
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-ivory px-2 py-1">
                          <span
                            className="h-2.5 w-2.5 rounded-full border border-black/20"
                            style={{ backgroundColor: item.colorHex }}
                          />
                          {item.colorName}
                        </span>
                        <span className="rounded-md bg-ivory px-2 py-1 font-medium text-charcoal">
                          Size {item.size}
                        </span>
                        <span className="font-mono text-[11px] text-zinc-400">
                          {item.sku}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                        <div className="flex items-center gap-3">
                          <div className="inline-flex items-center rounded-lg border border-zinc-300 bg-white">
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(
                                  item.variantId,
                                  item.quantity - 1
                                )
                              }
                              aria-label="Giảm số lượng"
                              className="flex h-8 w-8 items-center justify-center text-zinc-600 hover:text-charcoal"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-9 text-center text-sm font-semibold text-charcoal">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              disabled={item.quantity >= maxStock}
                              onClick={() =>
                                updateCartQuantity(
                                  item.variantId,
                                  item.quantity + 1
                                )
                              }
                              aria-label="Tăng số lượng"
                              className="flex h-8 w-8 items-center justify-center text-zinc-600 hover:text-charcoal disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <span className="text-xs text-zinc-500">
                            Tồn kho: {maxStock}
                          </span>
                        </div>

                        <div className="text-right">
                          <p className="text-base font-bold text-charcoal">
                            {formatVND(item.unitPrice * item.quantity)}
                          </p>
                          <p className="text-xs text-zinc-500">
                            {formatVND(item.unitPrice)} / chiếc
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <Link
              href="/san-pham"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-olive hover:underline"
            >
              <ArrowLeft className="h-4 w-4" />
              Tiếp tục mua sắm
            </Link>
          </div>

          {/* Right: Order Summary */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-5 rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6">
              <h2 className="text-base font-semibold text-charcoal">
                Tóm tắt đơn hàng
              </h2>

              <CouponBox />

              <div className="space-y-2.5 border-t border-zinc-200 pt-4 text-sm">
                <div className="flex justify-between text-zinc-600">
                  <span>Tạm tính</span>
                  <span className="font-medium text-charcoal">
                    {formatVND(totals.subtotal)}
                  </span>
                </div>

                {totals.discount > 0 ? (
                  <div className="flex justify-between text-olive">
                    <span>Giảm giá ({coupon?.code})</span>
                    <span className="font-medium">
                      -{formatVND(totals.discount)}
                    </span>
                  </div>
                ) : null}

                <div className="flex justify-between text-zinc-600">
                  <span>
                    Phí vận chuyển{" "}
                    {totals.freeShippingReason ? (
                      <span className="text-xs text-olive">
                        ({totals.freeShippingReason})
                      </span>
                    ) : null}
                  </span>
                  <span className="font-medium text-charcoal">
                    {totals.shippingFee === 0
                      ? "Miễn phí"
                      : formatVND(totals.shippingFee)}
                  </span>
                </div>

                <div className="flex justify-between border-t border-zinc-200 pt-3 text-base font-bold text-charcoal">
                  <span>Tổng thanh toán</span>
                  <span>{formatVND(totals.total)}</span>
                </div>
              </div>

              <Link href="/thanh-toan" className="block">
                <Button variant="primary" size="lg" fullWidth>
                  Tiến hành thanh toán
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
