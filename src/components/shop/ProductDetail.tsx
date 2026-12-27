"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useReducedMotion } from "motion/react";
import {
  Check,
  CreditCard,
  Heart,
  Minus,
  Plus,
  Ruler,
  ShoppingBag,
  X,
  ZoomIn,
} from "lucide-react";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { useStore } from "@/components/providers/StoreProvider";
import { Button } from "@/components/ui/button";
import {
  formatINR,
  getEffectivePrice,
  getVariantStock,
  type StoreProduct,
} from "@/data/storefront";
import { cn } from "@/lib/utils";

export function ProductDetail({ product }: { product: StoreProduct }) {
  const router = useRouter();
  const prefersReduced = useReducedMotion();

  const allImages = useMemo(() => {
    const set = new Set<string>(product.images);
    for (const c of product.colors) {
      if (c.image) set.add(c.image);
    }
    return Array.from(set);
  }, [product]);

  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name ?? ""
  );
  const [selectedSize, setSelectedSize] = useState(
    product.sizes[0]?.name ?? ""
  );
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(allImages[0] ?? "");
  const [zoomed, setZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const wishlisted = isWishlisted(product.id);

  const effectivePrice = getEffectivePrice(
    product,
    selectedSize,
    selectedColor
  );
  const stockCount = getVariantStock(product, selectedSize, selectedColor);

  function handleColorSelect(colorName: string, colorImage?: string) {
    setSelectedColor(colorName);
    if (colorImage) {
      setActiveImage(colorImage);
    }
  }

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!zoomed || prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  }

  function handleAddToBag() {
    if (stockCount <= 0) return;
    addToCart(product, {
      size: selectedSize || "Standard",
      color: selectedColor || "Default",
      unitPrice: effectivePrice,
      quantity,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  }

  function handleBuyNow() {
    if (stockCount <= 0) return;
    addToCart(product, {
      size: selectedSize || "Standard",
      color: selectedColor || "Default",
      unitPrice: effectivePrice,
      quantity,
    });
    router.push("/checkout");
  }

  return (
    <>
      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 sm:py-12 lg:px-10">
        {/* Breadcrumb */}
        <FadeIn className="mb-6 flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[var(--text-muted)]">
          <Link href="/" className="hover:text-[var(--olive)]">
            Home
          </Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[var(--olive)]">
            Collection
          </Link>
          <span>/</span>
          <span className="text-[var(--text)] line-clamp-1">{product.name}</span>
        </FadeIn>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Large Gallery with Zoom */}
          <FadeIn className="lg:col-span-7 space-y-4">
            <div
              onClick={() => setZoomed((z) => !z)}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setZoomed(false)}
              className="group relative aspect-[4/5] w-full cursor-zoom-in overflow-hidden border border-[var(--border)] bg-[var(--white)]"
            >
              {activeImage && (
                <Image
                  src={activeImage}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  style={
                    zoomed && !prefersReduced
                      ? {
                          transform: "scale(1.8)",
                          transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                        }
                      : undefined
                  }
                  className={cn(
                    "object-cover transition-transform duration-300",
                    !zoomed && !prefersReduced && "group-hover:scale-[1.02]"
                  )}
                />
              )}
              <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--white)]/92 px-2.5 py-1 text-[11px] uppercase tracking-[0.1em] text-[var(--text)]">
                <ZoomIn className="h-3.5 w-3.5" />
                {zoomed ? "Reset" : "Zoom"}
              </span>
            </div>

            {allImages.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {allImages.map((img) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => {
                      setActiveImage(img);
                      setZoomed(false);
                    }}
                    className={cn(
                      "relative h-24 w-18 shrink-0 overflow-hidden border transition-opacity",
                      activeImage === img
                        ? "border-[var(--olive)] opacity-100"
                        : "border-[var(--border)] opacity-70 hover:opacity-100"
                    )}
                  >
                    <Image
                      src={img}
                      alt={product.name}
                      fill
                      sizes="72px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </FadeIn>

          {/* Right: Info, Options, Quantity, Details */}
          <FadeIn delay={0.08} className="lg:col-span-5 space-y-6">
            <div className="space-y-2 border-b border-[var(--border)] pb-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--olive)]">
                {product.category}
                {product.subcategory ? ` • ${product.subcategory}` : ""}
              </p>
              <h1 className="font-serif text-3xl font-normal leading-snug text-[var(--text)] sm:text-4xl">
                {product.name}
              </h1>
              <div className="flex items-baseline gap-3 pt-1">
                <p className="text-xl font-medium text-[var(--text)]">
                  {formatINR(effectivePrice)}
                </p>
                {product.discount > 0 && effectivePrice < product.basePrice && (
                  <>
                    <p className="text-sm text-[var(--text-muted)] line-through">
                      {formatINR(product.basePrice)}
                    </p>
                    <span className="bg-[var(--olive)] px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--white)]">
                      {product.discountType === "fixed"
                        ? `₹${product.discount} OFF`
                        : `${product.discount}% OFF`}
                    </span>
                  </>
                )}
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                Inclusive of all taxes
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[var(--text-muted)]">
              Thoughtfully tailored in {product.subcategory || "natural weave"}{" "}
              at Srishindhuja Design Studio. Designed for breathability, ease of
              movement, and timeless family wear.
            </p>

            {/* Color Selector */}
            {product.colors.length > 0 && (
              <div className="space-y-2.5">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--text)]">
                  Colour:{" "}
                  <span className="font-normal text-[var(--text-muted)]">
                    {selectedColor}
                  </span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() =>
                        handleColorSelect(color.name, color.image)
                      }
                      className={cn(
                        "inline-flex items-center gap-2 border px-3 py-1.5 text-xs transition-colors",
                        selectedColor === color.name
                          ? "border-[var(--olive)] bg-[var(--white)] text-[var(--text)]"
                          : "border-[var(--border)] bg-[var(--white)]/60 text-[var(--text-muted)] hover:border-[var(--olive)]"
                      )}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-[var(--border)]"
                        style={{ backgroundColor: color.hex }}
                      />
                      {color.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector + Size Guide */}
            {product.sizes.length > 0 && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--text)]">
                    Size:{" "}
                    <span className="font-normal text-[var(--text-muted)]">
                      {selectedSize}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setSizeGuideOpen(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--olive)] hover:underline"
                  >
                    <Ruler className="h-3.5 w-3.5" />
                    Size Guide
                  </button>
                </div>
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
                  {product.sizes.map((size) => {
                    const variantQty = getVariantStock(
                      product,
                      size.name,
                      selectedColor
                    );
                    const disabled = variantQty <= 0;
                    return (
                      <button
                        key={size.name}
                        type="button"
                        disabled={disabled}
                        onClick={() => setSelectedSize(size.name)}
                        className={cn(
                          "border py-2 text-xs font-medium transition-colors",
                          selectedSize === size.name
                            ? "border-[var(--olive)] bg-[var(--olive)] text-[var(--white)]"
                            : "border-[var(--border)] bg-[var(--white)] text-[var(--text)] hover:border-[var(--olive)]",
                          disabled &&
                            "cursor-not-allowed opacity-40 line-through"
                        )}
                      >
                        {size.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity & Stock */}
            <div className="flex items-center justify-between gap-4 border border-[var(--border)] bg-[var(--white)] px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--text)]">
                  Qty
                </span>
                <div className="inline-flex items-center border border-[var(--border)]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="px-2.5 py-1.5 hover:text-[var(--olive)]"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-8 text-center text-xs font-medium">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((q) => Math.min(Math.max(1, stockCount), q + 1))
                    }
                    aria-label="Increase quantity"
                    className="px-2.5 py-1.5 hover:text-[var(--olive)]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <span className="text-xs font-medium text-[var(--olive)]">
                {stockCount > 0 ? `${stockCount} in stock` : "Out of stock"}
              </span>
            </div>

            {/* Actions */}
            <div className="space-y-2.5">
              <div className="flex gap-3">
                <Button
                  size="lg"
                  variant="outline"
                  disabled={stockCount <= 0}
                  onClick={handleAddToBag}
                  className="flex-1 gap-2"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4" />
                      ADDED TO BAG
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" />
                      ADD TO CART
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={
                    wishlisted ? "Remove from wishlist" : "Save to wishlist"
                  }
                  className="px-4"
                >
                  <Heart
                    className={cn(
                      "h-5 w-5",
                      wishlisted && "fill-[var(--olive)] text-[var(--olive)]"
                    )}
                  />
                </Button>
              </div>

              <Button
                type="button"
                size="lg"
                disabled={stockCount <= 0}
                onClick={handleBuyNow}
                className="w-full gap-2"
              >
                <CreditCard className="h-4 w-4" />
                BUY NOW
              </Button>
            </div>

            {/* Details, Delivery & Returns */}
            <div className="divide-y divide-[var(--border)] border-y border-[var(--border)] text-xs leading-relaxed text-[var(--text-muted)]">
              <div className="py-3.5">
                <p className="font-medium uppercase tracking-[0.14em] text-[var(--text)] mb-1">
                  Materials &amp; Care
                </p>
                <p>
                  {product.subcategory
                    ? `Crafted in ${product.subcategory}. `
                    : ""}
                  Gentle cold wash separately; dry in shade to preserve natural
                  weave texture.
                </p>
              </div>
              <div className="py-3.5">
                <p className="font-medium uppercase tracking-[0.14em] text-[var(--text)] mb-1">
                  Delivery Information
                </p>
                <p>
                  Dispatched across India and internationally.
                </p>
              </div>
              <div className="py-3.5">
                <p className="font-medium uppercase tracking-[0.14em] text-[var(--text)] mb-1">
                  Returns &amp; Assistance
                </p>
                <p>
                  See our{" "}
                  <Link
                    href="/shipping"
                    className="text-[var(--olive)] hover:underline"
                  >
                    Shipping &amp; Returns
                  </Link>{" "}
                  policy or write to{" "}
                  <a
                    href="mailto:srisindhujadesignstudio@gmail.com"
                    className="text-[var(--olive)] hover:underline"
                  >
                    srisindhujadesignstudio@gmail.com
                  </a>
                  .
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Size Guide"
        >
          <div
            className="fixed inset-0 bg-[var(--text)]/40"
            onClick={() => setSizeGuideOpen(false)}
          />
          <div className="relative z-10 w-full max-w-lg border border-[var(--border)] bg-[var(--bg)] p-6 shadow-lg">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
              <h2 className="font-serif text-2xl text-[var(--text)]">
                Size Guide
              </h2>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                aria-label="Close size guide"
                className="p-1.5 hover:text-[var(--olive)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-4 text-sm text-[var(--text-muted)]">
              <p>
                Our children&apos;s sizes follow standard age-based sizing
                (0–3m through 6–7yr). If between sizes, we recommend sizing up.
              </p>
              <div className="overflow-x-auto border border-[var(--border)] bg-[var(--white)]">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[var(--border)] bg-[var(--bg)] text-[var(--text)]">
                    <tr>
                      <th className="px-3 py-2 font-medium">Size</th>
                      <th className="px-3 py-2 font-medium">Age Range</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border)]">
                    <tr>
                      <td className="px-3 py-2">0-3m / 3-6m / 6-12m</td>
                      <td className="px-3 py-2">Infants (0–12 months)</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2">1-2yr / 2-3yr / 3-4yr</td>
                      <td className="px-3 py-2">Toddlers (1–4 years)</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2">4-5yr / 5-6yr / 6-7yr</td>
                      <td className="px-3 py-2">Kids (4–7 years)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
