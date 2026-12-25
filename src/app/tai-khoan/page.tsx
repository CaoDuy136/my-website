"use client";

import {
  ExternalLink,
  LogOut,
  Package,
  Save,
  ShieldCheck,
  User,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import {
  formatDateTime,
  formatVND,
  ORDER_STATUS_META,
} from "@/lib/format";
import { useShopStore } from "@/lib/store/useShopStore";
import { createClient } from "@/lib/supabase/client";
import {
  fetchOrdersFromSupabase,
  updateMyProfileInSupabase,
} from "@/lib/supabase/db";
import type { Order } from "@/types";

export default function AccountPage() {
  const router = useRouter();
  const userProfile = useShopStore((s) => s.userProfile);
  const authLoading = useShopStore((s) => s.authLoading);
  const setAuthState = useShopStore((s) => s.setAuthState);
  const pushToast = useShopStore((s) => s.pushToast);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  useEffect(() => {
    if (!userProfile) return;
    setFullName(userProfile.fullName);
    setPhone(userProfile.phone);

    let active = true;
    const supabase = createClient();
    fetchOrdersFromSupabase(supabase)
      .then((rows) => {
        if (active) setOrders(rows);
      })
      .catch(() => {
        if (active) setOrders([]);
      })
      .finally(() => {
        if (active) setLoadingOrders(false);
      });

    return () => {
      active = false;
    };
  }, [userProfile]);

  const handleSaveProfile = async (event: FormEvent) => {
    event.preventDefault();
    if (!userProfile) return;
    setSavingProfile(true);
    const supabase = createClient();
    const res = await updateMyProfileInSupabase(supabase, userProfile.id, {
      fullName,
      phone,
    });
    setSavingProfile(false);
    if (res.ok) {
      setAuthState({ ...userProfile, fullName, phone }, false);
      pushToast(res.message, "success");
    } else {
      pushToast(res.message, "error");
    }
  };

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut({ scope: "local" });
    setAuthState(null, false);
    pushToast("Đã đăng xuất khỏi tài khoản.", "info");
    router.push("/");
    router.refresh();
  };

  if (authLoading) {
    return (
      <div className="container-shell py-12">
        <div className="animate-pulse space-y-4">
          <div className="h-9 w-56 rounded-lg bg-zinc-200" />
          <div className="h-56 rounded-2xl bg-zinc-200" />
        </div>
      </div>
    );
  }

  if (!userProfile) {
    return (
      <div className="container-shell py-16 text-center">
        <h1 className="text-2xl font-bold text-charcoal">
          Vui lòng đăng nhập để xem tài khoản
        </h1>
        <Link href="/dang-nhap?next=/tai-khoan" className="mt-6 inline-block">
          <Button variant="primary">Đi tới trang đăng nhập</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container-shell py-8 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
            Tài khoản Aogiaitri.vn
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
            Xin chào, {userProfile.fullName || userProfile.email}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {userProfile.role === "admin" ? (
            <Link href="/admin">
              <Button variant="primary" size="sm">
                <ShieldCheck className="h-4 w-4" />
                Vào trang Quản trị
              </Button>
            </Link>
          ) : null}
          <Button variant="outline" size="sm" onClick={handleSignOut}>
            <LogOut className="h-4 w-4" />
            Đăng xuất
          </Button>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Left: Profile Card */}
        <section className="lg:col-span-4">
          <form
            onSubmit={handleSaveProfile}
            className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-base font-semibold text-charcoal">
                <User className="h-4 w-4 text-olive" />
                Thông tin cá nhân
              </h2>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  userProfile.role === "admin"
                    ? "bg-olive text-white"
                    : "bg-zinc-100 text-zinc-700"
                }`}
              >
                {userProfile.role === "admin" ? "Quản trị viên" : "Khách hàng"}
              </span>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-600">
                Email đăng nhập
              </label>
              <input
                type="email"
                value={userProfile.email}
                disabled
                className="mt-1 h-10 w-full rounded-lg border border-zinc-200 bg-zinc-100 px-3 text-sm text-zinc-600"
              />
            </div>

            <div>
              <label
                htmlFor="acc-name"
                className="block text-xs font-medium text-zinc-700"
              >
                Họ và tên
              </label>
              <input
                id="acc-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-charcoal focus:border-olive focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="acc-phone"
                className="block text-xs font-medium text-zinc-700"
              >
                Số điện thoại
              </label>
              <input
                id="acc-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0901234567"
                className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-charcoal focus:border-olive focus:outline-none"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="md"
              fullWidth
              disabled={savingProfile}
            >
              <Save className="h-4 w-4" />
              {savingProfile ? "Đang lưu..." : "Lưu thông tin"}
            </Button>
          </form>
        </section>

        {/* Right: Order History from Supabase Postgres */}
        <section className="lg:col-span-8">
          <div className="rounded-2xl border border-zinc-200 bg-white">
            <div className="border-b border-zinc-200 px-5 py-4">
              <h2 className="flex items-center gap-2 text-base font-semibold text-charcoal">
                <Package className="h-4 w-4 text-olive" />
                Lịch sử đơn hàng của bạn ({orders.length})
              </h2>
              <p className="mt-0.5 text-xs text-zinc-500">
                Đồng bộ trực tiếp từ cơ sở dữ liệu Supabase PostgreSQL (bảo vệ
                bằng RLS).
              </p>
            </div>

            {loadingOrders ? (
              <div className="space-y-3 p-5">
                <div className="h-20 animate-pulse rounded-xl bg-zinc-100" />
                <div className="h-20 animate-pulse rounded-xl bg-zinc-100" />
              </div>
            ) : orders.length === 0 ? (
              <div className="p-10 text-center">
                <p className="text-sm font-medium text-charcoal">
                  Bạn chưa có đơn hàng nào
                </p>
                <p className="mt-1 text-xs text-zinc-500">
                  Mọi đơn đặt khi đang đăng nhập sẽ được tự động lưu vào đây.
                </p>
                <Link href="/san-pham" className="mt-5 inline-block">
                  <Button variant="primary" size="sm">
                    Khám phá sản phẩm
                  </Button>
                </Link>
              </div>
            ) : (
              <ul className="divide-y divide-zinc-200">
                {orders.map((order) => {
                  const meta = ORDER_STATUS_META[order.status];
                  return (
                    <li
                      key={order.code}
                      className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <Link
                            href={`/don-hang/${order.code}`}
                            className="inline-flex items-center gap-1 font-mono text-sm font-bold text-olive hover:underline"
                          >
                            {order.code}
                            <ExternalLink className="h-3.5 w-3.5" />
                          </Link>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${meta.className}`}
                          >
                            {meta.label}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-500">
                          {formatDateTime(order.createdAt)} ·{" "}
                          {order.items.reduce((s, i) => s + i.quantity, 0)} sản
                          phẩm ·{" "}
                          {order.paymentMethod === "COD"
                            ? "COD"
                            : "Chuyển khoản"}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:justify-end">
                        <p className="text-base font-bold text-charcoal">
                          {formatVND(order.total)}
                        </p>
                        <Link href={`/don-hang/${order.code}`}>
                          <Button variant="outline" size="sm">
                            Chi tiết
                          </Button>
                        </Link>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
