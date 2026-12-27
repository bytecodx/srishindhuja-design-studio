import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { verifySameOrigin } from "@/lib/security";
import { prisma } from "@/lib/prisma";

const updateSchema = z.object({
  orderStatus: z
    .enum([
      "PLACED",
      "CONFIRMED",
      "PACKED",
      "SHIPPED",
      "DELIVERED",
      "CANCELLED",
      "MANUAL_REFUND_REQUIRED",
      "REFUNDED",
    ])
    .optional(),
  paymentStatus: z.enum(["PENDING", "PAID"]).optional(),
  trackingNumber: z.string().trim().max(100).optional(),
});

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await params;
  const body = await req.json();
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid order update" },
      { status: 400 }
    );
  }

  const updated = await prisma.order.update({
    where: { id },
    data: {
      ...(parsed.data.orderStatus !== undefined
        ? { orderStatus: parsed.data.orderStatus }
        : {}),
      ...(parsed.data.paymentStatus !== undefined
        ? { paymentStatus: parsed.data.paymentStatus }
        : {}),
      ...(parsed.data.trackingNumber !== undefined
        ? { trackingNumber: parsed.data.trackingNumber }
        : {}),
    },
    include: { items: true },
  });

  return NextResponse.json({ order: updated });
}
