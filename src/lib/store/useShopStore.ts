"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { INITIAL_COUPONS } from "@/lib/data/coupons";
import { INITIAL_PRODUCTS } from "@/lib/data/products";
import { getEffectivePrice } from "@/lib/format";
import {
  createClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";
import {
  fetchCouponsFromSupabase,
  fetchProductsFromSupabase,
  type UserProfile,
} from "@/lib/supabase/db";
import type {
  CartItem,
  Coupon,
  Order,
  Product,
  ProductVariant,
} from "@/types";

export interface ToastMessage {
  id: string;
  message: string;
  variant: "success" | "error" | "info";
}

interface ShopState {
  products: Product[];
  coupons: Coupon[];
  cart: CartItem[];
  appliedCouponCode: string | null;
  recentOrders: Order[];
  isCartDrawerOpen: boolean;
  toasts: ToastMessage[];
  hasHydrated: boolean;

  // Live Supabase sync & auth state
  catalogLoadedFromDb: boolean;
  authLoading: boolean;
  userProfile: UserProfile | null;

  setHasHydrated: (hydrated: boolean) => void;
  setProductsFromDb: (products: Product[]) => void;
  setCouponsFromDb: (coupons: Coupon[]) => void;
  setAuthState: (profile: UserProfile | null, loading?: boolean) => void;
  refreshCatalogFromSupabase: () => Promise<void>;

  openCartDrawer: () => void;
  closeCartDrawer: () => void;
  toggleCartDrawer: () => void;

  pushToast: (message: string, variant?: ToastMessage["variant"]) => void;
  dismissToast: (id: string) => void;

  getVariantStock: (variantId: string) => number;
  getAppliedCoupon: () => Coupon | null;

  addToCart: (
    product: Product,
    variant: ProductVariant,
    quantity: number,
    options?: { openDrawer?: boolean }
  ) => { ok: boolean; message: string };
  updateCartQuantity: (
    variantId: string,
    quantity: number
  ) => { ok: boolean; message?: string };
  removeFromCart: (variantId: string) => void;
  clearCart: () => void;

  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  rememberRecentOrder: (order: Order) => void;
}

const DEFAULT_IMAGE = "/images/sachthethao/ao-hoodie-sugoi-cristiano-hero-lung-f1.jpg";

export const useShopStore = create<ShopState>()(
  persist(
    (set, get) => ({
      products: INITIAL_PRODUCTS,
      coupons: INITIAL_COUPONS,
      cart: [],
      appliedCouponCode: null,
      recentOrders: [],
      isCartDrawerOpen: false,
      toasts: [],
      hasHydrated: false,

      catalogLoadedFromDb: false,
      authLoading: true,
      userProfile: null,

      setHasHydrated: (hydrated) => set({ hasHydrated: hydrated }),
      setProductsFromDb: (products) =>
        set({
          products: products.length > 0 ? products : get().products,
          catalogLoadedFromDb: true,
        }),
      setCouponsFromDb: (coupons) =>
        set({
          coupons: coupons.length > 0 ? coupons : get().coupons,
        }),
      setAuthState: (profile, loading = false) =>
        set({ userProfile: profile, authLoading: loading }),

      refreshCatalogFromSupabase: async () => {
        if (!isSupabaseConfigured()) return;
        try {
          const supabase = createClient();
          const [dbProducts, dbCoupons] = await Promise.all([
            fetchProductsFromSupabase(supabase),
            fetchCouponsFromSupabase(supabase),
          ]);
          if (dbProducts.length > 0) {
            set({ products: dbProducts, catalogLoadedFromDb: true });
          }
          if (dbCoupons.length > 0) {
            set({ coupons: dbCoupons });
          }
        } catch {
          // Giữ dữ liệu hiện có nếu tạm mất kết nối
        }
      },

      openCartDrawer: () => set({ isCartDrawerOpen: true }),
      closeCartDrawer: () => set({ isCartDrawerOpen: false }),
      toggleCartDrawer: () =>
        set((state) => ({ isCartDrawerOpen: !state.isCartDrawerOpen })),

      pushToast: (message, variant = "success") => {
        const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        set((state) => ({
          toasts: [...state.toasts.slice(-2), { id, message, variant }],
        }));
        if (typeof window !== "undefined") {
          window.setTimeout(() => {
            set((state) => ({
              toasts: state.toasts.filter((t) => t.id !== id),
            }));
          }, 3500);
        }
      },

      dismissToast: (id) =>
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        })),

      getVariantStock: (variantId) => {
        const { products } = get();
        for (const p of products) {
          const found = p.variants.find((v) => v.id === variantId);
          if (found) return found.stock;
        }
        return 0;
      },

      getAppliedCoupon: () => {
        const code = get().appliedCouponCode;
        if (!code) return null;
        return (
          get().coupons.find((c) => c.code === code && c.active) ?? null
        );
      },

      addToCart: (product, variant, quantity, options) => {
        const liveStock = get().getVariantStock(variant.id);
        if (liveStock <= 0) {
          get().pushToast("Biến thể này hiện đã hết hàng.", "error");
          return { ok: false, message: "Biến thể này hiện đã hết hàng." };
        }

        const existingItem = get().cart.find(
          (item) => item.variantId === variant.id
        );
        const currentQty = existingItem?.quantity ?? 0;
        const targetQty = currentQty + quantity;

        if (targetQty > liveStock) {
          const msg = `Chỉ còn ${liveStock} sản phẩm trong kho (giỏ hàng đã có ${currentQty}).`;
          get().pushToast(msg, "error");
          return { ok: false, message: msg };
        }

        const colorObj = product.colors.find(
          (c) => c.slug === variant.colorSlug
        );
        const image =
          colorObj?.images[0] ??
          product.colors[0]?.images[0] ??
          DEFAULT_IMAGE;
        const unitPrice = getEffectivePrice(product, variant);

        set((state) => {
          if (existingItem) {
            return {
              cart: state.cart.map((item) =>
                item.variantId === variant.id
                  ? { ...item, quantity: targetQty, unitPrice }
                  : item
              ),
              isCartDrawerOpen: options?.openDrawer ?? true,
            };
          }
          const newItem: CartItem = {
            variantId: variant.id,
            productId: product.id,
            productSlug: product.slug,
            productName: product.name,
            sku: variant.sku,
            colorSlug: variant.colorSlug,
            colorName: variant.colorName,
            colorHex: variant.colorHex,
            size: variant.size,
            unitPrice,
            originalPrice: product.originalPrice,
            image,
            quantity,
          };
          return {
            cart: [...state.cart, newItem],
            isCartDrawerOpen: options?.openDrawer ?? true,
          };
        });

        get().pushToast(
          `Đã thêm ${product.name} (${variant.colorName} / Size ${variant.size}) vào giỏ hàng.`,
          "success"
        );
        return { ok: true, message: "Đã thêm vào giỏ hàng." };
      },

      updateCartQuantity: (variantId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(variantId);
          return { ok: true };
        }

        const liveStock = get().getVariantStock(variantId);
        if (quantity > liveStock) {
          const message = `Số lượng vượt quá tồn kho hiện tại (${liveStock} sản phẩm).`;
          get().pushToast(message, "error");
          return { ok: false, message };
        }

        set((state) => ({
          cart: state.cart.map((item) =>
            item.variantId === variantId ? { ...item, quantity } : item
          ),
        }));
        return { ok: true };
      },

      removeFromCart: (variantId) => {
        set((state) => {
          const nextCart = state.cart.filter(
            (item) => item.variantId !== variantId
          );
          return {
            cart: nextCart,
            appliedCouponCode:
              nextCart.length === 0 ? null : state.appliedCouponCode,
          };
        });
      },

      clearCart: () => set({ cart: [], appliedCouponCode: null }),

      applyCoupon: (code) => {
        const normalized = code.trim().toUpperCase();
        if (!normalized) {
          return { ok: false, message: "Vui lòng nhập mã giảm giá." };
        }
        const coupon = get().coupons.find((c) => c.code === normalized);
        if (!coupon) {
          return {
            ok: false,
            message: `Mã "${normalized}" không tồn tại. Thử mã GIAM10 hoặc FREESHIP.`,
          };
        }
        if (!coupon.active) {
          return {
            ok: false,
            message: `Mã "${normalized}" đã hết hiệu lực sử dụng.`,
          };
        }
        set({ appliedCouponCode: coupon.code });
        get().pushToast(
          `Đã áp dụng mã ${coupon.code}: ${coupon.label}.`,
          "success"
        );
        return {
          ok: true,
          message: `Áp dụng thành công mã ${coupon.code}.`,
        };
      },

      removeCoupon: () => {
        set({ appliedCouponCode: null });
        get().pushToast("Đã gỡ mã giảm giá.", "info");
      },

      rememberRecentOrder: (order) => {
        set((state) => ({
          recentOrders: [
            order,
            ...state.recentOrders.filter((o) => o.code !== order.code),
          ].slice(0, 10),
        }));
      },
    }),
    {
      name: "aogiaitri-cart-storage-v3",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        cart: state.cart,
        appliedCouponCode: state.appliedCouponCode,
        recentOrders: state.recentOrders,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
