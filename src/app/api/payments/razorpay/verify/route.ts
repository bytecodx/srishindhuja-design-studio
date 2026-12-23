import { NextResponse } from "next/server";
import { z } from "zod";
import { sendCustomerInvoiceEmail } from "@/lib/email/resend";
import { verifyRazorpayPaymentSignature } from "@/lib/payments/razorpay";
import { verifySameOrigin } from "@/lib/security";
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

    if (!order || order.razorpayOrderId !== d.razorpayOrderId) {
      return NextResponse.json(
        { error: "Order mismatch for payment verification" },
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

    if (order.paymentStatus !== "PAID") {
      const updated = await prisma.order.update({
        where: { id: order.id },
        data: {
          paymentStatus: "PAID",
          orderStatus: "CONFIRMED",
          razorpayPaymentId: d.razorpayPaymentId,
        },
        include: { items: true },
      });

      await sendCustomerInvoiceEmail({
        orderNumber: updated.orderNumber,
        customerName: updated.customerName,
        customerEmail: updated.customerEmail,
        addressLine: updated.addressLine,
        city: updated.city,
        state: updated.state,
        country: updated.country,
        paymentStatus: updated.paymentStatus,
        subtotal: updated.subtotal,
        shippingFee: updated.shippingFee,
        total: updated.total,
        items: updated.items,
      });

      return NextResponse.json({ ok: true, order: updated });
    }

    return NextResponse.json({ ok: true, order });
  } catch {
    return NextResponse.json(
      { error: "Payment verification failed" },
      { status: 500 }
    );
  }
}
