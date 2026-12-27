import { scryptSync, randomBytes } from "crypto";
import { PrismaClient } from "@prisma/client";
import { STORE_CATEGORIES, STORE_PRODUCTS } from "../src/data/storefront";

const prisma = new PrismaClient();

function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

async function main() {
  // 1. Seed Categories
  for (const cat of STORE_CATEGORIES) {
    await prisma.category.upsert({
      where: { id: cat.id },
      update: {
        name: cat.name,
        slug: cat.slug,
        displayOrder: cat.displayOrder,
        isActive: true,
      },
      create: {
        id: cat.id,
        name: cat.name,
        slug: cat.slug,
        displayOrder: cat.displayOrder,
        isActive: true,
      },
    });
  }

  // 2. Remove old products and seed segregated S-im-clt collection products
  await prisma.product.deleteMany({
    where: {
      id: { notIn: STORE_PRODUCTS.map((p) => p.id) },
    },
  });

  for (const prod of STORE_PRODUCTS) {
    await prisma.product.upsert({
      where: { id: prod.id },
      update: {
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
      },
      create: {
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
      },
    });
  }

  // 3. Seed Initial Reviews
  const existingReviews = await prisma.review.count();
  if (existingReviews === 0) {
    await prisma.review.createMany({
      data: [
        {
          initial: "A",
          author: "Ananya R.",
          quote:
            "The outfits are so soft to get and the designs are absolutely beautiful.",
          rating: 5,
        },
        {
          initial: "P",
          author: "Priya S.",
          quote:
            "Love the outfits for my kids! Comfortable, elegant and truly value for money.",
          rating: 5,
        },
        {
          initial: "S",
          author: "Swati M.",
          quote: "So gentle on my baby's skin. Highly recommended.",
          rating: 5,
        },
      ],
    });
  }

  // 4. Seed Admin User (credentials must come from environment variables)
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD?.trim();

  if (!adminEmail || !adminPassword) {
    throw new Error(
      "ADMIN_EMAIL and ADMIN_PASSWORD environment variables must be set before running seed."
    );
  }

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      role: "ADMIN",
    },
    create: {
      name: "Studio Admin",
      email: adminEmail,
      phone: "",
      passwordHash: hashPassword(adminPassword),
      role: "ADMIN",
    },
  });

  console.log("Seeded categories, products, reviews, and admin account.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
