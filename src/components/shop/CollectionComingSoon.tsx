"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/button";

export function CollectionComingSoon({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8">
      <FadeIn className="w-full border border-[var(--border)] bg-[var(--white)] px-6 py-14 sm:px-12 sm:py-20 space-y-6">
        <div className="inline-flex items-center gap-2 border border-[var(--olive)]/30 bg-[var(--bg)] px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--olive)]">
          <Sparkles className="h-3.5 w-3.5" />
          Coming Soon
        </div>

        <h1 className="font-serif text-4xl font-normal tracking-tight text-[var(--text)] sm:text-5xl">
          {title}
        </h1>

        <p className="mx-auto max-w-lg text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          {description}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link href="/kids">
            <Button size="lg" className="gap-2">
              Explore Kids Collection
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/shop">
            <Button variant="outline" size="lg">
              Browse All Collections
            </Button>
          </Link>
        </div>
      </FadeIn>
    </section>
  );
}
