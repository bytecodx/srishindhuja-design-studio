import { NextResponse } from "next/server";
import { z } from "zod";
import {
  createRazorpayOrder,
  getPublicRazorpayKeyId,
  isRazorpayConfigured,
} from "@/lib/payments/razorpay";
import {
  checkRateLimit,
  getClientIp,
  rateLimitResponse,
  verifySameOrigin,
} from "@/lib/security";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  orderId: z.string().min(1),
});

export async function POST(req: Request) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  const ip = getClientIp(req);
  const rl = checkRateLimit(`rzp-create:${ip}`, 15, 60 * 1000);
  if (!rl.allowed) {
    return rateLimitResponse(rl.retryAfterSec);
  }

  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid orderId" }, { status: 400 });
    }

    const order = await prisma.order.findUnique({
      where: { id: parsed.data.orderId },
    });
    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    if (!isRazorpayConfigured()) {
      return NextResponse.json({
        configured: false,
        keyId: null,
        amount: order.total * 100,
        currency: "INR",
        message: "Razorpay keys are not yet configured.",
      });
    }

    const rzpOrder = await createRazorpayOrder({
      amountInr: order.total,
      receipt: order.orderNumber,
      notes: {
        orderId: order.id,
        orderNumber: order.orderNumber,
      },
    });

    await prisma.order.update({
      where: { id: order.id },
      data: { razorpayOrderId: rzpOrder.id },
    });

    return NextResponse.json({
      configured: true,
      keyId: getPublicRazorpayKeyId(),
      razorpayOrderId: rzpOrder.id,
      amount: rzpOrder.amount,
      currency: rzpOrder.currency,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to initialize Razorpay payment" },
      { status: 500 }
    );
  }
}
