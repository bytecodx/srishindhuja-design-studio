import { NextResponse } from "next/server";
import { sendCustomerInvoiceEmail } from "@/lib/email/resend";
import { verifyRazorpayWebhookSignature } from "@/lib/payments/razorpay";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature") ?? "";

    if (!signature || !verifyRazorpayWebhookSignature(rawBody, signature)) {
      return NextResponse.json(
        { error: "Invalid webhook signature" },
        { status: 401 }
      );
    }

    const event = JSON.parse(rawBody) as {
      event?: string;
      payload?: {
        payment?: {
          entity?: {
            id?: string;
            order_id?: string;
          };
        };
      };
    };

    if (event.event === "payment.captured" || event.event === "order.paid") {
      const rzpOrderId = event.payload?.payment?.entity?.order_id;
      const rzpPaymentId = event.payload?.payment?.entity?.id ?? "";

      if (rzpOrderId) {
        const order = await prisma.order.findFirst({
          where: { razorpayOrderId: rzpOrderId },
          include: { items: true },
        });

        // Idempotent: only process once if not yet PAID
        if (order && order.paymentStatus !== "PAID") {
          const updated = await prisma.order.update({
            where: { id: order.id },
            data: {
              paymentStatus: "PAID",
              orderStatus: "CONFIRMED",
              razorpayPaymentId: rzpPaymentId,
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
        }
      }
    }

    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json(
      { error: "Webhook processing error" },
      { status: 500 }
    );
  }
}
