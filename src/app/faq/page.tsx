import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FadeIn } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "FAQ | Srishindhuja Design Studio",
  description:
    "Frequently asked questions about sizing, fabric care, shipping, and payments at Srishindhuja Design Studio.",
};

const FAQS = [
  {
    q: "Where do you ship?",
    a: "We ship across India and internationally.",
  },
  {
    q: "How do I choose the right size for children?",
    a: "Each product page includes age-based sizing (0–3m through 6–7yr) and a Size Guide modal. If your child is between sizes, we suggest sizing up.",
  },
  {
    q: "How should I care for handloom cotton and silk blends?",
    a: "We recommend a gentle cold wash separately with mild detergent and drying in shade to preserve fabric softness and weave integrity.",
  },
  {
    q: "How can I contact the studio?",
    a: "You can reach us anytime at srisindhujadesignstudio@gmail.com.",
  },
];

export default function FaqPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <Header />
      <main className="flex-1 mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <FadeIn className="mb-10 border-b border-[var(--border)] pb-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--olive)]">
            Support
          </p>
          <h1 className="mt-1 font-serif text-4xl font-normal text-[var(--text)]">
            Frequently Asked Questions
          </h1>
        </FadeIn>

        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)] bg-[var(--white)] px-6">
          {FAQS.map((item) => (
            <FadeIn key={item.q} className="py-6 space-y-2">
              <h2 className="font-serif text-xl text-[var(--text)]">
                {item.q}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                {item.a}
              </p>
            </FadeIn>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
