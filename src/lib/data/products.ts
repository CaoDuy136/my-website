import type {
  CategoryInfo,
  CategorySlug,
  Product,
  ShirtSize,
} from "@/types";

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: "hoodie-sweater",
    name: "Hoodie",
    tagline: "Nỉ chân cua 400GSM dày dặn, in lưng cực cháy",
    description:
      "Bộ sưu tập Hoodie giải trí thể thao form boxy rộng rãi, mũ 2 lớp đứng phom và hình in nổi bật.",
    image: "/images/sachthethao/ao-hoodie-sugoi-cristiano-hero-lung-f1.jpg",
  },
  {
    slug: "ao-so-mi",
    name: "Áo dài tay",
    tagline: "Long-sleeve Cotton 240GSM, 2 màu Trắng & Đen",
    description:
      "Áo thun dài tay streetwear dễ phối mọi thời tiết, chất cotton thoáng mát in họa tiết độc quyền.",
    image: "/images/sachthethao/ao-dai-tay-messi-kimochi-trang-sau.jpg",
  },
  {
    slug: "ao-thun-basic",
    name: "T-shirt tay ngắn",
    tagline: "Cotton 250GSM chuẩn phom rộng mỗi ngày",
    description:
      "Áo thun tay ngắn in hình giải trí thể thao, đủ 2 phiên bản Đen Than và Trắng Ngà dễ mặc.",
    image: "/images/sachthethao/ao-t-shirt-tay-ngan-boat-of-all-time-den-sau.jpg",
  },
  {
    slug: "ao-polo",
    name: "Áo thun Classic",
    tagline: "Các mẫu áo thun biểu tượng bán chạy nhất",
    description:
      "Những thiết kế mở màn làm nên tên tuổi dòng áo giải trí thể thao: 650 Last Dance, CTD Viking, CHUATAYDAU.",
    image: "/images/sachthethao/650-argen-1.jpg",
  },
];

export const CATEGORY_LABEL_MAP: Record<CategorySlug, string> = {
  "ao-thun-basic": "T-shirt tay ngắn",
  "ao-so-mi": "Áo dài tay",
  "ao-polo": "Áo thun Classic",
  "hoodie-sweater": "Hoodie",
};

export const ALL_SIZES: ShirtSize[] = ["S", "M", "L", "XL"];

export interface ColorPaletteItem {
  slug: string;
  name: string;
  hex: string;
}

