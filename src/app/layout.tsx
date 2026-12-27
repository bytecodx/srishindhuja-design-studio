import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { MotionProvider } from "@/components/motion/MotionPrimitives";
import { StoreProvider } from "@/components/providers/StoreProvider";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  process.env.URL?.trim() ||
  "https://srishindhuja-design-studio.netlify.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: "/icon.png",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  title:
    "Srishindhuja Design Studio — Handcrafted Ethnic & Contemporary Wear",
  description:
    "Discover timeless handcrafted ethnic wear, silk fabrics, co-ord sets, and children's wear from Srishindhuja Design Studio. Shipping across India and internationally.",
  openGraph: {
    title: "Srishindhuja Design Studio — Handcrafted Ethnic & Contemporary Wear",
    description:
      "Handcrafted ethnic wear, silk sarees, co-ord sets, and children's wear from Erode, India.",
    type: "website",
    siteName: "Srishindhuja Design Studio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Srishindhuja Design Studio",
    description:
      "Handcrafted ethnic wear, silk sarees, co-ord sets, and children's wear.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--text)] antialiased selection:bg-[var(--olive)] selection:text-[var(--white)]">
        <MotionProvider>
          <StoreProvider>{children}</StoreProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
