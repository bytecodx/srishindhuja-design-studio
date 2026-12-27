import { NextResponse } from "next/server";
import { verifyRazorpayWebhookSignature } from "@/lib/payments/razorpay";
import { settlePaidOrder } from "@/lib/payments/settle";
import { prisma } from "@/lib/prisma";

const PLACEHOLDER = "paste here Razorpay api";

export async function POST(req: Request) {
  try {
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET?.trim();
    if (!webhookSecret || webhookSecret === PLACEHOLDER) {
      return NextResponse.json(
        { error: "Webhook service is not configured" },
        { status: 503 }
      );
    }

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
            amount?: number;
            currency?: string;
          };
        };
        order?: {
          entity?: {
            id?: string;
            amount_paid?: number;
            currency?: string;
          };
        };
      };
    };

    if (event.event === "payment.captured" || event.event === "order.paid") {
      const paymentEntity = event.payload?.payment?.entity;
      const orderEntity = event.payload?.order?.entity;
      const rzpOrderId = paymentEntity?.order_id ?? orderEntity?.id;
      const rzpPaymentId = paymentEntity?.id ?? "";
      const paidAmount = paymentEntity?.amount ?? orderEntity?.amount_paid;
      const paidCurrency = paymentEntity?.currency ?? orderEntity?.currency;

      if (rzpOrderId) {
        const order = await prisma.order.findFirst({
          where: { razorpayOrderId: rzpOrderId },
          select: { id: true, total: true },
        });

        const amountMatches = order
          ? paidCurrency === "INR" && paidAmount === order.total * 100
          : false;

        if (order && amountMatches) {
          await settlePaidOrder({
            orderId: order.id,
            razorpayPaymentId: rzpPaymentId,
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
