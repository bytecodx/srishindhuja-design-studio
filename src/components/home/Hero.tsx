"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative flex min-h-[540px] sm:min-h-[620px] lg:min-h-[680px] w-full items-center overflow-hidden border-b border-[var(--border)] bg-[var(--bg)]">
      {/* Translucent Fitted Background Image Behind Hero */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="Srishindhuja Design Studio"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-50"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(235,247,214,0.34) 0%, rgba(235,247,214,0.58) 60%, rgba(235,247,214,0.88) 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-3xl text-center space-y-7">
          {/* Eyebrow */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="inline-flex items-center justify-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-[var(--olive)]"
          >
            <motion.span
              initial={prefersReduced ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
              className="h-px w-6 origin-right bg-[var(--olive)]/60"
              aria-hidden="true"
            />
            <span>Srishindhuja Design Studio</span>
            <motion.span
              initial={prefersReduced ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
              className="h-px w-6 origin-left bg-[var(--olive)]/60"
              aria-hidden="true"
            />
          </motion.div>

          {/* Staggered Editorial Headline */}
          <h1 className="font-serif text-4xl font-normal leading-[1.06] tracking-tight text-[var(--text)] sm:text-6xl lg:text-[4.5rem] drop-shadow-[0_1px_12px_rgba(235,247,214,0.9)]">
            <span className="block overflow-hidden">
              <motion.span
                initial={prefersReduced ? false : { y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
                className="block"
              >
                BEYOND THE
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={prefersReduced ? false : { y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.24, ease: EASE }}
                className="block italic text-[var(--olive)]"
              >
                ORDINARY.
              </motion.span>
            </span>
          </h1>

          {/* Supporting Copy */}
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36, ease: EASE }}
            className="mx-auto max-w-xl text-sm font-medium leading-relaxed text-[var(--text)] sm:text-base drop-shadow-[0_1px_8px_rgba(235,247,214,0.95)]"
          >
            Discover timeless pieces designed for modern living. Thoughtfully
            crafted clothing for women and children, rooted in Indian textile
            heritage.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.46, ease: EASE }}
            className="pt-2 flex flex-wrap items-center justify-center gap-4 sm:gap-6"
          >
            <Link href="/shop">
              <Button size="lg" className="gap-2.5 px-8">
                EXPLORE COLLECTION
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
            <Link
              href="/kids"
              className="inline-flex h-12 items-center border border-[var(--border)] bg-[var(--white)]/90 px-7 text-xs font-medium uppercase tracking-[0.16em] text-[var(--text)] transition-colors hover:border-[var(--olive)] hover:text-[var(--olive)]"
            >
              SHOP KIDS
            </Link>
            <Link
              href="/lookbook"
              className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--text)] underline-offset-4 hover:text-[var(--olive)] hover:underline"
            >
              VIEW LOOKBOOK
            </Link>
          </motion.div>

          {/* Bottom Strip */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.58, ease: EASE }}
            className="mx-auto mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-[var(--text)]/20 pt-7 text-center"
          >
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--olive)]">
                Collections
              </p>
              <p className="mt-1 text-xs font-medium text-[var(--text)]">
                Kids, Women &amp; Men
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--olive)]">
                Heritage
              </p>
              <p className="mt-1 text-xs font-medium text-[var(--text)]">
                Indian Looms
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--olive)]">
                Shipping
              </p>
              <p className="mt-1 text-xs font-medium text-[var(--text)]">
                India &amp; Global
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
