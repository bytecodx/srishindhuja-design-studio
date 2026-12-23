import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ProductDetail } from "@/components/shop/ProductDetail";
import { ProductSection } from "@/components/home/ProductSection";
import { getVariantStock } from "@/data/storefront";
import { getDbProductById, getDbProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = await getDbProductById(id);
  if (!product) {
    return { title: "Product Not Found | Srishindhuja Design Studio" };
  }
  return {
    title: `${product.name} | Srishindhuja Design Studio`,
    description: `${product.name} in ${product.category}. Handcrafted at Srishindhuja Design Studio.`,
    openGraph: {
      title: product.name,
      images: product.images[0] ? [{ url: product.images[0] }] : [],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [product, allProducts] = await Promise.all([
    getDbProductById(id),
    getDbProducts(),
  ]);

  if (!product) {
    notFound();
  }

  const related = allProducts
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);
  const totalStock = getVariantStock(product);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images,
    category: product.category,
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.basePrice,
      availability:
        totalStock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
    },
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AnnouncementBar />
      <Header />
      <main className="flex-1">
        <ProductDetail product={product} />
        <ProductSection
          id="related-products"
          title="Related Pieces"
          subtitle={`More from ${product.category}`}
          products={related}
          viewAllHref="/shop"
        />
      </main>
      <Footer />
    </div>
  );
}
