import assert from "assert";
import type { PrismaClient } from "@prisma/client";
import { deductStockMap, settlePaidOrder } from "../src/lib/payments/settle";

interface MockProduct {
  id: string;
  isActive: boolean;
  stockMapJson: string;
  recentPurchaseCount: number;
  version: number;
}

interface MockOrderItem {
  id: string;
  productId: string;
  productName: string;
  image: string;
  size: string;
  color: string;
  unitPrice: number;
  quantity: number;
}

interface MockOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  addressLine: string;
  city: string;
  state: string;
  country: string;
  paymentStatus: string;
  orderStatus: string;
  stockDeducted: boolean;
  razorpayPaymentId: string;
  subtotal: number;
  shippingFee: number;
  total: number;
  items: MockOrderItem[];
}

function createMockDb(initial: {
  products: MockProduct[];
  orders: MockOrder[];
}) {
  let state = {
    products: new Map(initial.products.map((p) => [p.id, { ...p }])),
    orders: new Map(
      initial.orders.map((o) => [
        o.id,
        { ...o, items: o.items.map((i) => ({ ...i })) },
      ])
    ),
  };

  function makeClient(
    productsMap: Map<string, MockProduct>,
    ordersMap: Map<string, MockOrder>
  ) {
    return {
      order: {
        updateMany: async ({
          where,
          data,
        }: {
          where: {
            id: string;
            paymentStatus?: { not: string };
            orderStatus?: { notIn: string[] };
          };
          data: Partial<MockOrder>;
        }) => {
          const o = ordersMap.get(where.id);
          if (!o) return { count: 0 };
          if (where.paymentStatus?.not && o.paymentStatus === where.paymentStatus.not) {
            return { count: 0 };
          }
          if (
            where.orderStatus?.notIn &&
            where.orderStatus.notIn.includes(o.orderStatus)
          ) {
            return { count: 0 };
          }
          Object.assign(o, data);
          return { count: 1 };
        },
        findUnique: async ({ where }: { where: { id: string } }) => {
          const o = ordersMap.get(where.id);
          return o ? { ...o, items: o.items.map((i) => ({ ...i })) } : null;
        },
        update: async ({
          where,
          data,
        }: {
          where: { id: string };
          data: Partial<MockOrder>;
        }) => {
          const o = ordersMap.get(where.id);
          if (!o) throw new Error("Order not found");
          Object.assign(o, data);
          return { ...o, items: o.items.map((i) => ({ ...i })) };
        },
      },
      product: {
        findUnique: async ({ where }: { where: { id: string } }) => {
          const p = productsMap.get(where.id);
          return p ? { ...p } : null;
        },
        updateMany: async ({
          where,
          data,
        }: {
          where: { id: string; version: number };
          data: {
            stockMapJson: string;
            recentPurchaseCount: { increment: number };
            version: { increment: number };
          };
        }) => {
          const p = productsMap.get(where.id);
          if (!p || p.version !== where.version) return { count: 0 };
          p.stockMapJson = data.stockMapJson;
          p.recentPurchaseCount += data.recentPurchaseCount.increment;
          p.version += data.version.increment;
          return { count: 1 };
        },
      },
    };
  }

  let txQueue: Promise<unknown> = Promise.resolve();
  const db = {
    ...makeClient(state.products, state.orders),
    $transaction: async <T>(
      fn: (tx: ReturnType<typeof makeClient>) => Promise<T>
    ): Promise<T> => {
      const run = txQueue.then(async () => {
        const snapProducts = new Map(
          Array.from(state.products.entries()).map(([k, v]) => [k, { ...v }])
        );
        const snapOrders = new Map(
          Array.from(state.orders.entries()).map(([k, v]) => [
            k,
            { ...v, items: v.items.map((i) => ({ ...i })) },
          ])
        );
        const res = await fn(makeClient(snapProducts, snapOrders));
        state = { products: snapProducts, orders: snapOrders };
        return res;
      });
      txQueue = run.catch(() => undefined);
      return run;
    },
    getSnapshot: () => state,
  };

  return db as unknown as PrismaClient & { getSnapshot: () => typeof state };
}

