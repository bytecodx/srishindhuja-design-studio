import { randomBytes } from "crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { getEffectivePrice, getVariantStock } from "@/data/storefront";
import { sendCustomerInvoiceEmail } from "@/lib/email/resend";
import {
  checkRateLimit,
  getClientIp,
  rateLimitResponse,
  signOrderAccessToken,
  verifySameOrigin,
} from "@/lib/security";
import { calculateShippingINR } from "@/lib/shipping";
import { prisma } from "@/lib/prisma";
import { serializeProduct } from "@/lib/products";

const createOrderSchema = z.object({
  customerName: z.string().trim().min(2).max(100),
  customerEmail: z.string().trim().email().toLowerCase(),
  customerPhone: z.string().trim().min(5).max(30),
  addressLine: z.string().trim().min(4).max(240),
  city: z.string().trim().min(2).max(100),
  state: z.string().trim().max(80).optional().default(""),
  country: z.string().trim().min(2).max(60).default("India"),
  paymentMethod: z.enum(["razorpay"]).default("razorpay"),
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        size: z.string().min(1).max(40),
        color: z.string().min(1).max(60),
        quantity: z.number().int().min(1).max(20),
      })
    )
    .min(1, "Cart cannot be empty"),
});

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const orderNumber = searchParams.get("orderNumber")?.trim().toUpperCase();
  const email = searchParams.get("email")?.trim().toLowerCase();

  // Guest / direct tracking lookup by orderNumber + email (rate limited & PII-minimized)
  if (orderNumber && email) {
    const ip = getClientIp(req);
    const rl = await checkRateLimit(`order-lookup:${ip}`, 20, 60 * 1000);
    if (!rl.allowed) {
      return rateLimitResponse(rl.retryAfterSec);
    }

    const order = await prisma.order.findFirst({
      where: { orderNumber, customerEmail: email },
      select: {
        id: true,
        orderNumber: true,
        city: true,
        country: true,
        paymentMethod: true,
        paymentStatus: true,
        orderStatus: true,
        trackingNumber: true,
        total: true,
        createdAt: true,
        items: {
          select: {
            id: true,
            productName: true,
            size: true,
            color: true,
            unitPrice: true,
            quantity: true,
          },
        },
      },
    });
    return NextResponse.json({ orders: order ? [order] : [] });
  }

  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ orders: [] });
  }

  const orders = await prisma.order.findMany({
    where: {
      OR: [{ userId: user.id }, { customerEmail: user.email }],
    },
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ orders });
}

export async function POST(req: Request) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  const ip = getClientIp(req);
  const rl = await checkRateLimit(`order-create:${ip}`, 10, 60 * 1000);
  if (!rl.allowed) {
    return rateLimitResponse(rl.retryAfterSec);
  }

  try {
    const user = await getCurrentUser();
    const body = await req.json();
    const parsed = createOrderSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid order details" },
        { status: 400 }
      );
    }

    const d = parsed.data;

    const productIds = Array.from(new Set(d.items.map((i) => i.productId)));
    const dbProducts = await prisma.product.findMany({
      where: { id: { in: productIds }, isActive: true },
    });
    const productMap = new Map(
      dbProducts.map((p) => [p.id, serializeProduct(p)])
    );

    const verifiedItems: {
      productId: string;
      productName: string;
      image: string;
      size: string;
      color: string;
      unitPrice: number;
      quantity: number;
    }[] = [];

    let subtotal = 0;

    const unavailableProductIds = Array.from(
      new Set(
        d.items
          .filter((item) => !productMap.has(item.productId))
          .map((item) => item.productId)
      )
    );
    if (unavailableProductIds.length > 0) {
      return NextResponse.json(
        {
          error: "One or more products in your bag are no longer available.",
          unavailableProductIds,
        },
        { status: 400 }
      );
    }

    for (const item of d.items) {
      const prod = productMap.get(item.productId)!;

      const availableStock = getVariantStock(prod, item.size, item.color);
      if (prod.stockMap.length > 0 && availableStock < item.quantity) {
        return NextResponse.json(
          { error: `Insufficient stock for ${prod.name} (${item.size}).` },
          { status: 400 }
        );
      }

      const unitPrice = getEffectivePrice(prod, item.size, item.color);
      subtotal += unitPrice * item.quantity;
      const colorImg = prod.colors.find((c) => c.name === item.color)?.image;

      verifiedItems.push({
        productId: prod.id,
        productName: prod.name,
        image: colorImg || prod.images[0] || "",
        size: item.size,
        color: item.color,
        unitPrice,
        quantity: item.quantity,
      });
    }

    const shippingFee = calculateShippingINR(d.country, d.state);
    const total = subtotal + shippingFee;
    const orderNumber = `SDS-${randomBytes(3).toString("hex").toUpperCase()}`;

    const order = await prisma.order.create({
      data: {
        orderNumber,
        userId: user?.id ?? null,
        customerName: d.customerName,
        customerEmail: d.customerEmail,
        customerPhone: d.customerPhone,
        addressLine: d.addressLine,
        city: d.city,
        state: d.state,
        country: d.country,
        paymentMethod: d.paymentMethod,
        paymentStatus: "PENDING",
        orderStatus: "PLACED",
        subtotal,
        shippingFee,
        total,
        items: {
          create: verifiedItems,
        },
      },
      include: { items: true },
    });

    // Send invoice notice email (gracefully skipped if RESEND_API_KEY is not set)
    const invoiceResult = await sendCustomerInvoiceEmail({
      orderNumber: order.orderNumber,
      customerName: order.customerName,
      customerEmail: order.customerEmail,
      addressLine: order.addressLine,
      city: order.city,
      state: order.state,
      country: order.country,
      paymentStatus: order.paymentStatus,
      subtotal: order.subtotal,
      shippingFee: order.shippingFee,
      total: order.total,
      items: order.items,
    });

    return NextResponse.json(
      {
        order,
        orderAccessToken: signOrderAccessToken(order.id),
        invoiceEmailSent: invoiceResult.sent,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to place order" },
      { status: 500 }
    );
  }
}
