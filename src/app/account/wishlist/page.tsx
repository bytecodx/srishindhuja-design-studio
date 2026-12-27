import type { Metadata } from "next";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WishlistClient } from "@/components/account/WishlistClient";
import { getDbProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Wishlist | Srishindhuja Design Studio",
  description: "Your saved handcrafted pieces at Srishindhuja Design Studio.",
};

export default async function WishlistPage() {
  const products = await getDbProducts();

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <AnnouncementBar />
      <Header />
      <WishlistClient products={products} />
      <Footer />
    </div>
  );
}
