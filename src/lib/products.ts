import type { Product } from "@prisma/client";
import type { StoreCategory, StoreProduct } from "@/data/storefront";
import { prisma } from "@/lib/prisma";

function safeParseJson<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function serializeProduct(p: Product): StoreProduct {
  return {
    id: p.id,
    name: p.name,
    category: p.category,
    subcategory: p.subcategory,
    basePrice: p.basePrice,
    discount: p.discount,
    discountType: p.discountType === "fixed" ? "fixed" : "percent",
    images: safeParseJson(p.imagesJson, []),
    colors: safeParseJson(p.colorsJson, []),
    sizes: safeParseJson(p.sizesJson, []),
    stockMap: safeParseJson(p.stockMapJson, []),
    recentPurchaseCount: p.recentPurchaseCount,
    badge: p.badge,
    createdAt: p.createdAtMs || p.createdAt.getTime(),
  };
}

export async function getDbCategories(): Promise<StoreCategory[]> {
  const rows = await prisma.category.findMany({
    where: { isActive: true },
    orderBy: { displayOrder: "asc" },
  });
  return rows.map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    displayOrder: c.displayOrder,
  }));
}

export async function getDbProducts(): Promise<StoreProduct[]> {
  const rows = await prisma.product.findMany({
    where: { isActive: true },
    orderBy: [{ createdAtMs: "desc" }, { createdAt: "desc" }],
  });
  return rows.map(serializeProduct);
}

export async function getDbProductById(
  id: string
): Promise<StoreProduct | null> {
  const row = await prisma.product.findUnique({ where: { id } });
  if (!row || !row.isActive) return null;
  return serializeProduct(row);
}
