// Read-only snapshot of real storefront categories and products from srishindhujadesignstudio.com
// To be migrated to PostgreSQL/Prisma in Phase 4.

export interface StoreCategory {
  id: string;
  name: string;
  slug: string;
  displayOrder: number;
}

export interface StoreProductColor {
  name: string;
  hex: string;
  image?: string;
  extraCost: number;
}

export interface StoreProductSize {
  name: string;
  extraCost: number;
}

export interface StoreStockEntry {
  color: string;
  size: string;
  quantity: number;
}

export interface StoreProduct {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  basePrice: number;
  discount: number;
  discountType: 'percent' | 'fixed';
  images: string[];
  colors: StoreProductColor[];
  sizes: StoreProductSize[];
  stockMap: StoreStockEntry[];
  recentPurchaseCount: number;
  badge: string | null;
  createdAt: number;
}

export const STORE_CATEGORIES: StoreCategory[] = [
  {
    "id": "jh74v8x4zhfwz9a89nyvxmnb518hyajg",
    "name": "Boys Wear",
    "slug": "boys-wear",
    "displayOrder": 1
  },
  {
    "id": "jh74tt3p9mcwx9yffaga21y48n8hzwk7",
    "name": "Girls Wear",
    "slug": "girls-wear",
    "displayOrder": 2
  },
  {
    "id": "jh71x6zs09vr0482e33m43tgkd8hz0xd",
    "name": "Siblings Combo-Gift Set",
    "slug": "siblings-combo-gift-set",
    "displayOrder": 3
  },
  {
    "id": "jh7fr96kv28gwak9fa9qzp4fz58hyewy",
    "name": "Muslin Essentials",
    "slug": "muslin-essentials",
    "displayOrder": 4
  },
  {
    "id": "jh741snea57kk9nf60a6abrs318kryjt",
    "name": "Fabrics",
    "slug": "fabrics",
    "displayOrder": 5
  }
];

