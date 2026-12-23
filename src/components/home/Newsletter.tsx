"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/button";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <section className="border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6 sm:py-20">
        <FadeIn className="space-y-4">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--olive)]">
            Newsletter
          </p>
          <h2 className="font-serif text-3xl font-normal text-[var(--text)] sm:text-4xl">
            STAY IN THE LOOP.
          </h2>
          <p className="text-sm text-[var(--text-muted)]">
            Be the first to know about new collections, seasonal weaves, and
            studio releases.
          </p>

          {subscribed ? (
            <div className="mx-auto mt-6 inline-flex items-center gap-2 border border-[var(--olive)] bg-[var(--white)] px-5 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[var(--olive)]">
              <Check className="h-4 w-4" />
              Thank you for subscribing
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-6 flex max-w-md flex-col gap-2.5 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="h-11 flex-1 rounded-[2px] border border-[var(--border)] bg-[var(--white)] px-4 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--olive)] focus:outline-none"
              />
              <Button type="submit">SUBSCRIBE</Button>
            </form>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
