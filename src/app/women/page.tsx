import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CollectionComingSoon } from "@/components/shop/CollectionComingSoon";

export const metadata: Metadata = {
  title: "Women's Collection — Coming Soon | Srishindhuja Design Studio",
  description:
    "Our handcrafted Women's Collection is coming soon at Srishindhuja Design Studio.",
};

export default function WomenPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <Header />
      <main className="flex-1">
        <CollectionComingSoon
          title="Women's Collection"
          description="Our upcoming women's line of handcrafted ethnic wear, breathable cottons, and festive ensembles is currently being curated in our Erode studio. Launching soon."
        />
      </main>
      <Footer />
    </div>
  );
}
