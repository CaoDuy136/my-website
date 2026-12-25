# Aogiaitri.vn — Ứng dụng Web Thương mại Điện tử Bán Áo Tối Giản

Ứng dụng thương mại điện tử chuyên bán áo (**Áo thun basic**, **Áo sơ mi**, **Áo polo**, **Hoodie / Sweater**) mang thương hiệu **Aogiaitri.vn**, xây dựng bằng **Next.js (App Router)**, **TypeScript (strict)** và **Tailwind CSS**. Chạy hoàn toàn cục bộ không cần API key trả phí và sẵn sàng deploy lên tên miền thật `https://aogiaitri.vn`.

## Tính năng chính
- **Trang chủ (`/`)**: Hero banner, 4 danh mục áo, sản phẩm bán chạy, sản phẩm mới về và khối cam kết dịch vụ.
- **Danh sách & Lọc (`/san-pham`)**: Tìm kiếm theo tên/mô tả, lọc đa điều kiện (danh mục, size còn hàng, màu sắc, khoảng giá), sắp xếp, đồng bộ toàn bộ bộ lọc vào URL query params.
- **Chi tiết sản phẩm (`/san-pham/[slug]`)**: Gallery ảnh chụp sản phẩm đổi theo màu, chọn màu & size theo biến thể SKU (tự disable biến thể `stock = 0` kèm nhãn "Hết hàng"), modal bảng hướng dẫn chọn size, giới hạn số lượng theo tồn kho.
- **Giỏ hàng (Cart Drawer + `/gio-hang`)**: Lưu bền vững bằng Zustand `persist` (`localStorage`), áp mã giảm giá (`GIAM10`, `FREESHIP`), tự tính phí vận chuyển (30.000₫, miễn phí từ 500.000₫ hoặc dùng `FREESHIP`).
- **Thanh toán (`/thanh-toan`) & Xác nhận đơn (`/don-hang/[code]`)**: Validate form bằng Zod (SĐT Việt Nam 10 chữ số bắt đầu bằng `0`), chọn COD hoặc Chuyển khoản (QR mô phỏng), tự trừ tồn kho demo và sinh mã đơn `AGT-2026xxxx`.
- **Quản trị Demo (`/admin`)**: Thống kê nhanh, đổi trạng thái đơn hàng, thêm sản phẩm mới và chỉnh nhanh giá/tồn kho biến thể.

## Cách chạy cục bộ
```bash
npm install
npm run dev
```
Mở trình duyệt tại `http://localhost:3000`.

## Hướng dẫn đưa từ localhost lên tên miền thật `https://aogiaitri.vn`
1. **Đăng ký / sở hữu tên miền `aogiaitri.vn`** tại nhà cung cấp tên miền `.vn` (Mắt Bão, Nhân Hòa, iNET, PA Vietnam...).
2. **Đẩy mã nguồn lên GitHub** và kết nối dự án với **Vercel** (`https://vercel.com`), thiết lập biến môi trường `NEXT_PUBLIC_SITE_URL=https://aogiaitri.vn`.
3. **Gắn Custom Domain `aogiaitri.vn`** trong phần *Settings → Domains* trên Vercel, sau đó cấu hình bản ghi DNS tại nhà đăng ký tên miền:
   - Bản ghi `A` cho `@` trỏ về `76.76.21.21`
   - Bản ghi `CNAME` cho `www` trỏ về `cname.vercel-dns.com`
   - Đợi DNS cập nhật (5–30 phút), SSL HTTPS sẽ được cấp tự động.

## Mã giảm giá demo
- `GIAM10`: Giảm 10% giá trị tiền hàng (tối đa 100.000₫).
- `FREESHIP`: Miễn phí vận chuyển cho mọi đơn hàng.
- `HETTHOIHAN`: Mã hết hiệu lực (dùng để kiểm thử thông báo lỗi).
