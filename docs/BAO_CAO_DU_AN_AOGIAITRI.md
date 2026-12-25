# BÁO CÁO DỰ ÁN: XÂY DỰNG ỨNG DỤNG WEB THƯƠNG MẠI ĐIỆN TỬ BÁN ÁO AOGIAITRI.VN

**Tên đề tài:** Xây dựng ứng dụng web thương mại điện tử bán áo thời trang giải trí thể thao **Aogiaitri.vn** sử dụng Next.js (App Router) và Supabase.  
**Ngôn ngữ & Tiền tệ:** Tiếng Việt, VNĐ (`₫`).  
**Supabase Project:** `aogiaitri-vn` (`ysrhzwcrvpumridglxjq`, region `ap-southeast-1`).

---

## PHẦN 1. XÁC ĐỊNH ĐỀ TÀI, LỰA CHỌN PHƯƠNG ÁN KỸ THUẬT

### 1.1. Bối cảnh và lý do chọn đề tài
Nhu cầu mua sắm thời trang áo streetwear / áo in chủ đề giải trí thể thao (Hoodie, áo dài tay, áo T-shirt tay ngắn) tại Việt Nam tăng trưởng mạnh, đặc biệt ở nhóm người dùng trẻ thường xuyên truy cập trên cả điện thoại (~390px) và máy tính (~1440px). Tuy nhiên, nhiều cửa hàng nhỏ vẫn bán hàng thủ công qua tin nhắn mạng xã hội, gây ra các vấn đề:
- Khách hàng khó lọc nhanh theo danh mục, kích cỡ còn hàng (`S`, `M`, `L`, `XL`), màu sắc và khoảng giá.
- Tồn kho từng biến thể SKU (màu + size) dễ bị bán vượt số lượng thực tế khi có nhiều đơn cùng lúc.
- Không có lịch sử đơn hàng tập trung và bảng quản trị bảo mật để cập nhật trạng thái đơn, giá bán và ảnh sản phẩm.

### 1.2. Mục tiêu đề tài
Xây dựng website thương mại điện tử hoàn chỉnh **Aogiaitri.vn** đáp ứng đầy đủ trải nghiệm mua hàng thực tế, tốc độ tải nhanh, giao diện tối giản hiện đại (nền trắng ngà `#FAF9F6`, chữ đen than `#18181B`, điểm nhấn xanh olive `#4A5D4E`), vận hành trên cơ sở dữ liệu quan hệ PostgreSQL có kiểm soát bảo mật ở tầng dữ liệu (Row Level Security).

### 1.3. Lựa chọn phương án kỹ thuật

| Tiêu chí | Phương án lựa chọn | Lý do lựa chọn |
| :--- | :--- | :--- |
| **Framework Web** | **Next.js 15 (App Router) + React 19** | Hỗ trợ đồng thời Server Components, Client Components, Route Handlers và Middleware bảo vệ phiên đăng nhập; tối ưu SEO và sẵn sàng deploy lên Vercel. |
| **Ngôn ngữ** | **TypeScript (`strict: true`)** | Kiểm soát chặt kiểu dữ liệu từ schema cơ sở dữ liệu tới UI, giảm lỗi runtime. |
| **Styling & UI** | **Tailwind CSS + Lucide React** | Xây dựng hệ thống component tối giản (`src/components/ui/`), bundle nhẹ, tùy biến chính xác hệ màu và responsive mượt từ 390px đến 1440px. |
| **State & Validation** | **Zustand (`persist`) + Zod** | Lưu bền vững giỏ hàng vào `localStorage` để khách không cần đăng nhập vẫn thêm giỏ mượt mà; Zod kiểm tra form chuẩn định dạng SĐT Việt Nam (10 số đầu `0`). |
| **Backend & Database** | **Supabase (PostgreSQL 17 + Auth + Storage)** | Cung cấp trọn bộ CSDL quan hệ, Row Level Security (RLS), hàm RPC giao dịch nguyên tử (`place_order`), xác thực JWT cookie SSR (`@supabase/ssr`) và kho lưu trữ ảnh (`product-images`). |
| **Tự động hóa CI** | **GitHub Actions** | Tự động kiểm tra `npm ci`, `npm run lint`, `npx tsc --noEmit`, `npm run build` trên nhánh `main` với quyền tối thiểu (`permissions: contents: read`). |

