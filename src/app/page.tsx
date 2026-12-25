import {
  ArrowRight,
  PackageCheck,
  RefreshCw,
  Truck,
} from "lucide-react";
import Link from "next/link";
import { HomeCatalogSections } from "@/components/product/HomeCatalogSections";
import { Button } from "@/components/ui/Button";
import { CATEGORIES } from "@/lib/data/products";

const SERVICE_PROMISES = [
  {
    icon: RefreshCw,
    title: "Đổi size miễn phí trong 30 ngày",
    description:
      "Hỗ trợ đổi size tận nhà nhanh chóng nếu mặc chưa vừa ý, giữ nguyên tem mác là đổi ngay.",
  },
  {
    icon: Truck,
    title: "Miễn phí vận chuyển đơn từ 500.000₫",
    description:
      "Giao hàng toàn quốc chỉ từ 2–4 ngày làm việc. Áp thêm mã FREESHIP cho đơn dưới 500.000₫.",
  },
  {
    icon: PackageCheck,
    title: "Hỗ trợ kiểm hàng trước khi nhận",
    description:
      "Khách hàng được kiểm tra đúng mẫu, đúng màu và chất liệu trước khi thanh toán COD.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Banner */}
      <section className="border-b border-zinc-200/80 bg-ivory">
        <div className="container-shell grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-12 lg:py-16">
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-olive/30 bg-olive-light px-3.5 py-1 text-xs font-medium text-olive">
              <span>Aogiaitri.vn Essentials 2026</span>
              <span>·</span>
              <span>Mã GIAM10 giảm 10%</span>
            </div>

            <h1 className="text-3xl font-bold leading-[1.15] tracking-tight text-charcoal sm:text-5xl">
              Áo giải trí thể thao.
              <br />
              <span className="text-olive">Chuẩn phom</span>, đậm chất riêng.
            </h1>

            <p className="max-w-lg text-sm leading-relaxed text-zinc-600 sm:text-base">
              Chuyên các dòng Hoodie nỉ chân cua 400GSM, áo dài tay và T-shirt
              cotton 250GSM in họa tiết bóng đá &amp; giải trí độc bản. Phom
              streetwear rộng rãi, hình in sắc nét, giao hàng toàn quốc.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link href="/san-pham">
                <Button variant="primary" size="lg">
                  Xem bộ sưu tập
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/san-pham?sort=bestseller">
                <Button variant="outline" size="lg">
                  Mẫu bán chạy
                </Button>
              </Link>
            </div>

            <div className="grid max-w-md grid-cols-3 gap-4 border-t border-zinc-200 pt-5">
              <div>
                <p className="text-lg font-bold text-charcoal">25+</p>
                <p className="text-xs text-zinc-500">Thiết kế độc bản</p>
              </div>
              <div>
                <p className="text-lg font-bold text-charcoal">250–400</p>
                <p className="text-xs text-zinc-500">Định lượng GSM</p>
              </div>
              <div>
                <p className="text-lg font-bold text-charcoal">30 ngày</p>
                <p className="text-xs text-zinc-500">Đổi size linh hoạt</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-3 rounded-3xl border border-zinc-200 bg-white p-3 shadow-sm sm:gap-4 sm:p-4">
              <Link
                href="/san-pham/ao-hoodie-doc-tai-bernabeu"
                className="group relative overflow-hidden rounded-2xl bg-zinc-100"
              >
                <img
                  src="/images/sachthethao/ao-hoodie-sugoi-cristiano-hero-lung-f1.jpg"
                  alt="Áo Hoodie Sugoi Cristiano"
                  className="aspect-[3/4] h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-charcoal backdrop-blur-sm">
                  Sugoi Cristiano
                </span>
              </Link>
              <Link
                href="/san-pham/ao-hoodie-messi-kimochi"
                className="group relative overflow-hidden rounded-2xl bg-zinc-100"
              >
                <img
                  src="/images/sachthethao/ao-hoodie-messi-kimochi-hero-lung-f1.jpg"
                  alt="Áo Hoodie Messi Kimochi"
                  className="aspect-[3/4] h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-charcoal backdrop-blur-sm">
                  Messi Kimochi
                </span>
              </Link>
              <Link
                href="/san-pham/ao-hoodie-arrc-sakura"
                className="group relative overflow-hidden rounded-2xl bg-zinc-100"
              >
                <img
                  src="/images/sachthethao/ao-hoodie-arrc-sakura-hero-lung-f2.jpg"
                  alt="Áo Hoodie ARRC Sakura"
                  className="aspect-[3/4] h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-charcoal backdrop-blur-sm">
                  ARRC Sakura
                </span>
              </Link>
              <Link
                href="/san-pham/ao-hoodie-anh-7-liemkhiet"
                className="group relative overflow-hidden rounded-2xl bg-zinc-100"
              >
                <img
                  src="/images/sachthethao/ao-hoodie-boat-of-all-time-hero-lung-v6.jpg"
                  alt="Áo Hoodie BOAT OF ALL TIME"
                  className="aspect-[3/4] h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-charcoal backdrop-blur-sm">
                  BOAT of All Time
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lưới 4 danh mục áo */}
      <section className="container-shell pt-12 sm:pt-16">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
              Danh mục chủ lực
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
              Chọn phom áo phù hợp phong cách
            </h2>
          </div>
          <Link
            href="/san-pham"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-olive hover:underline"
          >
            Xem toàn bộ danh mục
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              href={`/san-pham?category=${category.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all hover:border-olive/50 hover:shadow-md"
            >
              <div className="aspect-[5/4] overflow-hidden bg-zinc-100">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <h3 className="text-base font-semibold text-charcoal group-hover:text-olive">
                    {category.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                    {category.tagline}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-olive">
                  Khám phá ngay
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Sản phẩm bán chạy & Sản phẩm mới về */}
      <HomeCatalogSections />

      {/* Khối cam kết dịch vụ */}
      <section className="container-shell pt-14 sm:pt-16">
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 sm:p-10">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
              Cam kết từ Aogiaitri.vn
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-charcoal">
              Mua sắm an tâm, minh bạch từng trải nghiệm
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {SERVICE_PROMISES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-zinc-200/80 bg-ivory p-5"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-olive-light text-olive">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
