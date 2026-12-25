"use client";

import {
  LogIn,
  Menu,
  Search,
  ShieldCheck,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { CATEGORIES } from "@/lib/data/products";
import { useShopStore } from "@/lib/store/useShopStore";

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const cart = useShopStore((s) => s.cart);
  const hasHydrated = useShopStore((s) => s.hasHydrated);
  const userProfile = useShopStore((s) => s.userProfile);
  const openCartDrawer = useShopStore((s) => s.openCartDrawer);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const totalItems = hasHydrated
    ? cart.reduce((sum, item) => sum + item.quantity, 0)
    : 0;

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleSearch = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = searchTerm.trim();
    setMobileMenuOpen(false);
    if (trimmed) {
      router.push(`/san-pham?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/san-pham");
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-zinc-200/90 bg-ivory/95 backdrop-blur-md">
        <div className="container-shell flex h-16 items-center justify-between gap-3">
          {/* Left: Mobile Menu Trigger + Brand */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Mở menu điều hướng"
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-charcoal transition-colors hover:bg-zinc-200/60 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link
              href="/"
              className="flex items-center gap-1.5 text-xl font-bold tracking-tight text-charcoal"
            >
              <span>Aogiaitri.vn</span>
              <span
                className="inline-block h-2 w-2 rounded-full bg-olive"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Center: Quick Category Navigation */}
          <nav
            aria-label="Danh mục chính"
            className="hidden items-center gap-5 xl:gap-6 lg:flex"
          >
            <Link
              href="/san-pham"
              className={`text-sm font-medium transition-colors hover:text-olive ${
                pathname === "/san-pham" ? "text-olive" : "text-zinc-700"
              }`}
            >
              Tất cả áo
            </Link>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/san-pham?category=${cat.slug}`}
                className="text-sm font-medium text-zinc-700 transition-colors hover:text-olive"
              >
                {cat.name}
              </Link>
            ))}
          </nav>

          {/* Right: Search + Account + Admin + Cart */}
          <div className="flex items-center gap-2">
            <form
              onSubmit={handleSearch}
              role="search"
              className="relative hidden md:block"
            >
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Tìm áo thun, linen, polo..."
                aria-label="Tìm kiếm sản phẩm"
                className="h-9 w-44 rounded-full border border-zinc-300 bg-white pl-9 pr-3 text-sm text-charcoal placeholder:text-zinc-400 transition-all focus:w-56 focus:border-olive focus:outline-none focus:ring-1 focus:ring-olive"
              />
            </form>

            {userProfile ? (
              <Link
                href="/tai-khoan"
                className={`hidden items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors sm:inline-flex ${
                  pathname === "/tai-khoan"
                    ? "border-olive bg-olive-light text-olive"
                    : "border-zinc-300 bg-white text-zinc-700 hover:border-charcoal hover:text-charcoal"
                }`}
              >
                <User className="h-3.5 w-3.5" />
                <span className="max-w-[100px] truncate">
                  {userProfile.fullName || userProfile.email.split("@")[0]}
                </span>
              </Link>
            ) : (
              <Link
                href="/dang-nhap"
                className={`hidden items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors sm:inline-flex ${
                  pathname === "/dang-nhap" || pathname === "/dang-ky"
                    ? "border-olive bg-olive-light text-olive"
                    : "border-zinc-300 bg-white text-zinc-700 hover:border-charcoal hover:text-charcoal"
                }`}
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>Đăng nhập</span>
              </Link>
            )}

            <Link
              href="/admin"
              className={`hidden items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors sm:inline-flex ${
                pathname === "/admin"
                  ? "border-olive bg-olive-light text-olive"
                  : "border-zinc-300 bg-white text-zinc-700 hover:border-charcoal hover:text-charcoal"
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Quản trị</span>
            </Link>

            <button
              type="button"
              onClick={openCartDrawer}
              aria-label={`Mở giỏ hàng (${totalItems} sản phẩm)`}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-charcoal transition-colors hover:border-olive hover:text-olive"
            >
              <ShoppingBag className="h-5 w-5" />
              {totalItems > 0 ? (
                <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-olive px-1 text-[11px] font-semibold text-white">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              ) : null}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu (~390px viewport) */}
      {mobileMenuOpen ? (
        <div
          className="fixed inset-0 z-50 flex bg-charcoal/45 backdrop-blur-[2px] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu điều hướng di động"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="flex h-full w-[85vw] max-w-xs flex-col bg-ivory p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-1.5 text-lg font-bold tracking-tight text-charcoal"
              >
                <span>Aogiaitri.vn</span>
                <span className="inline-block h-2 w-2 rounded-full bg-olive" />
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Đóng menu điều hướng"
                className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-200/70 hover:text-charcoal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSearch} role="search" className="mt-4">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Tìm kiếm mẫu áo..."
                  aria-label="Tìm kiếm mẫu áo trên di động"
                  className="h-10 w-full rounded-lg border border-zinc-300 bg-white pl-9 pr-3 text-sm text-charcoal placeholder:text-zinc-400 focus:border-olive focus:outline-none focus:ring-1 focus:ring-olive"
                />
              </div>
            </form>

            <nav className="mt-5 flex flex-1 flex-col gap-1">
              <p className="px-2 pb-1 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                Danh mục áo
              </p>
              <Link
                href="/san-pham"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-charcoal hover:bg-olive-light hover:text-olive"
              >
                Tất cả sản phẩm
              </Link>
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/san-pham?category=${cat.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-700 hover:bg-olive-light hover:text-olive"
                >
                  {cat.name}
                </Link>
              ))}

              <div className="my-3 border-t border-zinc-200" />

              {userProfile ? (
                <Link
                  href="/tai-khoan"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-charcoal hover:bg-zinc-200/60"
                >
                  <User className="h-4 w-4 text-olive" />
                  <span>Tài khoản ({userProfile.fullName || userProfile.email})</span>
                </Link>
              ) : (
                <Link
                  href="/dang-nhap"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-charcoal hover:bg-zinc-200/60"
                >
                  <LogIn className="h-4 w-4 text-olive" />
                  <span>Đăng nhập / Đăng ký</span>
                </Link>
              )}

              <Link
                href="/gio-hang"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-200/60"
              >
                <span>Giỏ hàng</span>
                <span className="rounded-full bg-olive px-2 py-0.5 text-xs font-semibold text-white">
                  {totalItems}
                </span>
              </Link>

              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-200/60"
              >
                <ShieldCheck className="h-4 w-4 text-olive" />
                <span>Trang quản trị</span>
              </Link>
            </nav>

            <div className="border-t border-zinc-200 pt-4 text-xs text-zinc-500">
              Miễn phí vận chuyển cho đơn từ 500.000₫ · Đổi size trong 30 ngày.
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