### 1.4. Kiến trúc tổng thể hệ thống

```mermaid
flowchart LR
    User["Trình duyệt Khách hàng / Admin"] -->|"HTTP / Cookie Session"| MW["Next.js Middleware (getClaims)"]
    MW -->|"Public / Protected Routes"| App["Next.js 15 App Router"]
    App -->|"Giỏ hàng cục bộ"| Store["Zustand Store + localStorage"]
    App -->|"REST / RPC / Auth / Upload"| SB["Supabase Cloud (ap-southeast-1)"]
    subgraph Supabase
        Auth["Supabase Auth (PKCE + JWT)"]
        DB["PostgreSQL 17 + RLS + place_order RPC"]
        Storage["Storage Bucket (product-images)"]
    end
    SB --> Auth
    SB --> DB
    SB --> Storage
```

---

## PHẦN 2. TÌM HIỂU NỀN TẢNG CÔNG NGHỆ

1. **Next.js 15 (App Router) & Middleware:**
   - Tổ chức định tuyến theo thư mục trong `src/app/` gồm route tĩnh (`/`, `/san-pham`, `/gio-hang`, `/thanh-toan`, `/dang-nhap`, `/dang-ky`, `/tai-khoan`, `/admin`) và route động (`/san-pham/[slug]`, `/don-hang/[code]`, `/auth/callback`).
   - Sử dụng `src/middleware.ts` để làm mới phiên đăng nhập Supabase trên mỗi request, gắn header `Cache-Control: private, no-store` tránh rò rỉ phiên qua cache CDN và chặn người chưa đăng nhập truy cập `/tai-khoan`, `/admin`.
2. **TypeScript Strict & Zod:**
   - Bật `"strict": true` trong `tsconfig.json`.
   - Mọi kiểu dữ liệu nghiệp vụ (`Product`, `ProductVariant`, `CartItem`, `Coupon`, `Order`, `OrderStatus`) được định nghĩa tập trung trong `src/types/index.ts`.
   - Schema Zod trong `src/lib/validation.ts` xác thực thông tin giao hàng (họ tên, SĐT Việt Nam regex `/^0\d{9}$/`, tỉnh/thành, địa chỉ) và dữ liệu tạo sản phẩm mới trong `/admin`.
3. **Zustand với middleware `persist`:**
   - Quản lý giỏ hàng, mã giảm giá đang áp dụng, trạng thái Cart Drawer, thông báo Toast và đồng bộ danh mục/trạng thái đăng nhập trong `src/lib/store/useShopStore.ts`.
4. **Supabase (`@supabase/supabase-js` & `@supabase/ssr`):**
   - **Authentication:** Dùng PKCE flow với cookie SSR, xác thực chữ ký JWT qua `supabase.auth.getClaims()` thay vì tin vào `getSession()`, đăng xuất theo phạm vi thiết bị hiện tại (`signOut({ scope: 'local' })`).
   - **PostgreSQL & Row Level Security (RLS):** Bật RLS trên 100% bảng thuộc schema `public`; phân quyền Admin dựa vào bảng `public.profiles` và hàm trợ giúp `private.is_admin()` (đặt trong schema `private` không lộ ra Data API, tuyệt đối không dùng `user_metadata`).
   - **Atomic Transaction RPC (`public.place_order`):** Sử dụng `SELECT ... FOR UPDATE` khóa hàng tồn kho theo thứ tự cố định chống tranh chấp/bán quá tồn kho (overselling), tự tính giá và mã giảm giá ở phía máy chủ DB.
   - **Supabase Storage:** Bucket `product-images` hỗ trợ công khai đọc ảnh và chỉ cho phép Admin `INSERT / UPDATE / DELETE` (đảm bảo hỗ trợ `upsert`).

---

## PHẦN 3. KHOANH VÙNG PHẠM VI THỰC HIỆN

