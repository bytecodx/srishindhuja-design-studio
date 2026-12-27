"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, Search, User, ShoppingBag, X, Heart } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "NEW ARRIVALS", href: "/new-arrivals" },
  { label: "KIDS", href: "/kids" },
  { label: "KIDS — BOY", href: "/kids?gender=boy" },
  { label: "KIDS — GIRL", href: "/kids?gender=girl" },
  { label: "WOMEN", href: "/women" },
  { label: "MEN", href: "/men" },
  { label: "SIX YARDS", href: "/six-yards" },
  { label: "COLLECTIONS", href: "/shop" },
  { label: "LOOKBOOK", href: "/lookbook" },
  { label: "OUR STORY", href: "/my-story" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { hydrated, cartCount, wishlistIds } = useStore();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full border-b transition-colors duration-200",
          scrolled
            ? "bg-[var(--white)]/95 backdrop-blur-sm border-[var(--border)]"
            : "bg-[var(--bg)] border-[var(--border)]"
        )}
      >
        <div className="mx-auto grid h-16 sm:h-[72px] max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 sm:px-6 lg:px-10">
          {/* Left: Mobile & Desktop Menu + Compact Desktop Links */}
          <div className="flex items-center gap-4 min-w-0">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center text-[var(--text)] hover:text-[var(--olive)] transition-colors"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <nav
              aria-label="Primary"
              className="hidden lg:flex items-center gap-5 xl:gap-6 text-[11px] font-medium uppercase tracking-[0.15em] text-[var(--text)]"
            >
              <Link
                href="/new-arrivals"
                className="whitespace-nowrap transition-colors hover:text-[var(--olive)]"
              >
                NEW ARRIVALS
              </Link>
              <Link
                href="/kids"
                className="whitespace-nowrap transition-colors hover:text-[var(--olive)]"
              >
                KIDS
              </Link>
              <Link
                href="/women"
                className="whitespace-nowrap transition-colors hover:text-[var(--olive)]"
              >
                WOMEN
              </Link>
              <Link
                href="/six-yards"
                className="hidden xl:inline whitespace-nowrap transition-colors hover:text-[var(--olive)]"
              >
                SIX YARDS
              </Link>
              <Link
                href="/men"
                className="hidden xl:inline whitespace-nowrap transition-colors hover:text-[var(--olive)]"
              >
                MEN
              </Link>
            </nav>
          </div>

          {/* Centre: Brand Logo (Always Centred on Mobile & Desktop) */}
          <Link
            href="/"
            aria-label="Srishindhuja Design Studio Home"
            className="flex items-center justify-center px-2"
          >
            <Image
              src="/logo-v2.png"
              alt="Srishindhuja Design Studio"
              width={160}
              height={84}
              priority
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </Link>

          {/* Right: Desktop Links + Utility Icons (Mobile shows Bag only for clean spacing) */}
          <div className="flex items-center justify-end gap-1 sm:gap-2 min-w-0">
            <div className="hidden xl:flex items-center gap-5 mr-3 text-[11px] font-medium uppercase tracking-[0.15em] text-[var(--text)]">
              <Link
                href="/lookbook"
                className="whitespace-nowrap transition-colors hover:text-[var(--olive)]"
              >
                LOOKBOOK
              </Link>
              <Link
                href="/my-story"
                className="whitespace-nowrap transition-colors hover:text-[var(--olive)]"
              >
                OUR STORY
              </Link>
            </div>

            <Link
              href="/shop?focus=search"
              aria-label="Search"
              className="hidden sm:inline-flex h-11 w-11 items-center justify-center text-[var(--text)] hover:text-[var(--olive)] transition-colors"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </Link>
            <Link
              href="/account/wishlist"
              aria-label="Wishlist"
              className="relative hidden sm:inline-flex h-11 w-11 items-center justify-center text-[var(--text)] hover:text-[var(--olive)] transition-colors"
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {hydrated && wishlistIds.length > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--olive)] px-1 text-[9px] font-medium text-[var(--white)]">
                  {wishlistIds.length}
                </span>
              )}
            </Link>
            <Link
              href="/account"
              aria-label="Account"
              className="hidden sm:inline-flex h-11 w-11 items-center justify-center text-[var(--text)] hover:text-[var(--olive)] transition-colors"
            >
              <User className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </Link>
            <Link
              href="/cart"
              aria-label="Shopping bag"
              className="relative inline-flex h-11 w-11 items-center justify-center text-[var(--text)] hover:text-[var(--olive)] transition-colors"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {hydrated && cartCount > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--olive)] px-1 text-[9px] font-medium text-[var(--white)]">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Slide-out Navigation Drawer (Mobile & Desktop) */}
      <AnimatePresence>
        {menuOpen && (
          <div
            className="fixed inset-0 z-50 flex"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-[var(--text)]/40"
              onClick={() => setMenuOpen(false)}
            />
            <motion.aside
              initial={prefersReduced ? undefined : { x: "-100%" }}
              animate={{ x: 0 }}
              exit={prefersReduced ? undefined : { x: "-100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full w-full max-w-xs sm:max-w-sm flex-col bg-[var(--bg)] border-r border-[var(--border)] p-6 overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-5 border-b border-[var(--border)]">
                <Image
                  src="/logo-v2.png"
                  alt="Srishindhuja Design Studio"
                  width={137}
                  height={71}
                  className="h-[38px] w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center text-[var(--text)] hover:text-[var(--olive)]"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>

              <nav className="mt-4 space-y-0.5 flex-1">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[46px] items-center text-sm font-medium uppercase tracking-[0.16em] text-[var(--text)] border-b border-[var(--border)]/60 hover:text-[var(--olive)]"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-6 space-y-1 pt-4 border-t border-[var(--border)]">
                <Link
                  href="/shop?focus=search"
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center gap-3 text-sm text-[var(--text)] hover:text-[var(--olive)]"
                >
                  <Search className="h-4 w-4" strokeWidth={1.5} />
                  Search Collection
                </Link>
                <Link
                  href="/account/wishlist"
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center gap-3 text-sm text-[var(--text)] hover:text-[var(--olive)]"
                >
                  <Heart className="h-4 w-4" strokeWidth={1.5} />
                  Wishlist{" "}
                  {hydrated && wishlistIds.length > 0
                    ? `(${wishlistIds.length})`
                    : ""}
                </Link>
                <Link
                  href="/account"
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center gap-3 text-sm text-[var(--text)] hover:text-[var(--olive)]"
                >
                  <User className="h-4 w-4" strokeWidth={1.5} />
                  Account
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center gap-3 text-sm text-[var(--text-muted)] hover:text-[var(--olive)]"
                >
                  Contact &amp; Support
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
