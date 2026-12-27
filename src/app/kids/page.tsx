import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { KidsCollection } from "@/components/shop/KidsCollection";
import { getDbProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kids Collection (Boy & Girl) | Srishindhuja Design Studio",
  description:
    "Explore handcrafted kids wear separated into Boy and Girl collections at Srishindhuja Design Studio.",
};

export default async function KidsPage() {
  const products = await getDbProducts();

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <Header />
      <main className="flex-1">
        <Suspense>
          <KidsCollection products={products} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
