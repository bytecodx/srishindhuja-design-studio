import { NextResponse } from "next/server";
import { z } from "zod";
import { verifyRazorpayPaymentSignature } from "@/lib/payments/razorpay";
import { settlePaidOrder } from "@/lib/payments/settle";
import {
  checkRateLimit,
  getClientIp,
  rateLimitResponse,
  verifySameOrigin,
} from "@/lib/security";
import { prisma } from "@/lib/prisma";

const verifySchema = z.object({
  orderId: z.string().min(1),
  razorpayOrderId: z.string().min(1),
  razorpayPaymentId: z.string().min(1),
  razorpaySignature: z.string().min(1),
});

export async function POST(req: Request) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  const ip = getClientIp(req);
  const rl = await checkRateLimit(`rzp-verify:${ip}`, 15, 60 * 1000);
  if (!rl.allowed) {
    return rateLimitResponse(rl.retryAfterSec);
  }

  try {
    const body = await req.json();
    const parsed = verifySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid payment verification payload" },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const order = await prisma.order.findUnique({
      where: { id: d.orderId },
      include: { items: true },
    });

    if (
      !order ||
      !order.razorpayOrderId ||
      order.orderStatus === "CANCELLED" ||
      order.orderStatus === "MANUAL_REFUND_REQUIRED" ||
      order.orderStatus === "REFUNDED" ||
      order.razorpayOrderId !== d.razorpayOrderId
    ) {
      return NextResponse.json(
        { error: "Order mismatch or ineligible status for payment verification" },
        { status: 400 }
      );
    }

    const valid = verifyRazorpayPaymentSignature({
      razorpayOrderId: d.razorpayOrderId,
      razorpayPaymentId: d.razorpayPaymentId,
      razorpaySignature: d.razorpaySignature,
    });

    if (!valid) {
      return NextResponse.json(
        { error: "Invalid Razorpay payment signature" },
        { status: 400 }
      );
    }

    const settlement = await settlePaidOrder({
      orderId: order.id,
      razorpayPaymentId: d.razorpayPaymentId,
    });

    return NextResponse.json({
      ok: true,
      status: settlement.status,
      order: settlement.order,
    });
  } catch {
    return NextResponse.json(
      { error: "Payment verification failed" },
      { status: 500 }
    );
  }
}
