import type { PrismaClient } from "@prisma/client";
import type { StoreStockEntry } from "@/data/storefront";
import { sendCustomerInvoiceEmail } from "@/lib/email/resend";
import { prisma } from "@/lib/prisma";

class OutOfStockError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "OutOfStockError";
  }
}

export function deductStockMap(
  stockMap: StoreStockEntry[],
  size: string,
  color: string,
  quantity: number
): { ok: true; nextStockMap: StoreStockEntry[] } | { ok: false } {
  if (stockMap.length === 0) {
    return { ok: true, nextStockMap: stockMap };
  }

  let idx = stockMap.findIndex(
    (st) => st.size === size && st.color === color
  );
  if (idx === -1) {
    idx = stockMap.findIndex((st) => st.size === size);
  }

  if (idx === -1) {
    return { ok: false };
  }

  const target = stockMap[idx];
  if (target.quantity < quantity || quantity <= 0) {
    return { ok: false };
  }

  const nextStockMap = stockMap.map((st, i) =>
    i === idx ? { ...st, quantity: st.quantity - quantity } : st
  );
  return { ok: true, nextStockMap };
}

export async function settlePaidOrder(params: {
  orderId: string;
  razorpayPaymentId: string;
  db?: PrismaClient;
  sendEmail?: boolean;
}) {
  const db = params.db ?? prisma;
  const shouldEmail = params.sendEmail ?? true;

  try {
    const result = await db.$transaction(async (tx) => {
      // Atomic idempotent claim: only one caller (/verify or /webhook) can transition PENDING -> PAID
      const claimed = await tx.order.updateMany({
        where: {
          id: params.orderId,
          paymentStatus: { not: "PAID" },
          orderStatus: {
            notIn: ["CANCELLED", "MANUAL_REFUND_REQUIRED", "REFUNDED"],
          },
        },
        data: {
          paymentStatus: "PAID",
          razorpayPaymentId: params.razorpayPaymentId,
        },
      });

      if (claimed.count === 0) {
        const existing = await tx.order.findUnique({
          where: { id: params.orderId },
          include: { items: true },
        });
        return { status: "ALREADY_SETTLED" as const, order: existing };
      }

      const order = await tx.order.findUnique({
        where: { id: params.orderId },
        include: { items: true },
      });

      if (!order) {
        throw new OutOfStockError("Order not found during settlement");
      }

      for (const item of order.items) {
        let deducted = false;
        for (let attempt = 0; attempt < 4; attempt++) {
          const product = await tx.product.findUnique({
            where: { id: item.productId },
            select: {
              id: true,
              isActive: true,
              stockMapJson: true,
              version: true,
            },
          });

          if (!product || !product.isActive) {
            throw new OutOfStockError(`Product ${item.productId} unavailable`);
          }

          const stockMap = JSON.parse(
            product.stockMapJson || "[]"
          ) as StoreStockEntry[];

          if (stockMap.length === 0) {
            deducted = true;
            break;
          }

          const step = deductStockMap(
            stockMap,
            item.size,
            item.color,
            item.quantity
          );
          if (!step.ok) {
            throw new OutOfStockError(
              `Insufficient stock for ${item.productName} (${item.size})`
            );
          }

          // Conditional update using optimistic version lock
          const updatedProd = await tx.product.updateMany({
            where: { id: product.id, version: product.version },
            data: {
              stockMapJson: JSON.stringify(step.nextStockMap),
              recentPurchaseCount: { increment: item.quantity },
              version: { increment: 1 },
            },
          });

          if (updatedProd.count === 1) {
            deducted = true;
            break;
          }
        }

        if (!deducted) {
          throw new OutOfStockError(
            `Concurrent stock contention for ${item.productName}`
          );
        }
      }

      const confirmed = await tx.order.update({
        where: { id: order.id },
        data: {
          orderStatus: "CONFIRMED",
          stockDeducted: true,
        },
        include: { items: true },
      });

      return { status: "CONFIRMED" as const, order: confirmed };
    });

    if (result.status === "CONFIRMED" && result.order && shouldEmail) {
      await sendCustomerInvoiceEmail({
        orderNumber: result.order.orderNumber,
        customerName: result.order.customerName,
        customerEmail: result.order.customerEmail,
        addressLine: result.order.addressLine,
        city: result.order.city,
        state: result.order.state,
        country: result.order.country,
        paymentStatus: result.order.paymentStatus,
        subtotal: result.order.subtotal,
        shippingFee: result.order.shippingFee,
        total: result.order.total,
        items: result.order.items,
      });
    }

    return result;
  } catch (err) {
    if (err instanceof OutOfStockError) {
      // Payment succeeded but stock ran out: roll back stock changes and flag for manual refund
      const flagged = await db.order.update({
        where: { id: params.orderId },
        data: {
          paymentStatus: "PAID",
          orderStatus: "MANUAL_REFUND_REQUIRED",
          stockDeducted: false,
          razorpayPaymentId: params.razorpayPaymentId,
        },
        include: { items: true },
      });

      return { status: "MANUAL_REFUND_REQUIRED" as const, order: flagged };
    }
    throw err;
  }
}