### 3.1. Phạm vi thực hiện (In-scope)
- **Phân hệ Khách hàng (Storefront):**
  - Trang chủ (`/`): Hero lookbook sản phẩm nổi bật, 4 danh mục áo, Sản phẩm bán chạy, Sản phẩm mới về, Khối cam kết dịch vụ.
  - Danh sách & lọc sản phẩm (`/san-pham`): Tìm kiếm theo tên/mô tả, lọc đa điều kiện (danh mục, size còn hàng, màu sắc, khoảng giá), sắp xếp (mới nhất, bán chạy, giá tăng/giảm), đồng bộ toàn bộ bộ lọc vào URL query params và trạng thái trống kèm nút "Xóa bộ lọc".
  - Chi tiết sản phẩm (`/san-pham/[slug]`): Gallery ảnh đổi theo màu sắc, chọn biến thể màu + size theo SKU (tự vô hiệu hóa + nhãn "Hết hàng" khi `stock = 0`), modal bảng hướng dẫn chọn size theo chiều cao/cân nặng, chọn số lượng không vượt tồn kho, danh sách sản phẩm liên quan.
  - Giỏ hàng (Cart Drawer trượt & trang `/gio-hang`): Tăng/giảm theo tồn kho, xóa món, thanh tiến độ freeship 500.000₫, áp mã giảm giá (`GIAM10`, `FREESHIP`, xử lý báo lỗi mã sai/hết hạn `HETTHOIHAN`).
  - Thanh toán (`/thanh-toan`) & Xác nhận đơn (`/don-hang/[code]`): Form validate Zod, chọn COD hoặc Chuyển khoản (QR mô phỏng), trừ tồn kho thật trên PostgreSQL, sinh mã đơn `AGT-2026xxxx` kèm `receipt_token` bảo mật.
  - Tài khoản (`/dang-nhap`, `/dang-ky`, `/tai-khoan`, `/auth/callback`): Đăng ký, đăng nhập, cập nhật hồ sơ cá nhân, theo dõi lịch sử đơn hàng của riêng tài khoản.
- **Phân hệ Quản trị (`/admin`):**
  - Bảo vệ 2 lớp (Middleware yêu cầu đăng nhập + RLS kiểm tra `profiles.role = 'admin'`).
  - Thống kê nhanh (tổng đơn hàng, doanh thu ước tính, số biến thể sắp hết hàng ≤ 3).
  - Quản lý đơn hàng: chuyển trạng thái `Chờ xác nhận` → `Đang giao` → `Hoàn tất` / `Hủy`.
  - Quản lý sản phẩm: thêm sản phẩm mới kèm upload ảnh lên Supabase Storage (`product-images`), chỉnh nhanh giá gốc/giá khuyến mãi và tồn kho từng biến thể SKU.

### 3.2. Ngoài phạm vi giai đoạn hiện tại (Out-of-scope)
- Tích hợp cổng thanh toán trực tuyến thu tiền thật (VNPay, MoMo, SePay webhook).
- Tích hợp API đơn vị vận chuyển thực tế (GHN, GHTK) và tra cứu hành trình vận đơn tự động.
- Hệ thống đánh giá sao/bình luận sản phẩm và quản trị nhiều kho hàng.

### 3.3. Thiết kế cơ sở dữ liệu (ERD)

```mermaid
erDiagram
    PROFILES {
        uuid id PK
        text email
        text full_name
        text phone
        text role
        timestamptz created_at
    }
    PRODUCTS {
        text id PK
        text slug UK
        text name
        text category
        integer original_price
        integer sale_price
        integer sold_count
        jsonb colors
    }
    PRODUCT_VARIANTS {
        text id PK
        text product_id FK
        text sku UK
        text color_slug
        text size
        integer stock
    }
    COUPONS {
        text code PK
        text type
        integer value
        integer max_discount
        boolean active
    }
    ORDERS {
        uuid id PK
        text code UK
        uuid receipt_token
        uuid user_id FK
        text status
        text payment_method
        text coupon_code FK
        integer subtotal
        integer discount
        integer shipping_fee
        integer total
    }
    ORDER_ITEMS {
        uuid id PK
        uuid order_id FK
        text variant_id FK
        text product_id FK
        text sku
        integer unit_price
        integer quantity
    }

    PRODUCTS ||--o{ PRODUCT_VARIANTS : "có biến thể"
    PROFILES ||--o{ ORDERS : "đặt đơn"
    COUPONS ||--o{ ORDERS : "áp dụng"
    ORDERS ||--|{ ORDER_ITEMS : "bao gồm"
    PRODUCT_VARIANTS ||--o{ ORDER_ITEMS : "tham chiếu"
```

