import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { isSafeImageUrl, verifySameOrigin } from "@/lib/security";
import { prisma } from "@/lib/prisma";
import { serializeProduct } from "@/lib/products";

const updateSchema = z.object({
  name: z.string().trim().min(2).max(160).optional(),
  category: z.string().trim().min(1).max(80).optional(),
  subcategory: z.string().trim().max(80).optional(),
  basePrice: z.number().int().min(1).optional(),
  discount: z.number().int().min(0).max(100000).optional(),
  discountType: z.enum(["percent", "fixed"]).optional(),
  images: z
    .array(
      z
        .string()
        .trim()
        .min(1)
        .refine(isSafeImageUrl, "Image URL must be https:// or /images/...")
    )
    .optional(),
  sizes: z.array(z.string().trim().min(1)).optional(),
  colorName: z.string().trim().optional(),
  colorHex: z
    .string()
    .trim()
    .regex(/^#[0-9a-fA-F]{6}$/, "Invalid hex colour")
    .optional(),
  stockPerSize: z.number().int().min(0).optional(),
  badge: z.string().trim().nullable().optional(),
  isActive: z.boolean().optional(),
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

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }
  const auth = await requireAdmin();
  if ("error" in auth) return auth.error;

  const { id } = await params;
  const existing = await prisma.product.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  const body = await req.json();
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid update data" },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const currentSerialized = serializeProduct(existing);

  const nextSizes = d.sizes
    ? d.sizes.map((name) => ({ name, extraCost: 0 }))
    : currentSerialized.sizes;

  const nextColorName =
    d.colorName ?? currentSerialized.colors[0]?.name ?? "Default";
  const nextColorHex =
    d.colorHex ?? currentSerialized.colors[0]?.hex ?? "#5A6B4D";
  const nextImages = d.images ?? currentSerialized.images;

  const nextColors =
    d.colorName || d.colorHex || d.images
      ? [
          {
            name: nextColorName,
            hex: nextColorHex,
            image: nextImages[0],
            extraCost: 0,
          },
        ]
      : currentSerialized.colors;

  const nextStockMap =
    d.stockPerSize !== undefined || d.sizes || d.colorName
      ? nextSizes.map((s) => ({
          color: nextColorName,
          size: s.name,
          quantity:
            d.stockPerSize ??
            currentSerialized.stockMap[0]?.quantity ??
            5,
        }))
      : currentSerialized.stockMap;

  const updated = await prisma.product.update({
    where: { id },
    data: {
      ...(d.name !== undefined ? { name: d.name } : {}),
      ...(d.category !== undefined ? { category: d.category } : {}),
      ...(d.subcategory !== undefined ? { subcategory: d.subcategory } : {}),
      ...(d.basePrice !== undefined ? { basePrice: d.basePrice } : {}),
      ...(d.discount !== undefined ? { discount: d.discount } : {}),
      ...(d.discountType !== undefined ? { discountType: d.discountType } : {}),
      ...(d.badge !== undefined ? { badge: d.badge } : {}),
      ...(d.isActive !== undefined ? { isActive: d.isActive } : {}),
      imagesJson: JSON.stringify(nextImages),
      colorsJson: JSON.stringify(nextColors),
      sizesJson: JSON.stringify(nextSizes),
      stockMapJson: JSON.stringify(nextStockMap),
    },
  });

  revalidateTag("catalog", { expire: 0 });

  return NextResponse.json({
    product: { ...serializeProduct(updated), isActive: updated.isActive },
  });
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }
  const auth = await requireAdmin();
  if ("error" in auth) return auth.error;

  const { id } = await params;
  const existing = await prisma.product.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  await prisma.product.delete({ where: { id } });
  revalidateTag("catalog", { expire: 0 });
  return NextResponse.json({ ok: true });
}
