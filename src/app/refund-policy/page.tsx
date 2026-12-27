import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FadeIn } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy | Srishindhuja Design Studio",
};

export default function RefundPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <Header />
      <main className="flex-1 mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <FadeIn className="border border-[var(--border)] bg-[var(--white)] p-8 sm:p-10 space-y-6">
          <div className="space-y-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--olive)]">
              Client Care
            </p>
            <h1 className="font-serif text-3xl text-[var(--text)] sm:text-4xl">
              Refund &amp; Cancellation Policy
            </h1>
          </div>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-[var(--text)]">
              Order Cancellations
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">
              [PLACEHOLDER — CLIENT TO CONFIRM: Cancellation window before
              dispatch, e.g. within X hours of placing the order or before the
              order status moves to PACKED/SHIPPED.]
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-[var(--text)]">
              Return &amp; Exchange Window
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">
              [PLACEHOLDER — CLIENT TO CONFIRM: Return/exchange eligibility
              window (e.g. X days from delivery), condition requirements (unworn,
              unwashed, original tags intact), and whether reverse pickup or
              self-shipping applies.]
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-[var(--text)]">
              Refund Timeline
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">
              [PLACEHOLDER — CLIENT TO CONFIRM: Number of business days after
              inspection for refunds to be initiated to the original Razorpay
              payment method, plus bank processing time.]
            </p>
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">
              If a payment succeeds after an item has sold out, the order is
              flagged for a full manual refund to the original payment method.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl text-[var(--text)]">
              Non-Returnable / Excluded Items
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">
              [PLACEHOLDER — CLIENT TO CONFIRM: Exclusions such as custom-tailored
              orders, cut-to-measure fabrics, clearance/sale items, or
              international orders.]
            </p>
          </section>

          <p className="border-t border-[var(--border)] pt-5 text-sm leading-relaxed text-[var(--text-muted)]">
            For cancellation or refund requests, please write to{" "}
            <a
              href="mailto:srisindhujadesignstudio@gmail.com"
              className="text-[var(--olive)] underline"
            >
              srisindhujadesignstudio@gmail.com
            </a>{" "}
            with your order number, or review our{" "}
            <Link href="/shipping" className="text-[var(--olive)] underline">
              Shipping &amp; Returns
            </Link>{" "}
            page.
          </p>
        </FadeIn>
      </main>
      <Footer />
    </div>
  );
}
