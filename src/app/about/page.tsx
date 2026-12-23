import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FadeIn, HoverZoom } from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About Us | Srishindhuja Design Studio",
  description:
    "Srishindhuja Design Studio: Built on Textile Heritage, Driven by Modern Design. Kidswear design, fabric sourcing, sampling, private label & wholesale manufacturing.",
};

const SERVICES = [
  "Kidswear Design & Collection Development",
  "Fabric Sourcing & Material Selection",
  "Sampling & Product Development",
  "Private Label Manufacturing",
  "Bulk Wholesale Production",
  "Quality Assurance & Global Shipping Support",
];

const CHAPTERS = [
  {
    eyebrow: "OUR STORY",
    title: "Evolution of Looms",
    paragraphs: [
      "Srishindhuja Design Studio was born out of a deep love for Indian textiles and a desire to keep age-old weaving traditions alive in a contemporary world.",
      "What began as a small dream is today a mission to celebrate craftsmanship, empower artisans, and create timeless designs for every generation.",
    ],
    image: "/images/story/evolution-of-looms.jpg",
    alt: "Traditional wooden handloom at Srishindhuja Design Studio",
  },
  {
    eyebrow: "ROOTED IN HERITAGE",
    title: "Where Threads Carry Legacy",
    paragraphs: [
      "Our journey begins with a simple belief: that every thread has a story.",
      "From handpicked yarns to intricate weaves, our fabrics are a tribute to the rich heritage of Indian handlooms.",
    ],
    image: "/images/story/rooted-in-heritage.jpg",
    alt: "Natural cotton and silk yarns with woven borders",
  },
  {
    eyebrow: "CRAFTED WITH PURPOSE",
    title: "People. Passion. Perfection.",
    paragraphs: [
      "Behind every piece is the dedication of skilled artisans who pour their heart into every weave.",
      "We work closely with weaving communities, ensuring fair livelihoods and preserving skills that have been passed down for generations.",
    ],
    image: "/images/story/crafted-with-purpose.jpg",
    alt: "Artisan embroidery and handloom finishing",
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <Header />
      <main className="flex-1">
        {/* Studio Vision Intro */}
        <section className="border-b border-[var(--border)] bg-[var(--white)]">
          <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
            <FadeIn className="max-w-3xl space-y-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--olive)]">
                The Studio
              </p>
              <h1 className="font-serif text-4xl font-normal leading-[1.1] text-[var(--text)] sm:text-5xl">
                MADE TO BE{" "}
                <span className="italic text-[var(--olive)]">TIMELESS.</span>
              </h1>
              <div className="space-y-4 pt-2 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                <p>
                  Srishindhuja Design Studio was founded with a vision to create
                  thoughtfully designed children&apos;s clothing that blends
                  comfort, creativity, and uncompromising quality.
                </p>
                <p>
                  Backed by decade of textile expertise and driven by a passion
                  for innovation, we partner with fashion brands, retailers, and
                  entrepreneurs to transform ideas into beautifully crafted
                  collections.
                </p>
                <p>
                  Every garment we create is designed with purpose,
                  manufactured with precision, and made to be cherished by
                  little ones around the world.
                </p>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Foundation, What We Do & Commitment */}
        <section className="border-b border-[var(--border)] bg-[var(--bg)]">
          <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10 space-y-16">
            {/* OUR FOUNDATION & OUR COMMITMENT */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <FadeIn className="border border-[var(--border)] bg-[var(--white)] p-7 sm:p-10 space-y-4">
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--olive)]">
                  ◆ OUR FOUNDATION
                </p>
                <h2 className="font-serif text-2xl font-normal text-[var(--text)] sm:text-3xl">
                  Built on Textile Heritage. Driven by Modern Design.
                </h2>
                <p className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                  With roots in one of India&apos;s leading textile hubs, we
                  combine traditional craftsmanship with contemporary design and
                  advanced manufacturing.
                </p>
                <p className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                  From fabric sourcing and product development to sampling,
                  production, and quality control, every stage is managed with
                  meticulous attention to detail, ensuring consistency in every
                  collection.
                </p>
              </FadeIn>

              <FadeIn
                delay={0.06}
                className="border border-[var(--border)] bg-[var(--white)] p-7 sm:p-10 space-y-4"
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--olive)]">
                  ◆ OUR COMMITMENT
                </p>
                <h2 className="font-serif text-2xl font-normal text-[var(--text)] sm:text-3xl">
                  Quality. Innovation. Responsibility.
                </h2>
                <p className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                  Every collection reflects our commitment to premium
                  craftsmanship, ethical manufacturing, and long-term
                  partnerships.
                </p>
                <p className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                  We believe children&apos;s clothing should be as comfortable
                  as it is beautiful, and every product leaving our studio is
                  made with care, precision, and responsibility.
                </p>
              </FadeIn>
            </div>

            {/* WHAT WE DO */}
            <FadeIn className="border border-[var(--border)] bg-[var(--white)] p-7 sm:p-12">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5 space-y-4">
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--olive)]">
                    ◆ WHAT WE DO
                  </p>
                  <h2 className="font-serif text-3xl font-normal text-[var(--text)] sm:text-4xl">
                    From Concept to Collection
                  </h2>
                  <p className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                    We are more than a manufacturer—we are your product
                    development partner.
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                    Whether you&apos;re launching a new brand or scaling an
                    existing one, we help bring your vision to life.
                  </p>
                  <div className="pt-2">
                    <Link href="/contact">
                      <Button>PARTNER WITH US</Button>
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <p className="mb-4 text-xs font-medium uppercase tracking-[0.16em] text-[var(--text)]">
                    Our services include:
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {SERVICES.map((service) => (
                      <div
                        key={service}
                        className="flex items-start gap-3 border border-[var(--border)] bg-[var(--bg)] p-4"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--olive)]" />
                        <span className="text-sm text-[var(--text)]">
                          {service}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Craft Chapters */}
        <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10 space-y-20">
          {CHAPTERS.map((c, idx) => (
            <div
              key={c.eyebrow}
              className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
            >
              <FadeIn
                className={
                  idx % 2 === 0 ? "lg:col-span-6" : "lg:col-span-6 lg:order-2"
                }
              >
                <div className="overflow-hidden border border-[var(--border)] bg-[var(--white)]">
                  <HoverZoom className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={c.image}
                      alt={c.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </HoverZoom>
                </div>
              </FadeIn>

              <FadeIn
                delay={0.08}
                className={
                  idx % 2 === 0
                    ? "lg:col-span-6 space-y-4"
                    : "lg:col-span-6 lg:order-1 space-y-4"
                }
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--olive)]">
                  ◆ {c.eyebrow}
                </p>
                <h2 className="font-serif text-3xl font-normal text-[var(--text)] sm:text-4xl">
                  {c.title}
                </h2>
                <div className="space-y-3 max-w-xl">
                  {c.paragraphs.map((p) => (
                    <p
                      key={p}
                      className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base"
                    >
                      {p}
                    </p>
                  ))}
                </div>
              </FadeIn>
            </div>
          ))}

          <div className="border-t border-[var(--border)] pt-12 text-center">
            <Link href="/shop">
              <Button size="lg">EXPLORE COLLECTION</Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
