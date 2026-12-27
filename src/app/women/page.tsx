import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ShopCatalogue } from "@/components/shop/ShopCatalogue";
import { getDbCategories, getDbProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Women's & Girls' Collection | Srishindhuja Design Studio",
  description:
    "Handcrafted ethnic wear, dresses, and festive silhouettes crafted in breathable cottons and silk blends.",
};

export default async function WomenPage() {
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
            products={products}
            categories={categories}
            pageTitle="Women & Girls"
            pageDescription="Handcrafted ethnic wear, hakoba dresses, and festive sets designed with timeless elegance."
            fixedCategorySlug="girls-wear"
          />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
