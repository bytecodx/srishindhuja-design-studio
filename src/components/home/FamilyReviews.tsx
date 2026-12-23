"use client";

import Link from "next/link";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { useStore } from "@/components/providers/StoreProvider";

export function FamilyReviews() {
  const { reviews } = useStore();
  const visibleReviews = reviews.slice(0, 3);

  return (
    <section
      id="reviews"
      className="border-t border-[var(--border)] bg-[var(--bg)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <FadeIn className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--olive)]">
              Community
            </p>
            <h2 className="mt-1 font-serif text-2xl text-[var(--text)] sm:text-3xl">
              Loved by Our Families
            </h2>
          </div>
          <Link
            href="/reviews"
            className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--olive)] hover:underline"
          >
            SEE ALL REVIEWS
          </Link>
        </FadeIn>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {visibleReviews.map((review, idx) => (
            <FadeIn key={review.id} delay={idx * 0.06}>
              <article className="flex h-full flex-col justify-between rounded-[8px] border border-[var(--border)] bg-[var(--white)] p-6">
                <p className="text-sm leading-relaxed text-[var(--text)]/85 sm:text-base">
                  “{review.quote}”
                </p>

                <div className="mt-6 flex items-center gap-3 border-t border-[var(--border)] pt-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--olive)] text-xs font-medium text-[var(--white)]">
                    {review.initial}
                  </span>
                  <span className="text-sm font-medium text-[var(--text)]">
                    {review.author}
                  </span>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