---

## PHẦN 4. THỰC HIỆN TRONG PHẠM VI XÁC ĐỊNH

### 4.1. Dữ liệu sản phẩm thực tế & Tài nguyên ảnh
- Đã tích hợp **25 mẫu áo thực tế** thuộc 4 nhóm (**Hoodie** `649.000₫`, **Áo dài tay** `359.000₫`, **T-shirt tay ngắn** `349.000₫`, **Áo thun Classic** `329.000₫`) với **172 biến thể màu + size + SKU** và **101 ảnh sản phẩm chất lượng gốc** lưu cục bộ tại `public/images/sachthethao/` (không phụ thuộc hotlink ngoài, tải ổn định).
- Toàn bộ 25 sản phẩm, 172 biến thể và 3 mã giảm giá (`GIAM10`, `FREESHIP`, `HETTHOIHAN`) đã được nạp và đồng bộ trực tiếp vào cơ sở dữ liệu Supabase PostgreSQL (`ysrhzwcrvpumridglxjq`).

### 4.2. Tổ chức mã nguồn đã triển khai
- **Cấu hình & CI:** `package.json`, `tsconfig.json`, `.env.example`, `.github/workflows/web-ci.yml`.
- **Tầng Supabase & Bảo mật:** `src/middleware.ts`, `src/lib/supabase/middleware.ts`, `src/lib/supabase/client.ts`, `src/lib/supabase/server.ts`, `src/lib/supabase/db.ts`.
- **Tầng Dữ liệu, Store & Nghiệp vụ:** `src/types/index.ts`, `src/lib/data/products.ts`, `src/lib/data/repository.ts`, `src/lib/store/useShopStore.ts`, `src/lib/format.ts`, `src/lib/validation.ts`.
- **Giao diện & 12 Route hoàn chỉnh:** `/`, `/san-pham`, `/san-pham/[slug]`, `/gio-hang`, `/thanh-toan`, `/don-hang/[code]`, `/dang-nhap`, `/dang-ky`, `/tai-khoan`, `/auth/callback`, `/admin`, `/_not-found`.

---

## PHẦN 5. KIỂM THỬ

### 5.1. Kiểm thử tĩnh, Build & Database Advisors

| Hạng mục kiểm thử | Công cụ / Lệnh | Kết quả |
| :--- | :--- | :--- |
| Kiểm tra quy tắc mã nguồn (ESLint) | `npm run lint` | **PASS** — `0 errors, 0 warnings` |
| Kiểm tra kiểu dữ liệu (TypeScript Strict) | `npx tsc --noEmit` | **PASS** — `0 errors` |
| Đóng gói Production Build | `npm run build` | **PASS** — biên dịch đủ 12 route + Middleware (`96.8 kB`) |
| Kiểm thử giao dịch đặt hàng nguyên tử | SQL test `place_order()` + `get_order_receipt()` | **PASS** — trừ tồn kho chính xác, tính `GIAM10` và phí ship đúng từ DB |
| Đánh giá hiệu năng & bảo mật DB | Supabase Advisors (`security`, `performance`) | **PASS** — 0 lỗi bảo mật, 0 khóa ngoại thiếu index |

### 5.2. Kiểm thử chức năng E2E, Bảo mật & Responsive trên trình duyệt (`localhost:3000`)

