"use client";

import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Package,
  Phone,
  ShieldCheck,
  User,
} from "lucide-react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import {
  formatDateTime,
  formatVND,
  ORDER_STATUS_META,
} from "@/lib/format";
import { useShopStore } from "@/lib/store/useShopStore";
import { createClient } from "@/lib/supabase/client";
import { fetchOrderReceiptFromSupabase } from "@/lib/supabase/db";
import type { Order } from "@/types";

function OrderConfirmationContent() {
  const params = useParams<{ code: string }>();
  const searchParams = useSearchParams();
  const code = params?.code ?? "";
  const token = searchParams.get("token");

  const recentOrders = useShopStore((s) => s.recentOrders);
  const userProfile = useShopStore((s) => s.userProfile);

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function loadOrder() {
      try {
        const supabase = createClient();
        const dbOrder = await fetchOrderReceiptFromSupabase(
          supabase,
          code,
          token
        );
        if (!active) return;
        if (dbOrder) {
          setOrder(dbOrder);
        } else {
          const cached = recentOrders.find((o) => o.code === code) ?? null;
          setOrder(cached);
        }
      } catch {
        if (!active) return;
        const cached = recentOrders.find((o) => o.code === code) ?? null;
        setOrder(cached);
      } finally {
        if (active) setLoading(false);
      }
    }
    loadOrder();
    return () => {
      active = false;
    };
  }, [code, token, recentOrders]);

  if (loading) {
    return (
      <div className="container-shell py-12">
        <div className="mx-auto max-w-3xl animate-pulse space-y-4">
          <div className="h-10 w-64 rounded-lg bg-zinc-200" />
          <div className="h-64 rounded-2xl bg-zinc-200" />
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container-shell py-16 text-center">
        <h1 className="text-2xl font-bold text-charcoal">
          Không tìm thấy hoặc không có quyền xem đơn {code}
        </h1>
        <p className="mt-2 text-sm text-zinc-600">
          Để bảo vệ thông tin cá nhân (RLS), đơn hàng chỉ hiển thị cho chủ tài
          khoản đặt đơn, quản trị viên hoặc qua liên kết xác nhận có mã token.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/san-pham">
            <Button variant="primary">Tiếp tục mua sắm</Button>
          </Link>
          <Link href="/tai-khoan">
            <Button variant="outline">Lịch sử đơn hàng</Button>
          </Link>
        </div>
      </div>
    );
  }

  const statusMeta = ORDER_STATUS_META[order.status];

  return (
    <div className="container-shell py-8 sm:py-12">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="rounded-3xl border border-olive/30 bg-white p-6 text-center sm:p-8">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-olive-light text-olive">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-olive">
            Đặt hàng thành công
          </p>
          <h1 className="mt-1.5 text-2xl font-bold text-charcoal sm:text-3xl">
            Cảm ơn bạn đã chọn Aogiaitri.vn!
          </h1>
          <p className="mt-2 text-sm text-zinc-600">
            Mã đơn hàng của bạn là{" "}
            <strong className="font-mono text-base text-charcoal">
              {order.code}
            </strong>
            . Thời gian đặt: {formatDateTime(order.createdAt)}.
          </p>

          <div className="mt-4 flex justify-center">
            <span
              className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${statusMeta.className}`}
            >
              Trạng thái: {statusMeta.label}
            </span>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200 bg-white p-5">
            <h2 className="text-sm font-semibold text-charcoal">
              Thông tin người nhận
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-zinc-600">
              <li className="flex items-center gap-2">
                <User className="h-4 w-4 shrink-0 text-olive" />
                <span className="font-medium text-charcoal">
                  {order.shipping.fullName}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-olive" />
                <span>{order.shipping.phone}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-olive" />
                <span>
                  {order.shipping.address}, {order.shipping.province}
                </span>
              </li>
            </ul>
            {order.shipping.note ? (
              <p className="mt-3 rounded-lg bg-ivory px-3 py-2 text-xs text-zinc-600">
                Ghi chú: {order.shipping.note}
              </p>
            ) : null}
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-5">
            <h2 className="text-sm font-semibold text-charcoal">
              Thanh toán & Giao hàng
            </h2>
            <p className="mt-3 text-sm font-medium text-charcoal">
              {order.paymentMethod === "COD"
                ? "Thanh toán tiền mặt khi nhận hàng (COD)"
                : "Chuyển khoản ngân hàng (QR mô phỏng)"}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
              {order.paymentMethod === "COD"
                ? "Bạn được kiểm tra hàng trước khi thanh toán cho đơn vị giao hàng."
                : `Nội dung chuyển khoản mô phỏng: ${order.code} - ${formatVND(order.total)} (Vietcombank Demo 0011004567890).`}
            </p>
            <p className="mt-3 text-xs text-zinc-500">
              Đơn hàng đã được lưu an toàn trên hệ thống Supabase PostgreSQL.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-charcoal">
            <Package className="h-4 w-4 text-olive" />
            Chi tiết sản phẩm ({order.items.reduce((s, i) => s + i.quantity, 0)})
          </h2>

          <ul className="mt-4 divide-y divide-zinc-200">
            {order.items.map((item) => (
              <li key={item.variantId} className="flex items-center gap-4 py-3.5">
                <div className="h-16 w-14 shrink-0 overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100">
                  <img
                    src={item.image}
                    alt={item.productName}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/san-pham/${item.productSlug}`}
                    className="text-sm font-semibold text-charcoal hover:text-olive"
                  >
                    {item.productName}
                  </Link>
                  <p className="mt-0.5 text-xs text-zinc-500">
                    {item.colorName} · Size {item.size} · SKU: {item.sku}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-500">
                    {formatVND(item.unitPrice)} × {item.quantity}
                  </p>
                </div>
                <p className="text-sm font-bold text-charcoal">
                  {formatVND(item.unitPrice * item.quantity)}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-4 space-y-2 border-t border-zinc-200 pt-4 text-sm">
            <div className="flex justify-between text-zinc-600">
              <span>Tạm tính</span>
              <span>{formatVND(order.subtotal)}</span>
            </div>
            {order.discount > 0 ? (
              <div className="flex justify-between text-olive">
                <span>
                  Giảm giá {order.couponCode ? `(${order.couponCode})` : ""}
                </span>
                <span>-{formatVND(order.discount)}</span>
              </div>
            ) : null}
            <div className="flex justify-between text-zinc-600">
              <span>Phí vận chuyển</span>
              <span>
                {order.shippingFee === 0
                  ? "Miễn phí"
                  : formatVND(order.shippingFee)}
              </span>
            </div>
            <div className="flex justify-between border-t border-zinc-200 pt-3 text-base font-bold text-charcoal">
              <span>Tổng cộng</span>
              <span className="text-olive">{formatVND(order.total)}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link href="/san-pham">
            <Button variant="primary" size="lg">
              Tiếp tục mua sắm
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          {userProfile?.role === "admin" ? (
            <Link href="/admin">
              <Button variant="outline" size="lg">
                <ShieldCheck className="h-4 w-4" />
                Quản lý đơn tại /admin
              </Button>
            </Link>
          ) : (
            <Link href="/tai-khoan">
              <Button variant="outline" size="lg">
                Xem lịch sử đơn hàng
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <Suspense
      fallback={
        <div className="container-shell py-12">
          <div className="mx-auto h-80 max-w-3xl animate-pulse rounded-3xl bg-zinc-200" />
        </div>
      }
    >
      <OrderConfirmationContent />
    </Suspense>
  );
}
