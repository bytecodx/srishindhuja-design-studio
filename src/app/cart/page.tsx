"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { useStore } from "@/components/providers/StoreProvider";
import { Button } from "@/components/ui/button";
import { formatINR } from "@/data/storefront";

export default function CartPage() {
  const {
    hydrated,
    cart,
    cartCount,
    cartSubtotal,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useStore();
  const prefersReduced = useReducedMotion();

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <AnnouncementBar />
      <Header />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <FadeIn className="mb-8 flex items-end justify-between border-b border-[var(--border)] pb-5">
          <div>
            <h1 className="font-serif text-3xl text-[var(--text)] sm:text-4xl">
              Shopping Bag
            </h1>
            <p className="mt-1 text-sm text-[var(--text)]/70">
              {hydrated
                ? `${cartCount} ${cartCount === 1 ? "item" : "items"}`
                : "Loading bag..."}
            </p>
          </div>
          {hydrated && cart.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs text-[var(--olive)] hover:underline"
            >
              Clear bag
            </button>
          )}
        </FadeIn>

        {!hydrated ? (
          <div className="space-y-4">
            <div className="h-28 animate-pulse rounded-[8px] bg-[var(--cream)]/40" />
            <div className="h-28 animate-pulse rounded-[8px] bg-[var(--cream)]/40" />
          </div>
        ) : cart.length === 0 ? (
          <FadeIn className="rounded-[8px] border border-[var(--border)] bg-[var(--white)] p-12 text-center">
            <ShoppingBag className="mx-auto h-10 w-10 text-[var(--olive)]/60" />
            <h2 className="mt-4 font-serif text-2xl text-[var(--text)]">
              Your bag is empty
            </h2>
            <p className="mt-2 text-sm text-[var(--text)]/70">
              Explore our handcrafted ethnic wear, kids wear, and muslin
              essentials.
            </p>
            <div className="mt-6">
              <Link href="/shop">
                <Button size="lg" className="gap-2">
                  Explore Collection
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </FadeIn>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Items */}
            <div className="lg:col-span-8 space-y-4">
              <AnimatePresence initial={false}>
                {cart.map((item) => (
                  <motion.div
                    key={item.key}
                    layout={!prefersReduced}
                    initial={prefersReduced ? undefined : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex gap-4 rounded-[8px] border border-[var(--border)] bg-[var(--white)] p-4"
                  >
                    <Link
                      href={`/product/${item.productId}`}
                      className="relative h-28 w-22 shrink-0 overflow-hidden rounded-[8px] border border-[var(--border)] bg-[var(--cream)]/30"
                    >
                      {item.image && (
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="88px"
                          className="object-cover"
                        />
                      )}
                    </Link>

                    <div className="flex flex-1 flex-col justify-between gap-2">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs text-[var(--olive)]">
                            {item.category}
                          </p>
                          <Link
                            href={`/product/${item.productId}`}
                            className="text-sm font-medium text-[var(--text)] hover:text-[var(--olive)]"
                          >
                            {item.name}
                          </Link>
                          <p className="mt-1 text-xs text-[var(--text)]/70">
                            Size: {item.size} • Colour: {item.color}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="rounded-[8px] p-1.5 text-[var(--text)]/60 hover:bg-[var(--olive)]/10 hover:text-[var(--olive)]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="inline-flex items-center rounded-[8px] border border-[var(--border)]">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.key, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            className="px-2.5 py-1.5 text-[var(--text)] hover:text-[var(--olive)]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-8 text-center text-xs font-medium">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.key, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="px-2.5 py-1.5 text-[var(--text)] hover:text-[var(--olive)]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <p className="text-sm font-medium text-[var(--text)]">
                          {formatINR(item.unitPrice * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Summary */}
            <FadeIn delay={0.08} className="lg:col-span-4">
              <div className="rounded-[8px] border border-[var(--border)] bg-[var(--white)] p-6 space-y-5">
                <h2 className="font-serif text-xl text-[var(--text)]">
                  Order Summary
                </h2>

                <div className="space-y-2.5 border-y border-[var(--border)] py-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[var(--text)]/75">Subtotal</span>
                    <span className="font-medium">
                      {formatINR(cartSubtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text)]/75">Shipping</span>
                    <span className="text-[var(--olive)]">
                      Calculated at checkout
                    </span>
                  </div>
                </div>

                <div className="flex justify-between text-base font-medium">
                  <span>Estimated Total</span>
                  <span>{formatINR(cartSubtotal)}</span>
                </div>

                <Link href="/checkout" className="block">
                  <Button className="w-full">PROCEED TO CHECKOUT</Button>
                </Link>

                <Link href="/shop" className="block">
                  <Button variant="outline" className="w-full">
                    Continue Shopping
                  </Button>
                </Link>
              </div>
            </FadeIn>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
