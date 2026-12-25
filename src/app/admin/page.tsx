"use client";

import {
  AlertTriangle,
  Box,
  ClipboardList,
  Database,
  DollarSign,
  ExternalLink,
  ImagePlus,
  Lock,
  Plus,
  RefreshCw,
  Save,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { CATEGORIES } from "@/lib/data/products";
import {
  formatDateTime,
  formatVND,
  LOW_STOCK_THRESHOLD,
  ORDER_STATUS_META,
  slugifyVietnamese,
} from "@/lib/format";
import { useShopStore } from "@/lib/store/useShopStore";
import { createClient } from "@/lib/supabase/client";
import {
  createProductInSupabase,
  fetchOrdersFromSupabase,
  updateOrderStatusInSupabase,
  updateProductPricingAndStockInSupabase,
  uploadProductImageToSupabase,
} from "@/lib/supabase/db";
import {
  adminCreateProductSchema,
  type AdminCreateProductValues,
} from "@/lib/validation";
import type { CategorySlug, Order, OrderStatus, Product } from "@/types";

type AdminTab = "orders" | "products";

export default function AdminPage() {
  const products = useShopStore((s) => s.products);
  const userProfile = useShopStore((s) => s.userProfile);
  const authLoading = useShopStore((s) => s.authLoading);
  const refreshCatalogFromSupabase = useShopStore(
    (s) => s.refreshCatalogFromSupabase
  );
  const pushToast = useShopStore((s) => s.pushToast);

  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [activeTab, setActiveTab] = useState<AdminTab>("orders");
  const [showCreateForm, setShowCreateForm] = useState(false);

  // State chỉnh sửa nhanh sản phẩm
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [draftOriginalPrice, setDraftOriginalPrice] = useState<number>(0);
  const [draftSalePrice, setDraftSalePrice] = useState<string>("");
  const [draftStocks, setDraftStocks] = useState<Record<string, number>>({});
  const [savingProduct, setSavingProduct] = useState(false);

  // State tạo sản phẩm mới + upload ảnh Supabase Storage
  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "ao-thun-basic" as CategorySlug,
    material: "100% Cotton 2 chiều (240GSM)",
    shortDescription: "",
    originalPrice: "299000",
    salePrice: "",
    colorName: "Xanh Olive",
    colorHex: "#4A5D4E",
    initialStock: "10",
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [creatingProduct, setCreatingProduct] = useState(false);
  const [createErrors, setCreateErrors] = useState<
    Partial<Record<keyof AdminCreateProductValues, string>>
  >({});

  const isAdmin = userProfile?.role === "admin";

  const loadAdminData = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingOrders(true);
    try {
      const supabase = createClient();
      const [dbOrders] = await Promise.all([
        fetchOrdersFromSupabase(supabase),
        refreshCatalogFromSupabase(),
      ]);
      setOrders(dbOrders);
    } catch {
      pushToast("Không thể tải danh sách đơn hàng từ Supabase.", "error");
    } finally {
      setLoadingOrders(false);
    }
  }, [isAdmin, pushToast, refreshCatalogFromSupabase]);

  useEffect(() => {
    if (isAdmin) {
      loadAdminData();
    } else if (!authLoading) {
      setLoadingOrders(false);
    }
  }, [isAdmin, authLoading, loadAdminData]);

  const stats = useMemo(() => {
    const totalOrders = orders.length;
    const estimatedRevenue = orders
      .filter((o) => o.status !== "cancelled")
      .reduce((sum, o) => sum + o.total, 0);

    let lowStockVariants = 0;
    for (const p of products) {
      for (const v of p.variants) {
        if (v.stock <= LOW_STOCK_THRESHOLD) lowStockVariants += 1;
      }
    }

    return { totalOrders, estimatedRevenue, lowStockVariants };
  }, [orders, products]);

  const handleUpdateOrderStatus = async (code: string, status: OrderStatus) => {
    const supabase = createClient();
    const res = await updateOrderStatusInSupabase(supabase, code, status);
    if (!res.ok) {
      pushToast(res.message ?? "Cập nhật trạng thái thất bại.", "error");
      return;
    }
    setOrders((prev) =>
      prev.map((o) => (o.code === code ? { ...o, status } : o))
    );
    pushToast(`Đã cập nhật đơn ${code} trên Supabase.`, "success");
  };

  const startEditingProduct = (product: Product) => {
    setEditingProductId(product.id);
    setDraftOriginalPrice(product.originalPrice);
    setDraftSalePrice(product.salePrice ? String(product.salePrice) : "");
    const stockMap: Record<string, number> = {};
    for (const v of product.variants) {
      stockMap[v.id] = v.stock;
    }
    setDraftStocks(stockMap);
  };

  const saveProductEdits = async (productId: string) => {
    setSavingProduct(true);
    const parsedSale =
      draftSalePrice.trim() === "" ? null : Number(draftSalePrice.trim());
    const validSale =
      parsedSale && !Number.isNaN(parsedSale) && parsedSale < draftOriginalPrice
        ? parsedSale
        : null;

    const supabase = createClient();
    const res = await updateProductPricingAndStockInSupabase(
      supabase,
      productId,
      {
        originalPrice: Math.max(10_000, Number(draftOriginalPrice) || 50_000),
        salePrice: validSale,
        variantStocks: draftStocks,
      }
    );
    setSavingProduct(false);

    if (!res.ok) {
      pushToast(res.message ?? "Lưu thất bại.", "error");
      return;
    }

    await refreshCatalogFromSupabase();
    setEditingProductId(null);
    pushToast("Đã lưu giá & tồn kho lên Supabase Postgres.", "success");
  };

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    setImageFile(file);
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    } else {
      setImagePreview(null);
    }
  };

  const handleCreateProduct = async (event: FormEvent) => {
    event.preventDefault();
    const parsed = adminCreateProductSchema.safeParse({
      ...newProduct,
      originalPrice: newProduct.originalPrice,
      salePrice: newProduct.salePrice === "" ? "" : newProduct.salePrice,
      initialStock: newProduct.initialStock,
    });

    if (!parsed.success) {
      const nextErr: Partial<Record<keyof AdminCreateProductValues, string>> =
        {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof AdminCreateProductValues | undefined;
        if (key && !nextErr[key]) nextErr[key] = issue.message;
      }
      setCreateErrors(nextErr);
      return;
    }

    setCreatingProduct(true);
    setCreateErrors({});
    try {
      const supabase = createClient();
      let uploadedImageUrl: string | undefined;

      if (imageFile) {
        const uploadRes = await uploadProductImageToSupabase(
          supabase,
          imageFile,
          slugifyVietnamese(parsed.data.name) || "product"
        );
        if (!uploadRes.ok) {
          pushToast(uploadRes.message, "error");
          setCreatingProduct(false);
          return;
        }
        uploadedImageUrl = uploadRes.publicUrl;
      }

      const createRes = await createProductInSupabase(supabase, {
        name: parsed.data.name,
        category: parsed.data.category,
        material: parsed.data.material,
        shortDescription: parsed.data.shortDescription,
        originalPrice: parsed.data.originalPrice,
        salePrice:
          parsed.data.salePrice === "" || parsed.data.salePrice === undefined
            ? undefined
            : parsed.data.salePrice,
        colorName: parsed.data.colorName,
        colorHex: parsed.data.colorHex,
        initialStock: parsed.data.initialStock,
        imageUrl: uploadedImageUrl,
      });

      if (!createRes.ok) {
        pushToast(createRes.message, "error");
        setCreatingProduct(false);
        return;
      }

      await refreshCatalogFromSupabase();
      pushToast(
        `Đã thêm "${createRes.product.name}" vào Supabase Postgres${uploadedImageUrl ? " + Storage" : ""}!`,
        "success"
      );

      setShowCreateForm(false);
      setImageFile(null);
      setImagePreview(null);
      setNewProduct({
        name: "",
        category: "ao-thun-basic",
        material: "100% Cotton 2 chiều (240GSM)",
        shortDescription: "",
        originalPrice: "299000",
        salePrice: "",
        colorName: "Xanh Olive",
        colorHex: "#4A5D4E",
        initialStock: "10",
      });
    } finally {
      setCreatingProduct(false);
    }
  };

  if (authLoading) {
    return (
      <div className="container-shell py-12">
        <div className="animate-pulse space-y-4">
          <div className="h-9 w-64 rounded-lg bg-zinc-200" />
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="h-28 rounded-2xl bg-zinc-200" />
            <div className="h-28 rounded-2xl bg-zinc-200" />
            <div className="h-28 rounded-2xl bg-zinc-200" />
          </div>
        </div>
      </div>
    );
  }

  if (!userProfile) {
    return (
      <div className="container-shell py-16 text-center">
        <div className="mx-auto max-w-md rounded-3xl border border-zinc-200 bg-white p-8">
          <Lock className="mx-auto h-10 w-10 text-olive" />
          <h1 className="mt-4 text-xl font-bold text-charcoal">
            Yêu cầu đăng nhập Quản trị viên
          </h1>
          <p className="mt-2 text-sm text-zinc-600">
            Trang <code>/admin</code> được bảo vệ bởi Supabase Auth và Row Level
            Security (RLS).
          </p>
          <Link href="/dang-nhap?next=/admin" className="mt-6 block">
            <Button variant="primary" fullWidth>
              Đăng nhập tài khoản Admin
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="container-shell py-16">
        <div className="mx-auto max-w-lg rounded-3xl border border-amber-300 bg-white p-8 text-center">
          <Lock className="mx-auto h-10 w-10 text-amber-600" />
          <h1 className="mt-4 text-xl font-bold text-charcoal">
            Tài khoản chưa có quyền Quản trị viên
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600">
            Bạn đang đăng nhập bằng{" "}
            <strong className="text-charcoal">{userProfile.email}</strong> với
            quyền <code>customer</code>. Để cấp quyền quản trị, hãy cập nhật cột{" "}
            <code>role = &apos;admin&apos;</code> cho tài khoản này trong bảng{" "}
            <code>public.profiles</code> trên Supabase Dashboard.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/tai-khoan">
              <Button variant="primary">Về trang tài khoản</Button>
            </Link>
            <Link href="/">
              <Button variant="outline">Về trang chủ</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-shell py-8 sm:py-10">
      {/* Supabase Connected Status Banner */}
      <div className="mb-6 flex flex-col justify-between gap-3 rounded-2xl border border-olive/30 bg-olive-light/80 p-4 text-sm text-charcoal sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <Database className="mt-0.5 h-5 w-5 shrink-0 text-olive" />
          <div>
            <p className="font-semibold">
              Đang kết nối trực tiếp Supabase PostgreSQL + Auth + Storage
            </p>
            <p className="mt-0.5 text-xs text-zinc-700">
              Đăng nhập với quyền <strong>Admin</strong> ({userProfile.email}).
              Mọi thay đổi đơn hàng, tồn kho và ảnh upload được lưu trực tiếp
              lên Supabase.
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={loadAdminData}
          className="shrink-0 bg-white"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Làm mới dữ liệu
        </Button>
      </div>

      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
            Aogiaitri.vn Admin
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
            Quản trị cửa hàng
          </h1>
        </div>

        <div className="inline-flex rounded-xl border border-zinc-200 bg-white p-1">
          <button
            type="button"
            onClick={() => setActiveTab("orders")}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === "orders"
                ? "bg-olive text-white"
                : "text-zinc-600 hover:text-charcoal"
            }`}
          >
            <ClipboardList className="h-4 w-4" />
            Đơn hàng ({orders.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("products")}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === "products"
                ? "bg-olive text-white"
                : "text-zinc-600 hover:text-charcoal"
            }`}
          >
            <Box className="h-4 w-4" />
            Sản phẩm ({products.length})
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
              Tổng đơn hàng
            </span>
            <ClipboardList className="h-4 w-4 text-olive" />
          </div>
          <p className="mt-2 text-2xl font-bold text-charcoal">
            {stats.totalOrders}
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            {orders.filter((o) => o.status === "pending").length} đơn đang chờ
            xác nhận
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
              Doanh thu ước tính
            </span>
            <DollarSign className="h-4 w-4 text-olive" />
          </div>
          <p className="mt-2 text-2xl font-bold text-charcoal">
            {formatVND(stats.estimatedRevenue)}
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            Tính các đơn chưa hủy trên Supabase Postgres
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">
              Biến thể sắp hết hàng
            </span>
            <AlertTriangle className="h-4 w-4 text-amber-600" />
          </div>
          <p className="mt-2 text-2xl font-bold text-charcoal">
            {stats.lowStockVariants}
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            Các SKU có tồn kho ≤ {LOW_STOCK_THRESHOLD} (bao gồm hết hàng)
          </p>
        </div>
      </div>

      {/* TAB 1: ORDERS */}
      {activeTab === "orders" ? (
        <section className="mt-8 rounded-2xl border border-zinc-200 bg-white">
          <div className="border-b border-zinc-200 px-5 py-4">
            <h2 className="text-base font-semibold text-charcoal">
              Danh sách đơn hàng
            </h2>
            <p className="mt-0.5 text-xs text-zinc-500">
              Cập nhật trạng thái đơn hàng trực tiếp vào bảng <code>orders</code>.
            </p>
          </div>

          {loadingOrders ? (
            <div className="space-y-3 p-5">
              <div className="h-16 animate-pulse rounded-xl bg-zinc-100" />
              <div className="h-16 animate-pulse rounded-xl bg-zinc-100" />
            </div>
          ) : orders.length === 0 ? (
            <div className="p-10 text-center text-sm text-zinc-500">
              Chưa có đơn hàng nào trong cơ sở dữ liệu Supabase.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] text-left text-sm">
                <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase tracking-wider text-zinc-500">
                  <tr>
                    <th className="px-5 py-3.5 font-semibold">Mã đơn</th>
                    <th className="px-5 py-3.5 font-semibold">Khách hàng</th>
                    <th className="px-5 py-3.5 font-semibold">Sản phẩm</th>
                    <th className="px-5 py-3.5 font-semibold">Tổng tiền</th>
                    <th className="px-5 py-3.5 font-semibold">Trạng thái</th>
                    <th className="px-5 py-3.5 font-semibold">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {orders.map((order) => {
                    const meta = ORDER_STATUS_META[order.status];
                    const actionButtons: Array<{
                      label: string;
                      next: OrderStatus;
                      tone?: "olive" | "danger";
                    }> = [];

                    if (order.status === "pending") {
                      actionButtons.push(
                        { label: "Giao hàng", next: "shipping", tone: "olive" },
                        { label: "Hủy đơn", next: "cancelled", tone: "danger" }
                      );
                    } else if (order.status === "shipping") {
                      actionButtons.push(
                        { label: "Hoàn tất", next: "completed", tone: "olive" },
                        { label: "Hủy đơn", next: "cancelled", tone: "danger" }
                      );
                    }

                    return (
                      <tr key={order.code} className="align-top hover:bg-ivory/50">
                        <td className="px-5 py-4">
                          <Link
                            href={`/don-hang/${order.code}`}
                            className="inline-flex items-center gap-1 font-mono font-semibold text-olive hover:underline"
                          >
                            {order.code}
                            <ExternalLink className="h-3.5 w-3.5" />
                          </Link>
                          <p className="mt-1 text-xs text-zinc-500">
                            {formatDateTime(order.createdAt)}
                          </p>
                          <p className="mt-0.5 text-[11px] font-medium text-zinc-600">
                            {order.paymentMethod === "COD"
                              ? "Thanh toán COD"
                              : "Chuyển khoản QR"}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <p className="font-medium text-charcoal">
                            {order.shipping.fullName}
                          </p>
                          <p className="text-xs text-zinc-600">
                            {order.shipping.phone}
                          </p>
                          <p className="mt-0.5 max-w-[220px] text-xs text-zinc-500">
                            {order.shipping.address}, {order.shipping.province}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <ul className="space-y-1 text-xs text-zinc-700">
                            {order.items.map((item) => (
                              <li key={item.variantId}>
                                <span className="font-medium text-charcoal">
                                  {item.productName}
                                </span>{" "}
                                ({item.colorName} / {item.size}) × {item.quantity}
                              </li>
                            ))}
                          </ul>
                          {order.couponCode ? (
                            <span className="mt-1.5 inline-block rounded bg-olive-light px-2 py-0.5 text-[11px] font-medium text-olive">
                              Mã: {order.couponCode}
                            </span>
                          ) : null}
                        </td>

                        <td className="px-5 py-4">
                          <p className="font-bold text-charcoal">
                            {formatVND(order.total)}
                          </p>
                          {order.discount > 0 ? (
                            <p className="text-xs text-olive">
                              Giảm {formatVND(order.discount)}
                            </p>
                          ) : null}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${meta.className}`}
                          >
                            {meta.label}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          {actionButtons.length > 0 ? (
                            <div className="flex flex-wrap gap-1.5">
                              {actionButtons.map((btn) => (
                                <button
                                  key={btn.next}
                                  type="button"
                                  onClick={() =>
                                    handleUpdateOrderStatus(order.code, btn.next)
                                  }
                                  className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                                    btn.tone === "olive"
                                      ? "border-olive bg-olive text-white hover:bg-olive-hover"
                                      : "border-rose-200 bg-white text-rose-700 hover:bg-rose-50"
                                  }`}
                                >
                                  {btn.label}
                                </button>
                              ))}
                            </div>
                          ) : (
                            <span className="text-xs text-zinc-400">
                              Đã kết thúc
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ) : (
        /* TAB 2: PRODUCTS + SUPABASE STORAGE UPLOAD */
        <section className="mt-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-charcoal">
                Danh mục sản phẩm & Tồn kho biến thể
              </h2>
              <p className="text-xs text-zinc-500">
                Thêm mẫu áo mới (kèm tải ảnh lên Supabase Storage{" "}
                <code>product-images</code>) hoặc chỉnh nhanh giá & tồn kho.
              </p>
            </div>
            <Button
              variant="primary"
              size="sm"
              onClick={() => setShowCreateForm((v) => !v)}
            >
              <Plus className="h-4 w-4" />
              {showCreateForm ? "Đóng form thêm mới" : "Thêm sản phẩm mới"}
            </Button>
          </div>

          {showCreateForm ? (
            <form
              onSubmit={handleCreateProduct}
              noValidate
              className="rounded-2xl border border-olive/30 bg-white p-5 sm:p-6"
            >
              <h3 className="text-sm font-semibold text-charcoal">
                Thêm mẫu áo mới vào Supabase
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label
                    htmlFor="admin-name"
                    className="block text-xs font-medium text-zinc-700"
                  >
                    Tên sản phẩm *
                  </label>
                  <input
                    id="admin-name"
                    type="text"
                    value={newProduct.name}
                    onChange={(e) =>
                      setNewProduct((p) => ({ ...p, name: e.target.value }))
                    }
                    placeholder="Áo Thun Cotton Cổ Tim..."
                    className="mt-1 h-10 w-full rounded-lg border border-zinc-300 px-3 text-sm focus:border-olive focus:outline-none"
                  />
                  {createErrors.name ? (
                    <p className="mt-1 text-xs text-rose-600">
                      {createErrors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="admin-category"
                    className="block text-xs font-medium text-zinc-700"
                  >
                    Danh mục *
                  </label>
                  <select
                    id="admin-category"
                    value={newProduct.category}
                    onChange={(e) =>
                      setNewProduct((p) => ({
                        ...p,
                        category: e.target.value as CategorySlug,
                      }))
                    }
                    className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm focus:border-olive focus:outline-none"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat.slug} value={cat.slug}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="admin-material"
                    className="block text-xs font-medium text-zinc-700"
                  >
                    Chất liệu *
                  </label>
                  <input
                    id="admin-material"
                    type="text"
                    value={newProduct.material}
                    onChange={(e) =>
                      setNewProduct((p) => ({ ...p, material: e.target.value }))
                    }
                    className="mt-1 h-10 w-full rounded-lg border border-zinc-300 px-3 text-sm focus:border-olive focus:outline-none"
                  />
                  {createErrors.material ? (
                    <p className="mt-1 text-xs text-rose-600">
                      {createErrors.material}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="admin-origPrice"
                    className="block text-xs font-medium text-zinc-700"
                  >
                    Giá gốc (VNĐ) *
                  </label>
                  <input
                    id="admin-origPrice"
                    type="number"
                    step={1000}
                    value={newProduct.originalPrice}
                    onChange={(e) =>
                      setNewProduct((p) => ({
                        ...p,
                        originalPrice: e.target.value,
                      }))
                    }
                    className="mt-1 h-10 w-full rounded-lg border border-zinc-300 px-3 text-sm focus:border-olive focus:outline-none"
                  />
                  {createErrors.originalPrice ? (
                    <p className="mt-1 text-xs text-rose-600">
                      {createErrors.originalPrice}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="admin-salePrice"
                    className="block text-xs font-medium text-zinc-700"
                  >
                    Giá khuyến mãi (tùy chọn)
                  </label>
                  <input
                    id="admin-salePrice"
                    type="number"
                    step={1000}
                    value={newProduct.salePrice}
                    onChange={(e) =>
                      setNewProduct((p) => ({
                        ...p,
                        salePrice: e.target.value,
                      }))
                    }
                    placeholder="Để trống nếu không giảm"
                    className="mt-1 h-10 w-full rounded-lg border border-zinc-300 px-3 text-sm focus:border-olive focus:outline-none"
                  />
                  {createErrors.salePrice ? (
                    <p className="mt-1 text-xs text-rose-600">
                      {createErrors.salePrice}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="admin-stock"
                    className="block text-xs font-medium text-zinc-700"
                  >
                    Tồn kho ban đầu mỗi size *
                  </label>
                  <input
                    id="admin-stock"
                    type="number"
                    min={0}
                    value={newProduct.initialStock}
                    onChange={(e) =>
                      setNewProduct((p) => ({
                        ...p,
                        initialStock: e.target.value,
                      }))
                    }
                    className="mt-1 h-10 w-full rounded-lg border border-zinc-300 px-3 text-sm focus:border-olive focus:outline-none"
                  />
                  {createErrors.initialStock ? (
                    <p className="mt-1 text-xs text-rose-600">
                      {createErrors.initialStock}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="admin-colorName"
                    className="block text-xs font-medium text-zinc-700"
                  >
                    Màu sắc mặc định *
                  </label>
                  <input
                    id="admin-colorName"
                    type="text"
                    value={newProduct.colorName}
                    onChange={(e) =>
                      setNewProduct((p) => ({
                        ...p,
                        colorName: e.target.value,
                      }))
                    }
                    className="mt-1 h-10 w-full rounded-lg border border-zinc-300 px-3 text-sm focus:border-olive focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="admin-colorHex"
                    className="block text-xs font-medium text-zinc-700"
                  >
                    Mã màu HEX *
                  </label>
                  <input
                    id="admin-colorHex"
                    type="text"
                    value={newProduct.colorHex}
                    onChange={(e) =>
                      setNewProduct((p) => ({ ...p, colorHex: e.target.value }))
                    }
                    className="mt-1 h-10 w-full rounded-lg border border-zinc-300 px-3 font-mono text-sm focus:border-olive focus:outline-none"
                  />
                </div>

                {/* Upload ảnh sản phẩm lên Supabase Storage */}
                <div>
                  <label
                    htmlFor="admin-image"
                    className="block text-xs font-medium text-zinc-700"
                  >
                    Ảnh sản phẩm (Supabase Storage)
                  </label>
                  <label
                    htmlFor="admin-image"
                    className="mt-1 flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-dashed border-olive/50 bg-olive-light/40 px-3 text-xs font-medium text-olive hover:bg-olive-light"
                  >
                    <ImagePlus className="h-4 w-4 shrink-0" />
                    <span className="truncate">
                      {imageFile ? imageFile.name : "Chọn ảnh JPG/PNG/WebP (≤ 5MB)"}
                    </span>
                  </label>
                  <input
                    id="admin-image"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageChange}
                    className="sr-only"
                  />
                </div>

                {imagePreview ? (
                  <div className="sm:col-span-2 lg:col-span-3">
                    <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-ivory p-3">
                      <img
                        src={imagePreview}
                        alt="Xem trước ảnh tải lên"
                        className="h-16 w-14 rounded-lg object-cover"
                      />
                      <div className="text-xs text-zinc-600">
                        <p className="font-medium text-charcoal">
                          Ảnh sẵn sàng tải lên bucket <code>product-images</code>
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setImageFile(null);
                            setImagePreview(null);
                          }}
                          className="mt-1 text-rose-600 underline"
                        >
                          Bỏ chọn ảnh này
                        </button>
                      </div>
                    </div>
                  </div>
                ) : null}

                <div className="sm:col-span-2 lg:col-span-3">
                  <label
                    htmlFor="admin-desc"
                    className="block text-xs font-medium text-zinc-700"
                  >
                    Mô tả ngắn *
                  </label>
                  <input
                    id="admin-desc"
                    type="text"
                    value={newProduct.shortDescription}
                    onChange={(e) =>
                      setNewProduct((p) => ({
                        ...p,
                        shortDescription: e.target.value,
                      }))
                    }
                    placeholder="Form dáng tối giản, chất vải thoáng mát dễ mặc hằng ngày..."
                    className="mt-1 h-10 w-full rounded-lg border border-zinc-300 px-3 text-sm focus:border-olive focus:outline-none"
                  />
                  {createErrors.shortDescription ? (
                    <p className="mt-1 text-xs text-rose-600">
                      {createErrors.shortDescription}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5 flex justify-end gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowCreateForm(false)}
                >
                  Hủy
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  disabled={creatingProduct}
                >
                  <Plus className="h-4 w-4" />
                  {creatingProduct ? "Đang tải lên & lưu..." : "Tạo sản phẩm"}
                </Button>
              </div>
            </form>
          ) : null}

          <div className="space-y-4">
            {products.map((product) => {
              const isEditing = editingProductId === product.id;
              const totalStock = product.variants.reduce(
                (sum, v) => sum + v.stock,
                0
              );
              const lowCount = product.variants.filter(
                (v) => v.stock <= LOW_STOCK_THRESHOLD
              ).length;

              return (
                <div
                  key={product.id}
                  className="rounded-2xl border border-zinc-200 bg-white p-4 sm:p-5"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3.5">
                      <img
                        src={
                          product.colors[0]?.images[0] ??
                          "/images/sachthethao/ao-hoodie-sugoi-cristiano-hero-lung-f1.jpg"
                        }
                        alt={product.name}
                        className="h-16 w-14 shrink-0 rounded-xl border border-zinc-200 object-cover"
                      />
                      <div>
                        <Link
                          href={`/san-pham/${product.slug}`}
                          className="text-sm font-semibold text-charcoal hover:text-olive sm:text-base"
                        >
                          {product.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-zinc-500">
                          {product.categoryLabel} · Tổng tồn:{" "}
                          <strong className="text-charcoal">{totalStock}</strong>{" "}
                          {lowCount > 0 ? (
                            <span className="text-amber-700">
                              ({lowCount} biến thể ≤ {LOW_STOCK_THRESHOLD})
                            </span>
                          ) : null}
                        </p>
                        <div className="mt-1 flex items-center gap-2 text-sm">
                          <span className="font-bold text-charcoal">
                            {formatVND(
                              product.salePrice ?? product.originalPrice
                            )}
                          </span>
                          {product.salePrice ? (
                            <span className="text-xs text-zinc-400 line-through">
                              {formatVND(product.originalPrice)}
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {isEditing ? (
                        <>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setEditingProductId(null)}
                          >
                            Hủy
                          </Button>
                          <Button
                            variant="primary"
                            size="sm"
                            disabled={savingProduct}
                            onClick={() => saveProductEdits(product.id)}
                          >
                            <Save className="h-3.5 w-3.5" />
                            {savingProduct ? "Đang lưu..." : "Lưu thay đổi"}
                          </Button>
                        </>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => startEditingProduct(product)}
                        >
                          Chỉnh giá / tồn kho
                        </Button>
                      )}
                    </div>
                  </div>

                  {isEditing ? (
                    <div className="mt-5 space-y-4 border-t border-zinc-200 pt-4">
                      <div className="grid max-w-md gap-3 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-medium text-zinc-600">
                            Giá gốc (VNĐ)
                          </label>
                          <input
                            type="number"
                            step={1000}
                            value={draftOriginalPrice}
                            onChange={(e) =>
                              setDraftOriginalPrice(Number(e.target.value))
                            }
                            className="mt-1 h-9 w-full rounded-lg border border-zinc-300 px-3 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-zinc-600">
                            Giá khuyến mãi (trống = không giảm)
                          </label>
                          <input
                            type="number"
                            step={1000}
                            value={draftSalePrice}
                            onChange={(e) => setDraftSalePrice(e.target.value)}
                            className="mt-1 h-9 w-full rounded-lg border border-zinc-300 px-3 text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                          Tồn kho theo từng biến thể (Màu / Size)
                        </p>
                        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
                          {product.variants.map((variant) => (
                            <div
                              key={variant.id}
                              className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-ivory px-3 py-2"
                            >
                              <div className="min-w-0">
                                <p className="truncate text-xs font-medium text-charcoal">
                                  {variant.colorName} · {variant.size}
                                </p>
                                <p className="font-mono text-[10px] text-zinc-500">
                                  {variant.sku}
                                </p>
                              </div>
                              <input
                                type="number"
                                min={0}
                                max={999}
                                aria-label={`Tồn kho ${variant.sku}`}
                                value={draftStocks[variant.id] ?? variant.stock}
                                onChange={(e) =>
                                  setDraftStocks((prev) => ({
                                    ...prev,
                                    [variant.id]: Math.max(
                                      0,
                                      Number(e.target.value) || 0
                                    ),
                                  }))
                                }
                                className="h-8 w-16 rounded-md border border-zinc-300 bg-white px-2 text-center text-xs font-semibold text-charcoal"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
