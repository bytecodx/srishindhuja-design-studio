import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import {
  createRazorpayOrder,
  getPublicRazorpayKeyId,
  isRazorpayConfigured,
} from "@/lib/payments/razorpay";
import {
  checkRateLimit,
  getClientIp,
  rateLimitResponse,
  verifyOrderAccessToken,
  verifySameOrigin,
} from "@/lib/security";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  orderId: z.string().min(1),
  orderAccessToken: z.string().optional(),
});

export async function POST(req: Request) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  const ip = getClientIp(req);
  const rl = await checkRateLimit(`rzp-create:${ip}`, 15, 60 * 1000);
  if (!rl.allowed) {
    return rateLimitResponse(rl.retryAfterSec);
  }

  try {
    const [currentUser, body] = await Promise.all([getCurrentUser(), req.json()]);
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

    const isOwner = Boolean(currentUser && order.userId === currentUser.id);
    const hasValidToken = Boolean(
      parsed.data.orderAccessToken &&
        verifyOrderAccessToken(parsed.data.orderAccessToken, order.id)
    );

    if (!isOwner && !hasValidToken) {
      return NextResponse.json(
        { error: "Unauthorized access to order payment" },
        { status: 403 }
      );
    }

    if (order.paymentStatus === "PAID" || order.orderStatus === "CANCELLED") {
      return NextResponse.json(
        { error: "Order is already paid or cancelled" },
        { status: 400 }
      );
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

    // Reuse existing Razorpay order if already initialized for this unpaid order
    if (order.razorpayOrderId) {
      return NextResponse.json({
        configured: true,
        keyId: getPublicRazorpayKeyId(),
        razorpayOrderId: order.razorpayOrderId,
        amount: order.total * 100,
        currency: "INR",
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
