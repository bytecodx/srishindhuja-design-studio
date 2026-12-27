import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CollectionComingSoon } from "@/components/shop/CollectionComingSoon";

export const metadata: Metadata = {
  title: "Men's Collection — Coming Soon | Srishindhuja Design Studio",
  description:
    "Our handcrafted Men's Collection is coming soon at Srishindhuja Design Studio.",
};

export default function MenPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <Header />
      <main className="flex-1">
        <CollectionComingSoon
          title="Men's Collection"
          description="Our upcoming men's line of handcrafted cottons, woven kurtas, and contemporary silhouettes is currently in studio development. Stay tuned for the launch."
        />
      </main>
      <Footer />
    </div>
  );
}
