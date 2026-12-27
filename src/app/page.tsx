import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { BrandIntro } from "@/components/home/BrandIntro";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { ProductSection } from "@/components/home/ProductSection";
import { EditorialCampaign } from "@/components/home/EditorialCampaign";
import { AboutStudio } from "@/components/home/AboutStudio";
import { FamilyReviews } from "@/components/home/FamilyReviews";
import { Newsletter } from "@/components/home/Newsletter";
import { getDbCategories, getDbProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [categories, allProducts] = await Promise.all([
    getDbCategories(),
    getDbProducts(),
  ]);

  const newArrivals = allProducts.slice(0, 8);
  const flaggedBestSellers = allProducts
    .filter((p) => p.badge === "Best Seller" || p.recentPurchaseCount >= 5)
    .slice(0, 4);
  const bestSellers =
    flaggedBestSellers.length > 0
      ? flaggedBestSellers
      : allProducts.slice(8, 12);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <Header />

      <main className="flex-1">
        {/* 1. Hero */}
        <Hero />

        {/* 2. Brand Introduction */}
        <BrandIntro />

        {/* 3. Shop by Category */}
        <CategoryGrid categories={categories} products={allProducts} />

        {/* 4. New Arrivals */}
        <ProductSection
          id="new-arrivals"
          title="New Arrivals"
          subtitle="Season Edit"
          products={newArrivals}
          viewAllHref="/new-arrivals"
        />

        {/* 5. Editorial Campaign */}
        <EditorialCampaign />

        {/* 6. Bestsellers */}
        <ProductSection
          id="best-sellers"
          title="Bestsellers"
          subtitle="Signature Pieces"
          products={bestSellers}
          viewAllHref="/shop"
        />

        {/* 7. Brand Story */}
        <AboutStudio />

        {/* Community Reviews */}
        <FamilyReviews />

        {/* 8. Newsletter */}
        <Newsletter />
      </main>

      {/* 9. Footer */}
      <Footer />
    </div>
  );
}
