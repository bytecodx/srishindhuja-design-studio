"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { FadeIn } from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/button";
import {
  formatINR,
  getEffectivePrice,
  type StoreCategory,
  type StoreProduct,
} from "@/data/storefront";
import { cn } from "@/lib/utils";

type SortOption = "newest" | "price-asc" | "price-desc";
type PriceRange = "all" | "under-1500" | "1500-2000" | "above-2000";

export function ShopCatalogue({
  products,
  categories,
  pageTitle,
  pageDescription,
  fixedCategorySlug,
}: {
  products: StoreProduct[];
  categories: StoreCategory[];
  pageTitle?: string;
  pageDescription?: string;
  fixedCategorySlug?: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedCategorySlug =
    fixedCategorySlug ?? (searchParams.get("category") ?? "all");
  const initialSort = (searchParams.get("sort") as SortOption) ?? "newest";
  const shouldFocusSearch = searchParams.get("focus") === "search";

  const [query, setQuery] = useState("");
  const [selectedSize, setSelectedSize] = useState("all");
  const [priceRange, setPriceRange] = useState<PriceRange>("all");
  const [sortBy, setSortBy] = useState<SortOption>(
    initialSort === "price-asc" || initialSort === "price-desc"
      ? initialSort
      : "newest"
  );
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (shouldFocusSearch) {
      searchInputRef.current?.focus();
    }
  }, [shouldFocusSearch]);

  const allSizes = useMemo(() => {
    const set = new Set<string>();
    for (const p of products) {
      for (const s of p.sizes) {
        set.add(s.name);
      }
    }
    return Array.from(set);
  }, [products]);

  const selectedCategoryName = useMemo(() => {
    if (selectedCategorySlug === "all") return null;
    return (
      categories.find((c) => c.slug === selectedCategorySlug)?.name ?? null
    );
  }, [categories, selectedCategorySlug]);

  function selectCategory(slug: string) {
    if (fixedCategorySlug) {
      router.push(
        slug === "all" ? "/shop" : `/shop?category=${encodeURIComponent(slug)}`
      );
      return;
    }
    const params = new URLSearchParams(searchParams.toString());
    if (slug === "all") {
      params.delete("category");
    } else {
      params.set("category", slug);
    }
    const qs = params.toString();
    router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  }

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = products.filter((p) => {
      if (
        selectedCategoryName &&
        p.category.trim().toLowerCase() !==
          selectedCategoryName.trim().toLowerCase()
      ) {
        return false;
      }
      if (
        selectedSize !== "all" &&
        !p.sizes.some((s) => s.name === selectedSize)
      ) {
        return false;
      }
      if (priceRange === "under-1500" && p.basePrice >= 1500) return false;
      if (
        priceRange === "1500-2000" &&
        (p.basePrice < 1500 || p.basePrice > 2000)
      ) {
        return false;
      }
      if (priceRange === "above-2000" && p.basePrice <= 2000) return false;

      if (q) {
        const haystack = `${p.name} ${p.category} ${p.subcategory}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") return a.basePrice - b.basePrice;
      if (sortBy === "price-desc") return b.basePrice - a.basePrice;
      return b.createdAt - a.createdAt;
    });
  }, [
    products,
    query,
    selectedCategoryName,
    selectedSize,
    priceRange,
    sortBy,
  ]);

  const hasActiveFilters =
    query.trim() !== "" ||
    (!fixedCategorySlug && selectedCategorySlug !== "all") ||
    selectedSize !== "all" ||
    priceRange !== "all";

  function clearAllFilters() {
    setQuery("");
    setSelectedSize("all");
    setPriceRange("all");
    setSortBy("newest");
    if (!fixedCategorySlug) {
      router.replace("/shop", { scroll: false });
    }
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 sm:py-14 lg:px-10">
      {/* Category Header */}
      <FadeIn className="mb-8 border-b border-[var(--border)] pb-6">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--olive)]">
          Collection
        </p>
        <div className="mt-1 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-serif text-3xl font-normal text-[var(--text)] sm:text-4xl">
              {pageTitle ?? selectedCategoryName ?? "All Collection"}
            </h1>
            <p className="mt-1.5 max-w-xl text-sm text-[var(--text-muted)]">
              {pageDescription ??
                "Handcrafted ethnic wear, silk blends, co-ord sets, and muslin essentials tailored for comfort and longevity."}
            </p>
          </div>
          <p className="text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "Piece" : "Pieces"}
          </p>
        </div>
      </FadeIn>

      {/* Search + Sort + Mobile Filter Toggle */}
      <FadeIn
        delay={0.04}
        className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            ref={searchInputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pieces, fabrics, silhouettes..."
            aria-label="Search products"
            className="h-10 w-full rounded-[2px] border border-[var(--border)] bg-[var(--white)] pl-10 pr-4 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--olive)] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            className="inline-flex h-10 items-center gap-2 rounded-[2px] border border-[var(--border)] bg-[var(--white)] px-4 text-xs font-medium uppercase tracking-[0.14em] text-[var(--text)] hover:border-[var(--olive)] lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Filters
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort products"
            className="h-10 rounded-[2px] border border-[var(--border)] bg-[var(--white)] px-3.5 text-xs uppercase tracking-[0.1em] text-[var(--text)] focus:border-[var(--olive)] focus:outline-none"
          >
            <option value="newest">Sort: Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Sidebar Filters */}
        <aside
          className={cn(
            "lg:col-span-3 space-y-6",
            mobileFiltersOpen ? "block" : "hidden lg:block"
          )}
        >
          <div className="border border-[var(--border)] bg-[var(--white)] p-5 space-y-6">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
              <h2 className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--olive)]">
                Refine
              </h2>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="inline-flex items-center gap-1 text-xs text-[var(--olive)] hover:underline"
                >
                  <X className="h-3.5 w-3.5" />
                  Clear
                </button>
              )}
            </div>

            {/* Category */}
            <div>
              <h3 className="mb-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--text)]">
                Category
              </h3>
              <div className="space-y-1 text-sm">
                <button
                  type="button"
                  onClick={() => selectCategory("all")}
                  className={cn(
                    "block w-full px-2.5 py-1.5 text-left transition-colors",
                    selectedCategorySlug === "all"
                      ? "bg-[var(--olive)] text-[var(--white)]"
                      : "text-[var(--text)]/80 hover:bg-[var(--bg)]"
                  )}
                >
                  All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => selectCategory(cat.slug)}
                    className={cn(
                      "block w-full px-2.5 py-1.5 text-left transition-colors",
                      selectedCategorySlug === cat.slug
                        ? "bg-[var(--olive)] text-[var(--white)]"
                        : "text-[var(--text)]/80 hover:bg-[var(--bg)]"
                    )}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="border-t border-[var(--border)] pt-5">
              <h3 className="mb-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--text)]">
                Price
              </h3>
              <div className="space-y-1 text-sm">
                {(
                  [
                    ["all", "All Prices"],
                    ["under-1500", "Under ₹1,500"],
                    ["1500-2000", "₹1,500 – ₹2,000"],
                    ["above-2000", "Above ₹2,000"],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setPriceRange(val)}
                    className={cn(
                      "block w-full px-2.5 py-1.5 text-left transition-colors",
                      priceRange === val
                        ? "bg-[var(--olive)] text-[var(--white)]"
                        : "text-[var(--text)]/80 hover:bg-[var(--bg)]"
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="border-t border-[var(--border)] pt-5">
              <h3 className="mb-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--text)]">
                Size
              </h3>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedSize("all")}
                  className={cn(
                    "border px-2.5 py-1 text-xs transition-colors",
                    selectedSize === "all"
                      ? "border-[var(--olive)] bg-[var(--olive)] text-[var(--white)]"
                      : "border-[var(--border)] text-[var(--text)] hover:border-[var(--olive)]"
                  )}
                >
                  All
                </button>
                {allSizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "border px-2.5 py-1 text-xs transition-colors",
                      selectedSize === size
                        ? "border-[var(--olive)] bg-[var(--olive)] text-[var(--white)]"
                        : "border-[var(--border)] text-[var(--text)] hover:border-[var(--olive)]"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <FadeIn className="border border-[var(--border)] bg-[var(--white)] p-12 text-center">
              <p className="font-serif text-2xl text-[var(--text)]">
                {selectedCategoryName
                  ? `No pieces in ${selectedCategoryName} yet`
                  : "No pieces match your filters"}
              </p>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                {selectedCategoryName
                  ? "New pieces are added via the studio admin. Browse our full collection in the meantime."
                  : "Try adjusting your search or clearing active filters."}
              </p>
              <div className="mt-6">
                <Button variant="outline" onClick={clearAllFilters}>
                  VIEW ALL COLLECTION
                </Button>
              </div>
            </FadeIn>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-3">
              {filteredProducts.map((product, idx) => {
                const primaryImg = product.images[0];
                const hoverImg =
                  product.images[1] ??
                  product.colors.find((c) => c.image && c.image !== primaryImg)
                    ?.image ??
                  null;
                const offerPrice = getEffectivePrice(product);
                const hasOffer =
                  product.discount > 0 && offerPrice < product.basePrice;
                const offerLabel = hasOffer
                  ? product.discountType === "fixed"
                    ? `₹${product.discount} OFF`
                    : `${product.discount}% OFF`
                  : product.badge;

                return (
                  <FadeIn key={product.id} delay={(idx % 6) * 0.03}>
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
                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        )}
                        {hoverImg && (
                          <Image
                            src={hoverImg}
                            alt={`${product.name} alternate view`}
                            fill
                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                            className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                          />
                        )}
                      </div>

                      <div className="mt-3 space-y-1">
                        <div className="flex items-start justify-between gap-2">
                          <h2 className="text-sm font-medium text-[var(--text)] line-clamp-1 group-hover:text-[var(--olive)] transition-colors">
                            {product.name}
                          </h2>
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
          )}
        </div>
      </div>
    </div>
  );
}
