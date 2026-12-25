import type { SupabaseClient } from "@supabase/supabase-js";
import { ALL_SIZES, CATEGORY_LABEL_MAP } from "@/lib/data/products";
import { slugifyVietnamese } from "@/lib/format";
import type {
  CartItem,
  CategorySlug,
  Coupon,
  Order,
  OrderStatus,
  PaymentMethod,
  Product,
  ProductBadge,
  ProductColor,
  ProductVariant,
  ShippingInfo,
  ShirtSize,
} from "@/types";

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  phone: string;
  role: "customer" | "admin";
  createdAt: string;
}

interface DbVariantRow {
  id: string;
  product_id: string;
  sku: string;
  color_slug: string;
  color_name: string;
  color_hex: string;
  size: string;
  stock: number;
  price_override: number | null;
}

interface DbProductRow {
  id: string;
  slug: string;
  name: string;
  category: string;
  category_label: string;
  short_description: string;
  description: string;
  material: string;
  fit: string;
  care_instructions: string[];
  original_price: number;
  sale_price: number | null;
  badges: string[];
  sold_count: number;
  colors: ProductColor[];
  created_at: string;
  product_variants?: DbVariantRow[];
}

interface DbCouponRow {
  code: string;
  label: string;
  description: string;
  type: "percentage" | "free_shipping";
  value: number;
  max_discount: number | null;
  min_subtotal: number | null;
  active: boolean;
}

interface DbOrderItemRow {
  variant_id: string | null;
  product_id: string | null;
  product_slug: string;
  product_name: string;
  sku: string;
  color_slug: string;
  color_name: string;
  color_hex: string;
  size: string;
  unit_price: number;
  original_price: number;
  image: string;
  quantity: number;
}

interface DbOrderRow {
  code: string;
  created_at: string;
  status: string;
  payment_method: string;
  shipping_full_name: string;
  shipping_phone: string;
  shipping_province: string;
  shipping_address: string;
  shipping_note: string | null;
  coupon_code: string | null;
  subtotal: number;
  discount: number;
  shipping_fee: number;
  total: number;
  order_items?: DbOrderItemRow[];
}

function mapProductRow(row: DbProductRow): Product {
  const variants: ProductVariant[] = (row.product_variants ?? []).map((v) => ({
    id: v.id,
    sku: v.sku,
    colorSlug: v.color_slug,
    colorName: v.color_name,
    colorHex: v.color_hex,
    size: v.size as ShirtSize,
    stock: v.stock,
    priceOverride: v.price_override ?? undefined,
  }));

  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: row.category as CategorySlug,
    categoryLabel: row.category_label,
    shortDescription: row.short_description,
    description: row.description,
    material: row.material,
    fit: row.fit,
    careInstructions: row.care_instructions ?? [],
    originalPrice: row.original_price,
    salePrice: row.sale_price ?? undefined,
    badges: (row.badges ?? []) as ProductBadge[],
    soldCount: row.sold_count,
    createdAt: row.created_at,
    colors: Array.isArray(row.colors) ? row.colors : [],
    variants,
  };
}

function mapOrderRow(row: DbOrderRow): Order {
  const items: CartItem[] = (row.order_items ?? []).map((oi) => ({
    variantId: oi.variant_id ?? `${oi.sku}-${oi.size}`,
    productId: oi.product_id ?? "",
    productSlug: oi.product_slug,
    productName: oi.product_name,
    sku: oi.sku,
    colorSlug: oi.color_slug,
    colorName: oi.color_name,
    colorHex: oi.color_hex,
    size: oi.size as ShirtSize,
    unitPrice: oi.unit_price,
    originalPrice: oi.original_price,
    image: oi.image,
    quantity: oi.quantity,
  }));

  return {
    code: row.code,
    createdAt: row.created_at,
    status: row.status as OrderStatus,
    paymentMethod: row.payment_method as PaymentMethod,
    shipping: {
      fullName: row.shipping_full_name,
      phone: row.shipping_phone,
      province: row.shipping_province,
      address: row.shipping_address,
      note: row.shipping_note ?? undefined,
    },
    items,
    couponCode: row.coupon_code ?? undefined,
    subtotal: row.subtotal,
    discount: row.discount,
    shippingFee: row.shipping_fee,
    total: row.total,
  };
}

export async function fetchProductsFromSupabase(
  supabase: SupabaseClient
): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select("*, product_variants(*)")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return ((data ?? []) as DbProductRow[]).map(mapProductRow);
}

export async function fetchCouponsFromSupabase(
  supabase: SupabaseClient
): Promise<Coupon[]> {
  const { data, error } = await supabase.from("coupons").select("*");
  if (error) throw error;
  return ((data ?? []) as DbCouponRow[]).map((row) => ({
    code: row.code,
    label: row.label,
    description: row.description,
    type: row.type,
    value: row.value,
    maxDiscount: row.max_discount ?? undefined,
    minSubtotal: row.min_subtotal ?? undefined,
    active: row.active,
  }));
}

