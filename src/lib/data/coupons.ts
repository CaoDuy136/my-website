import type { Coupon } from "@/types";

export const INITIAL_COUPONS: Coupon[] = [
  {
    code: "GIAM10",
    label: "Giảm 10% (tối đa 100.000₫)",
    description: "Áp dụng giảm 10% giá trị tiền hàng, giảm tối đa 100.000₫.",
    type: "percentage",
    value: 10,
    maxDiscount: 100_000,
    active: true,
  },
  {
    code: "FREESHIP",
    label: "Miễn phí vận chuyển",
    description: "Miễn phí vận chuyển toàn quốc cho mọi đơn hàng Aogiaitri.vn.",
    type: "free_shipping",
    value: 0,
    active: true,
  },
  {
    code: "HETTHOIHAN",
    label: "Mã đã hết hiệu lực",
    description: "Mã dùng để minh họa trạng thái hết hiệu lực.",
    type: "percentage",
    value: 20,
    maxDiscount: 150_000,
    active: false,
  },
];
