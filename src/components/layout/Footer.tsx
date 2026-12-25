import Link from "next/link";
import { CATEGORIES } from "@/lib/data/products";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-zinc-200 bg-white">
      <div className="container-shell py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xl font-bold tracking-tight text-charcoal"
            >
              <span>Aogiaitri.vn</span>
              <span className="inline-block h-2 w-2 rounded-full bg-olive" />
            </Link>
            <p className="text-sm leading-relaxed text-zinc-600">
              Thương hiệu áo tối giản hiện đại dành cho nhịp sống Việt Nam. Tập
              trung vào chất liệu bền bỉ, phom dáng chuẩn mực và trải nghiệm mặc
              thoải mái mỗi ngày.
            </p>
            <p className="text-xs text-zinc-500">
              Mã ưu đãi demo: <strong className="text-charcoal">GIAM10</strong>{" "}
              · <strong className="text-charcoal">FREESHIP</strong>
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-charcoal">
              Danh mục áo
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-zinc-600">
              <li>
                <Link href="/san-pham" className="hover:text-olive">
                  Tất cả sản phẩm
                </Link>
              </li>
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/san-pham?category=${cat.slug}`}
                    className="hover:text-olive"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-charcoal">
              Chính sách dịch vụ
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-zinc-600">
              <li>Đổi size miễn phí trong vòng 30 ngày</li>
              <li>Miễn phí vận chuyển cho đơn từ 500.000₫</li>
              <li>Hỗ trợ kiểm tra hàng trước khi thanh toán</li>
              <li>Thanh toán COD hoặc chuyển khoản ngân hàng</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-charcoal">
              Liên kết nhanh
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-zinc-600">
              <li>
                <Link href="/gio-hang" className="hover:text-olive">
                  Giỏ hàng của bạn
                </Link>
              </li>
              <li>
                <Link href="/thanh-toan" className="hover:text-olive">
                  Thanh toán đơn hàng
                </Link>
              </li>
              <li>
                <Link href="/tai-khoan" className="hover:text-olive">
                  Tài khoản & Lịch sử đơn
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-olive">
                  Trang quản trị (Admin)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-zinc-200 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>© 2026 Aogiaitri.vn. Ứng dụng thương mại điện tử thời trang áo tối giản.</p>
          <p>Dữ liệu sản phẩm, đơn hàng & tài khoản vận hành trên Supabase.</p>
        </div>
      </div>
    </footer>
  );
}
