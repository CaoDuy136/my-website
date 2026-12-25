export type CategorySlug =
  | "ao-thun-basic"
  | "ao-so-mi"
  | "ao-polo"
  | "hoodie-sweater";

export type ShirtSize = "S" | "M" | "L" | "XL";

export type ProductBadge = "Mới" | "Bán chạy" | "Giảm giá";

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  tagline: string;
  description: string;
  image: string;
}

export interface ProductColor {
  name: string;
  slug: string;
  hex: string;
  images: string[];
}

export interface ProductVariant {
  id: string;
  sku: string;
  colorSlug: string;
  colorName: string;
  colorHex: string;
  size: ShirtSize;
  stock: number;
  priceOverride?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  shortDescription: string;
  description: string;
  material: string;
  fit: string;
  careInstructions: string[];
  originalPrice: number;
  salePrice?: number;
  badges: ProductBadge[];
  soldCount: number;
  createdAt: string;
  colors: ProductColor[];
  variants: ProductVariant[];
}

export interface CartItem {
  variantId: string;
  productId: string;
  productSlug: string;
  productName: string;
  sku: string;
  colorSlug: string;
  colorName: string;
  colorHex: string;
  size: ShirtSize;
  unitPrice: number;
  originalPrice: number;
  image: string;
  quantity: number;
}

export interface Coupon {
  code: string;
  label: string;
  description: string;
  type: "percentage" | "free_shipping";
  value: number;
  maxDiscount?: number;
  minSubtotal?: number;
  active: boolean;
}

export type OrderStatus = "pending" | "shipping" | "completed" | "cancelled";

export type PaymentMethod = "COD" | "BANK_TRANSFER";

export interface ShippingInfo {
  fullName: string;
  phone: string;
  province: string;
  address: string;
  note?: string;
}

export interface Order {
  code: string;
  createdAt: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  shipping: ShippingInfo;
  items: CartItem[];
  couponCode?: string;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
}

export type SortOption = "newest" | "bestseller" | "price-asc" | "price-desc";

export interface ProductFilterQuery {
  q?: string;
  category?: CategorySlug | "";
  size?: ShirtSize | "";
  color?: string;
  priceRange?: "" | "under-300" | "300-450" | "over-450";
  sort?: SortOption;
}