| Mã TC | Kịch bản kiểm thử | Kết quả thực tế | Trạng thái |
| :--- | :--- | :--- | :--- |
| **TC01** | Trang chủ Desktop (`1440x900`), tải toàn bộ ảnh & kiểm tra tràn ngang | Tiêu đề chuẩn `"Aogiaitri.vn"`, 4 ảnh Hero & 4 danh mục tải HTTP 200 (`naturalWidth > 0`), không tràn ngang (`1424.8px ≤ 1440px`). | **PASS** |
| **TC02** | Lọc đa điều kiện trên `/san-pham` & giữ trạng thái khi Reload | Lọc `Hoodie` + Size còn hàng `L` đồng bộ URL `?category=hoodie-sweater&size=L` (7 sản phẩm); F5 giữ nguyên kết quả. | **PASS** |
| **TC03** | Chi tiết `/san-pham/ao-hoodie-doc-tai-bernabeu`, biến thể hết hàng & Modal size | Size `XL` (`stock = 0`) bị `disabled` + nhãn `"Hết hàng"`; modal bảng size S–XL hiển thị rõ; thêm Size `L` mở Cart Drawer đúng thông tin. | **PASS** |
| **TC04** | Áp `GIAM10`, validate Zod SĐT sai & đặt hàng COD lưu Supabase | Nhập SĐT `12345` báo lỗi Zod tiếng Việt; áp `GIAM10` giảm ngay `-64.900₫` (tổng `584.100₫`); đặt thành công đơn **`AGT-20265691`** trên Supabase và hiển thị đầy đủ tại `/don-hang/AGT-20265691`. | **PASS** |
| **TC05** | Bảo mật Middleware khi truy cập `/admin` và `/tai-khoan` chưa đăng nhập | Tự động chuyển hướng về `/dang-nhap?next=%2Fadmin` và `/dang-nhap?next=%2Ftai-khoan`. | **PASS** |
| **TC06** | Responsive Mobile (`390x844`) trên `/` và `/san-pham` + Mobile Drawer | Chiều rộng nội dung `375.2px ≤ 390px` (không tràn ngang), Mobile Drawer mở mượt đủ danh mục & nút tài khoản. | **PASS** |

### 5.3. Lỗi phát hiện trong quá trình kiểm thử & Khắc phục
1. **Lỗi thẻ `<form>` lồng nhau trên `/thanh-toan` (2 cảnh báo Console React):** Đã chuyển `CouponBox` sang `<div role="group">` kèm xử lý phím `Enter`.
2. **Lỗi Cart Drawer chưa hiển thị ngay dòng giảm giá khi bấm áp mã `GIAM10`:** Đã đăng ký trực tiếp `appliedCouponCode` và `coupons` từ Zustand store trong `CartDrawer`, `/gio-hang` và `/thanh-toan`.
3. **Kết quả kiểm thử lại:** Cart Drawer cập nhật tức thì `-64.900₫` / tổng `584.100₫`; `/thanh-toan` đạt **0 lỗi Console** và **0 request HTTP 404/500**.

---

## PHẦN 6. TỔNG KẾT & HƯỚNG PHÁT TRIỂN

### 6.1. Kết quả đạt được
- Hoàn thành trọn vẹn website thương mại điện tử **Aogiaitri.vn** kết nối thực tế với **Supabase** (PostgreSQL 17, RLS, Atomic RPC, Auth SSR, Storage), sẵn sàng chạy cục bộ lẫn triển khai production.
- Đáp ứng đầy đủ tiêu chuẩn trải nghiệm người dùng, responsive đa thiết bị, bảo mật dữ liệu và tự động hóa kiểm tra bằng GitHub Actions CI.

### 6.2. Hướng phát triển & Triển khai lên tên miền `https://aogiaitri.vn`
- **Triển khai production:** Đẩy mã nguồn lên GitHub, import vào **Vercel**, cấu hình 3 biến môi trường (`NEXT_PUBLIC_SITE_URL=https://aogiaitri.vn`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`) và trỏ bản ghi DNS `A`/`CNAME` của tên miền `aogiaitri.vn` về Vercel để kích hoạt HTTPS tự động.
- **Mở rộng tính năng:** Tích hợp cổng thanh toán VietQR tự động xác nhận (SePay/PayOS), đánh giá sản phẩm có xác thực đã mua hàng, thông báo email xác nhận đơn tự động và quản trị mã giảm giá trực tiếp trong `/admin`.
