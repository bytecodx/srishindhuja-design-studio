"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Heart,
  LogOut,
  MapPin,
  Package,
  Plus,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { useStore } from "@/components/providers/StoreProvider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function AccountContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams.get("redirect");

  const {
    authLoading,
    profile,
    addresses,
    wishlistIds,
    refreshAuth,
    logout,
    addAddress,
    removeAddress,
  } = useStore();

  // Auth form state
  const [authMode, setAuthMode] = useState<"login" | "register" | "reset">(
    redirectTarget === "/reviews" ? "register" : "login"
  );
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPhone, setAuthPhone] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [regStep, setRegStep] = useState<"details" | "otp">("details");
  const [regOtp, setRegOtp] = useState("");
  const [regNotice, setRegNotice] = useState("");
  const [resetCode, setResetCode] = useState("");
  const [resetStep, setResetStep] = useState<"request" | "confirm">("request");
  const [resetNotice, setResetNotice] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authSubmitting, setAuthSubmitting] = useState(false);

  // Profile edit state (null means untouched -> fall back to profile value)
  const [editName, setEditName] = useState<string | null>(null);
  const [editPhone, setEditPhone] = useState<string | null>(null);
  const [profileSaved, setProfileSaved] = useState(false);
  const [profileError, setProfileError] = useState("");

  // Address form state
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addrLabel, setAddrLabel] = useState("Home");
  const [addrFullName, setAddrFullName] = useState("");
  const [addrPhone, setAddrPhone] = useState("");
  const [addrLine1, setAddrLine1] = useState("");
  const [addrCity, setAddrCity] = useState("");
  const [addrState, setAddrState] = useState("");
  const [addrPostal, setAddrPostal] = useState("");
  const [addrCountry, setAddrCountry] = useState("India");

  const currentEditName = editName ?? profile?.name ?? "";
  const currentEditPhone = editPhone ?? profile?.phone ?? "";

  async function handleAuthSubmit(e: React.FormEvent) {
    e.preventDefault();
    setAuthError("");
    setResetNotice("");
    setAuthSubmitting(true);

    try {
      if (authMode === "reset") {
        if (resetStep === "request") {
          const res = await fetch("/api/auth/forgot-password", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: authEmail }),
          });
          const data = await res.json();
          if (!res.ok) {
            setAuthError(data.error || "Unable to send reset code");
            return;
          }
          setResetStep("confirm");
          setResetNotice(data.message);
          return;
        }

        const res = await fetch("/api/auth/reset-password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: authEmail,
            code: resetCode,
            newPassword: authPassword,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          setAuthError(data.error || "Unable to reset password");
          return;
        }
        setAuthMode("login");
        setResetStep("request");
        setAuthPassword("");
        setResetCode("");
        setResetNotice("Password updated. Please sign in with your new password.");
        return;
      }

      if (authMode === "register" && regStep === "details") {
        const otpRes = await fetch("/api/auth/register-otp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: authName,
            email: authEmail,
            phone: authPhone,
          }),
        });
        const otpData = await otpRes.json();
        if (!otpRes.ok) {
          setAuthError(otpData.error || "Unable to send OTP");
          return;
        }
        setRegStep("otp");
        setRegNotice(otpData.message);
        return;
      }

      const endpoint =
        authMode === "register" ? "/api/auth/register" : "/api/auth/login";
      const payload =
        authMode === "register"
          ? {
              name: authName,
              email: authEmail,
              phone: authPhone,
              password: authPassword,
              otp: regOtp,
            }
          : {
              email: authEmail,
              password: authPassword,
            };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Authentication failed");
        return;
      }

      await refreshAuth();
      setAuthPassword("");
      setRegOtp("");
      setRegStep("details");
      setRegNotice("");
      if (redirectTarget && redirectTarget.startsWith("/")) {
        router.push(redirectTarget);
      }
    } catch {
      setAuthError("Network error. Please try again.");
    } finally {
      setAuthSubmitting(false);
    }
  }

  async function handleUpdateProfile(e: React.FormEvent) {
    e.preventDefault();
    setProfileError("");
    const res = await fetch("/api/auth/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: currentEditName, phone: currentEditPhone }),
    });
    const data = await res.json();
    if (!res.ok) {
      setProfileError(data.error || "Unable to update profile");
      return;
    }
    await refreshAuth();
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2000);
  }

  async function handleAddAddress(e: React.FormEvent) {
    e.preventDefault();
    const ok = await addAddress({
      label: addrLabel.trim() || "Home",
      fullName: addrFullName.trim(),
      phone: addrPhone.trim(),
      line1: addrLine1.trim(),
      city: addrCity.trim(),
      state: addrState.trim(),
      postalCode: addrPostal.trim(),
      country: addrCountry.trim() || "India",
    });
    if (ok) {
      setAddrFullName("");
      setAddrPhone("");
      setAddrLine1("");
      setAddrCity("");
      setAddrState("");
      setAddrPostal("");
      setShowAddressForm(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <AnnouncementBar />
      <Header />

      <main className="flex-1">
        {authLoading ? (
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 space-y-6">
            <div className="h-32 animate-pulse rounded-[8px] bg-[var(--cream)]/50" />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="h-64 animate-pulse rounded-[8px] bg-[var(--cream)]/30" />
              <div className="h-64 animate-pulse rounded-[8px] bg-[var(--cream)]/30" />
            </div>
          </div>
        ) : !profile ? (
          /* Signed Out: Neat Editorial Sign-In / Create Account */
          <section
            className="border-b border-[var(--border)] py-12 sm:py-16"
            style={{
              background:
                "linear-gradient(135deg, var(--cream) 0%, var(--mint) 100%)",
            }}
          >
            <div className="mx-auto max-w-md px-4 sm:px-6">
              <FadeIn className="rounded-[8px] border border-[var(--border)] bg-[var(--white)] p-6 sm:p-8 shadow-xs">
                <div className="text-center space-y-1.5 mb-6">
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--olive)]">
                    Srishindhuja Account
                  </p>
                  <h1 className="font-serif text-3xl text-[var(--text)]">
                    {authMode === "login"
                      ? "Welcome Back"
                      : authMode === "register"
                        ? "Create Account"
                        : "Reset Password"}
                  </h1>
                  <p className="text-xs text-[var(--text)]/70">
                    {authMode === "login"
                      ? "Sign in to manage your addresses, orders, wishlist, and reviews."
                      : authMode === "register"
                        ? "Join our family to save addresses, track orders, and post reviews."
                        : "Enter your email to generate a reset code and set a new password."}
                  </p>
                </div>

                {/* Mode Switcher */}
                <div className="mb-6 grid grid-cols-3 gap-1 rounded-[2px] border border-[var(--border)] bg-[var(--bg)] p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("login");
                      setAuthError("");
                      setResetNotice("");
                    }}
                    className={cn(
                      "py-2 text-[11px] font-medium uppercase tracking-[0.08em] transition-colors",
                      authMode === "login"
                        ? "bg-[var(--olive)] text-[var(--white)]"
                        : "text-[var(--text)]/75 hover:text-[var(--text)]"
                    )}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("register");
                      setRegStep("details");
                      setRegNotice("");
                      setAuthError("");
                      setResetNotice("");
                    }}
                    className={cn(
                      "py-2 text-[11px] font-medium uppercase tracking-[0.08em] transition-colors",
                      authMode === "register"
                        ? "bg-[var(--olive)] text-[var(--white)]"
                        : "text-[var(--text)]/75 hover:text-[var(--text)]"
                    )}
                  >
                    Register
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("reset");
                      setResetStep("request");
                      setAuthError("");
                      setResetNotice("");
                    }}
                    className={cn(
                      "py-2 text-[11px] font-medium uppercase tracking-[0.08em] transition-colors",
                      authMode === "reset"
                        ? "bg-[var(--olive)] text-[var(--white)]"
                        : "text-[var(--text)]/75 hover:text-[var(--text)]"
                    )}
                  >
                    Reset
                  </button>
                </div>

                <form onSubmit={handleAuthSubmit} className="space-y-4">
                  {authMode === "register" && (
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-[var(--text)]/80">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        minLength={2}
                        value={authName}
                        onChange={(e) => setAuthName(e.target.value)}
                        placeholder="Ananya Rao"
                        className="h-10 w-full rounded-[8px] border border-[var(--border)] bg-[var(--bg)] px-3 text-sm focus:border-[var(--olive)] focus:outline-none"
                      />
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[var(--text)]/80">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="h-10 w-full rounded-[8px] border border-[var(--border)] bg-[var(--bg)] px-3 text-sm focus:border-[var(--olive)] focus:outline-none"
                    />
                  </div>

                  {authMode === "register" && regStep === "details" && (
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-[var(--text)]/80">
                        Phone Number (optional, for delivery updates)
                      </label>
                      <input
                        type="tel"
                        value={authPhone}
                        onChange={(e) => setAuthPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="h-10 w-full rounded-[8px] border border-[var(--border)] bg-[var(--bg)] px-3 text-sm focus:border-[var(--olive)] focus:outline-none"
                      />
                    </div>
                  )}

                  {authMode === "register" && regStep === "otp" && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-medium text-[var(--text)]/80">
                          6-Digit Verification OTP
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            setRegStep("details");
                            setRegOtp("");
                            setRegNotice("");
                          }}
                          className="text-xs text-[var(--olive)] hover:underline"
                        >
                          Edit details
                        </button>
                      </div>
                      <input
                        type="text"
                        inputMode="numeric"
                        required
                        pattern="\d{6}"
                        maxLength={6}
                        value={regOtp}
                        onChange={(e) => setRegOtp(e.target.value.replace(/\D/g, ""))}
                        placeholder="Enter 6-digit OTP"
                        className="h-10 w-full rounded-[2px] border border-[var(--border)] bg-[var(--bg)] px-3 text-sm tracking-[0.25em] focus:border-[var(--olive)] focus:outline-none"
                      />
                    </div>
                  )}

                  {authMode === "reset" && resetStep === "confirm" && (
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-[var(--text)]/80">
                        Reset Code
                      </label>
                      <input
                        type="text"
                        required
                        value={resetCode}
                        onChange={(e) => setResetCode(e.target.value)}
                        placeholder="Enter 6-character code"
                        className="h-10 w-full rounded-[2px] border border-[var(--border)] bg-[var(--bg)] px-3 text-sm uppercase focus:border-[var(--olive)] focus:outline-none"
                      />
                    </div>
                  )}

                  {(authMode === "login" ||
                    (authMode === "register" && regStep === "details") ||
                    (authMode === "reset" && resetStep === "confirm")) && (
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-[var(--text)]/80">
                        {authMode === "reset" ? "New Password" : "Password"}
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          required
                          minLength={6}
                          value={authPassword}
                          onChange={(e) => setAuthPassword(e.target.value)}
                          placeholder={
                            authMode === "register" || authMode === "reset"
                              ? "At least 6 characters"
                              : "Enter your password"
                          }
                          className="h-10 w-full rounded-[2px] border border-[var(--border)] bg-[var(--bg)] pl-3 pr-10 text-sm focus:border-[var(--olive)] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((s) => !s)}
                          aria-label={
                            showPassword ? "Hide password" : "Show password"
                          }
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
                  )}

                  {(resetNotice || regNotice) && (
                    <p className="border border-[var(--olive)]/40 bg-[var(--bg)] px-3 py-2 text-xs text-[var(--olive)] font-medium">
                      {regNotice || resetNotice}
                    </p>
                  )}

                  {authError && (
                    <p className="rounded-[2px] border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                      {authError}
                    </p>
                  )}

                  <Button
                    type="submit"
                    disabled={authSubmitting}
                    className="w-full"
                  >
                    {authSubmitting
                      ? "Please wait..."
                      : authMode === "login"
                        ? "Sign In"
                        : authMode === "register"
                          ? regStep === "details"
                            ? "Send Verification OTP"
                            : "Verify OTP & Create Account"
                          : resetStep === "request"
                            ? "Get Reset Code"
                            : "Update Password"}
                  </Button>
                </form>

                <div className="mt-6 border-t border-[var(--border)] pt-4 text-center">
                  <Link
                    href="/admin/login"
                    className="text-xs text-[var(--olive)] hover:underline"
                  >
                    Studio Admin? Sign in here
                  </Link>
                </div>
              </FadeIn>
            </div>
          </section>
        ) : (
          /* Signed In: Attractive, Neat Dashboard */
          <>
            <section
              className="border-b border-[var(--border)]"
              style={{
                background:
                  "linear-gradient(135deg, var(--cream) 0%, var(--mint) 100%)",
              }}
            >
              <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
                <FadeIn className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[var(--olive)] font-serif text-2xl text-[var(--white)]">
                    {profile.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--olive)]">
                      {profile.role === "ADMIN"
                        ? "Studio Administrator"
                        : "Member Account"}
                    </p>
                    <h1 className="font-serif text-2xl text-[var(--text)] sm:text-3xl">
                      Hello, {profile.name}
                    </h1>
                    <p className="text-xs text-[var(--text)]/75">
                      {profile.email}
                    </p>
                  </div>
                </FadeIn>

                <FadeIn delay={0.05} className="flex flex-wrap items-center gap-2.5">
                  {redirectTarget === "/reviews" && (
                    <Link href="/reviews">
                      <Button size="sm" className="gap-1.5">
                        Write Your Review
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    </Link>
                  )}
                  {profile.role === "ADMIN" && (
                    <Link href="/admin">
                      <Button variant="outline" size="sm" className="gap-1.5">
                        <ShieldCheck className="h-4 w-4 text-[var(--olive)]" />
                        Admin Dashboard
                      </Button>
                    </Link>
                  )}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={logout}
                    className="gap-1.5"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </Button>
                </FadeIn>
              </div>
            </section>

            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
              {/* Quick Stats */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <FadeIn>
                  <Link
                    href="/account/wishlist"
                    className="flex items-center justify-between rounded-[8px] border border-[var(--border)] bg-[var(--white)] p-5 hover:border-[var(--olive)] transition-colors"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-[var(--cream)]/60 text-[var(--olive)]">
                        <Heart className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Wishlist</p>
                        <p className="text-xs text-[var(--text)]/65">
                          {wishlistIds.length} saved items
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[var(--olive)]" />
                  </Link>
                </FadeIn>

                <FadeIn delay={0.05}>
                  <Link
                    href="/account/orders"
                    className="flex items-center justify-between rounded-[8px] border border-[var(--border)] bg-[var(--white)] p-5 hover:border-[var(--olive)] transition-colors"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-[var(--cream)]/60 text-[var(--olive)]">
                        <Package className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Orders &amp; Tracking</p>
                        <p className="text-xs text-[var(--text)]/65">
                          View order history
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[var(--olive)]" />
                  </Link>
                </FadeIn>

                <FadeIn delay={0.1}>
                  <div className="flex items-center justify-between rounded-[8px] border border-[var(--border)] bg-[var(--white)] p-5">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-[var(--cream)]/60 text-[var(--olive)]">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Saved Addresses</p>
                        <p className="text-xs text-[var(--text)]/65">
                          {addresses.length}{" "}
                          {addresses.length === 1 ? "address" : "addresses"}
                        </p>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              </div>

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Profile Details */}
                <FadeIn className="lg:col-span-5">
                  <form
                    onSubmit={handleUpdateProfile}
                    className="rounded-[8px] border border-[var(--border)] bg-[var(--white)] p-6 space-y-4"
                  >
                    <h2 className="font-serif text-xl text-[var(--text)]">
                      Profile Details
                    </h2>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-[var(--text)]/80">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        minLength={2}
                        value={currentEditName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="h-10 w-full rounded-[8px] border border-[var(--border)] bg-[var(--bg)] px-3 text-sm focus:border-[var(--olive)] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-[var(--text)]/80">
                        Email
                      </label>
                      <input
                        type="email"
                        disabled
                        value={profile.email}
                        className="h-10 w-full rounded-[8px] border border-[var(--border)] bg-[var(--cream)]/30 px-3 text-sm text-[var(--text)]/70"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-[var(--text)]/80">
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={currentEditPhone}
                        onChange={(e) => setEditPhone(e.target.value)}
                        placeholder="+91 ..."
                        className="h-10 w-full rounded-[8px] border border-[var(--border)] bg-[var(--bg)] px-3 text-sm focus:border-[var(--olive)] focus:outline-none"
                      />
                    </div>

                    {profileError && (
                      <p className="text-xs text-red-600">{profileError}</p>
                    )}

                    <Button type="submit" className="w-full gap-2">
                      {profileSaved ? (
                        <>
                          <Check className="h-4 w-4" />
                          Profile Updated
                        </>
                      ) : (
                        "Save Changes"
                      )}
                    </Button>
                  </form>
                </FadeIn>

                {/* Saved Addresses */}
                <FadeIn delay={0.08} className="lg:col-span-7 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-xl text-[var(--text)]">
                      Saved Addresses
                    </h2>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setShowAddressForm((v) => !v)}
                      className="gap-1.5"
                    >
                      <Plus className="h-4 w-4" />
                      Add Address
                    </Button>
                  </div>

                  {showAddressForm && (
                    <form
                      onSubmit={handleAddAddress}
                      className="rounded-[8px] border border-[var(--border)] bg-[var(--white)] p-5 grid grid-cols-1 gap-3 sm:grid-cols-2"
                    >
                      <input
                        type="text"
                        placeholder="Label (Home, Office)"
                        value={addrLabel}
                        onChange={(e) => setAddrLabel(e.target.value)}
                        className="h-10 rounded-[8px] border border-[var(--border)] bg-[var(--bg)] px-3 text-sm"
                      />
                      <input
                        type="text"
                        required
                        placeholder="Full Name"
                        value={addrFullName}
                        onChange={(e) => setAddrFullName(e.target.value)}
                        className="h-10 rounded-[8px] border border-[var(--border)] bg-[var(--bg)] px-3 text-sm"
                      />
                      <input
                        type="tel"
                        placeholder="Phone"
                        value={addrPhone}
                        onChange={(e) => setAddrPhone(e.target.value)}
                        className="h-10 rounded-[8px] border border-[var(--border)] bg-[var(--bg)] px-3 text-sm"
                      />
                      <input
                        type="text"
                        placeholder="Country"
                        value={addrCountry}
                        onChange={(e) => setAddrCountry(e.target.value)}
                        className="h-10 rounded-[8px] border border-[var(--border)] bg-[var(--bg)] px-3 text-sm"
                      />
                      <input
                        type="text"
                        required
                        placeholder="Address Line"
                        value={addrLine1}
                        onChange={(e) => setAddrLine1(e.target.value)}
                        className="h-10 rounded-[8px] border border-[var(--border)] bg-[var(--bg)] px-3 text-sm sm:col-span-2"
                      />
                      <input
                        type="text"
                        required
                        placeholder="City"
                        value={addrCity}
                        onChange={(e) => setAddrCity(e.target.value)}
                        className="h-10 rounded-[8px] border border-[var(--border)] bg-[var(--bg)] px-3 text-sm"
                      />
                      <input
                        type="text"
                        placeholder="State"
                        value={addrState}
                        onChange={(e) => setAddrState(e.target.value)}
                        className="h-10 rounded-[8px] border border-[var(--border)] bg-[var(--bg)] px-3 text-sm"
                      />
                      <input
                        type="text"
                        placeholder="PIN / ZIP Code"
                        value={addrPostal}
                        onChange={(e) => setAddrPostal(e.target.value)}
                        className="h-10 rounded-[8px] border border-[var(--border)] bg-[var(--bg)] px-3 text-sm sm:col-span-2"
                      />
                      <div className="sm:col-span-2 flex gap-2 justify-end pt-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => setShowAddressForm(false)}
                        >
                          Cancel
                        </Button>
                        <Button type="submit" size="sm">
                          Save Address
                        </Button>
                      </div>
                    </form>
                  )}

                  {addresses.length === 0 ? (
                    <div className="rounded-[8px] border border-[var(--border)] bg-[var(--white)] p-8 text-center text-sm text-[var(--text)]/70">
                      <MapPin className="mx-auto mb-2 h-6 w-6 text-[var(--olive)]/60" />
                      No saved addresses yet.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {addresses.map((addr) => (
                        <div
                          key={addr.id}
                          className="rounded-[8px] border border-[var(--border)] bg-[var(--white)] p-4 flex justify-between gap-3"
                        >
                          <div className="text-sm space-y-0.5">
                            <p className="text-xs font-medium uppercase tracking-wider text-[var(--olive)]">
                              {addr.label}
                            </p>
                            <p className="font-medium">{addr.fullName}</p>
                            <p className="text-[var(--text)]/75">
                              {addr.line1}
                            </p>
                            <p className="text-[var(--text)]/75">
                              {addr.city}
                              {addr.state ? `, ${addr.state}` : ""}{" "}
                              {addr.postalCode}
                            </p>
                            <p className="text-[var(--text)]/75">
                              {addr.country}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeAddress(addr.id)}
                            aria-label="Remove address"
                            className="self-start rounded-[8px] p-1.5 text-[var(--text)]/60 hover:bg-[var(--olive)]/10 hover:text-[var(--olive)]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </FadeIn>
              </div>
            </div>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense>
      <AccountContent />
    </Suspense>
  );
}
