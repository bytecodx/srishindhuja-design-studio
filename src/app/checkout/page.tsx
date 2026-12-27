"use client";

import { useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { ArrowLeft, CheckCircle2, ShieldCheck } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { useStore } from "@/components/providers/StoreProvider";
import { Button } from "@/components/ui/button";
import { formatINR } from "@/data/storefront";
import { INDIAN_STATES, calculateShippingINR } from "@/lib/shipping";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (
        event: string,
        handler: (response: { error?: { description?: string } }) => void
      ) => void;
    };
  }
}

export default function CheckoutPage() {
  const {
    hydrated,
    cart,
    cartSubtotal,
    profile,
    addresses,
    clearCart,
    removeFromCart,
  } = useStore();
  const savedAddr = addresses[0];
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [country, setCountry] = useState("India");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [pendingOrder, setPendingOrder] = useState<{
    order: {
      id: string;
      orderNumber: string;
      total: number;
      customerEmail: string;
      paymentStatus: string;
    };
    orderAccessToken: string;
  } | null>(null);
  const [placedOrder, setPlacedOrder] = useState<{
    orderNumber: string;
    total: number;
    customerEmail: string;
    paymentStatus: string;
    razorpayStaging?: boolean;
  } | null>(null);

  const effectiveState = state || savedAddr?.state || "Tamil Nadu";
  const isIndia = country.trim().toLowerCase() === "india";
  const shippingFee = calculateShippingINR(country, effectiveState);
  const total = cartSubtotal + (cart.length > 0 ? shippingFee : 0);

  async function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault();
    if (cart.length === 0) return;
    setError("");
    setSubmitting(true);

    try {
      const customerName =
        fullName.trim() || savedAddr?.fullName || profile?.name || "";
      const customerEmail = email.trim() || profile?.email || "";
      const customerPhone =
        phone.trim() || savedAddr?.phone || profile?.phone || "";
      const customerAddress = address.trim() || savedAddr?.line1 || "";
      const customerCity = city.trim() || savedAddr?.city || "";

      let createdOrder = pendingOrder?.order;
      let orderAccessToken = pendingOrder?.orderAccessToken;

      if (!createdOrder || !orderAccessToken) {
        // 1. Create server-validated order in DB
        const orderRes = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            customerName,
            customerEmail,
            customerPhone,
            addressLine: customerAddress,
            city: customerCity,
            state: isIndia ? effectiveState : "",
            country,
            paymentMethod: "razorpay",
            items: cart.map((i) => ({
              productId: i.productId,
              size: i.size,
              color: i.color,
              quantity: i.quantity,
            })),
          }),
        });
        const orderData = await orderRes.json();
        if (!orderRes.ok) {
          if (
            Array.isArray(orderData.unavailableProductIds) &&
            orderData.unavailableProductIds.length > 0
          ) {
            const unavailableSet = new Set<string>(
              orderData.unavailableProductIds
            );
            const removedItems = cart.filter((item) =>
              unavailableSet.has(item.productId)
            );
            removedItems.forEach((item) => removeFromCart(item.key));
            const removedNames = Array.from(
              new Set(removedItems.map((item) => item.name))
            );
            setError(
              removedNames.length > 0
                ? `Removed unavailable item(s) from your bag: ${removedNames.join(", ")}. Please review your bag and try again.`
                : orderData.error || "Unable to place order"
            );
          } else {
            setError(orderData.error || "Unable to place order");
          }
          return;
        }

        createdOrder = orderData.order;
        orderAccessToken = orderData.orderAccessToken;
        if (createdOrder && orderAccessToken) {
          setPendingOrder({ order: createdOrder, orderAccessToken });
        }
      }

      if (!createdOrder || !orderAccessToken) {
        setError("Unable to initialize order.");
        return;
      }

      // 2. Initialize Razorpay order (reuses existing razorpayOrderId on retry)
      const rzpRes = await fetch("/api/payments/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: createdOrder.id,
          orderAccessToken,
        }),
      });
      const rzpData = await rzpRes.json();

      if (!rzpRes.ok) {
        setError(rzpData.error || "Unable to start Razorpay payment");
        return;
      }

      // If Razorpay API keys are not pasted yet, record order in staging mode
      if (!rzpData.configured || !window.Razorpay) {
        setPlacedOrder({
          orderNumber: createdOrder.orderNumber,
          total: createdOrder.total,
          customerEmail: createdOrder.customerEmail,
          paymentStatus: createdOrder.paymentStatus,
          razorpayStaging: true,
        });
        clearCart();
        return;
      }

      // 3. Open Razorpay Checkout Modal
      const rzp = new window.Razorpay({
        key: rzpData.keyId,
        amount: rzpData.amount,
        currency: rzpData.currency,
        name: "Srishindhuja Design Studio",
        description: `Order ${createdOrder.orderNumber}`,
        order_id: rzpData.razorpayOrderId,
        prefill: {
          name: customerName,
          email: customerEmail,
          contact: customerPhone,
        },
        theme: { color: "#5A6B4D" },
        modal: {
          ondismiss: () => {
            setError(
              "Payment cancelled. You can try again whenever you are ready."
            );
          },
        },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          const verifyRes = await fetch("/api/payments/razorpay/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              orderId: createdOrder.id,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            }),
          });
          const verifyData = await verifyRes.json();
          if (verifyRes.ok && verifyData.ok) {
            setPendingOrder(null);
            setPlacedOrder({
              orderNumber: verifyData.order.orderNumber,
              total: verifyData.order.total,
              customerEmail: verifyData.order.customerEmail,
              paymentStatus: verifyData.order.paymentStatus,
            });
            clearCart();
          } else {
            setError(
              verifyData.error ||
                "Payment could not be verified. Please contact support."
            );
          }
        },
      });
      rzp.on("payment.failed", (resp) => {
        setError(
          resp?.error?.description || "Payment failed. Please try again."
        );
      });
      rzp.open();
    } catch {
      setError("Network error while placing order.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        strategy="afterInteractive"
      />
      <Header />
      <main className="flex-1 mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-14 lg:px-10">
        <FadeIn className="mb-8 border-b border-[var(--border)] pb-5 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--olive)]">
              Checkout
            </p>
            <h1 className="mt-1 font-serif text-3xl text-[var(--text)] sm:text-4xl">
              Complete Your Order
            </h1>
          </div>
          <Link
            href="/cart"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[var(--olive)] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Bag
          </Link>
        </FadeIn>

        {!hydrated ? (
          <div className="h-48 animate-pulse bg-[var(--white)] border border-[var(--border)]" />
        ) : placedOrder ? (
          <FadeIn className="mx-auto max-w-lg border border-[var(--border)] bg-[var(--white)] p-10 text-center space-y-4">
            <CheckCircle2 className="mx-auto h-10 w-10 text-[var(--olive)]" />
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--olive)]">
              Order {placedOrder.orderNumber} • {placedOrder.paymentStatus}
            </p>
            <h2 className="font-serif text-3xl text-[var(--text)]">
              Thank You for Your Order
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">
              Your order ({formatINR(placedOrder.total)}) has been recorded, and
              an invoice notice is sent to{" "}
              <strong className="font-medium text-[var(--text)]">
                {placedOrder.customerEmail}
              </strong>
              .
              {placedOrder.razorpayStaging &&
                " (Razorpay is currently in staging until live/test keys are added in .env.)"}
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link href="/account/orders">
                <Button>TRACK ORDER</Button>
              </Link>
              <Link href="/shop">
                <Button variant="outline">CONTINUE SHOPPING</Button>
              </Link>
            </div>
          </FadeIn>
        ) : cart.length === 0 ? (
          <FadeIn className="border border-[var(--border)] bg-[var(--white)] p-12 text-center space-y-4">
            <h2 className="font-serif text-2xl text-[var(--text)]">
              Your bag is empty
            </h2>
            <Link href="/shop">
              <Button>EXPLORE COLLECTION</Button>
            </Link>
          </FadeIn>
        ) : (
          <form
            onSubmit={handlePlaceOrder}
            className="grid grid-cols-1 gap-8 lg:grid-cols-12"
          >
            <FadeIn className="lg:col-span-7 border border-[var(--border)] bg-[var(--white)] p-6 sm:p-8 space-y-5">
              <h2 className="font-serif text-2xl text-[var(--text)]">
                Shipping Details
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={fullName || profile?.name || ""}
                  onChange={(e) => setFullName(e.target.value)}
                  className="h-10 border border-[var(--border)] bg-[var(--bg)] px-3 text-sm"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address (for invoice)"
                  value={email || profile?.email || ""}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-10 border border-[var(--border)] bg-[var(--bg)] px-3 text-sm"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone Number"
                  value={phone || profile?.phone || ""}
                  onChange={(e) => setPhone(e.target.value)}
                  className="h-10 border border-[var(--border)] bg-[var(--bg)] px-3 text-sm"
                />
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="h-10 border border-[var(--border)] bg-[var(--bg)] px-3 text-sm"
                >
                  <option value="India">India</option>
                  <option value="United States">United States</option>
                  <option value="United Kingdom">United Kingdom</option>
                  <option value="United Arab Emirates">
                    United Arab Emirates
                  </option>
                  <option value="Singapore">Singapore</option>
                </select>
                {isIndia && (
                  <select
                    value={effectiveState}
                    onChange={(e) => setState(e.target.value)}
                    aria-label="State"
                    className="h-10 border border-[var(--border)] bg-[var(--bg)] px-3 text-sm sm:col-span-2"
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}{" "}
                        {st === "Tamil Nadu"
                          ? "(₹48 shipping)"
                          : "(₹98 shipping)"}
                      </option>
                    ))}
                  </select>
                )}
                <input
                  type="text"
                  required
                  placeholder="Street Address"
                  value={address || savedAddr?.line1 || ""}
                  onChange={(e) => setAddress(e.target.value)}
                  className="h-10 border border-[var(--border)] bg-[var(--bg)] px-3 text-sm sm:col-span-2"
                />
                <input
                  type="text"
                  required
                  placeholder="City & Postal Code"
                  value={city || savedAddr?.city || ""}
                  onChange={(e) => setCity(e.target.value)}
                  className="h-10 border border-[var(--border)] bg-[var(--bg)] px-3 text-sm sm:col-span-2"
                />
              </div>

              <div className="border-t border-[var(--border)] pt-5 space-y-3">
                <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--olive)]">
                  Payment Method
                </h3>
                <div className="flex items-center justify-between gap-3 border border-[var(--olive)] bg-[var(--bg)] p-3.5 text-sm">
                  <span>Razorpay Secure Checkout (Cards, UPI, NetBanking)</span>
                  <span className="text-[11px] uppercase tracking-[0.12em] text-[var(--olive)] font-medium">
                    INR
                  </span>
                </div>
              </div>
            </FadeIn>

            <FadeIn
              delay={0.08}
              className="lg:col-span-5 border border-[var(--border)] bg-[var(--white)] p-6 sm:p-8 space-y-5 self-start"
            >
              <h2 className="font-serif text-2xl text-[var(--text)]">
                Order Summary
              </h2>
              <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                {cart.map((item) => (
                  <div
                    key={item.key}
                    className="flex justify-between gap-3 py-3 text-sm"
                  >
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-xs text-[var(--text-muted)]">
                        {item.size} • {item.color} × {item.quantity}
                      </p>
                    </div>
                    <p className="font-medium">
                      {formatINR(item.unitPrice * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[var(--text-muted)]">Subtotal</span>
                  <span>{formatINR(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--text-muted)]">
                    Shipping ({isIndia ? effectiveState : country})
                  </span>
                  <span>{formatINR(shippingFee)}</span>
                </div>
                <div className="flex justify-between border-t border-[var(--border)] pt-3 text-base font-medium">
                  <span>Total (Charged in INR)</span>
                  <span>{formatINR(total)}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <ShieldCheck className="h-4 w-4 text-[var(--olive)] shrink-0" />
                <span>
                  All prices are calculated server-side in INR. An invoice is
                  emailed to your address upon checkout.
                </span>
              </div>

              {error && (
                <p className="border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                size="lg"
                disabled={submitting}
                className="w-full"
              >
                {submitting
                  ? "OPENING RAZORPAY..."
                  : `PAY ${formatINR(total)} WITH RAZORPAY`}
              </Button>

              <p className="text-center text-[11px] text-[var(--text-muted)]">
                By placing your order, you agree to our{" "}
                <Link
                  href="/refund-policy"
                  className="text-[var(--olive)] underline"
                >
                  Refund &amp; Cancellation Policy
                </Link>{" "}
                and{" "}
                <Link href="/terms" className="text-[var(--olive)] underline">
                  Terms &amp; Conditions
                </Link>
                .
              </p>
            </FadeIn>
          </form>
        )}
      </main>
      <Footer />
    </div>
  );
}
