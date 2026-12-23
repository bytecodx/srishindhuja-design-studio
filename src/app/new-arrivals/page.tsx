import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ShopCatalogue } from "@/components/shop/ShopCatalogue";
import { getDbCategories, getDbProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "New Arrivals | Srishindhuja Design Studio",
  description:
    "Explore the latest handcrafted releases from Srishindhuja Design Studio.",
};

export default async function NewArrivalsPage() {
  const [products, categories] = await Promise.all([
    getDbProducts(),
    getDbCategories(),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <Header />
      <main className="flex-1">
        <Suspense>
          <ShopCatalogue
            products={products.slice(0, 12)}
            categories={categories}
            pageTitle="New Arrivals"
            pageDescription="Our latest seasonal releases—handpicked cottons, muslin essentials, and festive silhouettes."
          />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
