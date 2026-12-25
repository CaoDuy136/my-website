import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="container-shell flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
        404 · Không tìm thấy trang
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
        Trang bạn tìm không tồn tại
      </h1>
      <p className="mt-3 max-w-md text-sm text-zinc-600">
        Có thể sản phẩm đã được cập nhật đường dẫn hoặc mã đơn hàng không tồn
        tại trong bộ nhớ trình duyệt hiện tại.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/">
          <Button variant="primary">Về trang chủ</Button>
        </Link>
        <Link href="/san-pham">
          <Button variant="outline">Xem tất cả áo</Button>
        </Link>
      </div>
    </div>
  );
}
