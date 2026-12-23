"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Package, Search, Truck } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { useStore } from "@/components/providers/StoreProvider";
import { Button } from "@/components/ui/button";
import { formatINR } from "@/data/storefront";
import { cn } from "@/lib/utils";

interface OrderItemRow {
  id: string;
  productName: string;
  size: string;
  color: string;
  unitPrice: number;
  quantity: number;
}

interface OrderRow {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  addressLine: string;
  city: string;
  country: string;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  trackingNumber: string;
  total: number;
  createdAt: string;
  items: OrderItemRow[];
}

const STEPS = ["PLACED", "CONFIRMED", "PACKED", "SHIPPED", "DELIVERED"];

export default function OrdersPage() {
  const { profile } = useStore();
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [loading, setLoading] = useState(true);

  const [lookupOrder, setLookupOrder] = useState("");
  const [lookupEmail, setLookupEmail] = useState("");
  const [lookupSearched, setLookupSearched] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/orders", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : { orders: [] }))
      .then((data) => {
        if (active && Array.isArray(data.orders)) {
          setOrders(data.orders);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [profile]);

  async function handleTrackLookup(e: React.FormEvent) {
    e.preventDefault();
    if (!lookupOrder.trim() || !lookupEmail.trim()) return;
    setLoading(true);
    setLookupSearched(true);
    try {
      const res = await fetch(
        `/api/orders?orderNumber=${encodeURIComponent(lookupOrder.trim())}&email=${encodeURIComponent(lookupEmail.trim())}`,
        { cache: "no-store" }
      );
      if (res.ok) {
        const data = await res.json();
        setOrders(data.orders ?? []);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <Header />

      <main className="flex-1 mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-14 lg:px-10 space-y-8">
        <FadeIn className="border-b border-[var(--border)] pb-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--olive)]">
            Client Care
          </p>
          <h1 className="mt-1 font-serif text-3xl text-[var(--text)] sm:text-4xl">
            Orders &amp; Tracking
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Track your studio orders and live delivery updates.
          </p>
        </FadeIn>

        {/* Guest / Order Number Lookup */}
        <FadeIn className="border border-[var(--border)] bg-[var(--white)] p-5 sm:p-6">
          <form
            onSubmit={handleTrackLookup}
            className="flex flex-col gap-3 sm:flex-row sm:items-end"
          >
            <div className="flex-1 space-y-1">
              <label className="text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--text-muted)]">
                Order Number
              </label>
              <input
                type="text"
                required
                value={lookupOrder}
                onChange={(e) => setLookupOrder(e.target.value)}
                placeholder="e.g. SDS-123456"
                className="h-10 w-full border border-[var(--border)] bg-[var(--bg)] px-3 text-sm"
              />
            </div>
            <div className="flex-1 space-y-1">
              <label className="text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--text-muted)]">
                Email Address
              </label>
              <input
                type="email"
                required
                value={lookupEmail}
                onChange={(e) => setLookupEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-10 w-full border border-[var(--border)] bg-[var(--bg)] px-3 text-sm"
              />
            </div>
            <Button type="submit" className="gap-2">
              <Search className="h-4 w-4" />
              TRACK ORDER
            </Button>
          </form>
        </FadeIn>

        {loading ? (
          <div className="h-40 animate-pulse border border-[var(--border)] bg-[var(--white)]" />
        ) : orders.length === 0 ? (
          <FadeIn className="border border-[var(--border)] bg-[var(--white)] p-12 text-center space-y-3">
            <Package className="mx-auto h-10 w-10 text-[var(--olive)]/60" />
            <h2 className="font-serif text-2xl text-[var(--text)]">
              {lookupSearched ? "No matching order found" : "No orders yet"}
            </h2>
            <p className="text-sm text-[var(--text-muted)]">
              {profile
                ? "Orders placed with your account will appear here automatically."
                : "Sign in to see your orders, or look up an order by number and email above."}
            </p>
            <div className="pt-3 flex justify-center gap-3">
              <Link href="/shop">
                <Button>EXPLORE COLLECTION</Button>
              </Link>
              {!profile && (
                <Link href="/account">
                  <Button variant="outline">SIGN IN</Button>
                </Link>
              )}
            </div>
          </FadeIn>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => {
              const stepIdx = STEPS.indexOf(order.orderStatus);
              return (
                <FadeIn
                  key={order.id}
                  className="border border-[var(--border)] bg-[var(--white)] p-6 space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--olive)]">
                        {order.orderNumber}
                      </p>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5">
                        Placed{" "}
                        {new Date(order.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}{" "}
                        • {order.paymentMethod.toUpperCase()} ({order.paymentStatus})
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-base font-medium">
                        {formatINR(order.total)}
                      </p>
                      <span className="inline-block bg-[var(--olive)] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--white)]">
                        {order.orderStatus}
                      </span>
                    </div>
                  </div>

                  {/* Tracking Progress */}
                  {order.orderStatus !== "CANCELLED" && (
                    <div className="grid grid-cols-5 gap-2 text-center text-[10px] uppercase tracking-[0.1em]">
                      {STEPS.map((step, i) => {
                        const active = stepIdx >= i;
                        return (
                          <div key={step} className="space-y-1.5">
                            <div
                              className={cn(
                                "h-1.5 w-full",
                                active ? "bg-[var(--olive)]" : "bg-[var(--border)]"
                              )}
                            />
                            <span
                              className={
                                active
                                  ? "font-medium text-[var(--olive)]"
                                  : "text-[var(--text-muted)]"
                              }
                            >
                              {step}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {order.trackingNumber && (
                    <div className="flex items-center gap-2 border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-xs">
                      <Truck className="h-4 w-4 text-[var(--olive)]" />
                      <span>
                        Tracking ID:{" "}
                        <strong className="font-medium">
                          {order.trackingNumber}
                        </strong>
                      </span>
                    </div>
                  )}

                  <div className="divide-y divide-[var(--border)] text-sm">
                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex justify-between py-2.5 gap-3"
                      >
                        <div>
                          <p className="font-medium">{item.productName}</p>
                          <p className="text-xs text-[var(--text-muted)]">
                            Size: {item.size} • Colour: {item.color} • Qty:{" "}
                            {item.quantity}
                          </p>
                        </div>
                        <p className="font-medium">
                          {formatINR(item.unitPrice * item.quantity)}
                        </p>
                      </div>
                    ))}
                  </div>
                </FadeIn>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