export const COLOR_PALETTE: ColorPaletteItem[] = [
  { slug: "den-than", name: "Đen Than", hex: "#222326" },
  { slug: "trang-nga", name: "Trắng Ngà", hex: "#F5F3EE" },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    "id": "sb-01",
    "slug": "ao-hoodie-doc-tai-bernabeu",
    "name": "Áo hoodie Sugoi Cristiano",
    "category": "hoodie-sweater",
    "categoryLabel": "Hoodie",
    "shortDescription": "Áo hoodie Sugoi Cristiano — thiết kế giải trí độc bản tại Aogiaitri.vn, hình in sắc nét bền màu trên nền vải cotton dày dặn.",
    "description": "Áo hoodie Sugoi Cristiano thuộc bộ sưu tập giải trí thể thao mới nhất tại Aogiaitri.vn. Hình in công nghệ cao sắc nét, không bong tróc sau nhiều lần giặt, phối hợp hoàn hảo với phom dáng streetwear hiện đại.",
    "material": "Nỉ chân cua 100% Cotton 400GSM dày dặn, mũ 2 lớp đứng form",
    "fit": "Boxy Oversize — Rộng vai, bo gấu chắc chắn",
    "careInstructions": [
      "Lộn trái áo trước khi giặt để bảo vệ hình in sắc nét",
      "Giặt máy chế độ nhẹ với nước lạnh dưới 30°C",
      "Không ủi trực tiếp lên bề mặt hình in và không dùng thuốc tẩy",
      "Phơi nơi thoáng mát, tránh ánh nắng gay gắt"
    ],
    "originalPrice": 699000,
    "salePrice": 649000,
    "badges": [
      "Bán chạy",
      "Mới"
    ],
    "soldCount": 460,
    "createdAt": "2026-12-24T09:00:00.000Z",
    "colors": [
      {
        "slug": "den-than",
        "name": "Đen Than",
        "hex": "#222326",
        "images": [
          "/images/sachthethao/ao-hoodie-sugoi-cristiano-hero-lung-f1.jpg",
          "/images/sachthethao/ao-hoodie-sugoi-cristiano-hero-nguc.jpg",
          "/images/sachthethao/ao-hoodie-sugoi-ronaldo-den-mat-sau.jpg",
          "/images/sachthethao/ao-hoodie-sugoi-ronaldo-den-truoc.jpg"
        ]
      }
    ],
    "variants": [
      {
        "id": "sb-01-den-than-s",
        "sku": "AGT-HD01-DEN-S",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "S",
        "stock": 8
      },
      {
        "id": "sb-01-den-than-m",
        "sku": "AGT-HD01-DEN-M",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "M",
        "stock": 10
      },
      {
        "id": "sb-01-den-than-l",
        "sku": "AGT-HD01-DEN-L",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "L",
        "stock": 12
      },
      {
        "id": "sb-01-den-than-xl",
        "sku": "AGT-HD01-DEN-XL",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "XL",
        "stock": 0
      }
    ]
  },
  {
    "id": "sb-02",
    "slug": "ao-hoodie-chuataydau-a7",
    "name": "Áo hoodie I'M BACK",
    "category": "hoodie-sweater",
    "categoryLabel": "Hoodie",
    "shortDescription": "Áo hoodie I'M BACK — thiết kế giải trí độc bản tại Aogiaitri.vn, hình in sắc nét bền màu trên nền vải cotton dày dặn.",
    "description": "Áo hoodie I'M BACK thuộc bộ sưu tập giải trí thể thao mới nhất tại Aogiaitri.vn. Hình in công nghệ cao sắc nét, không bong tróc sau nhiều lần giặt, phối hợp hoàn hảo với phom dáng streetwear hiện đại.",
    "material": "Nỉ chân cua 100% Cotton 400GSM dày dặn, mũ 2 lớp đứng form",
    "fit": "Boxy Oversize — Rộng vai, bo gấu chắc chắn",
    "careInstructions": [
      "Lộn trái áo trước khi giặt để bảo vệ hình in sắc nét",
      "Giặt máy chế độ nhẹ với nước lạnh dưới 30°C",
      "Không ủi trực tiếp lên bề mặt hình in và không dùng thuốc tẩy",
      "Phơi nơi thoáng mát, tránh ánh nắng gay gắt"
    ],
    "originalPrice": 649000,
    "badges": [
      "Bán chạy",
      "Mới"
    ],
    "soldCount": 446,
    "createdAt": "2026-12-23T09:00:00.000Z",
    "colors": [
      {
        "slug": "den-than",
        "name": "Đen Than",
        "hex": "#222326",
        "images": [
          "/images/sachthethao/ao-hoodie-im-back-hero-lung-f1.jpg",
          "/images/sachthethao/ao-hoodie-im-back-hero-nguc-v7.jpg",
          "/images/sachthethao/ao-hoodie-a7-im-back-den-mat-sau.jpg",
          "/images/sachthethao/ao-hoodie-a7-im-back-den-truoc.jpg"
        ]
      }
    ],
    "variants": [
      {
        "id": "sb-02-den-than-s",
        "sku": "AGT-HD02-DEN-S",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "S",
        "stock": 11
      },
      {
        "id": "sb-02-den-than-m",
        "sku": "AGT-HD02-DEN-M",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "M",
        "stock": 13
      },
      {
        "id": "sb-02-den-than-l",
        "sku": "AGT-HD02-DEN-L",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "L",
        "stock": 2
      },
      {
        "id": "sb-02-den-than-xl",
        "sku": "AGT-HD02-DEN-XL",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "XL",
        "stock": 17
      }
    ]
  },
  {
    "id": "sb-03",
    "slug": "ao-hoodie-anh-7-liemkhiet",
    "name": "Áo hoodie BOAT OF ALL TIME",
    "category": "hoodie-sweater",
    "categoryLabel": "Hoodie",
    "shortDescription": "Áo hoodie BOAT OF ALL TIME — thiết kế giải trí độc bản tại Aogiaitri.vn, hình in sắc nét bền màu trên nền vải cotton dày dặn.",
    "description": "Áo hoodie BOAT OF ALL TIME thuộc bộ sưu tập giải trí thể thao mới nhất tại Aogiaitri.vn. Hình in công nghệ cao sắc nét, không bong tróc sau nhiều lần giặt, phối hợp hoàn hảo với phom dáng streetwear hiện đại.",
    "material": "Nỉ chân cua 100% Cotton 400GSM dày dặn, mũ 2 lớp đứng form",
    "fit": "Boxy Oversize — Rộng vai, bo gấu chắc chắn",
    "careInstructions": [
      "Lộn trái áo trước khi giặt để bảo vệ hình in sắc nét",
      "Giặt máy chế độ nhẹ với nước lạnh dưới 30°C",
      "Không ủi trực tiếp lên bề mặt hình in và không dùng thuốc tẩy",
      "Phơi nơi thoáng mát, tránh ánh nắng gay gắt"
    ],
    "originalPrice": 649000,
    "badges": [
      "Bán chạy",
      "Mới"
    ],
    "soldCount": 432,
    "createdAt": "2026-12-22T09:00:00.000Z",
    "colors": [
      {
        "slug": "den-than",
        "name": "Đen Than",
        "hex": "#222326",
        "images": [
          "/images/sachthethao/ao-hoodie-boat-of-all-time-hero-lung-v6.jpg",
          "/images/sachthethao/ao-hoodie-boat-of-all-time-hero-nguc-b2.jpg",
          "/images/sachthethao/ao-hoodie-boat-of-all-time-den-mat-sau.jpg",
          "/images/sachthethao/ao-hoodie-boat-of-all-time-den-truoc.jpg"
        ]
      }
    ],
    "variants": [
      {
        "id": "sb-03-den-than-s",
        "sku": "AGT-HD03-DEN-S",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "S",
        "stock": 14
      },
      {
        "id": "sb-03-den-than-m",
        "sku": "AGT-HD03-DEN-M",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "M",
        "stock": 16
      },
      {
        "id": "sb-03-den-than-l",
        "sku": "AGT-HD03-DEN-L",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "L",
        "stock": 8
      },
      {
        "id": "sb-03-den-than-xl",
        "sku": "AGT-HD03-DEN-XL",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "XL",
        "stock": 10
      }
    ]
  },
  {
    "id": "sb-04",
    "slug": "ao-hoodie-arrc-sakura",
    "name": "Áo hoodie ARRC Sakura",
    "category": "hoodie-sweater",
    "categoryLabel": "Hoodie",
    "shortDescription": "Áo hoodie ARRC Sakura — thiết kế giải trí độc bản tại Aogiaitri.vn, hình in sắc nét bền màu trên nền vải cotton dày dặn.",
    "description": "Áo hoodie ARRC Sakura thuộc bộ sưu tập giải trí thể thao mới nhất tại Aogiaitri.vn. Hình in công nghệ cao sắc nét, không bong tróc sau nhiều lần giặt, phối hợp hoàn hảo với phom dáng streetwear hiện đại.",
    "material": "Nỉ chân cua 100% Cotton 400GSM dày dặn, mũ 2 lớp đứng form",
    "fit": "Boxy Oversize — Rộng vai, bo gấu chắc chắn",
    "careInstructions": [
      "Lộn trái áo trước khi giặt để bảo vệ hình in sắc nét",
      "Giặt máy chế độ nhẹ với nước lạnh dưới 30°C",
      "Không ủi trực tiếp lên bề mặt hình in và không dùng thuốc tẩy",
      "Phơi nơi thoáng mát, tránh ánh nắng gay gắt"
    ],
    "originalPrice": 699000,
    "salePrice": 649000,
    "badges": [
      "Bán chạy",
      "Mới"
    ],
    "soldCount": 418,
    "createdAt": "2026-12-21T09:00:00.000Z",
    "colors": [
      {
        "slug": "den-than",
        "name": "Đen Than",
        "hex": "#222326",
        "images": [
          "/images/sachthethao/ao-hoodie-arrc-sakura-hero-lung-f2.jpg",
          "/images/sachthethao/ao-hoodie-arrc-sakura-hero-nguc-v7.jpg",
          "/images/sachthethao/ao-hoodie-arrc-sakura-den-mat-sau.jpg",
          "/images/sachthethao/ao-hoodie-arrc-sakura-den-truoc.jpg"
        ]
      }
    ],
    "variants": [
      {
        "id": "sb-04-den-than-s",
        "sku": "AGT-HD04-DEN-S",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "S",
        "stock": 17
      },
      {
        "id": "sb-04-den-than-m",
        "sku": "AGT-HD04-DEN-M",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "M",
        "stock": 9
      },
      {
        "id": "sb-04-den-than-l",
        "sku": "AGT-HD04-DEN-L",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "L",
        "stock": 11
      },
      {
        "id": "sb-04-den-than-xl",
        "sku": "AGT-HD04-DEN-XL",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "XL",
        "stock": 13
      }
    ]
  },
  {
    "id": "sb-05",
    "slug": "ao-hoodie-messi-kimochi",
    "name": "Áo hoodie Messi Kimochi",
    "category": "hoodie-sweater",
    "categoryLabel": "Hoodie",
    "shortDescription": "Áo hoodie Messi Kimochi — thiết kế giải trí độc bản tại Aogiaitri.vn, hình in sắc nét bền màu trên nền vải cotton dày dặn.",
    "description": "Áo hoodie Messi Kimochi thuộc bộ sưu tập giải trí thể thao mới nhất tại Aogiaitri.vn. Hình in công nghệ cao sắc nét, không bong tróc sau nhiều lần giặt, phối hợp hoàn hảo với phom dáng streetwear hiện đại.",
    "material": "Nỉ chân cua 100% Cotton 400GSM dày dặn, mũ 2 lớp đứng form",
    "fit": "Boxy Oversize — Rộng vai, bo gấu chắc chắn",
    "careInstructions": [
      "Lộn trái áo trước khi giặt để bảo vệ hình in sắc nét",
      "Giặt máy chế độ nhẹ với nước lạnh dưới 30°C",
      "Không ủi trực tiếp lên bề mặt hình in và không dùng thuốc tẩy",
      "Phơi nơi thoáng mát, tránh ánh nắng gay gắt"
    ],
    "originalPrice": 649000,
    "badges": [
      "Bán chạy",
      "Mới"
    ],
    "soldCount": 404,
    "createdAt": "2026-12-20T09:00:00.000Z",
    "colors": [
      {
        "slug": "den-than",
        "name": "Đen Than",
        "hex": "#222326",
        "images": [
          "/images/sachthethao/ao-hoodie-messi-kimochi-hero-lung-f1.jpg",
          "/images/sachthethao/ao-hoodie-messi-kimochi-hero-nguc.jpg",
          "/images/sachthethao/ao-hoodie-messi-kimochi-den-mat-sau.jpg",
          "/images/sachthethao/ao-hoodie-messi-kimochi-den-truoc.jpg"
        ]
      }
    ],
    "variants": [
      {
        "id": "sb-05-den-than-s",
        "sku": "AGT-HD05-DEN-S",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "S",
        "stock": 10
      },
      {
        "id": "sb-05-den-than-m",
        "sku": "AGT-HD05-DEN-M",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "M",
        "stock": 12
      },
      {
        "id": "sb-05-den-than-l",
        "sku": "AGT-HD05-DEN-L",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "L",
        "stock": 14
      },
      {
        "id": "sb-05-den-than-xl",
        "sku": "AGT-HD05-DEN-XL",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "XL",
        "stock": 0
      }
    ]
  },
  {
    "id": "sb-06",
    "slug": "ao-hoodie-650-miami-pink",
    "name": "Áo hoodie 650 Miami Pink",
    "category": "hoodie-sweater",
    "categoryLabel": "Hoodie",
    "shortDescription": "Áo hoodie 650 Miami Pink — thiết kế giải trí độc bản tại Aogiaitri.vn, hình in sắc nét bền màu trên nền vải cotton dày dặn.",
    "description": "Áo hoodie 650 Miami Pink thuộc bộ sưu tập giải trí thể thao mới nhất tại Aogiaitri.vn. Hình in công nghệ cao sắc nét, không bong tróc sau nhiều lần giặt, phối hợp hoàn hảo với phom dáng streetwear hiện đại.",
    "material": "Nỉ chân cua 100% Cotton 400GSM dày dặn, mũ 2 lớp đứng form",
    "fit": "Boxy Oversize — Rộng vai, bo gấu chắc chắn",
    "careInstructions": [
      "Lộn trái áo trước khi giặt để bảo vệ hình in sắc nét",
      "Giặt máy chế độ nhẹ với nước lạnh dưới 30°C",
      "Không ủi trực tiếp lên bề mặt hình in và không dùng thuốc tẩy",
      "Phơi nơi thoáng mát, tránh ánh nắng gay gắt"
    ],
    "originalPrice": 649000,
    "badges": [
      "Bán chạy",
      "Mới"
    ],
    "soldCount": 390,
    "createdAt": "2026-12-19T09:00:00.000Z",
    "colors": [
      {
        "slug": "den-than",
        "name": "Đen Than",
        "hex": "#222326",
        "images": [
          "/images/sachthethao/ao-hoodie-650-pink-hero-lung-f1.jpg",
          "/images/sachthethao/ao-hoodie-650-miami-pink-hero-nguc.jpg",
          "/images/sachthethao/ao-hoodie-650-miami-pink-den-mat-sau.jpg",
          "/images/sachthethao/ao-hoodie-650-miami-pink-den-truoc.jpg"
        ]
      }
    ],
    "variants": [
      {
        "id": "sb-06-den-than-s",
        "sku": "AGT-HD06-DEN-S",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "S",
        "stock": 13
      },
      {
        "id": "sb-06-den-than-m",
        "sku": "AGT-HD06-DEN-M",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "M",
        "stock": 15
      },
      {
        "id": "sb-06-den-than-l",
        "sku": "AGT-HD06-DEN-L",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "L",
        "stock": 17
      },
      {
        "id": "sb-06-den-than-xl",
        "sku": "AGT-HD06-DEN-XL",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "XL",
        "stock": 9
      }
    ]
  },
  {
    "id": "sb-07",
    "slug": "ao-hoodie-chick-n-coffee",
    "name": "Áo hoodie Chick n' Coffee",
    "category": "hoodie-sweater",
    "categoryLabel": "Hoodie",
    "shortDescription": "Áo hoodie Chick n' Coffee — thiết kế giải trí độc bản tại Aogiaitri.vn, hình in sắc nét bền màu trên nền vải cotton dày dặn.",
    "description": "Áo hoodie Chick n' Coffee thuộc bộ sưu tập giải trí thể thao mới nhất tại Aogiaitri.vn. Hình in công nghệ cao sắc nét, không bong tróc sau nhiều lần giặt, phối hợp hoàn hảo với phom dáng streetwear hiện đại.",
    "material": "Nỉ chân cua 100% Cotton 400GSM dày dặn, mũ 2 lớp đứng form",
    "fit": "Boxy Oversize — Rộng vai, bo gấu chắc chắn",
    "careInstructions": [
      "Lộn trái áo trước khi giặt để bảo vệ hình in sắc nét",
      "Giặt máy chế độ nhẹ với nước lạnh dưới 30°C",
      "Không ủi trực tiếp lên bề mặt hình in và không dùng thuốc tẩy",
      "Phơi nơi thoáng mát, tránh ánh nắng gay gắt"
    ],
    "originalPrice": 699000,
    "salePrice": 649000,
    "badges": [
      "Bán chạy",
      "Mới"
    ],
    "soldCount": 376,
    "createdAt": "2026-12-18T09:00:00.000Z",
    "colors": [
      {
        "slug": "den-than",
        "name": "Đen Than",
        "hex": "#222326",
        "images": [
          "/images/sachthethao/ao-hoodie-chick-n-coffee-hero-lung-f1.jpg",
          "/images/sachthethao/ao-hoodie-chick-n-coffee-hero-nguc-v5.jpg",
          "/images/sachthethao/ao-hoodie-chick-n-coffee-den-mat-sau.jpg",
          "/images/sachthethao/ao-hoodie-chick-n-coffee-den-truoc.jpg"
        ]
      }
    ],
    "variants": [
      {
        "id": "sb-07-den-than-s",
        "sku": "AGT-HD07-DEN-S",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "S",
        "stock": 16
      },
      {
        "id": "sb-07-den-than-m",
        "sku": "AGT-HD07-DEN-M",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "M",
        "stock": 8
      },
      {
        "id": "sb-07-den-than-l",
        "sku": "AGT-HD07-DEN-L",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "L",
        "stock": 2
      },
      {
        "id": "sb-07-den-than-xl",
        "sku": "AGT-HD07-DEN-XL",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "XL",
        "stock": 12
      }
    ]
  },
  {
    "id": "sb-08",
    "slug": "ao-dai-tay-doc-tai-bernabeu",
    "name": "Áo dài tay Sugoi Cristiano",
    "category": "ao-so-mi",
    "categoryLabel": "Áo dài tay",
    "shortDescription": "Áo dài tay Sugoi Cristiano — thiết kế giải trí độc bản tại Aogiaitri.vn, hình in sắc nét bền màu trên nền vải cotton dày dặn.",
    "description": "Áo dài tay Sugoi Cristiano thuộc bộ sưu tập giải trí thể thao mới nhất tại Aogiaitri.vn. Hình in công nghệ cao sắc nét, không bong tróc sau nhiều lần giặt, phối hợp hoàn hảo với phom dáng streetwear hiện đại.",
    "material": "100% Cotton 2 chiều 240GSM thoáng mát, bo tay giữ phom",
    "fit": "Relaxed Long-Sleeve — Thoải mái, dễ phối layer",
    "careInstructions": [
      "Lộn trái áo trước khi giặt để bảo vệ hình in sắc nét",
      "Giặt máy chế độ nhẹ với nước lạnh dưới 30°C",
      "Không ủi trực tiếp lên bề mặt hình in và không dùng thuốc tẩy",
      "Phơi nơi thoáng mát, tránh ánh nắng gay gắt"
    ],
    "originalPrice": 359000,
    "badges": [
      "Mới"
    ],
    "soldCount": 362,
    "createdAt": "2026-12-17T09:00:00.000Z",
    "colors": [
      {
        "slug": "trang-nga",
        "name": "Trắng Ngà",
        "hex": "#F5F3EE",
        "images": [
          "/images/sachthethao/ao-dai-tay-sugoi-ronaldo-trang-sau-la-lac-diem.jpg",
          "/images/sachthethao/ao-dai-tay-sugoi-ronaldo-trang-truoc.jpg"
        ]
      },
      {
        "slug": "den-than",
        "name": "Đen Than",
        "hex": "#222326",
        "images": [
          "/images/sachthethao/ao-dai-tay-sugoi-ronaldo-den-sau-la-lac-diem.jpg",
          "/images/sachthethao/ao-dai-tay-sugoi-ronaldo-den-truoc.jpg"
        ]
      }
    ],
    "variants": [
      {
        "id": "sb-08-trang-nga-s",
        "sku": "AGT-LS08-TRG-S",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "S",
        "stock": 9
      },
      {
        "id": "sb-08-trang-nga-m",
        "sku": "AGT-LS08-TRG-M",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "M",
        "stock": 11
      },
      {
        "id": "sb-08-trang-nga-l",
        "sku": "AGT-LS08-TRG-L",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "L",
        "stock": 13
      },
      {
        "id": "sb-08-trang-nga-xl",
        "sku": "AGT-LS08-TRG-XL",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "XL",
        "stock": 15
      },
      {
        "id": "sb-08-den-than-s",
        "sku": "AGT-LS08-DEN-S",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "S",
        "stock": 14
      },
      {
        "id": "sb-08-den-than-m",
        "sku": "AGT-LS08-DEN-M",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "M",
        "stock": 16
      },
      {
        "id": "sb-08-den-than-l",
        "sku": "AGT-LS08-DEN-L",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "L",
        "stock": 8
      },
      {
        "id": "sb-08-den-than-xl",
        "sku": "AGT-LS08-DEN-XL",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "XL",
        "stock": 10
      }
    ]
  },
  {
    "id": "sb-09",
    "slug": "ao-dai-tay-chuataydau-a7",
    "name": "Áo dài tay I'M BACK",
    "category": "ao-so-mi",
    "categoryLabel": "Áo dài tay",
    "shortDescription": "Áo dài tay I'M BACK — thiết kế giải trí độc bản tại Aogiaitri.vn, hình in sắc nét bền màu trên nền vải cotton dày dặn.",
    "description": "Áo dài tay I'M BACK thuộc bộ sưu tập giải trí thể thao mới nhất tại Aogiaitri.vn. Hình in công nghệ cao sắc nét, không bong tróc sau nhiều lần giặt, phối hợp hoàn hảo với phom dáng streetwear hiện đại.",
    "material": "100% Cotton 2 chiều 240GSM thoáng mát, bo tay giữ phom",
    "fit": "Relaxed Long-Sleeve — Thoải mái, dễ phối layer",
    "careInstructions": [
      "Lộn trái áo trước khi giặt để bảo vệ hình in sắc nét",
      "Giặt máy chế độ nhẹ với nước lạnh dưới 30°C",
      "Không ủi trực tiếp lên bề mặt hình in và không dùng thuốc tẩy",
      "Phơi nơi thoáng mát, tránh ánh nắng gay gắt"
    ],
    "originalPrice": 359000,
    "badges": [
      "Mới"
    ],
    "soldCount": 348,
    "createdAt": "2026-12-16T09:00:00.000Z",
    "colors": [
      {
        "slug": "trang-nga",
        "name": "Trắng Ngà",
        "hex": "#F5F3EE",
        "images": [
          "/images/sachthethao/ao-dai-tay-a7-im-back-trang-sau.jpg",
          "/images/sachthethao/ao-dai-tay-a7-im-back-trang-truoc.jpg"
        ]
      },
      {
        "slug": "den-than",
        "name": "Đen Than",
        "hex": "#222326",
        "images": [
          "/images/sachthethao/ao-dai-tay-a7-im-back-den-sau.jpg",
          "/images/sachthethao/ao-dai-tay-a7-im-back-den-truoc.jpg"
        ]
      }
    ],
    "variants": [
      {
        "id": "sb-09-trang-nga-s",
        "sku": "AGT-LS09-TRG-S",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "S",
        "stock": 12
      },
      {
        "id": "sb-09-trang-nga-m",
        "sku": "AGT-LS09-TRG-M",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "M",
        "stock": 14
      },
      {
        "id": "sb-09-trang-nga-l",
        "sku": "AGT-LS09-TRG-L",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "L",
        "stock": 16
      },
      {
        "id": "sb-09-trang-nga-xl",
        "sku": "AGT-LS09-TRG-XL",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "XL",
        "stock": 0
      },
      {
        "id": "sb-09-den-than-s",
        "sku": "AGT-LS09-DEN-S",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "S",
        "stock": 17
      },
      {
        "id": "sb-09-den-than-m",
        "sku": "AGT-LS09-DEN-M",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "M",
        "stock": 9
      },
      {
        "id": "sb-09-den-than-l",
        "sku": "AGT-LS09-DEN-L",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "L",
        "stock": 11
      },
      {
        "id": "sb-09-den-than-xl",
        "sku": "AGT-LS09-DEN-XL",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "XL",
        "stock": 13
      }
    ]
  },
  {
    "id": "sb-10",
    "slug": "ao-dai-tay-anh-7-liemkhiet",
    "name": "Áo dài tay BOAT OF ALL TIME",
    "category": "ao-so-mi",
    "categoryLabel": "Áo dài tay",
    "shortDescription": "Áo dài tay BOAT OF ALL TIME — thiết kế giải trí độc bản tại Aogiaitri.vn, hình in sắc nét bền màu trên nền vải cotton dày dặn.",
    "description": "Áo dài tay BOAT OF ALL TIME thuộc bộ sưu tập giải trí thể thao mới nhất tại Aogiaitri.vn. Hình in công nghệ cao sắc nét, không bong tróc sau nhiều lần giặt, phối hợp hoàn hảo với phom dáng streetwear hiện đại.",
    "material": "100% Cotton 2 chiều 240GSM thoáng mát, bo tay giữ phom",
    "fit": "Relaxed Long-Sleeve — Thoải mái, dễ phối layer",
    "careInstructions": [
      "Lộn trái áo trước khi giặt để bảo vệ hình in sắc nét",
      "Giặt máy chế độ nhẹ với nước lạnh dưới 30°C",
      "Không ủi trực tiếp lên bề mặt hình in và không dùng thuốc tẩy",
      "Phơi nơi thoáng mát, tránh ánh nắng gay gắt"
    ],
    "originalPrice": 409000,
    "salePrice": 359000,
    "badges": [
      "Mới",
      "Giảm giá"
    ],
    "soldCount": 334,
    "createdAt": "2026-12-15T09:00:00.000Z",
    "colors": [
      {
        "slug": "trang-nga",
        "name": "Trắng Ngà",
        "hex": "#F5F3EE",
        "images": [
          "/images/sachthethao/ao-dai-tay-boat-1000-trang-sau.jpg",
          "/images/sachthethao/ao-dai-tay-boat-1000-trang-truoc.jpg"
        ]
      },
      {
        "slug": "den-than",
        "name": "Đen Than",
        "hex": "#222326",
        "images": [
          "/images/sachthethao/ao-dai-tay-boat-1000-den-sau.jpg",
          "/images/sachthethao/ao-dai-tay-boat-of-all-time-den-truoc.jpg"
        ]
      }
    ],
    "variants": [
      {
        "id": "sb-10-trang-nga-s",
        "sku": "AGT-LS10-TRG-S",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "S",
        "stock": 15
      },
      {
        "id": "sb-10-trang-nga-m",
        "sku": "AGT-LS10-TRG-M",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "M",
        "stock": 17
      },
      {
        "id": "sb-10-trang-nga-l",
        "sku": "AGT-LS10-TRG-L",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "L",
        "stock": 9
      },
      {
        "id": "sb-10-trang-nga-xl",
        "sku": "AGT-LS10-TRG-XL",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "XL",
        "stock": 11
      },
      {
        "id": "sb-10-den-than-s",
        "sku": "AGT-LS10-DEN-S",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "S",
        "stock": 10
      },
      {
        "id": "sb-10-den-than-m",
        "sku": "AGT-LS10-DEN-M",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "M",
        "stock": 12
      },
      {
        "id": "sb-10-den-than-l",
        "sku": "AGT-LS10-DEN-L",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "L",
        "stock": 14
      },
      {
        "id": "sb-10-den-than-xl",
        "sku": "AGT-LS10-DEN-XL",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "XL",
        "stock": 16
      }
    ]
  },
  {
    "id": "sb-11",
    "slug": "ao-dai-tay-arrc-sakura",
    "name": "Áo dài tay ARRC Sakura",
    "category": "ao-so-mi",
    "categoryLabel": "Áo dài tay",
    "shortDescription": "Áo dài tay ARRC Sakura — thiết kế giải trí độc bản tại Aogiaitri.vn, hình in sắc nét bền màu trên nền vải cotton dày dặn.",
    "description": "Áo dài tay ARRC Sakura thuộc bộ sưu tập giải trí thể thao mới nhất tại Aogiaitri.vn. Hình in công nghệ cao sắc nét, không bong tróc sau nhiều lần giặt, phối hợp hoàn hảo với phom dáng streetwear hiện đại.",
    "material": "100% Cotton 2 chiều 240GSM thoáng mát, bo tay giữ phom",
    "fit": "Relaxed Long-Sleeve — Thoải mái, dễ phối layer",
    "careInstructions": [
      "Lộn trái áo trước khi giặt để bảo vệ hình in sắc nét",
      "Giặt máy chế độ nhẹ với nước lạnh dưới 30°C",
      "Không ủi trực tiếp lên bề mặt hình in và không dùng thuốc tẩy",
      "Phơi nơi thoáng mát, tránh ánh nắng gay gắt"
    ],
    "originalPrice": 359000,
    "badges": [
      "Mới"
    ],
    "soldCount": 320,
    "createdAt": "2026-12-14T09:00:00.000Z",
    "colors": [
      {
        "slug": "trang-nga",
        "name": "Trắng Ngà",
        "hex": "#F5F3EE",
        "images": [
          "/images/sachthethao/ao-dai-tay-arrc-sakura-trang-sau.jpg",
          "/images/sachthethao/ao-dai-tay-arrc-sakura-trang-truoc.jpg"
        ]
      },
      {
        "slug": "den-than",
        "name": "Đen Than",
        "hex": "#222326",
        "images": [
          "/images/sachthethao/ao-dai-tay-arrc-sakura-den-sau.jpg",
          "/images/sachthethao/ao-dai-tay-arrc-sakura-den-truoc.jpg"
        ]
      }
    ],
    "variants": [
      {
        "id": "sb-11-trang-nga-s",
        "sku": "AGT-LS11-TRG-S",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "S",
        "stock": 8
      },
      {
        "id": "sb-11-trang-nga-m",
        "sku": "AGT-LS11-TRG-M",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "M",
        "stock": 10
      },
      {
        "id": "sb-11-trang-nga-l",
        "sku": "AGT-LS11-TRG-L",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "L",
        "stock": 12
      },
      {
        "id": "sb-11-trang-nga-xl",
        "sku": "AGT-LS11-TRG-XL",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "XL",
        "stock": 14
      },
      {
        "id": "sb-11-den-than-s",
        "sku": "AGT-LS11-DEN-S",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "S",
        "stock": 13
      },
      {
        "id": "sb-11-den-than-m",
        "sku": "AGT-LS11-DEN-M",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "M",
        "stock": 15
      },
      {
        "id": "sb-11-den-than-l",
        "sku": "AGT-LS11-DEN-L",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "L",
        "stock": 17
      },
      {
        "id": "sb-11-den-than-xl",
        "sku": "AGT-LS11-DEN-XL",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "XL",
        "stock": 9
      }
    ]
  },
  {
    "id": "sb-12",
    "slug": "ao-dai-tay-messi-kimochi",
    "name": "Áo dài tay Messi Kimochi",
    "category": "ao-so-mi",
    "categoryLabel": "Áo dài tay",
    "shortDescription": "Áo dài tay Messi Kimochi — thiết kế giải trí độc bản tại Aogiaitri.vn, hình in sắc nét bền màu trên nền vải cotton dày dặn.",
    "description": "Áo dài tay Messi Kimochi thuộc bộ sưu tập giải trí thể thao mới nhất tại Aogiaitri.vn. Hình in công nghệ cao sắc nét, không bong tróc sau nhiều lần giặt, phối hợp hoàn hảo với phom dáng streetwear hiện đại.",
    "material": "100% Cotton 2 chiều 240GSM thoáng mát, bo tay giữ phom",
    "fit": "Relaxed Long-Sleeve — Thoải mái, dễ phối layer",
    "careInstructions": [
      "Lộn trái áo trước khi giặt để bảo vệ hình in sắc nét",
      "Giặt máy chế độ nhẹ với nước lạnh dưới 30°C",
      "Không ủi trực tiếp lên bề mặt hình in và không dùng thuốc tẩy",
      "Phơi nơi thoáng mát, tránh ánh nắng gay gắt"
    ],
    "originalPrice": 359000,
    "badges": [
      "Mới"
    ],
    "soldCount": 306,
    "createdAt": "2026-12-13T09:00:00.000Z",
    "colors": [
      {
        "slug": "trang-nga",
        "name": "Trắng Ngà",
        "hex": "#F5F3EE",
        "images": [
          "/images/sachthethao/ao-dai-tay-messi-kimochi-trang-sau.jpg",
          "/images/sachthethao/ao-dai-tay-messi-kimochi-trang-truoc.jpg"
        ]
      },
      {
        "slug": "den-than",
        "name": "Đen Than",
        "hex": "#222326",
        "images": [
          "/images/sachthethao/ao-dai-tay-messi-kimochi-den-sau.jpg",
          "/images/sachthethao/ao-dai-tay-messi-kimochi-den-truoc.jpg"
        ]
      }
    ],
    "variants": [
      {
        "id": "sb-12-trang-nga-s",
        "sku": "AGT-LS12-TRG-S",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "S",
        "stock": 11
      },
      {
        "id": "sb-12-trang-nga-m",
        "sku": "AGT-LS12-TRG-M",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "M",
        "stock": 13
      },
      {
        "id": "sb-12-trang-nga-l",
        "sku": "AGT-LS12-TRG-L",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "L",
        "stock": 2
      },
      {
        "id": "sb-12-trang-nga-xl",
        "sku": "AGT-LS12-TRG-XL",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "XL",
        "stock": 17
      },
      {
        "id": "sb-12-den-than-s",
        "sku": "AGT-LS12-DEN-S",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "S",
        "stock": 16
      },
      {
        "id": "sb-12-den-than-m",
        "sku": "AGT-LS12-DEN-M",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "M",
        "stock": 8
      },
      {
        "id": "sb-12-den-than-l",
        "sku": "AGT-LS12-DEN-L",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "L",
        "stock": 10
      },
      {
        "id": "sb-12-den-than-xl",
        "sku": "AGT-LS12-DEN-XL",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "XL",
        "stock": 12
      }
    ]
  },
  {
    "id": "sb-13",
    "slug": "ao-dai-tay-650-miami-pink",
    "name": "Áo dài tay 650 Miami Pink",
    "category": "ao-so-mi",
    "categoryLabel": "Áo dài tay",
    "shortDescription": "Áo dài tay 650 Miami Pink — thiết kế giải trí độc bản tại Aogiaitri.vn, hình in sắc nét bền màu trên nền vải cotton dày dặn.",
    "description": "Áo dài tay 650 Miami Pink thuộc bộ sưu tập giải trí thể thao mới nhất tại Aogiaitri.vn. Hình in công nghệ cao sắc nét, không bong tróc sau nhiều lần giặt, phối hợp hoàn hảo với phom dáng streetwear hiện đại.",
    "material": "100% Cotton 2 chiều 240GSM thoáng mát, bo tay giữ phom",
    "fit": "Relaxed Long-Sleeve — Thoải mái, dễ phối layer",
    "careInstructions": [
      "Lộn trái áo trước khi giặt để bảo vệ hình in sắc nét",
      "Giặt máy chế độ nhẹ với nước lạnh dưới 30°C",
      "Không ủi trực tiếp lên bề mặt hình in và không dùng thuốc tẩy",
      "Phơi nơi thoáng mát, tránh ánh nắng gay gắt"
    ],
    "originalPrice": 409000,
    "salePrice": 359000,
    "badges": [
      "Mới",
      "Giảm giá"
    ],
    "soldCount": 292,
    "createdAt": "2026-12-12T09:00:00.000Z",
    "colors": [
      {
        "slug": "trang-nga",
        "name": "Trắng Ngà",
        "hex": "#F5F3EE",
        "images": [
          "/images/sachthethao/ao-dai-tay-650-miami-pink-trang-sau.jpg",
          "/images/sachthethao/ao-dai-tay-650-miami-pink-trang-truoc.jpg"
        ]
      },
      {
        "slug": "den-than",
        "name": "Đen Than",
        "hex": "#222326",
        "images": [
          "/images/sachthethao/ao-dai-tay-650-miami-pink-den-sau.jpg",
          "/images/sachthethao/ao-dai-tay-650-miami-pink-den-truoc.jpg"
        ]
      }
    ],
    "variants": [
      {
        "id": "sb-13-trang-nga-s",
        "sku": "AGT-LS13-TRG-S",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "S",
        "stock": 14
      },
      {
        "id": "sb-13-trang-nga-m",
        "sku": "AGT-LS13-TRG-M",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "M",
        "stock": 16
      },
      {
        "id": "sb-13-trang-nga-l",
        "sku": "AGT-LS13-TRG-L",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "L",
        "stock": 8
      },
      {
        "id": "sb-13-trang-nga-xl",
        "sku": "AGT-LS13-TRG-XL",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "XL",
        "stock": 0
      },
      {
        "id": "sb-13-den-than-s",
        "sku": "AGT-LS13-DEN-S",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "S",
        "stock": 9
      },
      {
        "id": "sb-13-den-than-m",
        "sku": "AGT-LS13-DEN-M",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "M",
        "stock": 11
      },
      {
        "id": "sb-13-den-than-l",
        "sku": "AGT-LS13-DEN-L",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "L",
        "stock": 13
      },
      {
        "id": "sb-13-den-than-xl",
        "sku": "AGT-LS13-DEN-XL",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "XL",
        "stock": 15
      }
    ]
  },
  {
    "id": "sb-14",
    "slug": "ao-dai-tay-chick-n-coffee",
    "name": "Áo dài tay Chick n' Coffee",
    "category": "ao-so-mi",
    "categoryLabel": "Áo dài tay",
    "shortDescription": "Áo dài tay Chick n' Coffee — thiết kế giải trí độc bản tại Aogiaitri.vn, hình in sắc nét bền màu trên nền vải cotton dày dặn.",
    "description": "Áo dài tay Chick n' Coffee thuộc bộ sưu tập giải trí thể thao mới nhất tại Aogiaitri.vn. Hình in công nghệ cao sắc nét, không bong tróc sau nhiều lần giặt, phối hợp hoàn hảo với phom dáng streetwear hiện đại.",
    "material": "100% Cotton 2 chiều 240GSM thoáng mát, bo tay giữ phom",
    "fit": "Relaxed Long-Sleeve — Thoải mái, dễ phối layer",
    "careInstructions": [
      "Lộn trái áo trước khi giặt để bảo vệ hình in sắc nét",
      "Giặt máy chế độ nhẹ với nước lạnh dưới 30°C",
      "Không ủi trực tiếp lên bề mặt hình in và không dùng thuốc tẩy",
      "Phơi nơi thoáng mát, tránh ánh nắng gay gắt"
    ],
    "originalPrice": 359000,
    "badges": [
      "Mới"
    ],
    "soldCount": 278,
    "createdAt": "2026-12-11T09:00:00.000Z",
    "colors": [
      {
        "slug": "trang-nga",
        "name": "Trắng Ngà",
        "hex": "#F5F3EE",
        "images": [
          "/images/sachthethao/ao-dai-tay-chick-n-coffee-trang-sau.jpg",
          "/images/sachthethao/ao-dai-tay-chick-n-coffee-trang-truoc.jpg"
        ]
      },
      {
        "slug": "den-than",
        "name": "Đen Than",
        "hex": "#222326",
        "images": [
          "/images/sachthethao/ao-dai-tay-chick-n-coffee-den-sau.jpg",
          "/images/sachthethao/ao-dai-tay-chick-n-coffee-den-truoc.jpg"
        ]
      }
    ],
    "variants": [
      {
        "id": "sb-14-trang-nga-s",
        "sku": "AGT-LS14-TRG-S",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "S",
        "stock": 17
      },
      {
        "id": "sb-14-trang-nga-m",
        "sku": "AGT-LS14-TRG-M",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "M",
        "stock": 9
      },
      {
        "id": "sb-14-trang-nga-l",
        "sku": "AGT-LS14-TRG-L",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "L",
        "stock": 11
      },
      {
        "id": "sb-14-trang-nga-xl",
        "sku": "AGT-LS14-TRG-XL",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "XL",
        "stock": 13
      },
      {
        "id": "sb-14-den-than-s",
        "sku": "AGT-LS14-DEN-S",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "S",
        "stock": 12
      },
      {
        "id": "sb-14-den-than-m",
        "sku": "AGT-LS14-DEN-M",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "M",
        "stock": 14
      },
      {
        "id": "sb-14-den-than-l",
        "sku": "AGT-LS14-DEN-L",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "L",
        "stock": 16
      },
      {
        "id": "sb-14-den-than-xl",
        "sku": "AGT-LS14-DEN-XL",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "XL",
        "stock": 8
      }
    ]
  },
  {
    "id": "sb-15",
    "slug": "ao-t-shirt-tay-ngan-sugoi-ronaldo",
    "name": "Áo T-shirt tay ngắn Sugoi Cristiano",
    "category": "ao-thun-basic",
    "categoryLabel": "T-shirt tay ngắn",
    "shortDescription": "Áo T-shirt tay ngắn Sugoi Cristiano — thiết kế giải trí độc bản tại Aogiaitri.vn, hình in sắc nét bền màu trên nền vải cotton dày dặn.",
    "description": "Áo T-shirt tay ngắn Sugoi Cristiano thuộc bộ sưu tập giải trí thể thao mới nhất tại Aogiaitri.vn. Hình in công nghệ cao sắc nét, không bong tróc sau nhiều lần giặt, phối hợp hoàn hảo với phom dáng streetwear hiện đại.",
    "material": "100% Cotton 2 chiều 250GSM định lượng cao, in lụa sắc nét",
    "fit": "Oversize Boxy — Phom rộng streetwear trẻ trung",
    "careInstructions": [
      "Lộn trái áo trước khi giặt để bảo vệ hình in sắc nét",
      "Giặt máy chế độ nhẹ với nước lạnh dưới 30°C",
      "Không ủi trực tiếp lên bề mặt hình in và không dùng thuốc tẩy",
      "Phơi nơi thoáng mát, tránh ánh nắng gay gắt"
    ],
    "originalPrice": 349000,
    "badges": [],
    "soldCount": 264,
    "createdAt": "2026-12-10T09:00:00.000Z",
    "colors": [
      {
        "slug": "den-than",
        "name": "Đen Than",
        "hex": "#222326",
        "images": [
          "/images/sachthethao/ao-t-shirt-tay-ngan-sugoi-ronaldo-den-sau.jpg",
          "/images/sachthethao/ao-t-shirt-tay-ngan-sugoi-ronaldo-den-truoc.jpg"
        ]
      },
      {
        "slug": "trang-nga",
        "name": "Trắng Ngà",
        "hex": "#F5F3EE",
        "images": [
          "/images/sachthethao/ao-t-shirt-tay-ngan-sugoi-ronaldo-trang-sau.jpg",
          "/images/sachthethao/ao-t-shirt-tay-ngan-sugoi-ronaldo-trang-truoc.jpg"
        ]
      }
    ],
    "variants": [
      {
        "id": "sb-15-den-than-s",
        "sku": "AGT-TS15-DEN-S",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "S",
        "stock": 10
      },
      {
        "id": "sb-15-den-than-m",
        "sku": "AGT-TS15-DEN-M",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "M",
        "stock": 12
      },
      {
        "id": "sb-15-den-than-l",
        "sku": "AGT-TS15-DEN-L",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "L",
        "stock": 14
      },
      {
        "id": "sb-15-den-than-xl",
        "sku": "AGT-TS15-DEN-XL",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "XL",
        "stock": 16
      },
      {
        "id": "sb-15-trang-nga-s",
        "sku": "AGT-TS15-TRG-S",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "S",
        "stock": 15
      },
      {
        "id": "sb-15-trang-nga-m",
        "sku": "AGT-TS15-TRG-M",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "M",
        "stock": 17
      },
      {
        "id": "sb-15-trang-nga-l",
        "sku": "AGT-TS15-TRG-L",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "L",
        "stock": 9
      },
      {
        "id": "sb-15-trang-nga-xl",
        "sku": "AGT-TS15-TRG-XL",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "XL",
        "stock": 11
      }
    ]
  },
  {
    "id": "sb-16",
    "slug": "ao-t-shirt-tay-ngan-im-back",
    "name": "Áo T-shirt tay ngắn I'M BACK",
    "category": "ao-thun-basic",
    "categoryLabel": "T-shirt tay ngắn",
    "shortDescription": "Áo T-shirt tay ngắn I'M BACK — thiết kế giải trí độc bản tại Aogiaitri.vn, hình in sắc nét bền màu trên nền vải cotton dày dặn.",
    "description": "Áo T-shirt tay ngắn I'M BACK thuộc bộ sưu tập giải trí thể thao mới nhất tại Aogiaitri.vn. Hình in công nghệ cao sắc nét, không bong tróc sau nhiều lần giặt, phối hợp hoàn hảo với phom dáng streetwear hiện đại.",
    "material": "100% Cotton 2 chiều 250GSM định lượng cao, in lụa sắc nét",
    "fit": "Oversize Boxy — Phom rộng streetwear trẻ trung",
    "careInstructions": [
      "Lộn trái áo trước khi giặt để bảo vệ hình in sắc nét",
      "Giặt máy chế độ nhẹ với nước lạnh dưới 30°C",
      "Không ủi trực tiếp lên bề mặt hình in và không dùng thuốc tẩy",
      "Phơi nơi thoáng mát, tránh ánh nắng gay gắt"
    ],
    "originalPrice": 399000,
    "salePrice": 349000,
    "badges": [
      "Giảm giá"
    ],
    "soldCount": 250,
    "createdAt": "2026-12-09T09:00:00.000Z",
    "colors": [
      {
        "slug": "den-than",
        "name": "Đen Than",
        "hex": "#222326",
        "images": [
          "/images/sachthethao/ao-t-shirt-tay-ngan-im-back-den-sau.jpg",
          "/images/sachthethao/ao-t-shirt-tay-ngan-im-back-den-truoc.jpg"
        ]
      },
      {
        "slug": "trang-nga",
        "name": "Trắng Ngà",
        "hex": "#F5F3EE",
        "images": [
          "/images/sachthethao/ao-t-shirt-tay-ngan-im-back-trang-sau.jpg",
          "/images/sachthethao/ao-t-shirt-tay-ngan-im-back-trang-truoc.jpg"
        ]
      }
    ],
    "variants": [
      {
        "id": "sb-16-den-than-s",
        "sku": "AGT-TS16-DEN-S",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "S",
        "stock": 13
      },
      {
        "id": "sb-16-den-than-m",
        "sku": "AGT-TS16-DEN-M",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "M",
        "stock": 15
      },
      {
        "id": "sb-16-den-than-l",
        "sku": "AGT-TS16-DEN-L",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "L",
        "stock": 17
      },
      {
        "id": "sb-16-den-than-xl",
        "sku": "AGT-TS16-DEN-XL",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "XL",
        "stock": 9
      },
      {
        "id": "sb-16-trang-nga-s",
        "sku": "AGT-TS16-TRG-S",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "S",
        "stock": 8
      },
      {
        "id": "sb-16-trang-nga-m",
        "sku": "AGT-TS16-TRG-M",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "M",
        "stock": 10
      },
      {
        "id": "sb-16-trang-nga-l",
        "sku": "AGT-TS16-TRG-L",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "L",
        "stock": 12
      },
      {
        "id": "sb-16-trang-nga-xl",
        "sku": "AGT-TS16-TRG-XL",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "XL",
        "stock": 14
      }
    ]
  },
  {
    "id": "sb-17",
    "slug": "ao-t-shirt-tay-ngan-boat-of-all-time",
    "name": "Áo T-shirt tay ngắn BOAT OF ALL TIME",
    "category": "ao-thun-basic",
    "categoryLabel": "T-shirt tay ngắn",
    "shortDescription": "Áo T-shirt tay ngắn BOAT OF ALL TIME — thiết kế giải trí độc bản tại Aogiaitri.vn, hình in sắc nét bền màu trên nền vải cotton dày dặn.",
    "description": "Áo T-shirt tay ngắn BOAT OF ALL TIME thuộc bộ sưu tập giải trí thể thao mới nhất tại Aogiaitri.vn. Hình in công nghệ cao sắc nét, không bong tróc sau nhiều lần giặt, phối hợp hoàn hảo với phom dáng streetwear hiện đại.",
    "material": "100% Cotton 2 chiều 250GSM định lượng cao, in lụa sắc nét",
    "fit": "Oversize Boxy — Phom rộng streetwear trẻ trung",
    "careInstructions": [
      "Lộn trái áo trước khi giặt để bảo vệ hình in sắc nét",
      "Giặt máy chế độ nhẹ với nước lạnh dưới 30°C",
      "Không ủi trực tiếp lên bề mặt hình in và không dùng thuốc tẩy",
      "Phơi nơi thoáng mát, tránh ánh nắng gay gắt"
    ],
    "originalPrice": 349000,
    "badges": [],
    "soldCount": 236,
    "createdAt": "2026-12-08T09:00:00.000Z",
    "colors": [
      {
        "slug": "den-than",
        "name": "Đen Than",
        "hex": "#222326",
        "images": [
          "/images/sachthethao/ao-t-shirt-tay-ngan-boat-of-all-time-den-sau.jpg",
          "/images/sachthethao/ao-t-shirt-tay-ngan-boat-of-all-time-den-truoc.jpg"
        ]
      },
      {
        "slug": "trang-nga",
        "name": "Trắng Ngà",
        "hex": "#F5F3EE",
        "images": [
          "/images/sachthethao/ao-t-shirt-tay-ngan-boat-of-all-time-trang-sau.jpg",
          "/images/sachthethao/ao-t-shirt-tay-ngan-boat-of-all-time-trang-truoc.jpg"
        ]
      }
    ],
    "variants": [
      {
        "id": "sb-17-den-than-s",
        "sku": "AGT-TS17-DEN-S",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "S",
        "stock": 16
      },
      {
        "id": "sb-17-den-than-m",
        "sku": "AGT-TS17-DEN-M",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "M",
        "stock": 8
      },
      {
        "id": "sb-17-den-than-l",
        "sku": "AGT-TS17-DEN-L",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "L",
        "stock": 2
      },
      {
        "id": "sb-17-den-than-xl",
        "sku": "AGT-TS17-DEN-XL",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "XL",
        "stock": 0
      },
      {
        "id": "sb-17-trang-nga-s",
        "sku": "AGT-TS17-TRG-S",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "S",
        "stock": 11
      },
      {
        "id": "sb-17-trang-nga-m",
        "sku": "AGT-TS17-TRG-M",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "M",
        "stock": 13
      },
      {
        "id": "sb-17-trang-nga-l",
        "sku": "AGT-TS17-TRG-L",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "L",
        "stock": 15
      },
      {
        "id": "sb-17-trang-nga-xl",
        "sku": "AGT-TS17-TRG-XL",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "XL",
        "stock": 17
      }
    ]
  },
  {
    "id": "sb-18",
    "slug": "ao-t-shirt-tay-ngan-arrc-sakura",
    "name": "Áo T-shirt tay ngắn ARRC Sakura",
    "category": "ao-thun-basic",
    "categoryLabel": "T-shirt tay ngắn",
    "shortDescription": "Áo T-shirt tay ngắn ARRC Sakura — thiết kế giải trí độc bản tại Aogiaitri.vn, hình in sắc nét bền màu trên nền vải cotton dày dặn.",
    "description": "Áo T-shirt tay ngắn ARRC Sakura thuộc bộ sưu tập giải trí thể thao mới nhất tại Aogiaitri.vn. Hình in công nghệ cao sắc nét, không bong tróc sau nhiều lần giặt, phối hợp hoàn hảo với phom dáng streetwear hiện đại.",
    "material": "100% Cotton 2 chiều 250GSM định lượng cao, in lụa sắc nét",
    "fit": "Oversize Boxy — Phom rộng streetwear trẻ trung",
    "careInstructions": [
      "Lộn trái áo trước khi giặt để bảo vệ hình in sắc nét",
      "Giặt máy chế độ nhẹ với nước lạnh dưới 30°C",
      "Không ủi trực tiếp lên bề mặt hình in và không dùng thuốc tẩy",
      "Phơi nơi thoáng mát, tránh ánh nắng gay gắt"
    ],
    "originalPrice": 349000,
    "badges": [],
    "soldCount": 222,
    "createdAt": "2026-12-07T09:00:00.000Z",
    "colors": [
      {
        "slug": "den-than",
        "name": "Đen Than",
        "hex": "#222326",
        "images": [
          "/images/sachthethao/ao-t-shirt-tay-ngan-arrc-sakura-den-sau.jpg",
          "/images/sachthethao/ao-t-shirt-tay-ngan-arrc-sakura-den-truoc.jpg"
        ]
      },
      {
        "slug": "trang-nga",
        "name": "Trắng Ngà",
        "hex": "#F5F3EE",
        "images": [
          "/images/sachthethao/ao-t-shirt-tay-ngan-arrc-sakura-trang-sau.jpg",
          "/images/sachthethao/ao-t-shirt-tay-ngan-arrc-sakura-trang-truoc.jpg"
        ]
      }
    ],
    "variants": [
      {
        "id": "sb-18-den-than-s",
        "sku": "AGT-TS18-DEN-S",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "S",
        "stock": 9
      },
      {
        "id": "sb-18-den-than-m",
        "sku": "AGT-TS18-DEN-M",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "M",
        "stock": 11
      },
      {
        "id": "sb-18-den-than-l",
        "sku": "AGT-TS18-DEN-L",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "L",
        "stock": 13
      },
      {
        "id": "sb-18-den-than-xl",
        "sku": "AGT-TS18-DEN-XL",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "XL",
        "stock": 15
      },
      {
        "id": "sb-18-trang-nga-s",
        "sku": "AGT-TS18-TRG-S",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "S",
        "stock": 14
      },
      {
        "id": "sb-18-trang-nga-m",
        "sku": "AGT-TS18-TRG-M",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "M",
        "stock": 16
      },
      {
        "id": "sb-18-trang-nga-l",
        "sku": "AGT-TS18-TRG-L",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "L",
        "stock": 8
      },
      {
        "id": "sb-18-trang-nga-xl",
        "sku": "AGT-TS18-TRG-XL",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "XL",
        "stock": 10
      }
    ]
  },
  {
    "id": "sb-19",
    "slug": "ao-t-shirt-tay-ngan-messi-kimochi",
    "name": "Áo T-shirt tay ngắn Messi Kimochi",
    "category": "ao-thun-basic",
    "categoryLabel": "T-shirt tay ngắn",
    "shortDescription": "Áo T-shirt tay ngắn Messi Kimochi — thiết kế giải trí độc bản tại Aogiaitri.vn, hình in sắc nét bền màu trên nền vải cotton dày dặn.",
    "description": "Áo T-shirt tay ngắn Messi Kimochi thuộc bộ sưu tập giải trí thể thao mới nhất tại Aogiaitri.vn. Hình in công nghệ cao sắc nét, không bong tróc sau nhiều lần giặt, phối hợp hoàn hảo với phom dáng streetwear hiện đại.",
    "material": "100% Cotton 2 chiều 250GSM định lượng cao, in lụa sắc nét",
    "fit": "Oversize Boxy — Phom rộng streetwear trẻ trung",
    "careInstructions": [
      "Lộn trái áo trước khi giặt để bảo vệ hình in sắc nét",
      "Giặt máy chế độ nhẹ với nước lạnh dưới 30°C",
      "Không ủi trực tiếp lên bề mặt hình in và không dùng thuốc tẩy",
      "Phơi nơi thoáng mát, tránh ánh nắng gay gắt"
    ],
    "originalPrice": 399000,
    "salePrice": 349000,
    "badges": [
      "Giảm giá"
    ],
    "soldCount": 208,
    "createdAt": "2026-12-06T09:00:00.000Z",
    "colors": [
      {
        "slug": "den-than",
        "name": "Đen Than",
        "hex": "#222326",
        "images": [
          "/images/sachthethao/ao-t-shirt-tay-ngan-messi-kimochi-den-sau.jpg",
          "/images/sachthethao/ao-t-shirt-tay-ngan-messi-kimochi-den-truoc.jpg"
        ]
      },
      {
        "slug": "trang-nga",
        "name": "Trắng Ngà",
        "hex": "#F5F3EE",
        "images": [
          "/images/sachthethao/ao-t-shirt-tay-ngan-messi-kimochi-trang-sau.jpg",
          "/images/sachthethao/ao-t-shirt-tay-ngan-messi-kimochi-trang-truoc.jpg"
        ]
      }
    ],
    "variants": [
      {
        "id": "sb-19-den-than-s",
        "sku": "AGT-TS19-DEN-S",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "S",
        "stock": 12
      },
      {
        "id": "sb-19-den-than-m",
        "sku": "AGT-TS19-DEN-M",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "M",
        "stock": 14
      },
      {
        "id": "sb-19-den-than-l",
        "sku": "AGT-TS19-DEN-L",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "L",
        "stock": 16
      },
      {
        "id": "sb-19-den-than-xl",
        "sku": "AGT-TS19-DEN-XL",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "XL",
        "stock": 8
      },
      {
        "id": "sb-19-trang-nga-s",
        "sku": "AGT-TS19-TRG-S",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "S",
        "stock": 17
      },
      {
        "id": "sb-19-trang-nga-m",
        "sku": "AGT-TS19-TRG-M",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "M",
        "stock": 9
      },
      {
        "id": "sb-19-trang-nga-l",
        "sku": "AGT-TS19-TRG-L",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "L",
        "stock": 11
      },
      {
        "id": "sb-19-trang-nga-xl",
        "sku": "AGT-TS19-TRG-XL",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "XL",
        "stock": 13
      }
    ]
  },
  {
    "id": "sb-20",
    "slug": "ao-t-shirt-tay-ngan-650-miami-pink",
    "name": "Áo T-shirt tay ngắn 650 Miami Pink",
    "category": "ao-thun-basic",
    "categoryLabel": "T-shirt tay ngắn",
    "shortDescription": "Áo T-shirt tay ngắn 650 Miami Pink — thiết kế giải trí độc bản tại Aogiaitri.vn, hình in sắc nét bền màu trên nền vải cotton dày dặn.",
    "description": "Áo T-shirt tay ngắn 650 Miami Pink thuộc bộ sưu tập giải trí thể thao mới nhất tại Aogiaitri.vn. Hình in công nghệ cao sắc nét, không bong tróc sau nhiều lần giặt, phối hợp hoàn hảo với phom dáng streetwear hiện đại.",
    "material": "100% Cotton 2 chiều 250GSM định lượng cao, in lụa sắc nét",
    "fit": "Oversize Boxy — Phom rộng streetwear trẻ trung",
    "careInstructions": [
      "Lộn trái áo trước khi giặt để bảo vệ hình in sắc nét",
      "Giặt máy chế độ nhẹ với nước lạnh dưới 30°C",
      "Không ủi trực tiếp lên bề mặt hình in và không dùng thuốc tẩy",
      "Phơi nơi thoáng mát, tránh ánh nắng gay gắt"
    ],
    "originalPrice": 349000,
    "badges": [],
    "soldCount": 194,
    "createdAt": "2026-12-05T09:00:00.000Z",
    "colors": [
      {
        "slug": "den-than",
        "name": "Đen Than",
        "hex": "#222326",
        "images": [
          "/images/sachthethao/ao-t-shirt-tay-ngan-650-miami-pink-den-sau.jpg",
          "/images/sachthethao/ao-t-shirt-tay-ngan-650-miami-pink-den-truoc.jpg"
        ]
      },
      {
        "slug": "trang-nga",
        "name": "Trắng Ngà",
        "hex": "#F5F3EE",
        "images": [
          "/images/sachthethao/ao-t-shirt-tay-ngan-650-miami-pink-trang-sau.jpg",
          "/images/sachthethao/ao-t-shirt-tay-ngan-650-miami-pink-trang-truoc.jpg"
        ]
      }
    ],
    "variants": [
      {
        "id": "sb-20-den-than-s",
        "sku": "AGT-TS20-DEN-S",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "S",
        "stock": 15
      },
      {
        "id": "sb-20-den-than-m",
        "sku": "AGT-TS20-DEN-M",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "M",
        "stock": 17
      },
      {
        "id": "sb-20-den-than-l",
        "sku": "AGT-TS20-DEN-L",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "L",
        "stock": 9
      },
      {
        "id": "sb-20-den-than-xl",
        "sku": "AGT-TS20-DEN-XL",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "XL",
        "stock": 11
      },
      {
        "id": "sb-20-trang-nga-s",
        "sku": "AGT-TS20-TRG-S",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "S",
        "stock": 10
      },
      {
        "id": "sb-20-trang-nga-m",
        "sku": "AGT-TS20-TRG-M",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "M",
        "stock": 12
      },
      {
        "id": "sb-20-trang-nga-l",
        "sku": "AGT-TS20-TRG-L",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "L",
        "stock": 14
      },
      {
        "id": "sb-20-trang-nga-xl",
        "sku": "AGT-TS20-TRG-XL",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "XL",
        "stock": 16
      }
    ]
  },
  {
    "id": "sb-21",
    "slug": "ao-t-shirt-tay-ngan-chick-n-coffee",
    "name": "Áo T-shirt tay ngắn Chick n' Coffee",
    "category": "ao-thun-basic",
    "categoryLabel": "T-shirt tay ngắn",
    "shortDescription": "Áo T-shirt tay ngắn Chick n' Coffee — thiết kế giải trí độc bản tại Aogiaitri.vn, hình in sắc nét bền màu trên nền vải cotton dày dặn.",
    "description": "Áo T-shirt tay ngắn Chick n' Coffee thuộc bộ sưu tập giải trí thể thao mới nhất tại Aogiaitri.vn. Hình in công nghệ cao sắc nét, không bong tróc sau nhiều lần giặt, phối hợp hoàn hảo với phom dáng streetwear hiện đại.",
    "material": "100% Cotton 2 chiều 250GSM định lượng cao, in lụa sắc nét",
    "fit": "Oversize Boxy — Phom rộng streetwear trẻ trung",
    "careInstructions": [
      "Lộn trái áo trước khi giặt để bảo vệ hình in sắc nét",
      "Giặt máy chế độ nhẹ với nước lạnh dưới 30°C",
      "Không ủi trực tiếp lên bề mặt hình in và không dùng thuốc tẩy",
      "Phơi nơi thoáng mát, tránh ánh nắng gay gắt"
    ],
    "originalPrice": 349000,
    "badges": [],
    "soldCount": 180,
    "createdAt": "2026-12-24T09:00:00.000Z",
    "colors": [
      {
        "slug": "den-than",
        "name": "Đen Than",
        "hex": "#222326",
        "images": [
          "/images/sachthethao/ao-t-shirt-tay-ngan-chick-n-coffee-den-sau.jpg",
          "/images/sachthethao/ao-t-shirt-tay-ngan-chick-n-coffee-den-truoc.jpg"
        ]
      },
      {
        "slug": "trang-nga",
        "name": "Trắng Ngà",
        "hex": "#F5F3EE",
        "images": [
          "/images/sachthethao/ao-t-shirt-tay-ngan-chick-n-coffee-trang-sau.jpg",
          "/images/sachthethao/ao-t-shirt-tay-ngan-chick-n-coffee-trang-truoc.jpg"
        ]
      }
    ],
    "variants": [
      {
        "id": "sb-21-den-than-s",
        "sku": "AGT-TS21-DEN-S",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "S",
        "stock": 8
      },
      {
        "id": "sb-21-den-than-m",
        "sku": "AGT-TS21-DEN-M",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "M",
        "stock": 10
      },
      {
        "id": "sb-21-den-than-l",
        "sku": "AGT-TS21-DEN-L",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "L",
        "stock": 12
      },
      {
        "id": "sb-21-den-than-xl",
        "sku": "AGT-TS21-DEN-XL",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "XL",
        "stock": 0
      },
      {
        "id": "sb-21-trang-nga-s",
        "sku": "AGT-TS21-TRG-S",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "S",
        "stock": 13
      },
      {
        "id": "sb-21-trang-nga-m",
        "sku": "AGT-TS21-TRG-M",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "M",
        "stock": 15
      },
      {
        "id": "sb-21-trang-nga-l",
        "sku": "AGT-TS21-TRG-L",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "L",
        "stock": 17
      },
      {
        "id": "sb-21-trang-nga-xl",
        "sku": "AGT-TS21-TRG-XL",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "XL",
        "stock": 9
      }
    ]
  },
  {
    "id": "sb-22",
    "slug": "ao-thun-t-shirt-650-last-dance",
    "name": "Áo thun T-shirt 650 Last Dance",
    "category": "ao-polo",
    "categoryLabel": "Áo thun Classic",
    "shortDescription": "Áo thun T-shirt 650 Last Dance — thiết kế giải trí độc bản tại Aogiaitri.vn, hình in sắc nét bền màu trên nền vải cotton dày dặn.",
    "description": "Áo thun T-shirt 650 Last Dance thuộc bộ sưu tập giải trí thể thao mới nhất tại Aogiaitri.vn. Hình in công nghệ cao sắc nét, không bong tróc sau nhiều lần giặt, phối hợp hoàn hảo với phom dáng streetwear hiện đại.",
    "material": "100% Cotton 2 chiều 240GSM xử lý chống co rút",
    "fit": "Regular Oversize — Dễ mặc hằng ngày",
    "careInstructions": [
      "Lộn trái áo trước khi giặt để bảo vệ hình in sắc nét",
      "Giặt máy chế độ nhẹ với nước lạnh dưới 30°C",
      "Không ủi trực tiếp lên bề mặt hình in và không dùng thuốc tẩy",
      "Phơi nơi thoáng mát, tránh ánh nắng gay gắt"
    ],
    "originalPrice": 379000,
    "salePrice": 329000,
    "badges": [
      "Giảm giá"
    ],
    "soldCount": 166,
    "createdAt": "2026-12-23T09:00:00.000Z",
    "colors": [
      {
        "slug": "den-than",
        "name": "Đen Than",
        "hex": "#222326",
        "images": [
          "/images/sachthethao/650-argen-1.jpg",
          "/images/sachthethao/650-argen-2.jpg"
        ]
      },
      {
        "slug": "trang-nga",
        "name": "Trắng Ngà",
        "hex": "#F5F3EE",
        "images": [
          "/images/sachthethao/650-argen-5.jpg",
          "/images/sachthethao/650-argen-6.jpg"
        ]
      }
    ],
    "variants": [
      {
        "id": "sb-22-den-than-s",
        "sku": "AGT-CL22-DEN-S",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "S",
        "stock": 11
      },
      {
        "id": "sb-22-den-than-m",
        "sku": "AGT-CL22-DEN-M",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "M",
        "stock": 13
      },
      {
        "id": "sb-22-den-than-l",
        "sku": "AGT-CL22-DEN-L",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "L",
        "stock": 2
      },
      {
        "id": "sb-22-den-than-xl",
        "sku": "AGT-CL22-DEN-XL",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "XL",
        "stock": 17
      },
      {
        "id": "sb-22-trang-nga-s",
        "sku": "AGT-CL22-TRG-S",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "S",
        "stock": 16
      },
      {
        "id": "sb-22-trang-nga-m",
        "sku": "AGT-CL22-TRG-M",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "M",
        "stock": 8
      },
      {
        "id": "sb-22-trang-nga-l",
        "sku": "AGT-CL22-TRG-L",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "L",
        "stock": 10
      },
      {
        "id": "sb-22-trang-nga-xl",
        "sku": "AGT-CL22-TRG-XL",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "XL",
        "stock": 12
      }
    ]
  },
  {
    "id": "sb-23",
    "slug": "ao-thun-t-shirt-ctd-viking",
    "name": "Áo thun T-shirt CTD Viking",
    "category": "ao-polo",
    "categoryLabel": "Áo thun Classic",
    "shortDescription": "Áo thun T-shirt CTD Viking — thiết kế giải trí độc bản tại Aogiaitri.vn, hình in sắc nét bền màu trên nền vải cotton dày dặn.",
    "description": "Áo thun T-shirt CTD Viking thuộc bộ sưu tập giải trí thể thao mới nhất tại Aogiaitri.vn. Hình in công nghệ cao sắc nét, không bong tróc sau nhiều lần giặt, phối hợp hoàn hảo với phom dáng streetwear hiện đại.",
    "material": "100% Cotton 2 chiều 240GSM xử lý chống co rút",
    "fit": "Regular Oversize — Dễ mặc hằng ngày",
    "careInstructions": [
      "Lộn trái áo trước khi giặt để bảo vệ hình in sắc nét",
      "Giặt máy chế độ nhẹ với nước lạnh dưới 30°C",
      "Không ủi trực tiếp lên bề mặt hình in và không dùng thuốc tẩy",
      "Phơi nơi thoáng mát, tránh ánh nắng gay gắt"
    ],
    "originalPrice": 329000,
    "badges": [],
    "soldCount": 152,
    "createdAt": "2026-12-22T09:00:00.000Z",
    "colors": [
      {
        "slug": "den-than",
        "name": "Đen Than",
        "hex": "#222326",
        "images": [
          "/images/sachthethao/viking-1.jpg",
          "/images/sachthethao/viking-2.jpg"
        ]
      },
      {
        "slug": "trang-nga",
        "name": "Trắng Ngà",
        "hex": "#F5F3EE",
        "images": [
          "/images/sachthethao/viking-3.jpg",
          "/images/sachthethao/viking-4.jpg"
        ]
      }
    ],
    "variants": [
      {
        "id": "sb-23-den-than-s",
        "sku": "AGT-CL23-DEN-S",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "S",
        "stock": 14
      },
      {
        "id": "sb-23-den-than-m",
        "sku": "AGT-CL23-DEN-M",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "M",
        "stock": 16
      },
      {
        "id": "sb-23-den-than-l",
        "sku": "AGT-CL23-DEN-L",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "L",
        "stock": 8
      },
      {
        "id": "sb-23-den-than-xl",
        "sku": "AGT-CL23-DEN-XL",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "XL",
        "stock": 10
      },
      {
        "id": "sb-23-trang-nga-s",
        "sku": "AGT-CL23-TRG-S",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "S",
        "stock": 9
      },
      {
        "id": "sb-23-trang-nga-m",
        "sku": "AGT-CL23-TRG-M",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "M",
        "stock": 11
      },
      {
        "id": "sb-23-trang-nga-l",
        "sku": "AGT-CL23-TRG-L",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "L",
        "stock": 13
      },
      {
        "id": "sb-23-trang-nga-xl",
        "sku": "AGT-CL23-TRG-XL",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "XL",
        "stock": 15
      }
    ]
  },
  {
    "id": "sb-24",
    "slug": "ao-thun-t-shirt-chuataydau",
    "name": "Áo thun T-Shirt CHUATAYDAU",
    "category": "ao-polo",
    "categoryLabel": "Áo thun Classic",
    "shortDescription": "Áo thun T-Shirt CHUATAYDAU — thiết kế giải trí độc bản tại Aogiaitri.vn, hình in sắc nét bền màu trên nền vải cotton dày dặn.",
    "description": "Áo thun T-Shirt CHUATAYDAU thuộc bộ sưu tập giải trí thể thao mới nhất tại Aogiaitri.vn. Hình in công nghệ cao sắc nét, không bong tróc sau nhiều lần giặt, phối hợp hoàn hảo với phom dáng streetwear hiện đại.",
    "material": "100% Cotton 2 chiều 240GSM xử lý chống co rút",
    "fit": "Regular Oversize — Dễ mặc hằng ngày",
    "careInstructions": [
      "Lộn trái áo trước khi giặt để bảo vệ hình in sắc nét",
      "Giặt máy chế độ nhẹ với nước lạnh dưới 30°C",
      "Không ủi trực tiếp lên bề mặt hình in và không dùng thuốc tẩy",
      "Phơi nơi thoáng mát, tránh ánh nắng gay gắt"
    ],
    "originalPrice": 329000,
    "badges": [],
    "soldCount": 138,
    "createdAt": "2026-12-21T09:00:00.000Z",
    "colors": [
      {
        "slug": "den-than",
        "name": "Đen Than",
        "hex": "#222326",
        "images": [
          "/images/sachthethao/chuataydau-1.jpg",
          "/images/sachthethao/chuataydau-6.jpg"
        ]
      },
      {
        "slug": "trang-nga",
        "name": "Trắng Ngà",
        "hex": "#F5F3EE",
        "images": [
          "/images/sachthethao/chuataydau-2.jpg",
          "/images/sachthethao/chuataydau-3.jpg"
        ]
      }
    ],
    "variants": [
      {
        "id": "sb-24-den-than-s",
        "sku": "AGT-CL24-DEN-S",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "S",
        "stock": 17
      },
      {
        "id": "sb-24-den-than-m",
        "sku": "AGT-CL24-DEN-M",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "M",
        "stock": 9
      },
      {
        "id": "sb-24-den-than-l",
        "sku": "AGT-CL24-DEN-L",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "L",
        "stock": 11
      },
      {
        "id": "sb-24-den-than-xl",
        "sku": "AGT-CL24-DEN-XL",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "XL",
        "stock": 13
      },
      {
        "id": "sb-24-trang-nga-s",
        "sku": "AGT-CL24-TRG-S",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "S",
        "stock": 12
      },
      {
        "id": "sb-24-trang-nga-m",
        "sku": "AGT-CL24-TRG-M",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "M",
        "stock": 14
      },
      {
        "id": "sb-24-trang-nga-l",
        "sku": "AGT-CL24-TRG-L",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "L",
        "stock": 16
      },
      {
        "id": "sb-24-trang-nga-xl",
        "sku": "AGT-CL24-TRG-XL",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "XL",
        "stock": 8
      }
    ]
  },
  {
    "id": "sb-25",
    "slug": "ao-thun-t-shirt-doc-tai-le-dictateur",
    "name": "Áo thun T-shirt Độc Tài – le Dictateur",
    "category": "ao-polo",
    "categoryLabel": "Áo thun Classic",
    "shortDescription": "Áo thun T-shirt Độc Tài – le Dictateur — thiết kế giải trí độc bản tại Aogiaitri.vn, hình in sắc nét bền màu trên nền vải cotton dày dặn.",
    "description": "Áo thun T-shirt Độc Tài – le Dictateur thuộc bộ sưu tập giải trí thể thao mới nhất tại Aogiaitri.vn. Hình in công nghệ cao sắc nét, không bong tróc sau nhiều lần giặt, phối hợp hoàn hảo với phom dáng streetwear hiện đại.",
    "material": "100% Cotton 2 chiều 240GSM xử lý chống co rút",
    "fit": "Regular Oversize — Dễ mặc hằng ngày",
    "careInstructions": [
      "Lộn trái áo trước khi giặt để bảo vệ hình in sắc nét",
      "Giặt máy chế độ nhẹ với nước lạnh dưới 30°C",
      "Không ủi trực tiếp lên bề mặt hình in và không dùng thuốc tẩy",
      "Phơi nơi thoáng mát, tránh ánh nắng gay gắt"
    ],
    "originalPrice": 379000,
    "salePrice": 329000,
    "badges": [
      "Giảm giá"
    ],
    "soldCount": 124,
    "createdAt": "2026-12-20T09:00:00.000Z",
    "colors": [
      {
        "slug": "den-than",
        "name": "Đen Than",
        "hex": "#222326",
        "images": [
          "/images/sachthethao/dictator-0000.jpg",
          "/images/sachthethao/dictator-2.jpg"
        ]
      },
      {
        "slug": "trang-nga",
        "name": "Trắng Ngà",
        "hex": "#F5F3EE",
        "images": [
          "/images/sachthethao/01.jpg",
          "/images/sachthethao/02.jpg"
        ]
      }
    ],
    "variants": [
      {
        "id": "sb-25-den-than-s",
        "sku": "AGT-CL25-DEN-S",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "S",
        "stock": 10
      },
      {
        "id": "sb-25-den-than-m",
        "sku": "AGT-CL25-DEN-M",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "M",
        "stock": 12
      },
      {
        "id": "sb-25-den-than-l",
        "sku": "AGT-CL25-DEN-L",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "L",
        "stock": 14
      },
      {
        "id": "sb-25-den-than-xl",
        "sku": "AGT-CL25-DEN-XL",
        "colorSlug": "den-than",
        "colorName": "Đen Than",
        "colorHex": "#222326",
        "size": "XL",
        "stock": 0
      },
      {
        "id": "sb-25-trang-nga-s",
        "sku": "AGT-CL25-TRG-S",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "S",
        "stock": 15
      },
      {
        "id": "sb-25-trang-nga-m",
        "sku": "AGT-CL25-TRG-M",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "M",
        "stock": 17
      },
      {
        "id": "sb-25-trang-nga-l",
        "sku": "AGT-CL25-TRG-L",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "L",
        "stock": 9
      },
      {
        "id": "sb-25-trang-nga-xl",
        "sku": "AGT-CL25-TRG-XL",
        "colorSlug": "trang-nga",
        "colorName": "Trắng Ngà",
        "colorHex": "#F5F3EE",
        "size": "XL",
        "stock": 11
      }
    ]
  }
];
