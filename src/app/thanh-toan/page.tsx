"use client";

import {
  ArrowLeft,
  Banknote,
  Building2,
  CheckCircle2,
  Lock,
  ShoppingBag,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { CouponBox } from "@/components/cart/CouponBox";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { calculateOrderTotals, formatVND } from "@/lib/format";
import { useShopStore } from "@/lib/store/useShopStore";
import { createClient } from "@/lib/supabase/client";
import { placeOrderViaSupabase } from "@/lib/supabase/db";
import {
  checkoutSchema,
  VIETNAM_PROVINCES,
  type CheckoutFormValues,
} from "@/lib/validation";

type FormErrors = Partial<Record<keyof CheckoutFormValues, string>>;

export default function CheckoutPage() {
  const router = useRouter();
  const cart = useShopStore((s) => s.cart);
  const hasHydrated = useShopStore((s) => s.hasHydrated);
  const userProfile = useShopStore((s) => s.userProfile);
  const appliedCouponCode = useShopStore((s) => s.appliedCouponCode);
  const coupons = useShopStore((s) => s.coupons);
  const clearCart = useShopStore((s) => s.clearCart);
  const refreshCatalogFromSupabase = useShopStore(
    (s) => s.refreshCatalogFromSupabase
  );
  const rememberRecentOrder = useShopStore((s) => s.rememberRecentOrder);
  const pushToast = useShopStore((s) => s.pushToast);

  const [values, setValues] = useState<CheckoutFormValues>({
    fullName: "",
    phone: "",
    province: "TP. Hồ Chí Minh",
    address: "",
    note: "",
    paymentMethod: "COD",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Tự điền họ tên & SĐT nếu người dùng đã đăng nhập
  useEffect(() => {
    if (!userProfile) return;
    setValues((prev) => ({
      ...prev,
      fullName: prev.fullName || userProfile.fullName,
      phone: prev.phone || userProfile.phone,
    }));
  }, [userProfile]);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const coupon = appliedCouponCode
    ? coupons.find((c) => c.code === appliedCouponCode && c.active) ?? null
    : null;
  const totals = calculateOrderTotals(subtotal, coupon);

  const updateField = <K extends keyof CheckoutFormValues>(
    field: K,
    val: CheckoutFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitError(null);

    const parsed = checkoutSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: FormErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof CheckoutFormValues | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      const supabase = createClient();
      const shippingPayload = {
        fullName: parsed.data.fullName,
        phone: parsed.data.phone,
        province: parsed.data.province,
        address: parsed.data.address,
        note: parsed.data.note || undefined,
      };

      const res = await placeOrderViaSupabase(supabase, {
        shipping: shippingPayload,
        paymentMethod: parsed.data.paymentMethod,
        couponCode: coupon?.code ?? null,
        items: cart.map((item) => ({
          variantId: item.variantId,
          quantity: item.quantity,
        })),
      });

      if (!res.ok) {
        setSubmitting(false);
        setSubmitError(res.message);
        return;
      }

      rememberRecentOrder({
        code: res.code,
        createdAt: new Date().toISOString(),
        status: "pending",
        paymentMethod: parsed.data.paymentMethod,
        shipping: shippingPayload,
        items: cart.map((i) => ({ ...i })),
        couponCode: coupon?.code,
        subtotal: totals.subtotal,
        discount: totals.discount,
        shippingFee: totals.shippingFee,
        total: totals.total,
      });

      clearCart();
      await refreshCatalogFromSupabase();
      pushToast(`Đặt hàng thành công! Mã đơn ${res.code}.`, "success");
      router.push(
        `/don-hang/${res.code}?token=${encodeURIComponent(res.receiptToken)}`
      );
    } catch {
      setSubmitting(false);
      setSubmitError("Không thể gửi đơn hàng tới máy chủ Supabase. Vui lòng thử lại.");
    }
  };

  if (!hasHydrated) {
    return (
      <div className="container-shell py-12">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-52 rounded-lg bg-zinc-200" />
          <div className="h-72 rounded-2xl bg-zinc-200" />
        </div>
      </div>
    );
  }

  if (cart.length === 0 && !submitting) {
    return (
      <div className="container-shell py-12">
        <EmptyState
          icon={<ShoppingBag className="h-6 w-6" />}
          title="Chưa có sản phẩm để thanh toán"
          description="Giỏ hàng của bạn đang trống. Hãy chọn ít nhất 1 mẫu áo trước khi tiến hành đặt hàng."
          action={
            <Link href="/san-pham">
              <Button variant="primary">Quay lại chọn sản phẩm</Button>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="container-shell py-8 sm:py-12">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
            Aogiaitri.vn Checkout
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
            Thanh toán đơn hàng
          </h1>
        </div>
        <Link
          href="/gio-hang"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 hover:text-olive"
        >
          <ArrowLeft className="h-4 w-4" />
          Quay lại giỏ hàng
        </Link>
      </div>

      {!userProfile ? (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-olive/25 bg-olive-light/70 px-4 py-3 text-xs text-charcoal">
          <span>
            Bạn đang đặt hàng với tư cách khách. Đăng nhập để lưu đơn hàng vào
            lịch sử tài khoản của bạn.
          </span>
          <Link
            href="/dang-nhap?next=/thanh-toan"
            className="font-semibold text-olive underline"
          >
            Đăng nhập ngay
          </Link>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="grid gap-8 lg:grid-cols-12">
        {/* Left: Shipping & Payment */}
        <div className="space-y-6 lg:col-span-7">
          <section className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6">
            <h2 className="text-base font-semibold text-charcoal">
              1. Thông tin giao hàng
            </h2>
            <p className="mt-1 text-xs text-zinc-500">
              Vui lòng điền chính xác số điện thoại và địa chỉ để shipper liên
              hệ giao hàng.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label
                  htmlFor="checkout-fullName"
                  className="block text-sm font-medium text-charcoal"
                >
                  Họ và tên <span className="text-rose-600">*</span>
                </label>
                <input
                  id="checkout-fullName"
                  name="fullName"
                  type="text"
                  value={values.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  placeholder="Nguyễn Văn An"
                  aria-invalid={Boolean(errors.fullName)}
                  className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-3.5 text-sm text-charcoal placeholder:text-zinc-400 focus:outline-none focus:ring-1 ${
                    errors.fullName
                      ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500"
                      : "border-zinc-300 focus:border-olive focus:ring-olive"
                  }`}
                />
                {errors.fullName ? (
                  <p role="alert" className="mt-1 text-xs text-rose-600">
                    {errors.fullName}
                  </p>
                ) : null}
              </div>

              <div className="sm:col-span-1">
                <label
                  htmlFor="checkout-phone"
                  className="block text-sm font-medium text-charcoal"
                >
                  Số điện thoại <span className="text-rose-600">*</span>
                </label>
                <input
                  id="checkout-phone"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  value={values.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="0901234567"
                  aria-invalid={Boolean(errors.phone)}
                  className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-3.5 text-sm text-charcoal placeholder:text-zinc-400 focus:outline-none focus:ring-1 ${
                    errors.phone
                      ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500"
                      : "border-zinc-300 focus:border-olive focus:ring-olive"
                  }`}
                />
                {errors.phone ? (
                  <p role="alert" className="mt-1 text-xs text-rose-600">
                    {errors.phone}
                  </p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="checkout-province"
                  className="block text-sm font-medium text-charcoal"
                >
                  Tỉnh / Thành phố <span className="text-rose-600">*</span>
                </label>
                <select
                  id="checkout-province"
                  name="province"
                  value={values.province}
                  onChange={(e) => updateField("province", e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-lg border border-zinc-300 bg-white px-3.5 text-sm text-charcoal focus:border-olive focus:outline-none focus:ring-1 focus:ring-olive"
                >
                  {VIETNAM_PROVINCES.map((prov) => (
                    <option key={prov} value={prov}>
                      {prov}
                    </option>
                  ))}
                </select>
                {errors.province ? (
                  <p role="alert" className="mt-1 text-xs text-rose-600">
                    {errors.province}
                  </p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="checkout-address"
                  className="block text-sm font-medium text-charcoal"
                >
                  Địa chỉ chi tiết <span className="text-rose-600">*</span>
                </label>
                <input
                  id="checkout-address"
                  name="address"
                  type="text"
                  value={values.address}
                  onChange={(e) => updateField("address", e.target.value)}
                  placeholder="Số nhà, tên đường, phường/xã, quận/huyện"
                  aria-invalid={Boolean(errors.address)}
                  className={`mt-1.5 h-11 w-full rounded-lg border bg-white px-3.5 text-sm text-charcoal placeholder:text-zinc-400 focus:outline-none focus:ring-1 ${
                    errors.address
                      ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500"
                      : "border-zinc-300 focus:border-olive focus:ring-olive"
                  }`}
                />
                {errors.address ? (
                  <p role="alert" className="mt-1 text-xs text-rose-600">
                    {errors.address}
                  </p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="checkout-note"
                  className="block text-sm font-medium text-charcoal"
                >
                  Ghi chú đơn hàng (không bắt buộc)
                </label>
                <textarea
                  id="checkout-note"
                  name="note"
                  rows={3}
                  value={values.note ?? ""}
                  onChange={(e) => updateField("note", e.target.value)}
                  placeholder="Ví dụ: Giao giờ hành chính, gọi trước 15 phút..."
                  className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white p-3.5 text-sm text-charcoal placeholder:text-zinc-400 focus:border-olive focus:outline-none focus:ring-1 focus:ring-olive"
                />
                {errors.note ? (
                  <p role="alert" className="mt-1 text-xs text-rose-600">
                    {errors.note}
                  </p>
                ) : null}
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6">
            <h2 className="text-base font-semibold text-charcoal">
              2. Phương thức thanh toán
            </h2>

            <div className="mt-4 space-y-3">
              <label
                className={`flex cursor-pointer items-start gap-3.5 rounded-xl border p-4 transition-all ${
                  values.paymentMethod === "COD"
                    ? "border-olive bg-olive-light/60 ring-1 ring-olive"
                    : "border-zinc-200 bg-white hover:border-zinc-400"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="COD"
                  checked={values.paymentMethod === "COD"}
                  onChange={() => updateField("paymentMethod", "COD")}
                  className="mt-1 h-4 w-4 accent-[#4A5D4E]"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Banknote className="h-4 w-4 text-olive" />
                    <span className="text-sm font-semibold text-charcoal">
                      Thanh toán khi nhận hàng (COD)
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-600">
                    Kiểm tra sản phẩm trước khi thanh toán tiền mặt cho đơn vị
                    vận chuyển.
                  </p>
                </div>
              </label>

              <label
                className={`flex cursor-pointer items-start gap-3.5 rounded-xl border p-4 transition-all ${
                  values.paymentMethod === "BANK_TRANSFER"
                    ? "border-olive bg-olive-light/60 ring-1 ring-olive"
                    : "border-zinc-200 bg-white hover:border-zinc-400"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="BANK_TRANSFER"
                  checked={values.paymentMethod === "BANK_TRANSFER"}
                  onChange={() => updateField("paymentMethod", "BANK_TRANSFER")}
                  className="mt-1 h-4 w-4 accent-[#4A5D4E]"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-olive" />
                    <span className="text-sm font-semibold text-charcoal">
                      Chuyển khoản ngân hàng (QR mô phỏng)
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-600">
                    Quét mã VietQR mô phỏng sau khi đặt đơn.
                  </p>
                </div>
              </label>
            </div>

            {values.paymentMethod === "BANK_TRANSFER" ? (
              <div className="mt-4 flex flex-col items-center gap-4 rounded-xl border border-zinc-200 bg-ivory p-4 sm:flex-row">
                <div
                  aria-label="Mã QR chuyển khoản mô phỏng"
                  className="flex h-28 w-28 shrink-0 items-center justify-center rounded-xl border border-zinc-300 bg-white p-2"
                >
                  <svg
                    viewBox="0 0 80 80"
                    className="h-full w-full text-charcoal"
                    aria-hidden="true"
                  >
                    <rect x="4" y="4" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="4" />
                    <rect x="10" y="10" width="10" height="10" fill="currentColor" />
                    <rect x="54" y="4" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="4" />
                    <rect x="60" y="10" width="10" height="10" fill="currentColor" />
                    <rect x="4" y="54" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="4" />
                    <rect x="10" y="60" width="10" height="10" fill="currentColor" />
                    <rect x="34" y="10" width="6" height="6" fill="currentColor" />
                    <rect x="34" y="22" width="12" height="6" fill="currentColor" />
                    <rect x="34" y="34" width="12" height="12" fill="#4A5D4E" />
                    <rect x="52" y="34" width="8" height="8" fill="currentColor" />
                    <rect x="66" y="34" width="8" height="14" fill="currentColor" />
                    <rect x="34" y="54" width="10" height="10" fill="currentColor" />
                    <rect x="50" y="52" width="12" height="6" fill="currentColor" />
                    <rect x="56" y="64" width="16" height="10" fill="currentColor" />
                  </svg>
                </div>
                <div className="space-y-1 text-xs text-zinc-700">
                  <p className="font-semibold text-charcoal">
                    Thông tin chuyển khoản mô phỏng
                  </p>
                  <p>
                    Ngân hàng: <strong>Vietcombank (Demo)</strong>
                  </p>
                  <p>
                    Số tài khoản: <strong className="font-mono">0011004567890</strong>
                  </p>
                  <p>
                    Chủ tài khoản: <strong>AOGIAITRI.VN STUDIO</strong>
                  </p>
                  <p>
                    Số tiền cần chuyển:{" "}
                    <strong className="text-olive">{formatVND(totals.total)}</strong>
                  </p>
                </div>
              </div>
            ) : null}
          </section>
        </div>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5">
          <div className="sticky top-24 space-y-5 rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6">
            <h2 className="text-base font-semibold text-charcoal">
              Đơn hàng của bạn ({cart.reduce((s, i) => s + i.quantity, 0)} sản
              phẩm)
            </h2>

            <ul className="max-h-72 divide-y divide-zinc-200 overflow-y-auto pr-1">
              {cart.map((item) => (
                <li key={item.variantId} className="flex gap-3 py-3 first:pt-0">
                  <div className="h-16 w-14 shrink-0 overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100">
                    <img
                      src={item.image}
                      alt={item.productName}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 text-sm font-medium text-charcoal">
                      {item.productName}
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-500">
                      {item.colorName} · Size {item.size} · SL: {item.quantity}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm font-semibold text-charcoal">
                    {formatVND(item.unitPrice * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="border-t border-zinc-200 pt-4">
              <CouponBox />
            </div>

            <div className="space-y-2 border-t border-zinc-200 pt-4 text-sm">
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
                <span className="text-olive">{formatVND(totals.total)}</span>
              </div>
            </div>

            {submitError ? (
              <div
                role="alert"
                className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
              >
                {submitError}
              </div>
            ) : null}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              disabled={submitting}
            >
              <CheckCircle2 className="h-4 w-4" />
              {submitting ? "Đang lưu đơn lên Supabase..." : "Xác nhận đặt hàng"}
            </Button>

            <p className="flex items-center justify-center gap-1.5 text-center text-xs text-zinc-500">
              <Lock className="h-3.5 w-3.5" />
              Đơn hàng được xác thực giá và trừ tồn kho nguyên tử trên Supabase
              PostgreSQL.
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}
