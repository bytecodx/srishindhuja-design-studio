// Segregated storefront categories and products from S-im-clt collection.
// Seeded into SQLite/PostgreSQL via prisma/seed.ts.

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
  },
  {
    "id": "cat_six_yards_collection",
    "name": "Six Yards",
    "slug": "six-yards",
    "displayOrder": 6
  }
];

export const STORE_PRODUCTS: StoreProduct[] = [
  {
    "id": "clt-boy-charcoal-star-shirt",
    "name": "Charcoal Star-Embroidered Cotton Shirt",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 1199,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-charcoal-star-shirt-1.jpg",
      "/images/collection/boys-wear/clt-boy-charcoal-star-shirt-2.jpg"
    ],
    "colors": [
      {
        "name": "Charcoal",
        "hex": "#252820",
        "image": "/images/collection/boys-wear/clt-boy-charcoal-star-shirt-1.jpg",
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
        "color": "Charcoal",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098163363
  },
  {
    "id": "clt-boy-botanical-shirt",
    "name": "Ivory Botanical Outline Cotton Shirt",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 1099,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-botanical-shirt-1.jpg"
    ],
    "colors": [
      {
        "name": "Ivory & Black",
        "hex": "#EFECE6",
        "image": "/images/collection/boys-wear/clt-boy-botanical-shirt-1.jpg",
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
        "color": "Ivory & Black",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098162363
  },
  {
    "id": "clt-boy-forest-ikat-coord",
    "name": "Forest Green Ikat Co-ord Set",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 1299,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-forest-ikat-coord-1.jpg"
    ],
    "colors": [
      {
        "name": "Forest Green",
        "hex": "#2E5A3E",
        "image": "/images/collection/boys-wear/clt-boy-forest-ikat-coord-1.jpg",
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
        "color": "Forest Green",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Forest Green",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Forest Green",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Forest Green",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Forest Green",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Forest Green",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Forest Green",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Forest Green",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Forest Green",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098161363
  },
  {
    "id": "clt-boy-lavender-ikat-coord",
    "name": "Lavender Ikat Co-ord Set",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 1299,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-lavender-ikat-coord-1.jpg"
    ],
    "colors": [
      {
        "name": "Lavender",
        "hex": "#8A79A8",
        "image": "/images/collection/boys-wear/clt-boy-lavender-ikat-coord-1.jpg",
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
        "color": "Lavender",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Lavender",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Lavender",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Lavender",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Lavender",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Lavender",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Lavender",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Lavender",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Lavender",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098160363
  },
  {
    "id": "clt-boy-sage-dotted-shirt",
    "name": "Sage Dotted Cotton Shirt",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 1099,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-sage-dotted-shirt-1.jpg"
    ],
    "colors": [
      {
        "name": "Sage Blue",
        "hex": "#7A9298",
        "image": "/images/collection/boys-wear/clt-boy-sage-dotted-shirt-1.jpg",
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
        "color": "Sage Blue",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Sage Blue",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Sage Blue",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Sage Blue",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Sage Blue",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Sage Blue",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Sage Blue",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Sage Blue",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Sage Blue",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098159363
  },
  {
    "id": "clt-boy-geometric-ikat-coord",
    "name": "Geometric Ikat Co-ord Set",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 1299,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-geometric-ikat-coord-1.jpg"
    ],
    "colors": [
      {
        "name": "Black & Teal",
        "hex": "#1F3A40",
        "image": "/images/collection/boys-wear/clt-boy-geometric-ikat-coord-1.jpg",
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
        "color": "Black & Teal",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Black & Teal",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Black & Teal",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Black & Teal",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Black & Teal",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Black & Teal",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Black & Teal",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Black & Teal",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Black & Teal",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098158363
  },
  {
    "id": "clt-boy-rust-angrakha-set",
    "name": "Rust Handloom Angrakha Kurta Set",
    "category": "Boys Wear",
    "subcategory": "Silk Blend",
    "basePrice": 1599,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-rust-angrakha-set-1.jpg"
    ],
    "colors": [
      {
        "name": "Rust Orange",
        "hex": "#C6531E",
        "image": "/images/collection/boys-wear/clt-boy-rust-angrakha-set-1.jpg",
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
        "color": "Rust Orange",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Rust Orange",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Rust Orange",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Rust Orange",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Rust Orange",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Rust Orange",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Rust Orange",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Rust Orange",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Rust Orange",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098157363
  },
  {
    "id": "clt-boy-charcoal-ikat-shirt",
    "name": "Charcoal Ikat Cotton Shirt",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 1149,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-charcoal-ikat-shirt-1.jpg",
      "/images/collection/boys-wear/clt-boy-charcoal-ikat-shirt-2.jpg"
    ],
    "colors": [
      {
        "name": "Charcoal",
        "hex": "#383A3D",
        "image": "/images/collection/boys-wear/clt-boy-charcoal-ikat-shirt-1.jpg",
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
        "color": "Charcoal",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098156363
  },
  {
    "id": "clt-boy-terracotta-coord",
    "name": "Terracotta Block-Print Co-ord Set",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 1199,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-terracotta-coord-1.jpg"
    ],
    "colors": [
      {
        "name": "Terracotta",
        "hex": "#D87A6D",
        "image": "/images/collection/boys-wear/clt-boy-terracotta-coord-1.jpg",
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
        "color": "Terracotta",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Terracotta",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Terracotta",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Terracotta",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Terracotta",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Terracotta",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Terracotta",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Terracotta",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Terracotta",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098155363
  },
  {
    "id": "clt-boy-ivory-tulip-coord",
    "name": "Ivory Tulip Co-ord Set",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 1199,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-ivory-tulip-coord-1.jpg"
    ],
    "colors": [
      {
        "name": "Ivory",
        "hex": "#EDEAE2",
        "image": "/images/collection/boys-wear/clt-boy-ivory-tulip-coord-1.jpg",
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
        "color": "Ivory",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098154363
  },
  {
    "id": "clt-boy-olive-botanical-coord",
    "name": "Olive Botanical Co-ord Set",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 1249,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-olive-botanical-coord-1.jpg"
    ],
    "colors": [
      {
        "name": "Olive",
        "hex": "#5A6B4D",
        "image": "/images/collection/boys-wear/clt-boy-olive-botanical-coord-1.jpg",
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
        "color": "Olive",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098153363
  },
  {
    "id": "clt-boy-ochre-floral-coord",
    "name": "Ochre Floral Co-ord Set",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 1199,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-ochre-floral-coord-1.jpg"
    ],
    "colors": [
      {
        "name": "Ochre",
        "hex": "#C9965B",
        "image": "/images/collection/boys-wear/clt-boy-ochre-floral-coord-1.jpg",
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
        "color": "Ochre",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Ochre",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Ochre",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Ochre",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Ochre",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Ochre",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Ochre",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Ochre",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Ochre",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098152363
  },
  {
    "id": "clt-boy-ivory-sketch-coord",
    "name": "Ivory Sketch-Print Co-ord Set",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 1199,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-ivory-sketch-coord-1.jpg"
    ],
    "colors": [
      {
        "name": "Cream",
        "hex": "#E5E3DA",
        "image": "/images/collection/boys-wear/clt-boy-ivory-sketch-coord-1.jpg",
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
        "color": "Cream",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Cream",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Cream",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Cream",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Cream",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Cream",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Cream",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Cream",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Cream",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098151363
  },
  {
    "id": "clt-boy-festive-waistcoat-plum",
    "name": "Plum Check Waistcoat & Dhoti Set",
    "category": "Boys Wear",
    "subcategory": "Silk Blend",
    "basePrice": 1799,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-festive-waistcoat-plum-1.jpg"
    ],
    "colors": [
      {
        "name": "Plum",
        "hex": "#3B2338",
        "image": "/images/collection/boys-wear/clt-boy-festive-waistcoat-plum-1.jpg",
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
        "color": "Plum",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098150363
  },
  {
    "id": "clt-boy-festive-waistcoat-blue",
    "name": "Royal Blue Waistcoat & Dhoti Set",
    "category": "Boys Wear",
    "subcategory": "Silk Blend",
    "basePrice": 1799,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-festive-waistcoat-blue-1.jpg"
    ],
    "colors": [
      {
        "name": "Royal Blue",
        "hex": "#144B8A",
        "image": "/images/collection/boys-wear/clt-boy-festive-waistcoat-blue-1.jpg",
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
        "color": "Royal Blue",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Royal Blue",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Royal Blue",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Royal Blue",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Royal Blue",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Royal Blue",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Royal Blue",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Royal Blue",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Royal Blue",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098149363
  },
  {
    "id": "clt-boy-festive-waistcoat-mustard",
    "name": "Mustard Waistcoat & Dhoti Set",
    "category": "Boys Wear",
    "subcategory": "Silk Blend",
    "basePrice": 1799,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-festive-waistcoat-mustard-1.jpg"
    ],
    "colors": [
      {
        "name": "Mustard",
        "hex": "#C48A18",
        "image": "/images/collection/boys-wear/clt-boy-festive-waistcoat-mustard-1.jpg",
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
        "color": "Mustard",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098148363
  },
  {
    "id": "clt-boy-tractor-shirt",
    "name": "Tractor-Print Cotton Shirt",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 999,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-tractor-shirt-1.jpg"
    ],
    "colors": [
      {
        "name": "White",
        "hex": "#F7F7F5",
        "image": "/images/collection/boys-wear/clt-boy-tractor-shirt-1.jpg",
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
        "color": "White",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "White",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "White",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "White",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "White",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "White",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "White",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "White",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "White",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098147363
  },
  {
    "id": "clt-boy-mustard-pocket-shirt",
    "name": "Mustard Pocket-Detail Cotton Shirt",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 1099,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-mustard-pocket-shirt-1.jpg",
      "/images/collection/boys-wear/clt-boy-mustard-pocket-shirt-2.jpg"
    ],
    "colors": [
      {
        "name": "Mustard",
        "hex": "#C7923E",
        "image": "/images/collection/boys-wear/clt-boy-mustard-pocket-shirt-1.jpg",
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
        "color": "Mustard",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098146363
  },
  {
    "id": "clt-boy-charcoal-striped-shirt",
    "name": "Charcoal Striped Cotton Shirt",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 1099,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-charcoal-striped-shirt-1.jpg",
      "/images/collection/boys-wear/clt-boy-charcoal-striped-shirt-2.jpg"
    ],
    "colors": [
      {
        "name": "Charcoal",
        "hex": "#282B30",
        "image": "/images/collection/boys-wear/clt-boy-charcoal-striped-shirt-1.jpg",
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
        "color": "Charcoal",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098145363
  },
  {
    "id": "clt-boy-black-gold-shirt",
    "name": "Black & Gold Botanical Cotton Shirt",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 1199,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-black-gold-shirt-1.jpg"
    ],
    "colors": [
      {
        "name": "Black & Gold",
        "hex": "#221E1A",
        "image": "/images/collection/boys-wear/clt-boy-black-gold-shirt-1.jpg",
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
        "color": "Black & Gold",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Black & Gold",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Black & Gold",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Black & Gold",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Black & Gold",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Black & Gold",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Black & Gold",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Black & Gold",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Black & Gold",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098144363
  },
  {
    "id": "clt-boy-ivory-mandarin-shirt",
    "name": "Ivory Floral Mandarin-Collar Shirt",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 1099,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-ivory-mandarin-shirt-1.jpg"
    ],
    "colors": [
      {
        "name": "Ivory",
        "hex": "#F0ECE0",
        "image": "/images/collection/boys-wear/clt-boy-ivory-mandarin-shirt-1.jpg",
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
        "color": "Ivory",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098143363
  },
  {
    "id": "clt-boy-safari-shirt",
    "name": "Cream Safari-Print Cotton Shirt",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 999,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-safari-shirt-1.jpg"
    ],
    "colors": [
      {
        "name": "Cream",
        "hex": "#EFE1C6",
        "image": "/images/collection/boys-wear/clt-boy-safari-shirt-1.jpg",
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
        "color": "Cream",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Cream",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Cream",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Cream",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Cream",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Cream",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Cream",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Cream",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Cream",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098142363
  },
  {
    "id": "clt-boy-mint-dino-shirt",
    "name": "Mint Dino-Print Cotton Shirt",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 999,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-mint-dino-shirt-1.jpg"
    ],
    "colors": [
      {
        "name": "Mint",
        "hex": "#B9E2CF",
        "image": "/images/collection/boys-wear/clt-boy-mint-dino-shirt-1.jpg",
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
        "color": "Mint",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Mint",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Mint",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Mint",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Mint",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Mint",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Mint",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Mint",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Mint",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098141363
  },
  {
    "id": "clt-boy-pug-shirt",
    "name": "Pug-Print Cotton Shirt",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 999,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-pug-shirt-1.jpg"
    ],
    "colors": [
      {
        "name": "Natural",
        "hex": "#DFD9C9",
        "image": "/images/collection/boys-wear/clt-boy-pug-shirt-1.jpg",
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
        "color": "Natural",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Natural",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Natural",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Natural",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Natural",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Natural",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Natural",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Natural",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Natural",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098140363
  },
  {
    "id": "clt-boy-botanical-camp-shirt",
    "name": "Ivory Botanical Camp-Collar Shirt",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 1049,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-botanical-camp-shirt-1.jpg"
    ],
    "colors": [
      {
        "name": "Ivory",
        "hex": "#EDEAE0",
        "image": "/images/collection/boys-wear/clt-boy-botanical-camp-shirt-1.jpg",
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
        "color": "Ivory",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098139363
  },
  {
    "id": "clt-boy-violet-ikat-kurta",
    "name": "Violet Ikat Kurta & Pant Set",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 1499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-violet-ikat-kurta-1.jpg"
    ],
    "colors": [
      {
        "name": "Violet",
        "hex": "#5C3C78",
        "image": "/images/collection/boys-wear/clt-boy-violet-ikat-kurta-1.jpg",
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
        "color": "Violet",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Violet",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Violet",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Violet",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Violet",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Violet",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Violet",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Violet",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Violet",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098138363
  },
  {
    "id": "clt-boy-rose-ikat-kurta",
    "name": "Rose Pink Ikat Kurta & Pant Set",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 1499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-rose-ikat-kurta-1.jpg"
    ],
    "colors": [
      {
        "name": "Rose Pink",
        "hex": "#C95A78",
        "image": "/images/collection/boys-wear/clt-boy-rose-ikat-kurta-1.jpg",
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
      },
      {
        "color": "Rose Pink",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Rose Pink",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Rose Pink",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Rose Pink",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Rose Pink",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Rose Pink",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098137363
  },
  {
    "id": "clt-boy-crimson-ikat-kurta",
    "name": "Crimson Ikat Kurta & Pant Set",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 1499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-crimson-ikat-kurta-1.jpg"
    ],
    "colors": [
      {
        "name": "Crimson",
        "hex": "#A81D2B",
        "image": "/images/collection/boys-wear/clt-boy-crimson-ikat-kurta-1.jpg",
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
        "color": "Crimson",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098136363
  },
  {
    "id": "clt-boy-maroon-ikat-kurta",
    "name": "Maroon Ikat Kurta & Pant Set",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 1499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-maroon-ikat-kurta-1.jpg"
    ],
    "colors": [
      {
        "name": "Maroon",
        "hex": "#582934",
        "image": "/images/collection/boys-wear/clt-boy-maroon-ikat-kurta-1.jpg",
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
        "color": "Maroon",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098135363
  },
  {
    "id": "clt-boy-teal-ikat-kurta",
    "name": "Teal Blue Ikat Kurta & Pant Set",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 1499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-teal-ikat-kurta-1.jpg"
    ],
    "colors": [
      {
        "name": "Teal Blue",
        "hex": "#1F7A9C",
        "image": "/images/collection/boys-wear/clt-boy-teal-ikat-kurta-1.jpg",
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
        "color": "Teal Blue",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Teal Blue",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Teal Blue",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Teal Blue",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Teal Blue",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Teal Blue",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Teal Blue",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Teal Blue",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Teal Blue",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098134363
  },
  {
    "id": "clt-boy-coral-ikat-kurta",
    "name": "Coral Red Ikat Kurta & Pant Set",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 1499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-coral-ikat-kurta-1.jpg"
    ],
    "colors": [
      {
        "name": "Coral Red",
        "hex": "#C93848",
        "image": "/images/collection/boys-wear/clt-boy-coral-ikat-kurta-1.jpg",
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
        "color": "Coral Red",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Coral Red",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Coral Red",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Coral Red",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Coral Red",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Coral Red",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Coral Red",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Coral Red",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Coral Red",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098133363
  },
  {
    "id": "clt-boy-ivory-ikat-shirt",
    "name": "Ivory & Maroon Ikat Cotton Shirt",
    "category": "Boys Wear",
    "subcategory": "Cotton",
    "basePrice": 1099,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/boys-wear/clt-boy-ivory-ikat-shirt-1.jpg"
    ],
    "colors": [
      {
        "name": "Ivory & Maroon",
        "hex": "#EDE6D4",
        "image": "/images/collection/boys-wear/clt-boy-ivory-ikat-shirt-1.jpg",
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
        "color": "Ivory & Maroon",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Ivory & Maroon",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Ivory & Maroon",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Ivory & Maroon",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Maroon",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Maroon",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Maroon",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Maroon",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Maroon",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098132363
  },
  {
    "id": "clt-girl-crimson-coord",
    "name": "Crimson Dotted Flutter-Sleeve Co-ord Set",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1399,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-crimson-coord-1.jpg"
    ],
    "colors": [
      {
        "name": "Crimson",
        "hex": "#A5182B",
        "image": "/images/collection/girls-wear/clt-girl-crimson-coord-1.jpg",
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
        "color": "Crimson",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098131363
  },
  {
    "id": "clt-girl-blush-tie-frock",
    "name": "Blush Floral Tie-Shoulder Frock",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1299,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-blush-tie-frock-1.jpg"
    ],
    "colors": [
      {
        "name": "Blush Pink",
        "hex": "#F4DCD6",
        "image": "/images/collection/girls-wear/clt-girl-blush-tie-frock-1.jpg",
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
        "color": "Blush Pink",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Blush Pink",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Blush Pink",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Blush Pink",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Blush Pink",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Blush Pink",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Blush Pink",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Blush Pink",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Blush Pink",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098130363
  },
  {
    "id": "clt-girl-crimson-dotted-dress",
    "name": "Crimson Dotted A-Line Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1349,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-crimson-dotted-dress-1.jpg",
      "/images/collection/girls-wear/clt-girl-crimson-dotted-dress-2.jpg"
    ],
    "colors": [
      {
        "name": "Crimson",
        "hex": "#A5182B",
        "image": "/images/collection/girls-wear/clt-girl-crimson-dotted-dress-1.jpg",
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
        "color": "Crimson",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098129363
  },
  {
    "id": "clt-girl-charcoal-star-frock",
    "name": "Charcoal Star-Embroidered Frock",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1399,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-charcoal-star-frock-1.jpg",
      "/images/collection/girls-wear/clt-girl-charcoal-star-frock-2.jpg"
    ],
    "colors": [
      {
        "name": "Charcoal",
        "hex": "#252820",
        "image": "/images/collection/girls-wear/clt-girl-charcoal-star-frock-1.jpg",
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
        "color": "Charcoal",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098128363
  },
  {
    "id": "clt-girl-lilac-striped-bow",
    "name": "Lilac & Pastel Striped Bow Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1449,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-lilac-striped-bow-1.jpg"
    ],
    "colors": [
      {
        "name": "Lilac Multi",
        "hex": "#C6A9CC",
        "image": "/images/collection/girls-wear/clt-girl-lilac-striped-bow-1.jpg",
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
        "color": "Lilac Multi",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Lilac Multi",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Lilac Multi",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Lilac Multi",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Lilac Multi",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Lilac Multi",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Lilac Multi",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Lilac Multi",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Lilac Multi",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098127363
  },
  {
    "id": "clt-girl-ivory-brick-dress",
    "name": "Ivory Embroidered & Brick Block-Print Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-ivory-brick-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Ivory & Brick",
        "hex": "#8E2822",
        "image": "/images/collection/girls-wear/clt-girl-ivory-brick-dress-1.jpg",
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
        "color": "Ivory & Brick",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Ivory & Brick",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Ivory & Brick",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Ivory & Brick",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Brick",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Brick",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Brick",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Brick",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Brick",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098126363
  },
  {
    "id": "clt-girl-hakoba-gingham-dress",
    "name": "Hakoba & Rust Gingham Tiered Dress",
    "category": "Girls Wear",
    "subcategory": "Gingham & Hakoba",
    "basePrice": 1599,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-hakoba-gingham-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Rust Gingham",
        "hex": "#A6412A",
        "image": "/images/collection/girls-wear/clt-girl-hakoba-gingham-dress-1.jpg",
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
        "color": "Rust Gingham",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Rust Gingham",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Rust Gingham",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Rust Gingham",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Rust Gingham",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Rust Gingham",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Rust Gingham",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Rust Gingham",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Rust Gingham",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098125363
  },
  {
    "id": "clt-girl-botanical-tiered-dress",
    "name": "Botanical Outline Tiered Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-botanical-tiered-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Ivory & Black",
        "hex": "#222222",
        "image": "/images/collection/girls-wear/clt-girl-botanical-tiered-dress-1.jpg",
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
        "color": "Ivory & Black",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098124363
  },
  {
    "id": "clt-girl-terracotta-bow-dress",
    "name": "Terracotta Bow Textured A-Line Dress",
    "category": "Girls Wear",
    "subcategory": "Double gauze fabric",
    "basePrice": 1499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-terracotta-bow-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Terracotta",
        "hex": "#D85A3F",
        "image": "/images/collection/girls-wear/clt-girl-terracotta-bow-dress-1.jpg",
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
        "color": "Terracotta",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Terracotta",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Terracotta",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Terracotta",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Terracotta",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Terracotta",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Terracotta",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Terracotta",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Terracotta",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098123363
  },
  {
    "id": "clt-girl-floral-mustard-dress",
    "name": "Floral & Mustard Pleated Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1399,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-floral-mustard-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Mustard",
        "hex": "#C49A14",
        "image": "/images/collection/girls-wear/clt-girl-floral-mustard-dress-1.jpg",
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
        "color": "Mustard",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098122363
  },
  {
    "id": "clt-girl-maroon-striped-dress",
    "name": "Maroon Floral & Striped Cotton Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1399,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-maroon-striped-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Maroon",
        "hex": "#8A1C26",
        "image": "/images/collection/girls-wear/clt-girl-maroon-striped-dress-1.jpg",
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
        "color": "Maroon",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098121363
  },
  {
    "id": "clt-girl-kalamkari-olive-dress",
    "name": "Kalamkari & Olive Striped Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-kalamkari-olive-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Olive",
        "hex": "#6B6E2A",
        "image": "/images/collection/girls-wear/clt-girl-kalamkari-olive-dress-1.jpg",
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
        "color": "Olive",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098120363
  },
  {
    "id": "clt-girl-hakoba-teal-dress",
    "name": "Hakoba & Teal Striped Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton & Hakoba",
    "basePrice": 1499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-hakoba-teal-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Teal",
        "hex": "#38A2A8",
        "image": "/images/collection/girls-wear/clt-girl-hakoba-teal-dress-1.jpg",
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
        "color": "Teal",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Teal",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Teal",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Teal",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Teal",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Teal",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Teal",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Teal",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Teal",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098119363
  },
  {
    "id": "clt-girl-plum-scallop-dress",
    "name": "Plum Scalloped-Collar Cotton Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1549,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-plum-scallop-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Plum",
        "hex": "#4E2C47",
        "image": "/images/collection/girls-wear/clt-girl-plum-scallop-dress-1.jpg",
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
        "color": "Plum",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098118363
  },
  {
    "id": "clt-girl-midnight-scallop-dress",
    "name": "Midnight Scalloped-Collar Dotted Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1549,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-midnight-scallop-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Midnight Black",
        "hex": "#1E1E22",
        "image": "/images/collection/girls-wear/clt-girl-midnight-scallop-dress-1.jpg",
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
        "color": "Midnight Black",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Midnight Black",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Midnight Black",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Midnight Black",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Midnight Black",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Midnight Black",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Midnight Black",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Midnight Black",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Midnight Black",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098117363
  },
  {
    "id": "clt-girl-ivory-black-shorts",
    "name": "Ivory Block-Print & Black Shorts Set",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1199,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-ivory-black-shorts-1.jpg"
    ],
    "colors": [
      {
        "name": "Ivory & Black",
        "hex": "#222222",
        "image": "/images/collection/girls-wear/clt-girl-ivory-black-shorts-1.jpg",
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
        "color": "Ivory & Black",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098116363
  },
  {
    "id": "clt-girl-tropical-plum-shorts",
    "name": "Tropical Floral & Plum Shorts Set",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1199,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-tropical-plum-shorts-1.jpg"
    ],
    "colors": [
      {
        "name": "Plum Multi",
        "hex": "#522C42",
        "image": "/images/collection/girls-wear/clt-girl-tropical-plum-shorts-1.jpg",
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
        "color": "Plum Multi",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Plum Multi",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Plum Multi",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Plum Multi",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Plum Multi",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Plum Multi",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Plum Multi",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Plum Multi",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Plum Multi",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098115363
  },
  {
    "id": "clt-girl-sage-ruffle-dress",
    "name": "Sage Dotted Ruffle-Sleeve Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1349,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-sage-ruffle-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Sage Blue",
        "hex": "#7A9298",
        "image": "/images/collection/girls-wear/clt-girl-sage-ruffle-dress-1.jpg",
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
        "color": "Sage Blue",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Sage Blue",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Sage Blue",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Sage Blue",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Sage Blue",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Sage Blue",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Sage Blue",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Sage Blue",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Sage Blue",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098114363
  },
  {
    "id": "clt-girl-peach-maroon-shorts",
    "name": "Peach Ruffle Top & Maroon Shorts Set",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1199,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-peach-maroon-shorts-1.jpg"
    ],
    "colors": [
      {
        "name": "Peach & Maroon",
        "hex": "#F3B878",
        "image": "/images/collection/girls-wear/clt-girl-peach-maroon-shorts-1.jpg",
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
        "color": "Peach & Maroon",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Peach & Maroon",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Peach & Maroon",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Peach & Maroon",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Peach & Maroon",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Peach & Maroon",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Peach & Maroon",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Peach & Maroon",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Peach & Maroon",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098113363
  },
  {
    "id": "clt-girl-blush-rust-shorts",
    "name": "Blush Ruffle Top & Rust Shorts Set",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1199,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-blush-rust-shorts-1.jpg"
    ],
    "colors": [
      {
        "name": "Blush & Rust",
        "hex": "#DFAAA0",
        "image": "/images/collection/girls-wear/clt-girl-blush-rust-shorts-1.jpg",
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
        "color": "Blush & Rust",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Blush & Rust",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Blush & Rust",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Blush & Rust",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Blush & Rust",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Blush & Rust",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Blush & Rust",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Blush & Rust",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Blush & Rust",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098112363
  },
  {
    "id": "clt-girl-rose-garden-dress",
    "name": "Rose Garden Smocked Puff-Sleeve Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-rose-garden-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Ivory Rose",
        "hex": "#F2ECE4",
        "image": "/images/collection/girls-wear/clt-girl-rose-garden-dress-1.jpg",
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
        "color": "Ivory Rose",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Ivory Rose",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Ivory Rose",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Ivory Rose",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Ivory Rose",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Ivory Rose",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Ivory Rose",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Ivory Rose",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Ivory Rose",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098111363
  },
  {
    "id": "clt-girl-aqua-tie-dress",
    "name": "Aqua Dotted Tie-Shoulder Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1299,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-aqua-tie-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Aqua",
        "hex": "#4BC7C9",
        "image": "/images/collection/girls-wear/clt-girl-aqua-tie-dress-1.jpg",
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
        "color": "Aqua",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Aqua",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Aqua",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Aqua",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Aqua",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Aqua",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Aqua",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Aqua",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Aqua",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098110363
  },
  {
    "id": "clt-girl-polka-wing-dress",
    "name": "Polka Dot & Yellow Wing-Sleeve Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-polka-wing-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Ivory & Yellow",
        "hex": "#F2DE79",
        "image": "/images/collection/girls-wear/clt-girl-polka-wing-dress-1.jpg",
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
        "color": "Ivory & Yellow",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Ivory & Yellow",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Ivory & Yellow",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Ivory & Yellow",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Yellow",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Yellow",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Yellow",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Yellow",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Yellow",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098109363
  },
  {
    "id": "clt-girl-lavender-wing-dress",
    "name": "Lavender Patchwork Wing-Sleeve Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-lavender-wing-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Lavender",
        "hex": "#B493D4",
        "image": "/images/collection/girls-wear/clt-girl-lavender-wing-dress-1.jpg",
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
        "color": "Lavender",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Lavender",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Lavender",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Lavender",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Lavender",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Lavender",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Lavender",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Lavender",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Lavender",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098108363
  },
  {
    "id": "clt-girl-blush-wrap-dress",
    "name": "Blush Ditsy Wrap-Front Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1399,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-blush-wrap-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Blush",
        "hex": "#E6CFD1",
        "image": "/images/collection/girls-wear/clt-girl-blush-wrap-dress-1.jpg",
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
        "color": "Blush",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Blush",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Blush",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Blush",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Blush",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Blush",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Blush",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Blush",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Blush",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098107363
  },
  {
    "id": "clt-girl-navy-tulip-dress",
    "name": "Navy Tulip-Print Flared Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1449,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-navy-tulip-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Navy",
        "hex": "#384664",
        "image": "/images/collection/girls-wear/clt-girl-navy-tulip-dress-1.jpg",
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
        "color": "Navy",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Navy",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Navy",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Navy",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Navy",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Navy",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Navy",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Navy",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Navy",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098106363
  },
  {
    "id": "clt-girl-sunset-plaid-dress",
    "name": "Sunset Plaid Collared Dress",
    "category": "Girls Wear",
    "subcategory": "Gingham Cotton",
    "basePrice": 1499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-sunset-plaid-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Sunset Plaid",
        "hex": "#E57A4B",
        "image": "/images/collection/girls-wear/clt-girl-sunset-plaid-dress-1.jpg",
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
        "color": "Sunset Plaid",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Sunset Plaid",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Sunset Plaid",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Sunset Plaid",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Sunset Plaid",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Sunset Plaid",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Sunset Plaid",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Sunset Plaid",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Sunset Plaid",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098105363
  },
  {
    "id": "clt-girl-ivory-brick-tiered",
    "name": "Ivory & Brick Collar Tiered Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1449,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-ivory-brick-tiered-1.jpg"
    ],
    "colors": [
      {
        "name": "Ivory & Brick",
        "hex": "#9E3228",
        "image": "/images/collection/girls-wear/clt-girl-ivory-brick-tiered-1.jpg",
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
        "color": "Ivory & Brick",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Ivory & Brick",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Ivory & Brick",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Ivory & Brick",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Brick",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Brick",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Brick",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Brick",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Brick",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098104363
  },
  {
    "id": "clt-girl-charcoal-scallop-dress",
    "name": "Charcoal Scallop-Collar Dotted Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-charcoal-scallop-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Charcoal",
        "hex": "#434A54",
        "image": "/images/collection/girls-wear/clt-girl-charcoal-scallop-dress-1.jpg",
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
        "color": "Charcoal",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098103363
  },
  {
    "id": "clt-girl-ivory-terracotta-dress",
    "name": "Ivory & Terracotta Pleated Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1449,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-ivory-terracotta-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Terracotta",
        "hex": "#B8471D",
        "image": "/images/collection/girls-wear/clt-girl-ivory-terracotta-dress-1.jpg",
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
        "color": "Terracotta",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Terracotta",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Terracotta",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Terracotta",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Terracotta",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Terracotta",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Terracotta",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Terracotta",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Terracotta",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098102363
  },
  {
    "id": "clt-girl-botanical-green-dress",
    "name": "Yellow Check & Botanical Print Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-botanical-green-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Emerald Multi",
        "hex": "#2D7D5B",
        "image": "/images/collection/girls-wear/clt-girl-botanical-green-dress-1.jpg",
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
        "color": "Emerald Multi",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Emerald Multi",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Emerald Multi",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Emerald Multi",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Emerald Multi",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Emerald Multi",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Emerald Multi",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Emerald Multi",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Emerald Multi",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098101363
  },
  {
    "id": "clt-girl-olive-palm-skirt-set",
    "name": "Ivory & Olive Palm-Print Skirt Set",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1399,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-olive-palm-skirt-set-1.jpg"
    ],
    "colors": [
      {
        "name": "Olive",
        "hex": "#6E742E",
        "image": "/images/collection/girls-wear/clt-girl-olive-palm-skirt-set-1.jpg",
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
        "color": "Olive",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098100363
  },
  {
    "id": "clt-girl-crimson-forest-pavadai",
    "name": "Crimson & Forest Zari Pattu Pavadai Set",
    "category": "Girls Wear",
    "subcategory": "Silk Blend",
    "basePrice": 2199,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-crimson-forest-pavadai-1.jpg"
    ],
    "colors": [
      {
        "name": "Crimson & Forest",
        "hex": "#9E1A2A",
        "image": "/images/collection/girls-wear/clt-girl-crimson-forest-pavadai-1.jpg",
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
        "color": "Crimson & Forest",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Crimson & Forest",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Crimson & Forest",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Crimson & Forest",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Crimson & Forest",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Crimson & Forest",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Crimson & Forest",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Crimson & Forest",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Crimson & Forest",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098099363
  },
  {
    "id": "clt-girl-cocoa-peplum-set",
    "name": "Cocoa & Polka Peplum Co-ord Set",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1399,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-cocoa-peplum-set-1.jpg"
    ],
    "colors": [
      {
        "name": "Cocoa",
        "hex": "#5D3529",
        "image": "/images/collection/girls-wear/clt-girl-cocoa-peplum-set-1.jpg",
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
        "color": "Cocoa",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Cocoa",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Cocoa",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Cocoa",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Cocoa",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Cocoa",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Cocoa",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Cocoa",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Cocoa",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098098363
  },
  {
    "id": "clt-girl-crimson-bow-festive",
    "name": "Crimson Floral Bow Festive Dress",
    "category": "Girls Wear",
    "subcategory": "Silk Blend",
    "basePrice": 1899,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-crimson-bow-festive-1.jpg"
    ],
    "colors": [
      {
        "name": "Crimson",
        "hex": "#9D1D2C",
        "image": "/images/collection/girls-wear/clt-girl-crimson-bow-festive-1.jpg",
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
        "color": "Crimson",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098097363
  },
  {
    "id": "clt-girl-kalamkari-maroon-dress",
    "name": "Kalamkari Yoke & Maroon Skirt Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1599,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-kalamkari-maroon-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Maroon Multi",
        "hex": "#8F1C26",
        "image": "/images/collection/girls-wear/clt-girl-kalamkari-maroon-dress-1.jpg",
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
        "color": "Maroon Multi",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Maroon Multi",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Maroon Multi",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Maroon Multi",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Maroon Multi",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Maroon Multi",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Maroon Multi",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Maroon Multi",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Maroon Multi",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098096363
  },
  {
    "id": "clt-girl-lime-royal-pavadai",
    "name": "Lime & Royal Blue Festive Pavadai Set",
    "category": "Girls Wear",
    "subcategory": "Silk Blend",
    "basePrice": 1999,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-lime-royal-pavadai-1.jpg"
    ],
    "colors": [
      {
        "name": "Lime & Royal",
        "hex": "#B4D330",
        "image": "/images/collection/girls-wear/clt-girl-lime-royal-pavadai-1.jpg",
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
        "color": "Lime & Royal",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Lime & Royal",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Lime & Royal",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Lime & Royal",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Lime & Royal",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Lime & Royal",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Lime & Royal",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Lime & Royal",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Lime & Royal",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098095363
  },
  {
    "id": "clt-girl-handloom-zari-bronze",
    "name": "Bronze Handloom Zari Pattu Pavadai Set",
    "category": "Girls Wear",
    "subcategory": "Silk Blend",
    "basePrice": 2299,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-handloom-zari-bronze-1.jpg"
    ],
    "colors": [
      {
        "name": "Bronze",
        "hex": "#7A5643",
        "image": "/images/collection/girls-wear/clt-girl-handloom-zari-bronze-1.jpg",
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
        "color": "Bronze",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Bronze",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Bronze",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Bronze",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Bronze",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Bronze",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Bronze",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Bronze",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Bronze",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098094363
  },
  {
    "id": "clt-girl-handloom-zari-mauve",
    "name": "Mauve Handloom Zari Pattu Pavadai Set",
    "category": "Girls Wear",
    "subcategory": "Silk Blend",
    "basePrice": 2299,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-handloom-zari-mauve-1.jpg"
    ],
    "colors": [
      {
        "name": "Mauve",
        "hex": "#9E6E8A",
        "image": "/images/collection/girls-wear/clt-girl-handloom-zari-mauve-1.jpg",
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
        "color": "Mauve",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Mauve",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Mauve",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Mauve",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Mauve",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Mauve",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Mauve",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Mauve",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Mauve",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098093363
  },
  {
    "id": "clt-girl-handloom-zari-ochre",
    "name": "Ochre Handloom Zari Pattu Pavadai Set",
    "category": "Girls Wear",
    "subcategory": "Silk Blend",
    "basePrice": 2299,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-handloom-zari-ochre-1.jpg"
    ],
    "colors": [
      {
        "name": "Ochre",
        "hex": "#9C6B28",
        "image": "/images/collection/girls-wear/clt-girl-handloom-zari-ochre-1.jpg",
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
        "color": "Ochre",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Ochre",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Ochre",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Ochre",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Ochre",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Ochre",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Ochre",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Ochre",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Ochre",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098092363
  },
  {
    "id": "clt-girl-handloom-zari-plum",
    "name": "Plum Handloom Zari Pattu Pavadai Set",
    "category": "Girls Wear",
    "subcategory": "Silk Blend",
    "basePrice": 2299,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-handloom-zari-plum-1.jpg"
    ],
    "colors": [
      {
        "name": "Plum",
        "hex": "#641F46",
        "image": "/images/collection/girls-wear/clt-girl-handloom-zari-plum-1.jpg",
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
        "color": "Plum",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098091363
  },
  {
    "id": "clt-girl-magenta-emerald-pattu",
    "name": "Magenta & Emerald Silk Pattu Dress",
    "category": "Girls Wear",
    "subcategory": "Silk Blend",
    "basePrice": 2099,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-magenta-emerald-pattu-1.jpg"
    ],
    "colors": [
      {
        "name": "Magenta & Emerald",
        "hex": "#B41B6B",
        "image": "/images/collection/girls-wear/clt-girl-magenta-emerald-pattu-1.jpg",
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
        "color": "Magenta & Emerald",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Magenta & Emerald",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Magenta & Emerald",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Magenta & Emerald",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Magenta & Emerald",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Magenta & Emerald",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Magenta & Emerald",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Magenta & Emerald",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Magenta & Emerald",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098090363
  },
  {
    "id": "clt-girl-pink-charcoal-lehenga",
    "name": "Pink & Charcoal Zari Lehenga Set",
    "category": "Girls Wear",
    "subcategory": "Silk Blend",
    "basePrice": 2199,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-pink-charcoal-lehenga-1.jpg"
    ],
    "colors": [
      {
        "name": "Magenta & Charcoal",
        "hex": "#C72268",
        "image": "/images/collection/girls-wear/clt-girl-pink-charcoal-lehenga-1.jpg",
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
        "color": "Magenta & Charcoal",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Magenta & Charcoal",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Magenta & Charcoal",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Magenta & Charcoal",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Magenta & Charcoal",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Magenta & Charcoal",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Magenta & Charcoal",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Magenta & Charcoal",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Magenta & Charcoal",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098089363
  },
  {
    "id": "clt-girl-crimson-mustard-pavadai",
    "name": "Crimson & Mustard Zari Pavadai Set",
    "category": "Girls Wear",
    "subcategory": "Silk Blend",
    "basePrice": 2199,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-crimson-mustard-pavadai-1.jpg"
    ],
    "colors": [
      {
        "name": "Crimson & Mustard",
        "hex": "#A81C2E",
        "image": "/images/collection/girls-wear/clt-girl-crimson-mustard-pavadai-1.jpg",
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
        "color": "Crimson & Mustard",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Crimson & Mustard",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Crimson & Mustard",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Crimson & Mustard",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Crimson & Mustard",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Crimson & Mustard",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Crimson & Mustard",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Crimson & Mustard",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Crimson & Mustard",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098088363
  },
  {
    "id": "clt-girl-plum-kurta-pant",
    "name": "Plum Dotted Kurta & Pant Set",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1699,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-plum-kurta-pant-1.jpg"
    ],
    "colors": [
      {
        "name": "Plum",
        "hex": "#682B41",
        "image": "/images/collection/girls-wear/clt-girl-plum-kurta-pant-1.jpg",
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
        "color": "Plum",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Plum",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098087363
  },
  {
    "id": "clt-girl-magenta-chevron-set",
    "name": "Magenta Peplum & Chevron Pant Set",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1699,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-magenta-chevron-set-1.jpg"
    ],
    "colors": [
      {
        "name": "Magenta",
        "hex": "#D61E55",
        "image": "/images/collection/girls-wear/clt-girl-magenta-chevron-set-1.jpg",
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
        "color": "Magenta",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Magenta",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Magenta",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Magenta",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Magenta",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Magenta",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Magenta",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Magenta",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Magenta",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098086363
  },
  {
    "id": "clt-girl-magenta-check-zari",
    "name": "Magenta Check & Charcoal Zari Dress",
    "category": "Girls Wear",
    "subcategory": "Silk Blend",
    "basePrice": 1999,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-magenta-check-zari-1.jpg",
      "/images/collection/girls-wear/clt-girl-magenta-check-zari-2.jpg"
    ],
    "colors": [
      {
        "name": "Magenta & Charcoal",
        "hex": "#C61C58",
        "image": "/images/collection/girls-wear/clt-girl-magenta-check-zari-1.jpg",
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
        "color": "Magenta & Charcoal",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Magenta & Charcoal",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Magenta & Charcoal",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Magenta & Charcoal",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Magenta & Charcoal",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Magenta & Charcoal",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Magenta & Charcoal",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Magenta & Charcoal",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Magenta & Charcoal",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098085363
  },
  {
    "id": "clt-girl-mint-crimson-festive",
    "name": "Mint & Crimson Gold-Dot Festive Dress",
    "category": "Girls Wear",
    "subcategory": "Silk Blend",
    "basePrice": 1899,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-mint-crimson-festive-1.jpg"
    ],
    "colors": [
      {
        "name": "Mint & Crimson",
        "hex": "#A31E2A",
        "image": "/images/collection/girls-wear/clt-girl-mint-crimson-festive-1.jpg",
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
        "color": "Mint & Crimson",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Mint & Crimson",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Mint & Crimson",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Mint & Crimson",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Mint & Crimson",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Mint & Crimson",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Mint & Crimson",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Mint & Crimson",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Mint & Crimson",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098084363
  },
  {
    "id": "clt-girl-crimson-peplum-pant",
    "name": "Crimson Floral Peplum & Pant Set",
    "category": "Girls Wear",
    "subcategory": "Silk Blend",
    "basePrice": 1899,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-crimson-peplum-pant-1.jpg",
      "/images/collection/girls-wear/clt-girl-crimson-peplum-pant-2.jpg"
    ],
    "colors": [
      {
        "name": "Crimson",
        "hex": "#D1262A",
        "image": "/images/collection/girls-wear/clt-girl-crimson-peplum-pant-1.jpg",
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
        "color": "Crimson",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Crimson",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098083363
  },
  {
    "id": "clt-girl-tie-shoulder-purple",
    "name": "Mustard & Purple Tie-Shoulder Dress",
    "category": "Girls Wear",
    "subcategory": "Silk Blend",
    "basePrice": 1599,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-tie-shoulder-purple-1.jpg"
    ],
    "colors": [
      {
        "name": "Mustard & Purple",
        "hex": "#4B3672",
        "image": "/images/collection/girls-wear/clt-girl-tie-shoulder-purple-1.jpg",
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
        "color": "Mustard & Purple",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Mustard & Purple",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Mustard & Purple",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Mustard & Purple",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Mustard & Purple",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Mustard & Purple",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Mustard & Purple",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Mustard & Purple",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Mustard & Purple",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098082363
  },
  {
    "id": "clt-girl-tie-shoulder-rust",
    "name": "Sage & Rust Tie-Shoulder Dress",
    "category": "Girls Wear",
    "subcategory": "Silk Blend",
    "basePrice": 1599,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-tie-shoulder-rust-1.jpg"
    ],
    "colors": [
      {
        "name": "Sage & Rust",
        "hex": "#BA4A33",
        "image": "/images/collection/girls-wear/clt-girl-tie-shoulder-rust-1.jpg",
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
        "color": "Sage & Rust",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Sage & Rust",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Sage & Rust",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Sage & Rust",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Sage & Rust",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Sage & Rust",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Sage & Rust",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Sage & Rust",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Sage & Rust",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098081363
  },
  {
    "id": "clt-girl-tie-shoulder-magenta",
    "name": "Mint & Magenta Tie-Shoulder Dress",
    "category": "Girls Wear",
    "subcategory": "Silk Blend",
    "basePrice": 1599,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-tie-shoulder-magenta-1.jpg"
    ],
    "colors": [
      {
        "name": "Mint & Magenta",
        "hex": "#9E2A7D",
        "image": "/images/collection/girls-wear/clt-girl-tie-shoulder-magenta-1.jpg",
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
        "color": "Mint & Magenta",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Mint & Magenta",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Mint & Magenta",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Mint & Magenta",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Mint & Magenta",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Mint & Magenta",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Mint & Magenta",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Mint & Magenta",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Mint & Magenta",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098080363
  },
  {
    "id": "clt-girl-peach-black-floral",
    "name": "Peach & Black Floral Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1449,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-peach-black-floral-1.jpg"
    ],
    "colors": [
      {
        "name": "Peach & Black",
        "hex": "#E4A88B",
        "image": "/images/collection/girls-wear/clt-girl-peach-black-floral-1.jpg",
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
        "color": "Peach & Black",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Peach & Black",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Peach & Black",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Peach & Black",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Peach & Black",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Peach & Black",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Peach & Black",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Peach & Black",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Peach & Black",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098079363
  },
  {
    "id": "clt-girl-olive-zari-dress",
    "name": "Olive & Brown Zari Border Silk Dress",
    "category": "Girls Wear",
    "subcategory": "Silk Blend",
    "basePrice": 1999,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-olive-zari-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Olive",
        "hex": "#9B9E29",
        "image": "/images/collection/girls-wear/clt-girl-olive-zari-dress-1.jpg",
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
        "color": "Olive",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Olive",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098078363
  },
  {
    "id": "clt-girl-olive-tiedye-bloomer",
    "name": "Olive Tie-Dye Flutter Dress with Bloomers",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-olive-tiedye-bloomer-1.jpg",
      "/images/collection/girls-wear/clt-girl-olive-tiedye-bloomer-2.jpg"
    ],
    "colors": [
      {
        "name": "Olive Tie-Dye",
        "hex": "#889448",
        "image": "/images/collection/girls-wear/clt-girl-olive-tiedye-bloomer-1.jpg",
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
        "color": "Olive Tie-Dye",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Olive Tie-Dye",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Olive Tie-Dye",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Olive Tie-Dye",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Olive Tie-Dye",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Olive Tie-Dye",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Olive Tie-Dye",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Olive Tie-Dye",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Olive Tie-Dye",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098077363
  },
  {
    "id": "clt-girl-sky-ikat-dress",
    "name": "Sky Bird-Print & Red Ikat Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1399,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-sky-ikat-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Sky & Red",
        "hex": "#B9342D",
        "image": "/images/collection/girls-wear/clt-girl-sky-ikat-dress-1.jpg",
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
        "color": "Sky & Red",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Sky & Red",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Sky & Red",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Sky & Red",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Sky & Red",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Sky & Red",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Sky & Red",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Sky & Red",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Sky & Red",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098076363
  },
  {
    "id": "clt-girl-ivory-smocked-dress",
    "name": "Ivory Floral Tiered Smocked Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-ivory-smocked-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Ivory",
        "hex": "#F3EFE6",
        "image": "/images/collection/girls-wear/clt-girl-ivory-smocked-dress-1.jpg",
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
        "color": "Ivory",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098075363
  },
  {
    "id": "clt-girl-mustard-charcoal-dress",
    "name": "Mustard & Charcoal Handloom Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-mustard-charcoal-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Mustard & Charcoal",
        "hex": "#D8A214",
        "image": "/images/collection/girls-wear/clt-girl-mustard-charcoal-dress-1.jpg",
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
        "color": "Mustard & Charcoal",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Mustard & Charcoal",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Mustard & Charcoal",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Mustard & Charcoal",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Mustard & Charcoal",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Mustard & Charcoal",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Mustard & Charcoal",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Mustard & Charcoal",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Mustard & Charcoal",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098074363
  },
  {
    "id": "clt-girl-folk-print-dress",
    "name": "Black & Red Folk-Print Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1449,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-folk-print-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Black & Red",
        "hex": "#9C2522",
        "image": "/images/collection/girls-wear/clt-girl-folk-print-dress-1.jpg",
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
        "color": "Black & Red",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Black & Red",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Black & Red",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Black & Red",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Black & Red",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Black & Red",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Black & Red",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Black & Red",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Black & Red",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098073363
  },
  {
    "id": "clt-girl-puppy-mustard-dress",
    "name": "Puppy-Print & Mustard Pleated Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1399,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-puppy-mustard-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Mustard",
        "hex": "#CC8E24",
        "image": "/images/collection/girls-wear/clt-girl-puppy-mustard-dress-1.jpg",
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
        "color": "Mustard",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098072363
  },
  {
    "id": "clt-girl-cobalt-ikat-coord",
    "name": "Cobalt Ikat Ruffle Co-ord Set",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1299,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-cobalt-ikat-coord-1.jpg"
    ],
    "colors": [
      {
        "name": "Cobalt Blue",
        "hex": "#1F5696",
        "image": "/images/collection/girls-wear/clt-girl-cobalt-ikat-coord-1.jpg",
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
        "color": "Cobalt Blue",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Cobalt Blue",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Cobalt Blue",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Cobalt Blue",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Cobalt Blue",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Cobalt Blue",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Cobalt Blue",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Cobalt Blue",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Cobalt Blue",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098071363
  },
  {
    "id": "clt-girl-krishna-applique-dress",
    "name": "Krishna Appliqué Ivory & Forest Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1699,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-krishna-applique-dress-1.jpg",
      "/images/collection/girls-wear/clt-girl-krishna-applique-dress-2.jpg"
    ],
    "colors": [
      {
        "name": "Ivory & Forest",
        "hex": "#1E3C34",
        "image": "/images/collection/girls-wear/clt-girl-krishna-applique-dress-1.jpg",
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
        "color": "Ivory & Forest",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Ivory & Forest",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Ivory & Forest",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Ivory & Forest",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Forest",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Forest",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Forest",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Forest",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Forest",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098070363
  },
  {
    "id": "clt-girl-maroon-dotted-dress",
    "name": "Maroon Dotted A-Line Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1349,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-maroon-dotted-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Maroon",
        "hex": "#6E1E28",
        "image": "/images/collection/girls-wear/clt-girl-maroon-dotted-dress-1.jpg",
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
        "color": "Maroon",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098069363
  },
  {
    "id": "clt-girl-maroon-dotted-coord",
    "name": "Maroon Dotted Flutter Co-ord Set",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1399,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-maroon-dotted-coord-1.jpg"
    ],
    "colors": [
      {
        "name": "Maroon",
        "hex": "#6E1E28",
        "image": "/images/collection/girls-wear/clt-girl-maroon-dotted-coord-1.jpg",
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
        "color": "Maroon",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Maroon",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098068363
  },
  {
    "id": "clt-girl-black-gold-dress",
    "name": "Black & Gold Botanical Flared Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-black-gold-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Black & Gold",
        "hex": "#221E1A",
        "image": "/images/collection/girls-wear/clt-girl-black-gold-dress-1.jpg",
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
        "color": "Black & Gold",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Black & Gold",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Black & Gold",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Black & Gold",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Black & Gold",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Black & Gold",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Black & Gold",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Black & Gold",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Black & Gold",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098067363
  },
  {
    "id": "clt-girl-ivory-ditsy-dress",
    "name": "Ivory Ditsy Button-Down Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1349,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-ivory-ditsy-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Ivory",
        "hex": "#ECE7DC",
        "image": "/images/collection/girls-wear/clt-girl-ivory-ditsy-dress-1.jpg",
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
        "color": "Ivory",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Ivory",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098066363
  },
  {
    "id": "clt-girl-blush-dotted-button",
    "name": "Blush Dotted Button-Down Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1349,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-blush-dotted-button-1.jpg"
    ],
    "colors": [
      {
        "name": "Blush Pink",
        "hex": "#E8C5C8",
        "image": "/images/collection/girls-wear/clt-girl-blush-dotted-button-1.jpg",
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
        "color": "Blush Pink",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Blush Pink",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Blush Pink",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Blush Pink",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Blush Pink",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Blush Pink",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Blush Pink",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Blush Pink",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Blush Pink",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098065363
  },
  {
    "id": "clt-girl-crochet-brocade-dress",
    "name": "Crochet Yoke & Red Brocade Festive Dress",
    "category": "Girls Wear",
    "subcategory": "Silk Blend",
    "basePrice": 1999,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-crochet-brocade-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Red & Cream",
        "hex": "#B4322A",
        "image": "/images/collection/girls-wear/clt-girl-crochet-brocade-dress-1.jpg",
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
        "color": "Red & Cream",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Red & Cream",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Red & Cream",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Red & Cream",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Red & Cream",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Red & Cream",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Red & Cream",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Red & Cream",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Red & Cream",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098064363
  },
  {
    "id": "clt-girl-pink-emerald-pattu",
    "name": "Pink Brocade & Emerald Pattu Dress",
    "category": "Girls Wear",
    "subcategory": "Silk Blend",
    "basePrice": 2099,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-pink-emerald-pattu-1.jpg"
    ],
    "colors": [
      {
        "name": "Pink & Emerald",
        "hex": "#145844",
        "image": "/images/collection/girls-wear/clt-girl-pink-emerald-pattu-1.jpg",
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
        "color": "Pink & Emerald",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Pink & Emerald",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Pink & Emerald",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Pink & Emerald",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Pink & Emerald",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Pink & Emerald",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Pink & Emerald",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Pink & Emerald",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Pink & Emerald",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098063363
  },
  {
    "id": "clt-girl-lime-crimson-pavadai",
    "name": "Lime & Crimson Silk Pavadai Set",
    "category": "Girls Wear",
    "subcategory": "Silk Blend",
    "basePrice": 2099,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-lime-crimson-pavadai-1.jpg"
    ],
    "colors": [
      {
        "name": "Lime & Crimson",
        "hex": "#B42038",
        "image": "/images/collection/girls-wear/clt-girl-lime-crimson-pavadai-1.jpg",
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
        "color": "Lime & Crimson",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Lime & Crimson",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Lime & Crimson",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Lime & Crimson",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Lime & Crimson",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Lime & Crimson",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Lime & Crimson",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Lime & Crimson",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Lime & Crimson",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098062363
  },
  {
    "id": "clt-girl-crochet-safari-dress",
    "name": "Mustard Crochet & Safari Print Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-crochet-safari-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Mustard",
        "hex": "#D49E24",
        "image": "/images/collection/girls-wear/clt-girl-crochet-safari-dress-1.jpg",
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
        "color": "Mustard",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Mustard",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098061363
  },
  {
    "id": "clt-girl-black-ochre-dress",
    "name": "Black Embroidered & Ochre Dotted Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-black-ochre-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Black & Ochre",
        "hex": "#C69022",
        "image": "/images/collection/girls-wear/clt-girl-black-ochre-dress-1.jpg",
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
        "color": "Black & Ochre",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Black & Ochre",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Black & Ochre",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Black & Ochre",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Black & Ochre",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Black & Ochre",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Black & Ochre",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Black & Ochre",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Black & Ochre",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098060363
  },
  {
    "id": "clt-girl-magenta-seagreen-pattu",
    "name": "Magenta & Sea-Green Silk Pattu Dress",
    "category": "Girls Wear",
    "subcategory": "Silk Blend",
    "basePrice": 1999,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-magenta-seagreen-pattu-1.jpg"
    ],
    "colors": [
      {
        "name": "Magenta & Sea-Green",
        "hex": "#9D125D",
        "image": "/images/collection/girls-wear/clt-girl-magenta-seagreen-pattu-1.jpg",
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
        "color": "Magenta & Sea-Green",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Magenta & Sea-Green",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Magenta & Sea-Green",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Magenta & Sea-Green",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Magenta & Sea-Green",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Magenta & Sea-Green",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Magenta & Sea-Green",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Magenta & Sea-Green",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Magenta & Sea-Green",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098059363
  },
  {
    "id": "clt-girl-cream-lace-romper",
    "name": "Cream Lace Cotton Romper",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 999,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-cream-lace-romper-1.jpg"
    ],
    "colors": [
      {
        "name": "Cream",
        "hex": "#F2E7C8",
        "image": "/images/collection/girls-wear/clt-girl-cream-lace-romper-1.jpg",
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
        "color": "Cream",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Cream",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Cream",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Cream",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Cream",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Cream",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Cream",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Cream",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Cream",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098058363
  },
  {
    "id": "clt-girl-ivory-ikat-dress",
    "name": "Ivory Ikat & Maroon Yoke Dress",
    "category": "Girls Wear",
    "subcategory": "Cotton",
    "basePrice": 1399,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/girls-wear/clt-girl-ivory-ikat-dress-1.jpg"
    ],
    "colors": [
      {
        "name": "Ivory & Maroon",
        "hex": "#632837",
        "image": "/images/collection/girls-wear/clt-girl-ivory-ikat-dress-1.jpg",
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
        "color": "Ivory & Maroon",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Ivory & Maroon",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Ivory & Maroon",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Ivory & Maroon",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Maroon",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Maroon",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Maroon",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Maroon",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Maroon",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098057363
  },
  {
    "id": "clt-muslin-rose-romper",
    "name": "Rose Muslin Romper & Bloomers",
    "category": "Muslin Essentials",
    "subcategory": "Cotton Muslin",
    "basePrice": 999,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/muslin-essentials/clt-muslin-rose-romper-1.jpg"
    ],
    "colors": [
      {
        "name": "Rose Floral",
        "hex": "#EAE5DB",
        "image": "/images/collection/muslin-essentials/clt-muslin-rose-romper-1.jpg",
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
        "color": "Rose Floral",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Rose Floral",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Rose Floral",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Rose Floral",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Rose Floral",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Rose Floral",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Rose Floral",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Rose Floral",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Rose Floral",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098056363
  },
  {
    "id": "clt-muslin-sage-romper",
    "name": "Sage Muslin Romper & Bloomers",
    "category": "Muslin Essentials",
    "subcategory": "Cotton Muslin",
    "basePrice": 999,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/muslin-essentials/clt-muslin-sage-romper-1.jpg"
    ],
    "colors": [
      {
        "name": "Sage",
        "hex": "#9FB38D",
        "image": "/images/collection/muslin-essentials/clt-muslin-sage-romper-1.jpg",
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
        "color": "Sage",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Sage",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Sage",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Sage",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Sage",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Sage",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Sage",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Sage",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Sage",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098055363
  },
  {
    "id": "clt-muslin-citrus-set",
    "name": "Tangerine Citrus Muslin Essentials Set",
    "category": "Muslin Essentials",
    "subcategory": "Cotton Muslin",
    "basePrice": 1499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/muslin-essentials/clt-muslin-citrus-set-1.jpg",
      "/images/collection/muslin-essentials/clt-muslin-citrus-set-2.jpg",
      "/images/collection/muslin-essentials/clt-muslin-citrus-set-3.jpg",
      "/images/collection/muslin-essentials/clt-muslin-citrus-set-4.jpg",
      "/images/collection/muslin-essentials/clt-muslin-citrus-set-5.jpg"
    ],
    "colors": [
      {
        "name": "Tangerine White",
        "hex": "#E45225",
        "image": "/images/collection/muslin-essentials/clt-muslin-citrus-set-1.jpg",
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
        "color": "Tangerine White",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Tangerine White",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Tangerine White",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Tangerine White",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Tangerine White",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Tangerine White",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Tangerine White",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Tangerine White",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Tangerine White",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098054363
  },
  {
    "id": "clt-muslin-panda-set",
    "name": "Panda Muslin Essentials Set",
    "category": "Muslin Essentials",
    "subcategory": "Cotton Muslin",
    "basePrice": 1499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/muslin-essentials/clt-muslin-panda-set-1.jpg",
      "/images/collection/muslin-essentials/clt-muslin-panda-set-2.jpg",
      "/images/collection/muslin-essentials/clt-muslin-panda-set-3.jpg",
      "/images/collection/muslin-essentials/clt-muslin-panda-set-4.jpg",
      "/images/collection/muslin-essentials/clt-muslin-panda-set-5.jpg"
    ],
    "colors": [
      {
        "name": "Panda White",
        "hex": "#252820",
        "image": "/images/collection/muslin-essentials/clt-muslin-panda-set-1.jpg",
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
        "color": "Panda White",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Panda White",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Panda White",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Panda White",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Panda White",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Panda White",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Panda White",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Panda White",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Panda White",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098053363
  },
  {
    "id": "clt-muslin-safari-nightsuit",
    "name": "Safari & Elephant Muslin Nightsuit",
    "category": "Muslin Essentials",
    "subcategory": "Cotton Muslin",
    "basePrice": 1199,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/muslin-essentials/clt-muslin-safari-nightsuit-1.jpg",
      "/images/collection/muslin-essentials/clt-muslin-safari-nightsuit-2.jpg"
    ],
    "colors": [
      {
        "name": "Sand",
        "hex": "#DFBE98",
        "image": "/images/collection/muslin-essentials/clt-muslin-safari-nightsuit-1.jpg",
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
        "color": "Sand",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Sand",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Sand",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Sand",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Sand",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Sand",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Sand",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Sand",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Sand",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098052363
  },
  {
    "id": "clt-sibling-charcoal-star",
    "name": "Charcoal Star-Embroidered Sibling Combo",
    "category": "Siblings Combo-Gift Set",
    "subcategory": "Cotton",
    "basePrice": 2399,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/siblings-combo-gift-set/clt-sibling-charcoal-star-1.jpg",
      "/images/collection/siblings-combo-gift-set/clt-sibling-charcoal-star-2.jpg"
    ],
    "colors": [
      {
        "name": "Charcoal",
        "hex": "#252820",
        "image": "/images/collection/siblings-combo-gift-set/clt-sibling-charcoal-star-1.jpg",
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
        "color": "Charcoal",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Charcoal",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098051363
  },
  {
    "id": "clt-sibling-botanical",
    "name": "Botanical Outline Sibling Combo",
    "category": "Siblings Combo-Gift Set",
    "subcategory": "Cotton",
    "basePrice": 2499,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/siblings-combo-gift-set/clt-sibling-botanical-1.jpg",
      "/images/collection/siblings-combo-gift-set/clt-sibling-botanical-2.jpg"
    ],
    "colors": [
      {
        "name": "Ivory & Black",
        "hex": "#222222",
        "image": "/images/collection/siblings-combo-gift-set/clt-sibling-botanical-1.jpg",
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
        "color": "Ivory & Black",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Black",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098050363
  },
  {
    "id": "clt-sibling-sage-dotted",
    "name": "Sage Dotted Sibling Combo",
    "category": "Siblings Combo-Gift Set",
    "subcategory": "Cotton",
    "basePrice": 2349,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/siblings-combo-gift-set/clt-sibling-sage-dotted-1.jpg",
      "/images/collection/siblings-combo-gift-set/clt-sibling-sage-dotted-2.jpg"
    ],
    "colors": [
      {
        "name": "Sage Blue",
        "hex": "#7A9298",
        "image": "/images/collection/siblings-combo-gift-set/clt-sibling-sage-dotted-1.jpg",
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
        "color": "Sage Blue",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Sage Blue",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Sage Blue",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Sage Blue",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Sage Blue",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Sage Blue",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Sage Blue",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Sage Blue",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Sage Blue",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098049363
  },
  {
    "id": "clt-sibling-black-gold",
    "name": "Black & Gold Botanical Sibling Combo",
    "category": "Siblings Combo-Gift Set",
    "subcategory": "Cotton",
    "basePrice": 2599,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/siblings-combo-gift-set/clt-sibling-black-gold-1.jpg",
      "/images/collection/siblings-combo-gift-set/clt-sibling-black-gold-2.jpg"
    ],
    "colors": [
      {
        "name": "Black & Gold",
        "hex": "#221E1A",
        "image": "/images/collection/siblings-combo-gift-set/clt-sibling-black-gold-1.jpg",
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
        "color": "Black & Gold",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Black & Gold",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Black & Gold",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Black & Gold",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Black & Gold",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Black & Gold",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Black & Gold",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Black & Gold",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Black & Gold",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098048363
  },
  {
    "id": "clt-sibling-ivory-ikat",
    "name": "Ivory & Maroon Ikat Sibling Combo",
    "category": "Siblings Combo-Gift Set",
    "subcategory": "Cotton",
    "basePrice": 2399,
    "discount": 0,
    "discountType": "percent",
    "images": [
      "/images/collection/siblings-combo-gift-set/clt-sibling-ivory-ikat-1.jpg",
      "/images/collection/siblings-combo-gift-set/clt-sibling-ivory-ikat-2.jpg"
    ],
    "colors": [
      {
        "name": "Ivory & Maroon",
        "hex": "#632837",
        "image": "/images/collection/siblings-combo-gift-set/clt-sibling-ivory-ikat-1.jpg",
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
        "color": "Ivory & Maroon",
        "size": "0-3m",
        "quantity": 5
      },
      {
        "color": "Ivory & Maroon",
        "size": "3-6m",
        "quantity": 5
      },
      {
        "color": "Ivory & Maroon",
        "size": "6-12m",
        "quantity": 5
      },
      {
        "color": "Ivory & Maroon",
        "size": "1-2yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Maroon",
        "size": "2-3yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Maroon",
        "size": "3-4yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Maroon",
        "size": "4-5yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Maroon",
        "size": "5-6yr",
        "quantity": 5
      },
      {
        "color": "Ivory & Maroon",
        "size": "6-7yr",
        "quantity": 5
      }
    ],
    "recentPurchaseCount": 0,
    "badge": null,
    "createdAt": 1798098047363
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
