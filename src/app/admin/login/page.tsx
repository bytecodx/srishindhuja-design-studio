"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { useStore } from "@/components/providers/StoreProvider";
import { Button } from "@/components/ui/button";

export default function AdminLoginPage() {
  const router = useRouter();
  const { refreshAuth } = useStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid credentials");
        return;
      }
      if (data.user?.role !== "ADMIN") {
        setError("This account does not have admin access.");
        return;
      }

      await refreshAuth();
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <AnnouncementBar />
      <Header />

      <main
        className="flex-1 flex items-center justify-center px-4 py-14"
        style={{
          background:
            "linear-gradient(135deg, var(--cream) 0%, var(--mint) 100%)",
        }}
      >
        <FadeIn className="w-full max-w-md rounded-[8px] border border-[var(--border)] bg-[var(--white)] p-6 sm:p-8 shadow-xs">
          <div className="text-center space-y-2 mb-6">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[var(--olive)]/10 text-[var(--olive)]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h1 className="font-serif text-2xl text-[var(--text)] sm:text-3xl">
              Studio Admin Login
            </h1>
            <p className="text-xs text-[var(--text)]/70">
              Sign in with your administrator credentials to manage products.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-[var(--text)]/80">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@srishindhujadesignstudio.com"
                className="h-10 w-full rounded-[8px] border border-[var(--border)] bg-[var(--bg)] px-3 text-sm focus:border-[var(--olive)] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-[var(--text)]/80">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="h-10 w-full rounded-[8px] border border-[var(--border)] bg-[var(--bg)] pl-3 pr-10 text-sm focus:border-[var(--olive)] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text)]/55 hover:text-[var(--text)]"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p className="rounded-[6px] border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                {error}
              </p>
            )}

            <Button type="submit" disabled={submitting} className="w-full">
              {submitting ? "Signing in..." : "Sign In to Admin"}
            </Button>
          </form>

          <div className="mt-5 text-center">
            <Link
              href="/account"
              className="text-xs text-[var(--olive)] hover:underline"
            >
              Back to Customer Account
            </Link>
          </div>
        </FadeIn>
      </main>

      <Footer />
    </div>
  );
}