export const STORE_PRODUCTS: StoreProduct[] = [
  {
    "id": "m172sh1tn8qds70mmnbzrprf2s8hys2q",
    "name": "Monochrome Geometric Co-ord Set",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 1199,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176301/srishindhuja/production/c974c5c39f2de76c59a58583281e16909f856eb35614fed0ffb98265b1bd9adb.png"
    ],
    "colors": [
      {
        "name": "Black & White",
        "hex": "#000000",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176301/srishindhuja/production/c974c5c39f2de76c59a58583281e16909f856eb35614fed0ffb98265b1bd9adb.png",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Black & White",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Black & White",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Black & White",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Black & White",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Black & White",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Black & White",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Black & White",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Black & White",
        "size": "6-7yr",
        "quantity": 5
      },
      {
        "color": "Black & White",
        "size": "4-5yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794327871780
  },
  {
    "id": "m171f7zycrtmakvpyxnn58f8hx8hz0xm",
    "name": "Ivory Botanical Mandarin-Collar Shirt",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 799,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176303/srishindhuja/production/3b1200687121adeebfb7a3a2860f63d351bc3b158f37ec3e4fad313e207f73d8.png"
    ],
    "colors": [
      {
        "name": "Ivory & Rust",
        "hex": "#EDE4D2",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176303/srishindhuja/production/3b1200687121adeebfb7a3a2860f63d351bc3b158f37ec3e4fad313e207f73d8.png",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Ivory & Rust",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Ivory & Rust",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Ivory & Rust",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Ivory & Rust",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Rust",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Rust",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Rust",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Rust",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Rust",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329271888
  },
  {
    "id": "m17c6v4zf2jht2r4t69yhqp3ws8hyj0v",
    "name": "Pink Blossom Flutter-Sleeve Shorts Set",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1099,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176304/srishindhuja/production/6e29c38229792703a56c103f5242da09deaef2c6ba54421097b476f836a89e3b.png"
    ],
    "colors": [
      {
        "name": "Blossom Pink",
        "hex": "#DA6699",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176304/srishindhuja/production/6e29c38229792703a56c103f5242da09deaef2c6ba54421097b476f836a89e3b.png",
        "extraCost": 0
      },
      {
        "name": "Ivory Floral",
        "hex": "#EFE4D8",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176307/srishindhuja/production/250f3fda403d995da061b930a1a5f1c39fc87bef01554c7dfea0270070dad2f2.jpg",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Blossom Pink",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Ivory Floral",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Blossom Pink",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Ivory Floral",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Blossom Pink",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Ivory Floral",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Ivory Floral",
        "size": "6-7yr",
        "quantity": 5
      },
      {
        "color": "Blossom Pink",
        "size": "6-7yr",
        "quantity": 5
      },
      {
        "color": "Ivory Floral",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Blossom Pink",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Ivory Floral",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Blossom Pink",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Ivory Floral",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Blossom Pink",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Ivory Floral",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Blossom Pink",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Ivory Floral",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Blossom Pink",
        "size": "1-2yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329283763
  },
  {
    "id": "m17c10kz4bmfgdjj47pbkq6evh8hzxf9",
    "name": "Blossom Peter Pan Collar Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1199,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176308/srishindhuja/production/1a15d906b6cd4183f548d1b3e34a459e63de95ebe2b8347f615561c65e63f534.png"
    ],
    "colors": [
      {
        "name": "Ivory & Pink",
        "hex": "#EAA2C0",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176308/srishindhuja/production/1a15d906b6cd4183f548d1b3e34a459e63de95ebe2b8347f615561c65e63f534.png",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Ivory & Pink",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Ivory & Pink",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Ivory & Pink",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Ivory & Pink",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Pink",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Pink",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Pink",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Pink",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Pink",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329293432
  },
  {
    "id": "m178grm8j7jnv4h0yr8jxzxbzh8hyc4z",
    "name": "Petal Collar Gingham Dress",
    "category": "Girls Wear",
    "subcategory": "Gingham Cotton",
    "basePrice": 999,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176310/srishindhuja/production/65523f4b79cad732a0d256dd4f86b1b53696c0cb4e5266eb435a807d6ff0204b.jpg"
    ],
    "colors": [
      {
        "name": "Coral & Blush",
        "hex": "#D97679",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176310/srishindhuja/production/65523f4b79cad732a0d256dd4f86b1b53696c0cb4e5266eb435a807d6ff0204b.jpg",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Coral & Blush",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Coral & Blush",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Coral & Blush",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Coral & Blush",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Coral & Blush",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Coral & Blush",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Coral & Blush",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Coral & Blush",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Coral & Blush",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329303274
  },
  {
    "id": "m179jfttt5j4n0j12bpgkp8ee18hyc9t",
    "name": "Rose Garden Embroidered Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton & Hakoba",
    "basePrice": 1299,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176312/srishindhuja/production/1b109d43f26d94d4b6ad422b83582c18f65beac2ee670221492f8c3a31e9de6d.png"
    ],
    "colors": [
      {
        "name": "Rose Pink",
        "hex": "#D17BA5",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176312/srishindhuja/production/1b109d43f26d94d4b6ad422b83582c18f65beac2ee670221492f8c3a31e9de6d.png",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Rose Pink",
        "size": "6-7yr",
        "quantity": 5
      },
      {
        "color": "Rose Pink",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Rose Pink",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Rose Pink",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Rose Pink",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Rose Pink",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Rose Pink",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Rose Pink",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Rose Pink",
        "size": "6-12m",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329313805
  },
  {
    "id": "m174emgd0rgdswzz3mdme7qf218hz55b",
    "name": "Woodland Leaf Eyelet Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton & Hakoba",
    "basePrice": 1299,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176315/srishindhuja/production/21a85e98721c73fec70ac36a756e7af94ca3d4551a62d01b20164712d5a71590.png"
    ],
    "colors": [
      {
        "name": "Rust & Ivory",
        "hex": "#B85D3A",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176315/srishindhuja/production/21a85e98721c73fec70ac36a756e7af94ca3d4551a62d01b20164712d5a71590.png",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Rust & Ivory",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Rust & Ivory",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Rust & Ivory",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Rust & Ivory",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Rust & Ivory",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Rust & Ivory",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Rust & Ivory",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Rust & Ivory",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Rust & Ivory",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329322459
  },
  {
    "id": "m17cfb8qknts4xg2y0636a26258hzcw6",
    "name": "Kalamkari Border Lehenga Set",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1899,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176319/srishindhuja/production/73a5a85f82acdcd1dc49827dfbb5e7dd2043b6738b18a84f6b6028725fe4b810.png"
    ],
    "colors": [
      {
        "name": "Rust & Indigo",
        "hex": "#B54C25",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176319/srishindhuja/production/73a5a85f82acdcd1dc49827dfbb5e7dd2043b6738b18a84f6b6028725fe4b810.png",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Rust & Indigo",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Rust & Indigo",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Rust & Indigo",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Rust & Indigo",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Rust & Indigo",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Rust & Indigo",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Rust & Indigo",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Rust & Indigo",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Rust & Indigo",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329331505
  },
  {
    "id": "m1743zw7dq57gagy7c95ak4qkn8hyfkg",
    "name": "Violet Floral Border Lehenga Set",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1999,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176322/srishindhuja/production/4a0e7a5026c9186e469c6b4cce9e514ebfe3357bbabe03197fe9790a86935cf5.png"
    ],
    "colors": [
      {
        "name": "Royal Violet",
        "hex": "#53238A",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176322/srishindhuja/production/4a0e7a5026c9186e469c6b4cce9e514ebfe3357bbabe03197fe9790a86935cf5.png",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Royal Violet",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Royal Violet",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Royal Violet",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Royal Violet",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Royal Violet",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Royal Violet",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Royal Violet",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Royal Violet",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Royal Violet",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329340635
  },
  {
    "id": "m178m2a7c93kmbn90q9mw82xkd8hyc37",
    "name": "Royal Blue Colour-Block Festive Skirt Set",
    "category": "Girls Wear",
    "subcategory": "Silk Blend",
    "basePrice": 2199,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176326/srishindhuja/production/330ebf5625353da2d24945718853dab0dda4c39ec1baf77a099e28fecc1ac13b.png"
    ],
    "colors": [
      {
        "name": "Royal Blue & Jewel Tones",
        "hex": "#2347A7",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176326/srishindhuja/production/330ebf5625353da2d24945718853dab0dda4c39ec1baf77a099e28fecc1ac13b.png",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Royal Blue & Jewel Tones",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Royal Blue & Jewel Tones",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Royal Blue & Jewel Tones",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Royal Blue & Jewel Tones",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Royal Blue & Jewel Tones",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Royal Blue & Jewel Tones",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Royal Blue & Jewel Tones",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Royal Blue & Jewel Tones",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Royal Blue & Jewel Tones",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329351350
  },
  {
    "id": "m172bjvzqre1g9etpjh6nh8xen8hznd6",
    "name": "Pink Gingham Pocket Dress",
    "category": "Girls Wear",
    "subcategory": "Gingham Cotton",
    "basePrice": 999,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176328/srishindhuja/production/2f4413789c7c31e829843315934fe6a1379c25c55e466a1ecaa7a4b929aa0c8f.jpg"
    ],
    "colors": [
      {
        "name": "Pink Gingham",
        "hex": "#D68FAC",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176328/srishindhuja/production/2f4413789c7c31e829843315934fe6a1379c25c55e466a1ecaa7a4b929aa0c8f.jpg",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Pink Gingham",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Pink Gingham",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Pink Gingham",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Pink Gingham",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Pink Gingham",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Pink Gingham",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Pink Gingham",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Pink Gingham",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Pink Gingham",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329359573
  },
  {
    "id": "m1727q03nx608egpypewd62twn8hzqnw",
    "name": "Teal Bow Muslin Skirt Set",
    "category": "Muslin Essentials",
    "subcategory": "Cotton Muslin",
    "basePrice": 1199,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176329/srishindhuja/production/1f97cc5f1ce3fab50af0a378dde746aa14cd4f3c797be7ec11d891fc518eed67.jpg"
    ],
    "colors": [
      {
        "name": "Deep Teal",
        "hex": "#164E50",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176329/srishindhuja/production/1f97cc5f1ce3fab50af0a378dde746aa14cd4f3c797be7ec11d891fc518eed67.jpg",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Deep Teal",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Deep Teal",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Deep Teal",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Deep Teal",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Deep Teal",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Deep Teal",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Deep Teal",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Deep Teal",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Deep Teal",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329369371
  },
  {
    "id": "m17exkrj7avxe21wccj8xvetsn8hzrhk",
    "name": "Ivory Eyelet Gingham Shorts Set",
    "category": "Girls Wear",
    "subcategory": "Cotton & Hakoba",
    "basePrice": 1099,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176331/srishindhuja/production/0b8d289df321ab4f18c7c86a5ba0fe80658754d86a6272d48750a20197de5bf3.jpg"
    ],
    "colors": [
      {
        "name": "Ivory & Red",
        "hex": "#C74B4F",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176331/srishindhuja/production/0b8d289df321ab4f18c7c86a5ba0fe80658754d86a6272d48750a20197de5bf3.jpg",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Ivory & Red",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Ivory & Red",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Ivory & Red",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Ivory & Red",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Red",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Red",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Red",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Red",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Red",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329377655
  },
  {
    "id": "m17e3scy3vxgyt0x66zwz74wxd8hym9a",
    "name": "Terracotta Peplum Trouser Set",
    "category": "Girls Wear",
    "subcategory": "Cotton Muslin",
    "basePrice": 1399,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176332/srishindhuja/production/a0deb19cfdd93d5764a6861a6a49f990b19506b082a6fc6885a345fdfd31a309.jpg"
    ],
    "colors": [
      {
        "name": "Terracotta & Ivory",
        "hex": "#A96552",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176332/srishindhuja/production/a0deb19cfdd93d5764a6861a6a49f990b19506b082a6fc6885a345fdfd31a309.jpg",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Terracotta & Ivory",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Terracotta & Ivory",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Terracotta & Ivory",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Terracotta & Ivory",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Terracotta & Ivory",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Terracotta & Ivory",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Terracotta & Ivory",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Terracotta & Ivory",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Terracotta & Ivory",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329387479
  },
  {
    "id": "m171gyffsn97wx7kwaxqj8erkn8hz3kn",
    "name": "Dainty Dot Collared Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1099,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176333/srishindhuja/production/5e5f00c5b6a52a18bb0650836fc3df6eb5887790f275ec2be6f3fbad39b7f8e9.jpg"
    ],
    "colors": [
      {
        "name": "Sky Blue",
        "hex": "#B9DCE8",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176333/srishindhuja/production/5e5f00c5b6a52a18bb0650836fc3df6eb5887790f275ec2be6f3fbad39b7f8e9.jpg",
        "extraCost": 0
      },
      {
        "name": "Burgundy",
        "hex": "#812840",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176334/srishindhuja/production/255739b75fe65a3b7fdeb4e1c1f4bff0d90f6eef66e7870e0018b1c0da4ac301.jpg",
        "extraCost": 0
      },
      {
        "name": "Black",
        "hex": "#17191C",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176335/srishindhuja/production/a98cca7ed9abb11b6319d98a50b5dc6403d55657837139f58aadb4e97095a183.jpg",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Sky Blue",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Burgundy",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Black",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Sky Blue",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Burgundy",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Black",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Sky Blue",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Burgundy",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Black",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Sky Blue",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Burgundy",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Black",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Sky Blue",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Burgundy",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Black",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Sky Blue",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Burgundy",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Black",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Sky Blue",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Burgundy",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Black",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Sky Blue",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Burgundy",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Black",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Sky Blue",
        "size": "6-7yr",
        "quantity": 5
      },
      {
        "color": "Burgundy",
        "size": "6-7yr",
        "quantity": 5
      },
      {
        "color": "Black",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329403575
  },
  {
    "id": "m17dgp8rpa771q711jdrbra0w18hygfs",
    "name": "Earthy Ruffle-Sleeve Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1199,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176336/srishindhuja/production/fdb97e1ffd622bf95202593459cd743481fb8b290488d54cc0504257fb0ab884.jpg"
    ],
    "colors": [
      {
        "name": "Earth Brown",
        "hex": "#786F5D",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176336/srishindhuja/production/fdb97e1ffd622bf95202593459cd743481fb8b290488d54cc0504257fb0ab884.jpg",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Earth Brown",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Earth Brown",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Earth Brown",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Earth Brown",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Earth Brown",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Earth Brown",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Earth Brown",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Earth Brown",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Earth Brown",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329411810
  },
  {
    "id": "m1733mc8rj4ajhtnfvw0qv4pq58hydb1",
    "name": "Ruby Panel Festive Skirt Set",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1299,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176338/srishindhuja/production/53493955c5bd444b176ce9a7dcdbeed14ebb2ceffa397a811ffcf47226a5d592.jpg"
    ],
    "colors": [
      {
        "name": "Ruby & Charcoal",
        "hex": "#7E3C41",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176338/srishindhuja/production/53493955c5bd444b176ce9a7dcdbeed14ebb2ceffa397a811ffcf47226a5d592.jpg",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Ruby & Charcoal",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Ruby & Charcoal",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Ruby & Charcoal",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Ruby & Charcoal",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Ruby & Charcoal",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Ruby & Charcoal",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Ruby & Charcoal",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Ruby & Charcoal",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Ruby & Charcoal",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329419924
  },
  {
    "id": "m170z1b0d8vqskp0jvqdwsfgfs8hycps",
    "name": "Spread collar frock",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1599,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176339/srishindhuja/production/8905ca65610e8273cde85c9facc6824adbee20a2be2bc83eee9ae4220d69e19d.jpg"
    ],
    "colors": [
      {
        "name": "Jewel Multicolour",
        "hex": "#8B3D73",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176339/srishindhuja/production/8905ca65610e8273cde85c9facc6824adbee20a2be2bc83eee9ae4220d69e19d.jpg",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Jewel Multicolour",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Jewel Multicolour",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Jewel Multicolour",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Jewel Multicolour",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Jewel Multicolour",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Jewel Multicolour",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Jewel Multicolour",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Jewel Multicolour",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Jewel Multicolour",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329430145
  },
  {
    "id": "m172xyzpdyj2eybb6zk98qnzp58hy6gm",
    "name": "Lime & Violet Colour-Block Dress",
    "category": "Girls Wear",
    "subcategory": "Silk Blend",
    "basePrice": 1499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176340/srishindhuja/production/f31d3da18127924043280d6ddfcdf349e6314844b623b98296d88c4b7261769a.jpg"
    ],
    "colors": [
      {
        "name": "Lime & Violet",
        "hex": "#8A9A31",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176340/srishindhuja/production/f31d3da18127924043280d6ddfcdf349e6314844b623b98296d88c4b7261769a.jpg",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Lime & Violet",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Lime & Violet",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Lime & Violet",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Lime & Violet",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Lime & Violet",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Lime & Violet",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Lime & Violet",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Lime & Violet",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Lime & Violet",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329438334
  },
  {
    "id": "m176hwqranj2v04yh4x9wrer0h8hympe",
    "name": "Cranberry Floral-Collar Puff Dress",
    "category": "Girls Wear",
    "subcategory": "Double gauze fabric",
    "basePrice": 1299,
    "discount": 3,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176341/srishindhuja/production/8cf70dfc713c3606f97e1a20c2a257ffc39d6f59a6ef3cce17843bf09fa4fd02.jpg"
    ],
    "colors": [
      {
        "name": "Cranberry",
        "hex": "#982B43",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176341/srishindhuja/production/8cf70dfc713c3606f97e1a20c2a257ffc39d6f59a6ef3cce17843bf09fa4fd02.jpg",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Cranberry",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Cranberry",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Cranberry",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Cranberry",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Cranberry",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Cranberry",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Cranberry",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Cranberry",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Cranberry",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329446512
  },
  {
    "id": "m17awa6r9nbyqvfv2gn7bfs13n8hycvw",
    "name": "Lime & Burgundy Festive Ensemble",
    "category": "Girls Wear",
    "subcategory": "Silk Blend",
    "basePrice": 2199,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176342/srishindhuja/production/84ad86743e3d9ca89facaad188d9b98e7b04b2cde88228be22e435f5abe52c09.jpg"
    ],
    "colors": [
      {
        "name": "Burgundy & Lime",
        "hex": "#8F2449",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176342/srishindhuja/production/84ad86743e3d9ca89facaad188d9b98e7b04b2cde88228be22e435f5abe52c09.jpg",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Burgundy & Lime",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Burgundy & Lime",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Burgundy & Lime",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Burgundy & Lime",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Burgundy & Lime",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Burgundy & Lime",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Burgundy & Lime",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Burgundy & Lime",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Burgundy & Lime",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329454805
  },
  {
    "id": "m170wf84afdqf7zvg9epaw2pa98hyj7j",
    "name": "Pastel Duo Puff-Sleeve Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1199,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176343/srishindhuja/production/61c9e90c5616dbf5dcbc64eaa6b5aea5b03d69c8b804717cd271e25ec53c213c.jpg"
    ],
    "colors": [
      {
        "name": "Pastel Green & Blush",
        "hex": "#BFCF9B",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176343/srishindhuja/production/61c9e90c5616dbf5dcbc64eaa6b5aea5b03d69c8b804717cd271e25ec53c213c.jpg",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Pastel Green & Blush",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Pastel Green & Blush",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Pastel Green & Blush",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Pastel Green & Blush",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Pastel Green & Blush",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Pastel Green & Blush",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Pastel Green & Blush",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Pastel Green & Blush",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Pastel Green & Blush",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329463375
  },
  {
    "id": "m17cvt80wk9t15vr1d683eva2x8hz3h2",
    "name": "Mint Breeze Tiered Skirt Set",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1299,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176345/srishindhuja/production/c8a1b16f86d01de03a171b2bfa995160507b121e70b2b331ca65ac304146b60e.jpg"
    ],
    "colors": [
      {
        "name": "Mint & Blush",
        "hex": "#A8DAD0",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176345/srishindhuja/production/c8a1b16f86d01de03a171b2bfa995160507b121e70b2b331ca65ac304146b60e.jpg",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Mint & Blush",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Mint & Blush",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Mint & Blush",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Mint & Blush",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Mint & Blush",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Mint & Blush",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Mint & Blush",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Mint & Blush",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Mint & Blush",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329471497
  },
  {
    "id": "m178p2gmrfxv4xza9gpbjxgq558hzfyd",
    "name": "Sunshine Rainbow Trouser Set",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1199,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176346/srishindhuja/production/e1705dc4da03202caec3c5d6af72f74eb3eec66e3db1378f411e7a23f26afad2.jpg"
    ],
    "colors": [
      {
        "name": "Sunshine Yellow",
        "hex": "#E9CE58",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176346/srishindhuja/production/e1705dc4da03202caec3c5d6af72f74eb3eec66e3db1378f411e7a23f26afad2.jpg",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Sunshine Yellow",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Sunshine Yellow",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Sunshine Yellow",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Sunshine Yellow",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Sunshine Yellow",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Sunshine Yellow",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Sunshine Yellow",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Sunshine Yellow",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Sunshine Yellow",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329788563
  },
  {
    "id": "m174zmy3rwqt6tjpz1am57v6wx8hy5x7",
    "name": "Marigold Medallion Co-ord Set",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1399,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176346/srishindhuja/production/7ea669c92919ee718586e46d2c07e8ae99279ca19f78e6f80a4d205efc805652.jpg"
    ],
    "colors": [
      {
        "name": "Burgundy & Marigold",
        "hex": "#853F38",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176346/srishindhuja/production/7ea669c92919ee718586e46d2c07e8ae99279ca19f78e6f80a4d205efc805652.jpg",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Burgundy & Marigold",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Burgundy & Marigold",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Burgundy & Marigold",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Burgundy & Marigold",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Burgundy & Marigold",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Burgundy & Marigold",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Burgundy & Marigold",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Burgundy & Marigold",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Burgundy & Marigold",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329796962
  },
  {
    "id": "m178psr1d5qz0sak5gje6t6frn8hy07d",
    "name": "Jungle Parade Ruffle Lehenga Set",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 2099,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176347/srishindhuja/production/d01cc2774336963b756fa12d2ed0fc0f14133a9bd87d561fc46678971447e7da.jpg"
    ],
    "colors": [
      {
        "name": "Peacock Blue & Rust",
        "hex": "#236B91",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176347/srishindhuja/production/d01cc2774336963b756fa12d2ed0fc0f14133a9bd87d561fc46678971447e7da.jpg",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Peacock Blue & Rust",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Peacock Blue & Rust",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Peacock Blue & Rust",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Peacock Blue & Rust",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Peacock Blue & Rust",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Peacock Blue & Rust",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Peacock Blue & Rust",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Peacock Blue & Rust",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Peacock Blue & Rust",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329805755
  },
  {
    "id": "m170xv47xepc814b75p7gnvyy18hzay2",
    "name": "Sunlit Parrot Border Festive Dress",
    "category": "Girls Wear",
    "subcategory": "Silk Blend",
    "basePrice": 2299,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176348/srishindhuja/production/a5762f3cf1d0254114dc16a8ee06019b727d80c91ce5d045b7cba5d7676f494b.jpg"
    ],
    "colors": [
      {
        "name": "Sunlit Yellow",
        "hex": "#CAB445",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176348/srishindhuja/production/a5762f3cf1d0254114dc16a8ee06019b727d80c91ce5d045b7cba5d7676f494b.jpg",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Sunlit Yellow",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Sunlit Yellow",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Sunlit Yellow",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Sunlit Yellow",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Sunlit Yellow",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Sunlit Yellow",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Sunlit Yellow",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Sunlit Yellow",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Sunlit Yellow",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329814740
  },
  {
    "id": "m174ny7qm8xacq9y8jh3mpxpxx8hzn0k",
    "name": "Gingham & Hakoba Tiered Dress",
    "category": "Girls Wear",
    "subcategory": "Gingham & Hakoba",
    "basePrice": 1799,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176350/srishindhuja/production/0cc154d49b1c76a699d88254efd84354a53c7a96a4704ef6dfb26cad3e77cf52.jpg"
    ],
    "colors": [
      {
        "name": "Red Gingham & Ivory",
        "hex": "#BD515A",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176350/srishindhuja/production/0cc154d49b1c76a699d88254efd84354a53c7a96a4704ef6dfb26cad3e77cf52.jpg",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Red Gingham & Ivory",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Red Gingham & Ivory",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Red Gingham & Ivory",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Red Gingham & Ivory",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Red Gingham & Ivory",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Red Gingham & Ivory",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Red Gingham & Ivory",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Red Gingham & Ivory",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Red Gingham & Ivory",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329825198
  },
  {
    "id": "m17aw2qsdh6v090x05gzkhknns8hzzcs",
    "name": "Peach Bow Textured A-Line Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "https://res.cloudinary.com/yszmvamo/image/upload/v1797176351/srishindhuja/production/42716df1b224815fc019680a9d1e91d7605fd25962fdaaa0002dcb2328425404.jpg"
    ],
    "colors": [
      {
        "name": "Peach",
        "hex": "#E9BBA6",
        "image": "https://res.cloudinary.com/yszmvamo/image/upload/v1797176351/srishindhuja/production/42716df1b224815fc019680a9d1e91d7605fd25962fdaaa0002dcb2328425404.jpg",
        "extraCost": 0
      }
    ],
    "sizes": [
      {
        "name": "0-3m",
        "extraCost": 0
      },
      {
        "name": "3-6m",
        "extraCost": 0
      },
      {
        "name": "6-12m",
        "extraCost": 0
      },
      {
        "name": "1-2yr",
        "extraCost": 0
      },
      {
        "name": "2-3yr",
        "extraCost": 0
      },
      {
        "name": "3-4yr",
        "extraCost": 0
      },
      {
        "name": "4-5yr",
        "extraCost": 0
      },
      {
        "name": "5-6yr",
        "extraCost": 0
      },
      {
        "name": "6-7yr",
        "extraCost": 0
      }
    ],
    "stockMap": [
      {
        "color": "Peach",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Peach",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Peach",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Peach",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Peach",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Peach",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Peach",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Peach",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Peach",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1794329833785
  }
];

export function getNewArrivals(limit = 8): StoreProduct[] {
  return [...STORE_PRODUCTS]
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, limit);
}

export function getBestSellers(limit = 8): StoreProduct[] {
  return STORE_PRODUCTS.filter(
    (p) => p.badge === 'Best Seller' || p.recentPurchaseCount >= 5
  ).slice(0, limit);
}

export function getProductById(id: string): StoreProduct | undefined {
  return STORE_PRODUCTS.find((p) => p.id === id);
}

export function getRelatedProducts(product: StoreProduct, limit = 4): StoreProduct[] {
  return STORE_PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  ).slice(0, limit);
}

export function getCategoryPreviewImage(categoryName: string): string | null {
  const match = STORE_PRODUCTS.find(
    (p) => p.category === categoryName && p.images.length > 0
  );
  return match ? match.images[0] : null;
}

export function getAllAvailableSizes(): string[] {
  const set = new Set<string>();
  for (const p of STORE_PRODUCTS) {
    for (const s of p.sizes) {
      set.add(s.name);
    }
  }
  return Array.from(set);
}

export function getEffectivePrice(
  product: StoreProduct,
  sizeName?: string,
  colorName?: string
): number {
  const sizeExtra =
    product.sizes.find((s) => s.name === sizeName)?.extraCost ?? 0;
  const colorExtra =
    product.colors.find((c) => c.name === colorName)?.extraCost ?? 0;
  const raw = product.basePrice + sizeExtra + colorExtra;
  if (!product.discount) return raw;
  if (product.discountType === 'fixed') {
    return Math.max(0, raw - product.discount);
  }
  return Math.max(0, Math.round(raw * (1 - product.discount / 100)));
}

export function getVariantStock(
  product: StoreProduct,
  sizeName?: string,
  colorName?: string
): number {
  if (product.stockMap.length === 0) return 0;
  const match = product.stockMap.find(
    (st) =>
      (!sizeName || st.size === sizeName) &&
      (!colorName || st.color === colorName)
  );
  if (match) return match.quantity;
  return product.stockMap.reduce((sum, st) => sum + st.quantity, 0);
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
