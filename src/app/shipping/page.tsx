import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FadeIn } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Shipping & Returns | Srishindhuja Design Studio",
};

export default function ShippingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <Header />
      <main className="flex-1 mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <FadeIn className="border border-[var(--border)] bg-[var(--white)] p-8 sm:p-10 space-y-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--olive)]">
            Client Care
          </p>
          <h1 className="font-serif text-3xl text-[var(--text)] sm:text-4xl">
            Shipping &amp; Returns
          </h1>
          <p className="text-sm leading-relaxed text-[var(--text-muted)]">
            We offer pan-India and international shipping. Domestic shipping
            within Tamil Nadu is ₹48, and outside Tamil Nadu (rest of India) is
            ₹98. Customs duties for international shipments are payable upon
            delivery where applicable.
          </p>
          <p className="text-sm leading-relaxed text-[var(--text-muted)]">
            For size exchanges or return assistance, please email{" "}
            <a
              href="mailto:srisindhujadesignstudio@gmail.com"
              className="text-[var(--olive)] underline"
            >
              srisindhujadesignstudio@gmail.com
            </a>{" "}
            with your order details.
          </p>
        </FadeIn>
      </main>
      <Footer />
    </div>
  );
}
