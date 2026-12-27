import type { Metadata } from "next";
import { Suspense } from "react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ShopCatalogue } from "@/components/shop/ShopCatalogue";
import { getDbCategories, getDbProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Collection | Srishindhuja Design Studio",
  description:
    "Browse handcrafted chudithars, kids ethnic wear, muslin essentials, and silk fabrics at Srishindhuja Design Studio.",
};

export default async function ShopPage() {
  const [products, categories] = await Promise.all([
    getDbProducts(),
    getDbCategories(),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <AnnouncementBar />
      <Header />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
              <div className="h-8 w-48 animate-pulse rounded-[8px] bg-[var(--cream)]/60 mb-8" />
              <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="aspect-[3/4] animate-pulse rounded-[8px] bg-[var(--cream)]/40"
                  />
                ))}
              </div>
            </div>
          }
        >
          <ShopCatalogue products={products} categories={categories} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