export async function fetchProfileFromSupabase(
  supabase: SupabaseClient,
  userId: string
): Promise<UserProfile | null> {
  const { data, error } = await supabase
    .from("profiles")
    .select("id, email, full_name, phone, role, created_at")
    .eq("id", userId)
    .maybeSingle();

  if (error || !data) return null;
  return {
    id: data.id,
    email: data.email,
    fullName: data.full_name,
    phone: data.phone,
    role: data.role as "customer" | "admin",
    createdAt: data.created_at,
  };
}

export async function updateMyProfileInSupabase(
  supabase: SupabaseClient,
  userId: string,
  payload: { fullName: string; phone: string }
): Promise<{ ok: boolean; message: string }> {
  const { error } = await supabase
    .from("profiles")
    .update({
      full_name: payload.fullName.trim(),
      phone: payload.phone.trim(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId);

  if (error) {
    return { ok: false, message: error.message };
  }
  return { ok: true, message: "Đã cập nhật thông tin tài khoản." };
}

export async function placeOrderViaSupabase(
  supabase: SupabaseClient,
  payload: {
    shipping: ShippingInfo;
    paymentMethod: PaymentMethod;
    couponCode: string | null;
    items: Array<{ variantId: string; quantity: number }>;
  }
): Promise<
  | { ok: true; code: string; receiptToken: string }
  | { ok: false; message: string }
> {
  const { data, error } = await supabase.rpc("place_order", {
    p_shipping_full_name: payload.shipping.fullName,
    p_shipping_phone: payload.shipping.phone,
    p_shipping_province: payload.shipping.province,
    p_shipping_address: payload.shipping.address,
    p_shipping_note: payload.shipping.note ?? "",
    p_payment_method: payload.paymentMethod,
    p_coupon_code: payload.couponCode ?? "",
    p_items: payload.items,
  });

  if (error) {
    return { ok: false, message: error.message };
  }

  const result = data as { code: string; receipt_token: string } | null;
  if (!result?.code) {
    return { ok: false, message: "Không nhận được mã đơn hàng từ máy chủ." };
  }

  return {
    ok: true,
    code: result.code,
    receiptToken: result.receipt_token,
  };
}

export async function fetchOrderReceiptFromSupabase(
  supabase: SupabaseClient,
  code: string,
  receiptToken?: string | null
): Promise<Order | null> {
  const { data, error } = await supabase.rpc("get_order_receipt", {
    p_code: code,
    p_receipt_token: receiptToken || null,
  });

  if (error || !data) return null;
  return data as Order;
}

export async function fetchOrdersFromSupabase(
  supabase: SupabaseClient
): Promise<Order[]> {
  const { data, error } = await supabase
    .from("orders")
    .select("*, order_items(*)")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return ((data ?? []) as DbOrderRow[]).map(mapOrderRow);
}

export async function updateOrderStatusInSupabase(
  supabase: SupabaseClient,
  code: string,
  status: OrderStatus
): Promise<{ ok: boolean; message?: string }> {
  const { error } = await supabase
    .from("orders")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("code", code);

  if (error) return { ok: false, message: error.message };
  return { ok: true };
}

export async function updateProductPricingAndStockInSupabase(
  supabase: SupabaseClient,
  productId: string,
  updates: {
    originalPrice: number;
    salePrice: number | null;
    variantStocks: Record<string, number>;
  }
): Promise<{ ok: boolean; message?: string }> {
  const { error: prodErr } = await supabase
    .from("products")
    .update({
      original_price: updates.originalPrice,
      sale_price: updates.salePrice,
      updated_at: new Date().toISOString(),
    })
    .eq("id", productId);

  if (prodErr) return { ok: false, message: prodErr.message };

  for (const [variantId, stock] of Object.entries(updates.variantStocks)) {
    const { error: varErr } = await supabase
      .from("product_variants")
      .update({ stock: Math.max(0, Math.round(stock)) })
      .eq("id", variantId);
    if (varErr) return { ok: false, message: varErr.message };
  }

  return { ok: true };
}

export async function uploadProductImageToSupabase(
  supabase: SupabaseClient,
  file: File,
  slugPrefix: string
): Promise<{ ok: true; publicUrl: string } | { ok: false; message: string }> {
  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const safeExt = ["jpg", "jpeg", "png", "webp"].includes(ext) ? ext : "jpg";
  const objectPath = `${slugPrefix}-${Date.now()}.${safeExt}`;

  const { error } = await supabase.storage
    .from("product-images")
    .upload(objectPath, file, {
      cacheControl: "3600",
      upsert: true,
      contentType: file.type || "image/jpeg",
    });

  if (error) {
    return {
      ok: false,
      message: `Upload ảnh thất bại: ${error.message}`,
    };
  }

  const { data } = supabase.storage
    .from("product-images")
    .getPublicUrl(objectPath);

  return { ok: true, publicUrl: data.publicUrl };
}

const DEFAULT_IMAGE_BY_CATEGORY: Record<CategorySlug, string> = {
  "ao-thun-basic": "/images/sachthethao/ao-t-shirt-tay-ngan-sugoi-ronaldo-den-sau.jpg",
  "ao-so-mi": "/images/sachthethao/ao-dai-tay-sugoi-ronaldo-trang-sau-la-lac-diem.jpg",
  "ao-polo": "/images/sachthethao/650-argen-1.jpg",
  "hoodie-sweater": "/images/sachthethao/ao-hoodie-sugoi-cristiano-hero-lung-f1.jpg",
};

export async function createProductInSupabase(
  supabase: SupabaseClient,
  input: {
    name: string;
    category: CategorySlug;
    material: string;
    shortDescription: string;
    originalPrice: number;
    salePrice?: number;
    colorName: string;
    colorHex: string;
    initialStock: number;
    imageUrl?: string;
  }
): Promise<{ ok: true; product: Product } | { ok: false; message: string }> {
  const id = `prod-${Date.now()}`;
  const baseSlug = slugifyVietnamese(input.name) || id;
  const slug = `${baseSlug}-${String(Date.now()).slice(-4)}`;
  const colorSlug = slugifyVietnamese(input.colorName) || "mac-dinh";
  const frontImg =
    input.imageUrl || DEFAULT_IMAGE_BY_CATEGORY[input.category];
  const skuPrefix = `AGT-NEW-${String(Date.now()).slice(-3)}`;

  const colors: ProductColor[] = [
    {
      slug: colorSlug,
      name: input.colorName,
      hex: input.colorHex,
      images: [frontImg, "/images/products/detail-cotton.jpg"],
    },
  ];

  const validSale =
    input.salePrice && input.salePrice < input.originalPrice
      ? input.salePrice
      : null;

  const { error: prodErr } = await supabase.from("products").insert({
    id,
    slug,
    name: input.name,
    category: input.category,
    category_label: CATEGORY_LABEL_MAP[input.category],
    short_description: input.shortDescription,
    description: `${input.shortDescription} Chất liệu ${input.material}, thiết kế chuẩn phom Aogiaitri.vn.`,
    material: input.material,
    fit: "Regular Minimal — Form dáng tiêu chuẩn Aogiaitri.vn",
    care_instructions: [
      "Giặt máy chế độ nhẹ dưới 30°C",
      "Lộn trái khi giặt và phơi nơi thoáng mát",
      "Không dùng chất tẩy mạnh",
    ],
    original_price: input.originalPrice,
    sale_price: validSale,
    badges: validSale ? ["Mới", "Giảm giá"] : ["Mới"],
    sold_count: 0,
    colors,
  });

  if (prodErr) {
    return { ok: false, message: prodErr.message };
  }

  const variantRows = ALL_SIZES.map((size) => ({
    id: `${id}-${colorSlug}-${size.toLowerCase()}`,
    product_id: id,
    sku: `${skuPrefix}-${size}`,
    color_slug: colorSlug,
    color_name: input.colorName,
    color_hex: input.colorHex,
    size,
    stock: input.initialStock,
    price_override: null,
  }));

  const { error: varErr } = await supabase
    .from("product_variants")
    .insert(variantRows);

  if (varErr) {
    return { ok: false, message: varErr.message };
  }

  const createdProduct: Product = {
    id,
    slug,
    name: input.name,
    category: input.category,
    categoryLabel: CATEGORY_LABEL_MAP[input.category],
    shortDescription: input.shortDescription,
    description: `${input.shortDescription} Chất liệu ${input.material}, thiết kế chuẩn phom Aogiaitri.vn.`,
    material: input.material,
    fit: "Regular Minimal — Form dáng tiêu chuẩn Aogiaitri.vn",
    careInstructions: [
      "Giặt máy chế độ nhẹ dưới 30°C",
      "Lộn trái khi giặt và phơi nơi thoáng mát",
      "Không dùng chất tẩy mạnh",
    ],
    originalPrice: input.originalPrice,
    salePrice: validSale ?? undefined,
    badges: validSale ? ["Mới", "Giảm giá"] : ["Mới"],
    soldCount: 0,
    createdAt: new Date().toISOString(),
    colors,
    variants: variantRows.map((v) => ({
      id: v.id,
      sku: v.sku,
      colorSlug: v.color_slug,
      colorName: v.color_name,
      colorHex: v.color_hex,
      size: v.size as ShirtSize,
      stock: v.stock,
    })),
  };

  return { ok: true, product: createdProduct };
}
