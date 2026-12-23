import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FadeIn } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Privacy Policy | Srishindhuja Design Studio",
};

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <Header />
      <main className="flex-1 mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <FadeIn className="border border-[var(--border)] bg-[var(--white)] p-8 sm:p-10 space-y-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--olive)]">
            Legal
          </p>
          <h1 className="font-serif text-3xl text-[var(--text)] sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="text-sm leading-relaxed text-[var(--text-muted)]">
            Srishindhuja Design Studio collects only the information necessary
            to process your orders, manage your account, and provide customer
            support. We never store raw payment card details.
          </p>
          <p className="text-sm leading-relaxed text-[var(--text-muted)]">
            For any privacy or data requests, contact{" "}
            <a
              href="mailto:srisindhujadesignstudio@gmail.com"
              className="text-[var(--olive)] underline"
            >
              srisindhujadesignstudio@gmail.com
            </a>
            .
          </p>
        </FadeIn>
      </main>
      <Footer />
    </div>
  );
}
