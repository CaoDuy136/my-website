import type { Coupon, OrderStatus, Product, ProductVariant } from "@/types";

export const FREE_SHIPPING_THRESHOLD = 500_000;
export const DEFAULT_SHIPPING_FEE = 30_000;
export const LOW_STOCK_THRESHOLD = 3;

const vndFormatter = new Intl.NumberFormat("vi-VN");

export function formatVND(amount: number): string {
  return `${vndFormatter.format(Math.max(0, Math.round(amount)))}₫`;
}

export function formatDateTime(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function getEffectivePrice(
  product: Pick<Product, "originalPrice" | "salePrice">,
  variant?: Pick<ProductVariant, "priceOverride">
): number {
  if (variant?.priceOverride !== undefined) {
    return variant.priceOverride;
  }
  return product.salePrice ?? product.originalPrice;
}

export function getDiscountPercent(
  originalPrice: number,
  salePrice?: number
): number | null {
  if (!salePrice || salePrice >= originalPrice) return null;
  return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
}

export function calculateOrderTotals(
  subtotal: number,
  coupon: Coupon | null
): {
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  freeShippingReason: string | null;
} {
  if (subtotal <= 0) {
    return {
      subtotal: 0,
      discount: 0,
      shippingFee: 0,
      total: 0,
      freeShippingReason: null,
    };
  }

  let discount = 0;
  let freeByCoupon = false;

  if (coupon && coupon.active) {
    if (coupon.type === "percentage") {
      const rawDiscount = Math.round((subtotal * coupon.value) / 100);
      discount = coupon.maxDiscount
        ? Math.min(rawDiscount, coupon.maxDiscount)
        : rawDiscount;
    } else if (coupon.type === "free_shipping") {
      freeByCoupon = true;
    }
  }

  const freeByThreshold = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingFee =
    freeByThreshold || freeByCoupon ? 0 : DEFAULT_SHIPPING_FEE;

  let freeShippingReason: string | null = null;
  if (freeByThreshold) {
    freeShippingReason = "Đơn từ 500.000₫";
  } else if (freeByCoupon) {
    freeShippingReason = `Mã ${coupon?.code}`;
  }

  const total = Math.max(0, subtotal - discount + shippingFee);

  return {
    subtotal,
    discount,
    shippingFee,
    total,
    freeShippingReason,
  };
}

export const ORDER_STATUS_META: Record<
  OrderStatus,
  { label: string; className: string }
> = {
  pending: {
    label: "Chờ xác nhận",
    className: "bg-amber-50 text-amber-800 border-amber-200",
  },
  shipping: {
    label: "Đang giao",
    className: "bg-sky-50 text-sky-800 border-sky-200",
  },
  completed: {
    label: "Hoàn tất",
    className: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
  cancelled: {
    label: "Đã hủy",
    className: "bg-rose-50 text-rose-800 border-rose-200",
  },
};

export function slugifyVietnamese(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
