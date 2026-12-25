"use client";

import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { CouponBox } from "@/components/cart/CouponBox";
import { Button } from "@/components/ui/Button";
import {
  calculateOrderTotals,
  formatVND,
  FREE_SHIPPING_THRESHOLD,
} from "@/lib/format";
import { useShopStore } from "@/lib/store/useShopStore";

export function CartDrawer() {
  const isOpen = useShopStore((s) => s.isCartDrawerOpen);
  const closeDrawer = useShopStore((s) => s.closeCartDrawer);
  const cart = useShopStore((s) => s.cart);
  const updateCartQuantity = useShopStore((s) => s.updateCartQuantity);
  const removeFromCart = useShopStore((s) => s.removeFromCart);
  const getVariantStock = useShopStore((s) => s.getVariantStock);
  const appliedCouponCode = useShopStore((s) => s.appliedCouponCode);
  const coupons = useShopStore((s) => s.coupons);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeDrawer();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeDrawer]);

  if (!isOpen) return null;

  const subtotal = cart.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const coupon = appliedCouponCode
    ? coupons.find((c) => c.code === appliedCouponCode && c.active) ?? null
    : null;
  const totals = calculateOrderTotals(subtotal, coupon);
  const remainingForFreeShip = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShipProgress = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-charcoal/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Giỏ hàng Aogiaitri.vn"
      onClick={closeDrawer}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-ivory shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-olive" />
            <h2 className="text-base font-semibold text-charcoal">
              Giỏ hàng ({cart.reduce((sum, i) => sum + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Đóng giỏ hàng"
            className="rounded-lg p-1.5 text-zinc-500 transition-colors hover:bg-zinc-200/70 hover:text-charcoal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {cart.length > 0 ? (
          <div className="border-b border-zinc-200 bg-white px-5 py-3">
            <p className="text-xs text-zinc-700">
              {remainingForFreeShip > 0 ? (
                <>
                  Mua thêm{" "}
                  <span className="font-semibold text-olive">
                    {formatVND(remainingForFreeShip)}
                  </span>{" "}
                  để được miễn phí vận chuyển.
                </>
              ) : (
                <span className="font-medium text-olive">
                  Đơn hàng của bạn đã đủ điều kiện miễn phí vận chuyển!
                </span>
              )}
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200">
              <div
                className="h-full rounded-full bg-olive transition-all duration-300"
                style={{ width: `${freeShipProgress}%` }}
              />
            </div>
          </div>
        ) : null}

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-zinc-200/70 text-zinc-500">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="mt-4 text-base font-medium text-charcoal">
                Giỏ hàng đang trống
              </p>
              <p className="mt-1 text-sm text-zinc-500">
                Khám phá bộ sưu tập áo tối giản từ Aogiaitri.vn nhé.
              </p>
              <Link
                href="/san-pham"
                onClick={closeDrawer}
                className="mt-5 inline-flex h-10 items-center justify-center rounded-lg bg-olive px-5 text-sm font-medium text-white hover:bg-olive-hover"
              >
                Xem sản phẩm
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-zinc-200">
              {cart.map((item) => {
                const maxStock = getVariantStock(item.variantId);
                return (
                  <li key={item.variantId} className="flex gap-3.5 py-4 first:pt-0">
                    <Link
                      href={`/san-pham/${item.productSlug}`}
                      onClick={closeDrawer}
                      className="h-24 w-20 shrink-0 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100"
                    >
                      <img
                        src={item.image}
                        alt={item.productName}
                        className="h-full w-full object-cover"
                      />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            href={`/san-pham/${item.productSlug}`}
                            onClick={closeDrawer}
                            className="line-clamp-1 text-sm font-medium text-charcoal hover:text-olive"
                          >
                            {item.productName}
                          </Link>
                          <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-zinc-600">
                            <span
                              className="inline-block h-2.5 w-2.5 rounded-full border border-zinc-400"
                              style={{ backgroundColor: item.colorHex }}
                            />
                            <span>{item.colorName}</span>
                            <span>·</span>
                            <span>Size {item.size}</span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.variantId)}
                          aria-label={`Xóa ${item.productName} khỏi giỏ hàng`}
                          className="rounded-md p-1 text-zinc-400 hover:bg-zinc-200/70 hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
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
                            className="flex h-7 w-7 items-center justify-center text-zinc-600 hover:text-charcoal"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold text-charcoal">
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
                            className="flex h-7 w-7 items-center justify-center text-zinc-600 hover:text-charcoal disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="text-sm font-semibold text-charcoal">
                            {formatVND(item.unitPrice * item.quantity)}
                          </p>
                          <p className="text-[11px] text-zinc-500">
                            Còn {maxStock} sp
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {cart.length > 0 ? (
          <div className="space-y-4 border-t border-zinc-200 bg-white px-5 py-4">
            <CouponBox />

            <div className="space-y-1.5 border-t border-zinc-200 pt-3 text-sm">
              <div className="flex justify-between text-zinc-600">
                <span>Tạm tính</span>
                <span>{formatVND(totals.subtotal)}</span>
              </div>
              {totals.discount > 0 ? (
                <div className="flex justify-between text-olive">
                  <span>Giảm giá ({coupon?.code})</span>
                  <span>-{formatVND(totals.discount)}</span>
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
                <span>
                  {totals.shippingFee === 0
                    ? "Miễn phí"
                    : formatVND(totals.shippingFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-zinc-200 pt-2 text-base font-semibold text-charcoal">
                <span>Tổng thanh toán</span>
                <span>{formatVND(totals.total)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <Link href="/gio-hang" onClick={closeDrawer}>
                <Button variant="outline" fullWidth size="md">
                  Xem giỏ hàng
                </Button>
              </Link>
              <Link href="/thanh-toan" onClick={closeDrawer}>
                <Button variant="primary" fullWidth size="md">
                  Thanh toán
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
