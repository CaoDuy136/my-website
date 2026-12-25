import { INITIAL_COUPONS } from "@/lib/data/coupons";
import { CATEGORIES, INITIAL_PRODUCTS } from "@/lib/data/products";
import { getEffectivePrice } from "@/lib/format";
import type {
  CategoryInfo,
  CategorySlug,
  Coupon,
  Product,
  ProductFilterQuery,
} from "@/types";

/**
 * Tầng truy xuất dữ liệu (Repository Layer).
 * Hiện tại đọc từ nguồn dữ liệu tĩnh/store cục bộ để chạy offline ngay.
 * Khi nối database thật (PostgreSQL/Prisma/Supabase), chỉ cần thay phần triển khai trong file này.
 */

export function filterAndSortProducts(
  source: Product[],
  query: ProductFilterQuery
): Product[] {
  const keyword = (query.q ?? "").trim().toLowerCase();

  const filtered = source.filter((product) => {
    if (keyword) {
      const searchable = `${product.name} ${product.shortDescription} ${product.material} ${product.categoryLabel}`.toLowerCase();
      if (!searchable.includes(keyword)) return false;
    }

    if (query.category && product.category !== query.category) {
      return false;
    }

    if (query.color) {
      const hasColor = product.colors.some((c) => c.slug === query.color);
      if (!hasColor) return false;
    }

    if (query.size) {
      const hasSizeInStock = product.variants.some((v) => {
        const matchesSize = v.size === query.size;
        const matchesColor = query.color ? v.colorSlug === query.color : true;
        return matchesSize && matchesColor && v.stock > 0;
      });
      if (!hasSizeInStock) return false;
    }

    if (query.priceRange) {
      const price = getEffectivePrice(product);
      if (query.priceRange === "under-300" && price >= 300_000) return false;
      if (
        query.priceRange === "300-450" &&
        (price < 300_000 || price > 450_000)
      ) {
        return false;
      }
      if (query.priceRange === "over-450" && price <= 450_000) return false;
    }

    return true;
  });

  const sorted = [...filtered];
  switch (query.sort) {
    case "bestseller":
      sorted.sort((a, b) => b.soldCount - a.soldCount);
      break;
    case "price-asc":
      sorted.sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
      break;
    case "price-desc":
      sorted.sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
      break;
    case "newest":
    default:
      sorted.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      break;
  }

  return sorted;
}

export const productRepository = {
  getCategories(): CategoryInfo[] {
    return CATEGORIES;
  },

  getAll(source: Product[] = INITIAL_PRODUCTS): Product[] {
    return source;
  },

  getBySlug(slug: string, source: Product[] = INITIAL_PRODUCTS): Product | undefined {
    return source.find((p) => p.slug === slug);
  },

  getRelated(
    product: Product,
    limit = 4,
    source: Product[] = INITIAL_PRODUCTS
  ): Product[] {
    const sameCategory = source.filter(
      (p) => p.category === product.category && p.id !== product.id
    );
    if (sameCategory.length >= limit) {
      return sameCategory.slice(0, limit);
    }
    const others = source.filter(
      (p) => p.category !== product.category && p.id !== product.id
    );
    return [...sameCategory, ...others].slice(0, limit);
  },

  getBestsellers(limit = 4, source: Product[] = INITIAL_PRODUCTS): Product[] {
    return [...source].sort((a, b) => b.soldCount - a.soldCount).slice(0, limit);
  },

  getNewArrivals(limit = 4, source: Product[] = INITIAL_PRODUCTS): Product[] {
    return [...source]
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
      .slice(0, limit);
  },

  getByCategory(
    category: CategorySlug,
    source: Product[] = INITIAL_PRODUCTS
  ): Product[] {
    return source.filter((p) => p.category === category);
  },

  query(
    filter: ProductFilterQuery,
    source: Product[] = INITIAL_PRODUCTS
  ): Product[] {
    return filterAndSortProducts(source, filter);
  },
};

export const couponRepository = {
  getAll(): Coupon[] {
    return INITIAL_COUPONS;
  },

  findByCode(code: string): Coupon | undefined {
    const normalized = code.trim().toUpperCase();
    return INITIAL_COUPONS.find((c) => c.code === normalized);
  },

  validate(
    code: string
  ): { ok: true; coupon: Coupon } | { ok: false; message: string } {
    const normalized = code.trim().toUpperCase();
    if (!normalized) {
      return { ok: false, message: "Vui lòng nhập mã giảm giá." };
    }
    const coupon = INITIAL_COUPONS.find((c) => c.code === normalized);
    if (!coupon) {
      return {
        ok: false,
        message: `Mã "${normalized}" không tồn tại. Thử mã GIAM10 hoặc FREESHIP.`,
      };
    }
    if (!coupon.active) {
      return {
        ok: false,
        message: `Mã "${normalized}" đã hết hiệu lực sử dụng.`,
      };
    }
    return { ok: true, coupon };
  },
};
