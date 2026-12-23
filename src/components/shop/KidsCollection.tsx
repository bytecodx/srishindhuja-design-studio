"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import {
  formatINR,
  getEffectivePrice,
  type StoreProduct,
} from "@/data/storefront";
import { cn } from "@/lib/utils";

type GenderTab = "all" | "boy" | "girl";

function ProductCard({ product, idx }: { product: StoreProduct; idx: number }) {
  const primaryImg = product.images[0];
  const hoverImg =
    product.images[1] ??
    product.colors.find((c) => c.image && c.image !== primaryImg)?.image ??
    null;
  const offerPrice = getEffectivePrice(product);
  const hasOffer = product.discount > 0 && offerPrice < product.basePrice;
  const offerLabel = hasOffer
    ? product.discountType === "fixed"
      ? `₹${product.discount} OFF`
      : `${product.discount}% OFF`
    : product.badge;

  return (
    <FadeIn delay={(idx % 4) * 0.04}>
      <Link href={`/product/${product.id}`} className="group block">
        <div className="relative aspect-[3/4] w-full overflow-hidden border border-[var(--border)] bg-[var(--white)]">
          {offerLabel && (
            <span className="absolute left-2.5 top-2.5 z-10 bg-[var(--olive)] px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--white)]">
              {offerLabel}
            </span>
          )}
          {primaryImg && (
            <Image
              src={primaryImg}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 50vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          )}
          {hoverImg && (
            <Image
              src={hoverImg}
              alt={`${product.name} alternate view`}
              fill
              sizes="(max-width: 640px) 50vw, 25vw"
              className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
        </div>

        <div className="mt-3 space-y-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-medium text-[var(--text)] line-clamp-1 group-hover:text-[var(--olive)] transition-colors">
              {product.name}
            </h3>
            <div className="shrink-0 text-right">
              <p className="text-sm font-medium text-[var(--text)]">
                {formatINR(offerPrice)}
              </p>
              {hasOffer && (
                <p className="text-[11px] text-[var(--text-muted)] line-through">
                  {formatINR(product.basePrice)}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-xs text-[var(--text-muted)]">
              {product.category}
            </p>
            {product.colors.length > 0 && (
              <div className="flex items-center gap-1">
                {product.colors.slice(0, 4).map((c) => (
                  <span
                    key={c.name}
                    title={c.name}
                    className="h-2.5 w-2.5 rounded-full border border-[var(--border)]"
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </Link>
    </FadeIn>
  );
}

export function KidsCollection({ products }: { products: StoreProduct[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawTab = searchParams.get("gender");
  const activeTab: GenderTab =
    rawTab === "boy" || rawTab === "girl" ? rawTab : "all";

  const boysProducts = products.filter(
    (p) => p.category.trim().toLowerCase() === "boys wear"
  );
  const girlsProducts = products.filter(
    (p) => p.category.trim().toLowerCase() === "girls wear"
  );

  function setTab(tab: GenderTab) {
    if (tab === "all") {
      router.replace("/kids", { scroll: false });
    } else {
      router.replace(`/kids?gender=${tab}`, { scroll: false });
    }
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 sm:py-14 lg:px-10 space-y-12">
      {/* Header + Boy / Girl Switcher */}
      <FadeIn className="border-b border-[var(--border)] pb-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--olive)]">
            Collection
          </p>
          <h1 className="mt-1 font-serif text-3xl font-normal text-[var(--text)] sm:text-4xl">
            Kids Collection
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-[var(--text-muted)]">
            Thoughtfully designed children&apos;s wear crafted in breathable
            cottons and gentle handloom weaves.
          </p>
        </div>

        <div className="inline-flex border border-[var(--border)] bg-[var(--white)] p-1 self-start sm:self-auto">
          {(
            [
              ["all", `All Kids (${boysProducts.length + girlsProducts.length})`],
              ["boy", `Boy (${boysProducts.length})`],
              ["girl", `Girl (${girlsProducts.length})`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={cn(
                "px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] transition-colors",
                activeTab === key
                  ? "bg-[var(--olive)] text-[var(--white)]"
                  : "text-[var(--text)] hover:text-[var(--olive)]"
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </FadeIn>

      {/* Boy Section */}
      {(activeTab === "all" || activeTab === "boy") && (
        <section id="boy" className="space-y-6">
          <FadeIn className="flex items-end justify-between border-b border-[var(--border)] pb-3">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--olive)]">
                Kids — Boy
              </p>
              <h2 className="mt-0.5 font-serif text-2xl font-normal text-[var(--text)] sm:text-3xl">
                Boys Wear
              </h2>
            </div>
            <span className="text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {boysProducts.length}{" "}
              {boysProducts.length === 1 ? "Piece" : "Pieces"}
            </span>
          </FadeIn>

          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
            {boysProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} idx={idx} />
            ))}
          </div>
        </section>
      )}

      {/* Girl Section */}
      {(activeTab === "all" || activeTab === "girl") && (
        <section id="girl" className="space-y-6">
          <FadeIn className="flex items-end justify-between border-b border-[var(--border)] pb-3">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--olive)]">
                Kids — Girl
              </p>
              <h2 className="mt-0.5 font-serif text-2xl font-normal text-[var(--text)] sm:text-3xl">
                Girls Wear
              </h2>
            </div>
            <span className="text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {girlsProducts.length}{" "}
              {girlsProducts.length === 1 ? "Piece" : "Pieces"}
            </span>
          </FadeIn>

          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
            {girlsProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} idx={idx} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
