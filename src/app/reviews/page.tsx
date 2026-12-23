"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, MessageSquarePlus, Star, UserPlus } from "lucide-react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { useStore } from "@/components/providers/StoreProvider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function ReviewsPage() {
  const { hydrated, reviews, profile, addReview } = useStore();
  const prefersReduced = useReducedMotion();

  const [quote, setQuote] = useState("");
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const hasAccount = Boolean(profile?.name && profile?.email);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!hasAccount || quote.trim().length < 5) return;
    setSubmitError("");
    const res = await addReview({ quote, rating });
    if (!res.ok) {
      setSubmitError(res.error || "Unable to post review");
      return;
    }
    setQuote("");
    setRating(5);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2500);
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <AnnouncementBar />
      <Header />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <FadeIn className="mb-8 border-b border-[var(--border)] pb-5">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--olive)]">
            Community
          </p>
          <h1 className="mt-1 font-serif text-3xl text-[var(--text)] sm:text-4xl">
            Loved by Our Families
          </h1>
          <p className="mt-1.5 text-sm text-[var(--text)]/70">
            {hydrated
              ? `${reviews.length} family ${
                  reviews.length === 1 ? "review" : "reviews"
                }`
              : "Loading reviews..."}
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Write a Review (Account-gated) */}
          <FadeIn className="lg:col-span-4">
            <div className="rounded-[8px] border border-[var(--border)] bg-[var(--white)] p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[var(--olive)]">
                <MessageSquarePlus className="h-4 w-4" />
                <span>Share Your Experience</span>
              </div>

              {!hydrated ? (
                <div className="h-32 animate-pulse rounded-[8px] bg-[var(--cream)]/40" />
              ) : !hasAccount ? (
                <div className="space-y-4">
                  <h2 className="font-serif text-xl text-[var(--text)]">
                    Create an account to post a review
                  </h2>
                  <p className="text-sm leading-relaxed text-[var(--text)]/75">
                    To keep reviews authentic, please create an account or sign
                    in before sharing your feedback.
                  </p>
                  <Link href="/account?redirect=/reviews" className="block">
                    <Button className="w-full gap-2">
                      <UserPlus className="h-4 w-4" />
                      Create Account to Review
                    </Button>
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <h2 className="font-serif text-xl text-[var(--text)]">
                      Write a Review
                    </h2>
                    <p className="mt-0.5 text-xs text-[var(--text)]/70">
                      Posting as{" "}
                      <span className="font-medium text-[var(--text)]">
                        {profile?.name}
                      </span>
                    </p>
                  </div>

                  {/* Rating */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[var(--text)]/80">
                      Rating
                    </label>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          aria-label={`Rate ${star} out of 5`}
                          className="rounded-[6px] p-1 hover:bg-[var(--cream)]/60"
                        >
                          <Star
                            className={cn(
                              "h-5 w-5 transition-colors",
                              star <= rating
                                ? "fill-[var(--olive)] text-[var(--olive)]"
                                : "text-[var(--text)]/25"
                            )}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quote */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="review-quote"
                      className="text-xs font-medium text-[var(--text)]/80"
                    >
                      Your Review
                    </label>
                    <textarea
                      id="review-quote"
                      required
                      minLength={5}
                      rows={4}
                      value={quote}
                      onChange={(e) => setQuote(e.target.value)}
                      placeholder="Tell other families about the fabric, fit, and craftsmanship..."
                      className="w-full rounded-[8px] border border-[var(--border)] bg-[var(--bg)] p-3 text-sm text-[var(--text)] placeholder:text-[var(--text)]/45 focus:border-[var(--olive)] focus:outline-none"
                    />
                  </div>

                  {submitError && (
                    <p className="text-xs text-red-600">{submitError}</p>
                  )}

                  <Button type="submit" className="w-full gap-2">
                    {submitted ? (
                      <>
                        <Check className="h-4 w-4" />
                        Review Posted!
                      </>
                    ) : (
                      "Submit Review"
                    )}
                  </Button>
                </form>
              )}
            </div>
          </FadeIn>

          {/* Right: Reviews List */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <AnimatePresence initial={false}>
                {reviews.map((review) => (
                  <motion.article
                    key={review.id}
                    layout={!prefersReduced}
                    initial={prefersReduced ? undefined : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex h-full flex-col justify-between rounded-[8px] border border-[var(--border)] bg-[var(--white)] p-6"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-3.5 w-3.5 fill-[var(--olive)] text-[var(--olive)]"
                          />
                        ))}
                      </div>
                      <p className="text-sm leading-relaxed text-[var(--text)]/85 sm:text-base">
                        “{review.quote}”
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--olive)] text-xs font-medium text-[var(--white)]">
                          {review.initial}
                        </span>
                        <span className="text-sm font-medium text-[var(--text)]">
                          {review.author}
                        </span>
                      </div>
                      <span className="text-xs text-[var(--text)]/55">
                        {review.createdAt}
                      </span>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
