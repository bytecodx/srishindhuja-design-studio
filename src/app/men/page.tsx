import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ShopCatalogue } from "@/components/shop/ShopCatalogue";
import { getDbCategories, getDbProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Men's & Boys' Collection | Srishindhuja Design Studio",
  description:
    "Handcrafted co-ord sets and natural cotton essentials from Srishindhuja Design Studio.",
};

export default async function MenPage() {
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
            pageTitle="Men & Boys"
            pageDescription="Clean, breathable co-ord sets and natural cotton tailoring for everyday comfort and festive occasions."
            fixedCategorySlug="boys-wear"
          />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
