import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn, HoverZoom } from "@/components/motion/MotionPrimitives";
import type { StoreCategory, StoreProduct } from "@/data/storefront";

export function CategoryGrid({
  categories,
  products,
}: {
  categories: StoreCategory[];
  products: StoreProduct[];
}) {
  const tiles = [
    {
      title: "Kids — Girl",
      subtitle: "Dresses, lehengas & festive sets",
      href: "/kids?gender=girl",
      image:
        products.find((p) => p.category === "Girls Wear")?.images[0] ?? null,
    },
    {
      title: "Kids — Boy",
      subtitle: "Co-ord sets & cotton essentials",
      href: "/kids?gender=boy",
      image:
        products.find((p) => p.category === "Boys Wear")?.images[0] ?? null,
    },
    {
      title: "Six Yards",
      subtitle: "Handcrafted drapes & sarees",
      href: "/six-yards",
      image:
        products.find((p) => p.category === "Six Yards")?.images[0] ??
        "/images/story/rooted-in-heritage.jpg",
    },
    {
      title: "Collections",
      subtitle: `${categories.length} curated categories`,
      href: "/shop",
      image:
        products.find((p) => p.category === "Muslin Essentials")?.images[0] ??
        products[2]?.images[0] ??
        null,
    },
  ];

  return (
    <section
      id="categories"
      className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10"
    >
      <FadeIn className="mb-8 flex items-end justify-between gap-4 sm:mb-10">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--olive)]">
            Shop by Category
          </p>
          <h2 className="mt-1 font-serif text-2xl font-normal text-[var(--text)] sm:text-3xl">
            Curated Edit
          </h2>
        </div>
        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[var(--olive)] hover:underline"
        >
          View All
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </FadeIn>

      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {tiles.map((tile, idx) => (
          <FadeIn key={tile.title} delay={idx * 0.04}>
            <Link href={tile.href} className="group block">
              <HoverZoom className="relative aspect-[3/4] w-full overflow-hidden border border-[var(--border)] bg-[var(--white)]">
                {tile.image ? (
                  <Image
                    src={tile.image}
                    alt={tile.title}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center p-4 text-center">
                    <span className="font-serif text-lg text-[var(--text)]">
                      {tile.title}
                    </span>
                  </div>
                )}
              </HoverZoom>
              <div className="mt-3 flex items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-sm font-medium uppercase tracking-[0.1em] text-[var(--text)] group-hover:text-[var(--olive)] transition-colors">
                    {tile.title}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">
                    {tile.subtitle}
                  </p>
                </div>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--olive)] opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            </Link>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
