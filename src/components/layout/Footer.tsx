import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--white)] text-[var(--text)]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:px-10">
        {/* Brand */}
        <div className="space-y-4 lg:col-span-4">
          <Link href="/" className="inline-block">
            <Image
              src="/logo-v2.png"
              alt="Srishindhuja Design Studio"
              width={144}
              height={75}
              className="h-11 w-auto object-contain"
            />
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-[var(--text-muted)]">
            Celebrating heritage, weaving dreams in Indian art and timeless
            fashion.
          </p>
        </div>

        {/* Collections */}
        <div className="lg:col-span-2">
          <h3 className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--olive)] mb-4">
            Collections
          </h3>
          <ul className="space-y-2.5 text-sm text-[var(--text)]/85">
            <li>
              <Link href="/new-arrivals" className="hover:text-[var(--olive)]">
                New Arrivals
              </Link>
            </li>
            <li>
              <Link href="/kids?gender=boy" className="hover:text-[var(--olive)]">
                Kids — Boy
              </Link>
            </li>
            <li>
              <Link href="/kids?gender=girl" className="hover:text-[var(--olive)]">
                Kids — Girl
              </Link>
            </li>
            <li>
              <Link href="/women" className="hover:text-[var(--olive)]">
                Women
              </Link>
            </li>
            <li>
              <Link href="/six-yards" className="hover:text-[var(--olive)]">
                Six Yards
              </Link>
            </li>
            <li>
              <Link href="/men" className="hover:text-[var(--olive)]">
                Men
              </Link>
            </li>
            <li>
              <Link href="/shop" className="hover:text-[var(--olive)]">
                Shop All
              </Link>
            </li>
            <li>
              <Link href="/lookbook" className="hover:text-[var(--olive)]">
                Lookbook
              </Link>
            </li>
          </ul>
        </div>

        {/* Client Care */}
        <div className="lg:col-span-3">
          <h3 className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--olive)] mb-4">
            Client Care
          </h3>
          <ul className="space-y-2.5 text-sm text-[var(--text)]/85">
            <li>
              <Link href="/my-story" className="hover:text-[var(--olive)]">
                Our Story
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[var(--olive)]">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-[var(--olive)]">
                FAQ
              </Link>
            </li>
            <li>
              <Link href="/shipping" className="hover:text-[var(--olive)]">
                Shipping &amp; Returns
              </Link>
            </li>
            <li>
              <Link href="/refund-policy" className="hover:text-[var(--olive)]">
                Refund &amp; Cancellation Policy
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-[var(--olive)]">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-[var(--olive)]">
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </div>

        {/* Connect & Studio */}
        <div className="lg:col-span-3 space-y-3">
          <h3 className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--olive)] mb-4">
            Connect
          </h3>
          <p className="text-sm text-[var(--text)]/85">
            <a
              href="mailto:srisindhujadesignstudio@gmail.com"
              className="hover:text-[var(--olive)] break-all"
            >
              srisindhujadesignstudio@gmail.com
            </a>
          </p>
          <p className="text-sm text-[var(--text)]/85">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--olive)]"
            >
              Instagram
            </a>
          </p>
          <p className="pt-2 text-xs leading-relaxed text-[var(--text-muted)]">
            Subscribe to our newsletter above for early access to new weaves and
            seasonal releases.
          </p>
        </div>
      </div>

      <div className="border-t border-[var(--border)] px-4 py-5 text-center text-xs text-[var(--text-muted)]">
        © 2026 Srishindhuja Design Studio. All rights reserved.
      </div>
    </footer>
  );
}
