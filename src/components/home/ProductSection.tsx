import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { formatINR, getEffectivePrice, type StoreProduct } from "@/data/storefront";

export function ProductSection({
  id,
  title,
  subtitle,
  products,
  viewAllHref = "/shop",
}: {
  id: string;
  title: string;
  subtitle?: string;
  products: StoreProduct[];
  viewAllHref?: string;
}) {
  if (!products || products.length === 0) {
    return null;
  }

  return (
    <section
      id={id}
      className="border-t border-[var(--border)] bg-[var(--white)]"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
        <FadeIn className="mb-8 flex items-end justify-between gap-4 sm:mb-10">
          <div>
            {subtitle && (
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--olive)]">
                {subtitle}
              </p>
            )}
            <h2 className="mt-1 font-serif text-2xl font-normal text-[var(--text)] sm:text-3xl">
              {title}
            </h2>
          </div>
          <Link
            href={viewAllHref}
            className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[var(--olive)] hover:underline"
          >
            Shop All
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </FadeIn>

        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
          {products.map((product, idx) => {
            const primaryImg = product.images[0];
            const hoverImg =
              product.images[1] ??
              product.colors.find((c) => c.image && c.image !== primaryImg)
                ?.image ??
              null;
            const offerPrice = getEffectivePrice(product);
            const hasOffer = product.discount > 0 && offerPrice < product.basePrice;
            const offerLabel = hasOffer
              ? product.discountType === "fixed"
                ? `₹${product.discount} OFF`
                : `${product.discount}% OFF`
              : product.badge;

            return (
              <FadeIn key={product.id} delay={(idx % 4) * 0.04}>
                <Link href={`/product/${product.id}`} className="group block">
                  <div className="relative aspect-[3/4] w-full overflow-hidden border border-[var(--border)] bg-[var(--bg)]">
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
          })}
        </div>
      </div>
    </section>
  );
}
