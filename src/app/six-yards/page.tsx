import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ShopCatalogue } from "@/components/shop/ShopCatalogue";
import { getDbCategories, getDbProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Six Yards Collection | Srishindhuja Design Studio",
  description:
    "Explore handcrafted Six Yards sarees and woven drapes at Srishindhuja Design Studio.",
};

export default async function SixYardsPage() {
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
            pageTitle="Six Yards Collection"
            pageDescription="Handcrafted six-yard drapes and woven sarees celebrating Indian textile heritage."
            fixedCategorySlug="six-yards"
          />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
