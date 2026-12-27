"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Trash2 } from "lucide-react";
import { FadeIn, HoverZoom } from "@/components/motion/MotionPrimitives";
import { useStore } from "@/components/providers/StoreProvider";
import { Button } from "@/components/ui/button";
import {
  formatINR,
  getEffectivePrice,
  type StoreProduct,
} from "@/data/storefront";

export function WishlistClient({ products }: { products: StoreProduct[] }) {
  const { hydrated, wishlistIds, toggleWishlist } = useStore();
  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <FadeIn className="mb-8 border-b border-[var(--border)] pb-5">
        <h1 className="font-serif text-3xl text-[var(--text)] sm:text-4xl">
          Wishlist
        </h1>
        <p className="mt-1 text-sm text-[var(--text)]/70">
          {hydrated
            ? `${savedProducts.length} saved ${
                savedProducts.length === 1 ? "piece" : "pieces"
              }`
            : "Loading wishlist..."}
        </p>
      </FadeIn>

      {!hydrated ? (
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          <div className="aspect-[3/4] animate-pulse rounded-[8px] bg-[var(--cream)]/40" />
        </div>
      ) : savedProducts.length === 0 ? (
        <FadeIn className="rounded-[8px] border border-[var(--border)] bg-[var(--white)] p-12 text-center">
          <Heart className="mx-auto h-10 w-10 text-[var(--olive)]/60" />
          <h2 className="mt-4 font-serif text-2xl text-[var(--text)]">
            Your wishlist is empty
          </h2>
          <p className="mt-2 text-sm text-[var(--text)]/70">
            Save your favourite pieces while browsing the collection.
          </p>
          <div className="mt-6">
            <Link href="/shop">
              <Button>Browse Collection</Button>
            </Link>
          </div>
        </FadeIn>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {savedProducts.map((product, idx) => {
            const effectivePrice = getEffectivePrice(product);
            const hasOffer =
              product.discount > 0 && effectivePrice < product.basePrice;

            return (
              <FadeIn key={product.id} delay={idx * 0.04}>
                <div className="overflow-hidden rounded-[8px] border border-[var(--border)] bg-[var(--white)]">
                  <Link href={`/product/${product.id}`} className="block">
                    <HoverZoom className="relative aspect-[3/4] w-full overflow-hidden bg-[var(--cream)]/30">
                      {product.images[0] && (
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          sizes="(max-width: 640px) 50vw, 25vw"
                          className="object-cover"
                        />
                      )}
                    </HoverZoom>
                  </Link>
                  <div className="p-3.5 sm:p-4 flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs text-[var(--olive)]">
                        {product.category}
                      </p>
                      <Link
                        href={`/product/${product.id}`}
                        className="block text-sm font-medium text-[var(--text)] line-clamp-1 hover:text-[var(--olive)]"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-1 text-sm font-medium">
                        {formatINR(effectivePrice)}
                        {hasOffer && (
                          <span className="ml-1.5 text-xs text-[var(--text-muted)] line-through">
                            {formatINR(product.basePrice)}
                          </span>
                        )}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={`Remove ${product.name} from wishlist`}
                      className="rounded-[8px] p-1.5 text-[var(--text)]/60 hover:bg-[var(--olive)]/10 hover:text-[var(--olive)]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      )}
    </main>
  );
}
