import fs from "fs";
import path from "path";
import { PrismaClient } from "@prisma/client";
import { STORE_CATEGORIES, STORE_PRODUCTS } from "../src/data/storefront";

if (typeof process.loadEnvFile === "function") {
  try {
    process.loadEnvFile(".env");
  } catch {
    // Rely on process.env when .env file is absent
  }
}

const prisma = new PrismaClient();

async function main() {
  // 1. Validate storefront integrity before touching the database
  const validCategories = new Set(STORE_CATEGORIES.map((c) => c.name));
  for (const prod of STORE_PRODUCTS) {
    if (!validCategories.has(prod.category)) {
      throw new Error(
        `Product ${prod.id} references unknown category: ${prod.category}`
      );
    }
    for (const img of prod.images) {
      const diskPath = path.join(process.cwd(), "public", img.replace(/^\/+/, ""));
      if (!fs.existsSync(diskPath)) {
        throw new Error(`Missing local image for ${prod.id}: ${img}`);
      }
    }
  }

  // 2. Production safety preconditions (must be empty catalog + existing ADMIN)
  const [productCount, categoryCount, adminCount] = await Promise.all([
    prisma.product.count(),
    prisma.category.count(),
    prisma.user.count({ where: { role: "ADMIN" } }),
  ]);

  if (productCount !== 0) {
    throw new Error(
      `Aborting: expected 0 products in database, found ${productCount}.`
    );
  }
  if (categoryCount !== 0) {
    throw new Error(
      `Aborting: expected 0 categories in database, found ${categoryCount}.`
    );
  }
  if (adminCount < 1) {
    throw new Error(
      "Aborting: no ADMIN user found in database. Create admin account first."
    );
  }

  // 3. Atomic catalog-only insertion (fails safely on duplicate IDs)
  await prisma.$transaction(async (tx) => {
    await tx.category.createMany({
      data: STORE_CATEGORIES.map((cat) => ({
        id: cat.id,
        name: cat.name,
        slug: cat.slug,
        displayOrder: cat.displayOrder,
        isActive: true,
      })),
    });

    await tx.product.createMany({
      data: STORE_PRODUCTS.map((prod) => ({
        id: prod.id,
        name: prod.name,
        category: prod.category,
        subcategory: prod.subcategory,
        basePrice: prod.basePrice,
        discount: prod.discount,
        discountType: prod.discountType,
        imagesJson: JSON.stringify(prod.images),
        colorsJson: JSON.stringify(prod.colors),
        sizesJson: JSON.stringify(prod.sizes),
        stockMapJson: JSON.stringify(prod.stockMap),
        recentPurchaseCount: prod.recentPurchaseCount,
        badge: prod.badge,
        createdAtMs: prod.createdAt,
        isActive: true,
      })),
    });
  });

  console.log(
    `Seeded ${STORE_CATEGORIES.length} categories and ${STORE_PRODUCTS.length} products.`
  );
}

main()
  .catch((err) => {
    console.error(
      err instanceof Error ? err.message : "Catalog seed failed."
    );
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
