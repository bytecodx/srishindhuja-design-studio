import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FadeIn } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Terms & Conditions | Srishindhuja Design Studio",
};

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <Header />
      <main className="flex-1 mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <FadeIn className="border border-[var(--border)] bg-[var(--white)] p-8 sm:p-10 space-y-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--olive)]">
            Legal
          </p>
          <h1 className="font-serif text-3xl text-[var(--text)] sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm leading-relaxed text-[var(--text-muted)]">
            All garments at Srishindhuja Design Studio are handcrafted in small
            batches. Minor natural variations in weave and colour are part of
            the authenticity of handcrafted textiles.
          </p>
          <p className="text-sm leading-relaxed text-[var(--text-muted)]">
            Orders are billed in INR. For assistance, contact{" "}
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