async function main() {
  // 1. deductStockMap never goes below zero
  const baseStock = [{ color: "Charcoal", size: "2-3yr", quantity: 1 }];
  assert.strictEqual(deductStockMap(baseStock, "2-3yr", "Charcoal", 2).ok, false);
  const okStep = deductStockMap(baseStock, "2-3yr", "Charcoal", 1);
  assert.strictEqual(okStep.ok, true);
  if (okStep.ok) {
    assert.strictEqual(okStep.nextStockMap[0].quantity, 0);
  }

  // 2. Two buyers competing for the last item (stock = 1)
  const raceDb = createMockDb({
    products: [
      {
        id: "prod-last-1",
        isActive: true,
        stockMapJson: JSON.stringify([
          { color: "Charcoal", size: "2-3yr", quantity: 1 },
        ]),
        recentPurchaseCount: 0,
        version: 0,
      },
    ],
    orders: [
      {
        id: "ord-buyer-1",
        orderNumber: "SDS-RACE01",
        customerName: "Buyer One",
        customerEmail: "b1@example.com",
        addressLine: "1 Loom Rd",
        city: "Chennai",
        state: "Tamil Nadu",
        country: "India",
        paymentStatus: "PENDING",
        orderStatus: "PLACED",
        stockDeducted: false,
        razorpayPaymentId: "",
        subtotal: 1199,
        shippingFee: 48,
        total: 1247,
        items: [
          {
            id: "item-1",
            productId: "prod-last-1",
            productName: "Last Item Shirt",
            image: "/images/a.jpg",
            size: "2-3yr",
            color: "Charcoal",
            unitPrice: 1199,
            quantity: 1,
          },
        ],
      },
      {
        id: "ord-buyer-2",
        orderNumber: "SDS-RACE02",
        customerName: "Buyer Two",
        customerEmail: "b2@example.com",
        addressLine: "2 Loom Rd",
        city: "Chennai",
        state: "Tamil Nadu",
        country: "India",
        paymentStatus: "PENDING",
        orderStatus: "PLACED",
        stockDeducted: false,
        razorpayPaymentId: "",
        subtotal: 1199,
        shippingFee: 48,
        total: 1247,
        items: [
          {
            id: "item-2",
            productId: "prod-last-1",
            productName: "Last Item Shirt",
            image: "/images/a.jpg",
            size: "2-3yr",
            color: "Charcoal",
            unitPrice: 1199,
            quantity: 1,
          },
        ],
      },
    ],
  });

  const [r1, r2] = await Promise.all([
    settlePaidOrder({
      orderId: "ord-buyer-1",
      razorpayPaymentId: "pay_1",
      db: raceDb,
      sendEmail: false,
    }),
    settlePaidOrder({
      orderId: "ord-buyer-2",
      razorpayPaymentId: "pay_2",
      db: raceDb,
      sendEmail: false,
    }),
  ]);

  assert.strictEqual(r1.status, "CONFIRMED");
  assert.strictEqual(r1.order?.stockDeducted, true);
  assert.strictEqual(r2.status, "MANUAL_REFUND_REQUIRED");
  assert.strictEqual(r2.order?.paymentStatus, "PAID");
  assert.strictEqual(r2.order?.orderStatus, "MANUAL_REFUND_REQUIRED");
  assert.strictEqual(r2.order?.stockDeducted, false);

  const raceProd = raceDb.getSnapshot().products.get("prod-last-1")!;
  const raceStock = JSON.parse(raceProd.stockMapJson) as { quantity: number }[];
  assert.strictEqual(raceStock[0].quantity, 0);
  assert.strictEqual(raceProd.recentPurchaseCount, 1);

  // 3. Repeated webhook + concurrent /verify idempotency (stock deducted once)
  const idemDb = createMockDb({
    products: [
      {
        id: "prod-5",
        isActive: true,
        stockMapJson: JSON.stringify([
          { color: "Olive", size: "4-5yr", quantity: 5 },
        ]),
        recentPurchaseCount: 0,
        version: 0,
      },
    ],
    orders: [
      {
        id: "ord-idem-1",
        orderNumber: "SDS-IDEM01",
        customerName: "Repeat Buyer",
        customerEmail: "rep@example.com",
        addressLine: "3 Loom Rd",
        city: "Coimbatore",
        state: "Tamil Nadu",
        country: "India",
        paymentStatus: "PENDING",
        orderStatus: "PLACED",
        stockDeducted: false,
        razorpayPaymentId: "",
        subtotal: 1299,
        shippingFee: 48,
        total: 1347,
        items: [
          {
            id: "item-3",
            productId: "prod-5",
            productName: "Olive Kurta",
            image: "/images/b.jpg",
            size: "4-5yr",
            color: "Olive",
            unitPrice: 1299,
            quantity: 1,
          },
        ],
      },
    ],
  });

  const concurrent = await Promise.all([
    settlePaidOrder({
      orderId: "ord-idem-1",
      razorpayPaymentId: "pay_idem",
      db: idemDb,
      sendEmail: false,
    }),
    settlePaidOrder({
      orderId: "ord-idem-1",
      razorpayPaymentId: "pay_idem",
      db: idemDb,
      sendEmail: false,
    }),
    settlePaidOrder({
      orderId: "ord-idem-1",
      razorpayPaymentId: "pay_idem",
      db: idemDb,
      sendEmail: false,
    }),
  ]);
  const repeat = await settlePaidOrder({
    orderId: "ord-idem-1",
    razorpayPaymentId: "pay_idem",
    db: idemDb,
    sendEmail: false,
  });

  const confirmedCount = [...concurrent, repeat].filter(
    (r) => r.status === "CONFIRMED"
  ).length;
  assert.strictEqual(confirmedCount, 1);

  const idemProd = idemDb.getSnapshot().products.get("prod-5")!;
  const idemStock = JSON.parse(idemProd.stockMapJson) as { quantity: number }[];
  assert.strictEqual(idemStock[0].quantity, 4);
  assert.strictEqual(idemProd.recentPurchaseCount, 1);

  // 4. MANUAL_REFUND_REQUIRED & REFUNDED orders cannot be settled or deduct stock
  const blockedDb = createMockDb({
    products: [
      {
        id: "prod-blk",
        isActive: true,
        stockMapJson: JSON.stringify([{ color: "Olive", size: "2-3yr", quantity: 3 }]),
        recentPurchaseCount: 0,
        version: 0,
      },
    ],
    orders: [
      {
        id: "ord-manual-ref",
        orderNumber: "SDS-MR01",
        customerName: "Refund User",
        customerEmail: "mr@example.com",
        addressLine: "1 St",
        city: "Erode",
        state: "Tamil Nadu",
        country: "India",
        paymentStatus: "PENDING",
        orderStatus: "MANUAL_REFUND_REQUIRED",
        stockDeducted: false,
        razorpayPaymentId: "",
        subtotal: 999,
        shippingFee: 48,
        total: 1047,
        items: [
          {
            id: "item-mr",
            productId: "prod-blk",
            productName: "Kurta",
            image: "/images/a.jpg",
            size: "2-3yr",
            color: "Olive",
            unitPrice: 999,
            quantity: 1,
          },
        ],
      },
      {
        id: "ord-refunded",
        orderNumber: "SDS-RF01",
        customerName: "Refunded User",
        customerEmail: "rf@example.com",
        addressLine: "2 St",
        city: "Erode",
        state: "Tamil Nadu",
        country: "India",
        paymentStatus: "PENDING",
        orderStatus: "REFUNDED",
        stockDeducted: false,
        razorpayPaymentId: "",
        subtotal: 999,
        shippingFee: 48,
        total: 1047,
        items: [
          {
            id: "item-rf",
            productId: "prod-blk",
            productName: "Kurta",
            image: "/images/a.jpg",
            size: "2-3yr",
            color: "Olive",
            unitPrice: 999,
            quantity: 1,
          },
        ],
      },
    ],
  });

  const mrRes = await settlePaidOrder({
    orderId: "ord-manual-ref",
    razorpayPaymentId: "pay_mr",
    db: blockedDb,
    sendEmail: false,
  });
  const rfRes = await settlePaidOrder({
    orderId: "ord-refunded",
    razorpayPaymentId: "pay_rf",
    db: blockedDb,
    sendEmail: false,
  });
  assert.strictEqual(mrRes.status, "ALREADY_SETTLED");
  assert.strictEqual(rfRes.status, "ALREADY_SETTLED");
  const blkStock = JSON.parse(blockedDb.getSnapshot().products.get("prod-blk")!.stockMapJson) as { quantity: number }[];
  assert.strictEqual(blkStock[0].quantity, 3);

  console.log("ALL CONCURRENCY & WEBHOOK IDEMPOTENCY CHECKS PASSED");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
