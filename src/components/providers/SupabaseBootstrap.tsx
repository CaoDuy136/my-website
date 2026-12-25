"use client";

import { useEffect } from "react";
import { useShopStore } from "@/lib/store/useShopStore";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import {
  fetchCouponsFromSupabase,
  fetchProductsFromSupabase,
  fetchProfileFromSupabase,
} from "@/lib/supabase/db";

export function SupabaseBootstrap() {
  const setProductsFromDb = useShopStore((s) => s.setProductsFromDb);
  const setCouponsFromDb = useShopStore((s) => s.setCouponsFromDb);
  const setAuthState = useShopStore((s) => s.setAuthState);

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setAuthState(null, false);
      return;
    }

    const supabase = createClient();
    let mounted = true;

    async function loadInitial() {
      try {
        const [products, coupons] = await Promise.all([
          fetchProductsFromSupabase(supabase),
          fetchCouponsFromSupabase(supabase),
        ]);
        if (!mounted) return;
        if (products.length > 0) setProductsFromDb(products);
        if (coupons.length > 0) setCouponsFromDb(coupons);
      } catch {
        // Fallback giữ dữ liệu mặc định nếu mất kết nối tạm thời
      }

      try {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!mounted) return;
        if (user) {
          const profile = await fetchProfileFromSupabase(supabase, user.id);
          if (mounted) {
            setAuthState(
              profile ?? {
                id: user.id,
                email: user.email ?? "",
                fullName: "",
                phone: "",
                role: "customer",
                createdAt: user.created_at,
              },
              false
            );
          }
        } else {
          setAuthState(null, false);
        }
      } catch {
        if (mounted) setAuthState(null, false);
      }
    }

    loadInitial();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      const user = session?.user;
      if (!user) {
        setAuthState(null, false);
        return;
      }
      fetchProfileFromSupabase(supabase, user.id)
        .then((profile) => {
          if (!mounted) return;
          setAuthState(
            profile ?? {
              id: user.id,
              email: user.email ?? "",
              fullName: "",
              phone: "",
              role: "customer",
              createdAt: user.created_at,
            },
            false
          );
        })
        .catch(() => {
          if (mounted) setAuthState(null, false);
        });
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [setProductsFromDb, setCouponsFromDb, setAuthState]);

  return null;
}
