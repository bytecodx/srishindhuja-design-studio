import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FadeIn, HoverZoom } from "@/components/motion/MotionPrimitives";
import { formatINR } from "@/data/storefront";
import { getDbProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Lookbook | Srishindhuja Design Studio",
  description:
    "Seasonal editorial lookbook showcasing handcrafted ethnic wear and natural textiles.",
};

export default async function LookbookPage() {
  const products = await getDbProducts();
  const looks = products.filter((p) => p.images.length > 0).slice(0, 9);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <Header />
      <main className="flex-1 mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10">
        <FadeIn className="mb-12 border-b border-[var(--border)] pb-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--olive)]">
            Editorial
          </p>
          <h1 className="mt-2 font-serif text-4xl font-normal text-[var(--text)] sm:text-5xl">
            Studio Lookbook
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            A study in natural cottons, delicate embroidery, and timeless
            silhouettes crafted for modern families.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {looks.map((product, idx) => (
            <FadeIn key={product.id} delay={(idx % 3) * 0.05}>
              <Link href={`/product/${product.id}`} className="group block">
                <HoverZoom className="relative aspect-[3/4] w-full overflow-hidden border border-[var(--border)] bg-[var(--white)]">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </HoverZoom>
                <div className="mt-3 flex items-baseline justify-between gap-3">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[var(--olive)]">
                      Look {String(idx + 1).padStart(2, "0")} •{" "}
                      {product.category}
                    </p>
                    <h2 className="mt-0.5 text-sm font-medium text-[var(--text)] group-hover:text-[var(--olive)]">
                      {product.name}
                    </h2>
                  </div>
                  <span className="text-sm text-[var(--text)]">
                    {formatINR(product.basePrice)}
                  </span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-16 border-t border-[var(--border)] pt-10 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[var(--olive)] hover:underline"
          >
            EXPLORE FULL COLLECTION
            <ArrowRight className="h-4 w-4" />
          </Link>
        </FadeIn>
      </main>
      <Footer />
    </div>
  );
}
