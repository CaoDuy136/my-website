import { z } from "zod";

export const VIETNAM_PROVINCES = [
  "TP. Hồ Chí Minh",
  "Hà Nội",
  "Đà Nẵng",
  "Hải Phòng",
  "Cần Thơ",
  "Bình Dương",
  "Đồng Nai",
  "Khánh Hòa",
  "Thừa Thiên Huế",
  "Lâm Đồng",
  "Quảng Ninh",
  "Bà Rịa - Vũng Tàu",
  "Nghệ An",
  "Thanh Hóa",
  "Bắc Ninh",
] as const;

export const checkoutSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Vui lòng nhập họ và tên tối thiểu 2 ký tự.")
    .max(80, "Họ và tên không vượt quá 80 ký tự."),
  phone: z
    .string()
    .trim()
    .regex(
      /^0\d{9}$/,
      "Số điện thoại không hợp lệ (cần đúng 10 chữ số, bắt đầu bằng số 0)."
    ),
  province: z.string().trim().min(2, "Vui lòng chọn tỉnh / thành phố."),
  address: z
    .string()
    .trim()
    .min(6, "Vui lòng nhập địa chỉ chi tiết (số nhà, tên đường, phường/xã).")
    .max(200, "Địa chỉ không vượt quá 200 ký tự."),
  note: z
    .string()
    .trim()
    .max(300, "Ghi chú không vượt quá 300 ký tự.")
    .optional()
    .or(z.literal("")),
  paymentMethod: z.enum(["COD", "BANK_TRANSFER"], {
    errorMap: () => ({ message: "Vui lòng chọn phương thức thanh toán." }),
  }),
});

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export const adminCreateProductSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(3, "Tên sản phẩm phải có ít nhất 3 ký tự.")
      .max(100, "Tên sản phẩm tối đa 100 ký tự."),
    category: z.enum([
      "ao-thun-basic",
      "ao-so-mi",
      "ao-polo",
      "hoodie-sweater",
    ]),
    material: z
      .string()
      .trim()
      .min(3, "Vui lòng nhập thông tin chất liệu."),
    shortDescription: z
      .string()
      .trim()
      .min(10, "Mô tả ngắn cần tối thiểu 10 ký tự."),
    originalPrice: z.coerce
      .number()
      .int("Giá phải là số nguyên.")
      .min(50000, "Giá gốc tối thiểu 50.000₫.")
      .max(5000000, "Giá gốc tối đa 5.000.000₫."),
    salePrice: z
      .union([
        z.literal(""),
        z.coerce
          .number()
          .int("Giá khuyến mãi phải là số nguyên.")
          .min(50000, "Giá khuyến mãi tối thiểu 50.000₫."),
      ])
      .optional(),
    colorName: z.string().trim().min(2, "Vui lòng nhập tên màu sắc."),
    colorHex: z
      .string()
      .trim()
      .regex(/^#[0-9A-Fa-f]{6}$/, "Mã màu HEX không hợp lệ (VD: #4A5D4E)."),
    initialStock: z.coerce
      .number()
      .int("Tồn kho phải là số nguyên.")
      .min(0, "Tồn kho không được âm.")
      .max(999, "Tồn kho tối đa 999."),
  })
  .refine(
    (data) => {
      if (data.salePrice === "" || data.salePrice === undefined) return true;
      return data.salePrice < data.originalPrice;
    },
    {
      message: "Giá khuyến mãi phải nhỏ hơn giá gốc.",
      path: ["salePrice"],
    }
  );

export type AdminCreateProductValues = z.infer<typeof adminCreateProductSchema>;
