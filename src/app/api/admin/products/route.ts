import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { isSafeImageUrl, verifySameOrigin } from "@/lib/security";
import { prisma } from "@/lib/prisma";
import { serializeProduct } from "@/lib/products";

const productPayloadSchema = z.object({
  name: z.string().trim().min(2).max(160),
  category: z.string().trim().min(1).max(80),
  subcategory: z.string().trim().max(80).optional().default(""),
  basePrice: z.number().int().min(1),
  discount: z.number().int().min(0).max(100000).optional().default(0),
  discountType: z.enum(["percent", "fixed"]).optional().default("percent"),
  images: z
    .array(
      z
        .string()
        .trim()
        .min(1)
        .refine(isSafeImageUrl, "Image URL must be https:// or /images/...")
    )
    .optional()
    .default([]),
  sizes: z.array(z.string().trim().min(1)).optional().default(["Standard"]),
  colorName: z.string().trim().optional().default("Default"),
  colorHex: z
    .string()
    .trim()
    .regex(/^#[0-9a-fA-F]{6}$/, "Invalid hex colour")
    .optional()
    .default("#5A6B4D"),
  stockPerSize: z.number().int().min(0).optional().default(5),
  badge: z.string().trim().nullable().optional().default(null),
});

async function requireAdmin() {
  const user = await getCurrentUser();
  if (!user) {
    return { error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  }
  if (user.role !== "ADMIN") {
    return { error: NextResponse.json({ error: "Forbidden" }, { status: 403 }) };
  }
  return { user };
}

export async function GET() {
  const auth = await requireAdmin();
  if ("error" in auth) return auth.error;

  const rows = await prisma.product.findMany({
    orderBy: [{ createdAtMs: "desc" }, { createdAt: "desc" }],
  });

  return NextResponse.json({
    products: rows.map((r) => ({
      ...serializeProduct(r),
      isActive: r.isActive,
    })),
  });
}

export async function POST(req: Request) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }
  const auth = await requireAdmin();
  if ("error" in auth) return auth.error;

  const body = await req.json();
  const parsed = productPayloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid product data" },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const sizes = d.sizes.map((name) => ({ name, extraCost: 0 }));
  const colors = [
    {
      name: d.colorName || "Default",
      hex: d.colorHex || "#5A6B4D",
      image: d.images[0] || undefined,
      extraCost: 0,
    },
  ];
  const stockMap = d.sizes.map((size) => ({
    color: d.colorName || "Default",
    size,
    quantity: d.stockPerSize,
  }));

  const created = await prisma.product.create({
    data: {
      name: d.name,
      category: d.category,
      subcategory: d.subcategory,
      basePrice: d.basePrice,
      discount: d.discount,
      discountType: d.discountType,
      imagesJson: JSON.stringify(d.images),
      colorsJson: JSON.stringify(colors),
      sizesJson: JSON.stringify(sizes),
      stockMapJson: JSON.stringify(stockMap),
      badge: d.badge || null,
      createdAtMs: Date.now(),
      isActive: true,
    },
  });

  revalidateTag("catalog", { expire: 0 });

  return NextResponse.json(
    { product: serializeProduct(created) },
    { status: 201 }
  );
}
