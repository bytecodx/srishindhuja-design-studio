"use client";

import { useState } from "react";
import { Check, Mail } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <Header />
      <main className="flex-1 mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
        <FadeIn className="mb-10 border-b border-[var(--border)] pb-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--olive)]">
            Client Care
          </p>
          <h1 className="mt-1 font-serif text-4xl font-normal text-[var(--text)]">
            Contact Us
          </h1>
          <p className="mt-2 max-w-xl text-sm text-[var(--text-muted)]">
            Questions about sizing, custom orders, or international shipping? We
            are here to help.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <FadeIn className="lg:col-span-5 space-y-6">
            <div className="border border-[var(--border)] bg-[var(--white)] p-6 space-y-4">
              <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[var(--olive)]">
                <Mail className="h-4 w-4" />
                <span>Direct Email</span>
              </div>
              <p className="text-sm text-[var(--text)]">
                <a
                  href="mailto:srisindhujadesignstudio@gmail.com"
                  className="hover:text-[var(--olive)] underline underline-offset-4"
                >
                  srisindhujadesignstudio@gmail.com
                </a>
              </p>
              <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                We typically respond within 1 business day. For order inquiries,
                please include your order reference or registered email.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.08} className="lg:col-span-7">
            <div className="border border-[var(--border)] bg-[var(--white)] p-6 sm:p-8">
              {sent ? (
                <div className="py-10 text-center space-y-3">
                  <Check className="mx-auto h-8 w-8 text-[var(--olive)]" />
                  <h2 className="font-serif text-2xl text-[var(--text)]">
                    Message Received
                  </h2>
                  <p className="text-sm text-[var(--text-muted)]">
                    Thank you for reaching out. Our studio team will reply to
                    your email shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h2 className="font-serif text-2xl text-[var(--text)]">
                    Send an Inquiry
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--text)]">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="h-10 w-full border border-[var(--border)] bg-[var(--bg)] px-3 text-sm focus:border-[var(--olive)] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--text)]">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-10 w-full border border-[var(--border)] bg-[var(--bg)] px-3 text-sm focus:border-[var(--olive)] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--text)]">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full border border-[var(--border)] bg-[var(--bg)] p-3 text-sm focus:border-[var(--olive)] focus:outline-none"
                    />
                  </div>
                  <Button type="submit">SEND MESSAGE</Button>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </main>
      <Footer />
    </div>
  );
}
