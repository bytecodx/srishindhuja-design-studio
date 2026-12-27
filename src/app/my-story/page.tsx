import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, Globe, HeartHandshake, Mail, MapPin } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FadeIn, HoverZoom } from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Our Story | Srishindhuja Design Studio",
  description:
    "Located in Erode, India — Srishindhuja Design Studio combines textile heritage with contemporary design and thoughtful manufacturing for children's and family wear.",
};

const SERVICES = [
  "Kidswear Design & Collection Development",
  "Fabric Sourcing & Material Selection",
  "Sampling & Product Development",
  "Private Label Manufacturing",
  "Bulk Wholesale Production",
  "Quality Assurance & Global Shipping Support",
];

const COMPANY_HIGHLIGHTS = [
  {
    icon: MapPin,
    label: "Studio Location",
    value: "Erode, Tamil Nadu",
    detail: "One of India's renowned textile and weaving centres",
  },
  {
    icon: HeartHandshake,
    label: "Experience",
    value: "10+ Years in Textiles",
    detail: "Over a decade of textile industry expertise & artisan partnerships",
  },
  {
    icon: Globe,
    label: "Who We Serve",
    value: "Pan-India & Global",
    detail: "Fashion brands, retailers & emerging entrepreneurs worldwide",
  },
  {
    icon: Mail,
    label: "Direct Contact",
    value: "srisindhujadesignstudio@gmail.com",
    detail: "Custom orders, brand partnerships & client care",
  },
];

const CHAPTERS = [
  {
    eyebrow: "OUR STORY",
    title: "Evolution of Looms",
    paragraphs: [
      "Srishindhuja Design Studio was born out of a deep love for Indian textiles and a desire to keep age-old weaving traditions alive in a contemporary world.",
      "What began as a small dream is today a mission to celebrate craftsmanship, empower artisans, and create timeless designs for every generation.",
    ],
  },
  {
    eyebrow: "ROOTED IN HERITAGE",
    title: "Where Threads Carry Legacy",
    paragraphs: [
      "Our journey begins with a simple belief: that every thread has a story.",
      "From handpicked yarns to intricate weaves, our fabrics are a tribute to the rich heritage of Indian handlooms.",
    ],
  },
  {
    eyebrow: "CRAFTED WITH PURPOSE",
    title: "People. Passion. Perfection.",
    paragraphs: [
      "Behind every piece is the dedication of skilled artisans who pour their heart into every weave.",
      "We work closely with weaving communities, ensuring fair livelihoods and preserving skills that have been passed down for generations.",
    ],
  },
];

export default function MyStoryPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <Header />
      <main className="flex-1">
        {/* OUR STORY + Founder Portrait */}
        <section className="border-b border-[var(--border)] bg-[var(--white)]">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:px-10">
            <FadeIn className="lg:col-span-7 space-y-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--olive)]">
                ◆ Our Story
              </p>
              <h1 className="font-serif text-3xl font-normal leading-[1.15] text-[var(--text)] sm:text-5xl">
                Rooted in Heritage.{" "}
                <span className="italic text-[var(--olive)]">
                  Inspired by Creativity.
                </span>{" "}
                Crafted for the Future.
              </h1>
              <div className="space-y-4 pt-2 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                <p>
                  Located in Erode, one of India&apos;s renowned textile and
                  weaving centres, Srishindhuja Design Studio draws inspiration
                  from a region celebrated for its rich textile heritage,
                  skilled artisans and generations of craftsmanship.
                </p>
                <p>
                  With over a decade of textile industry expertise, we bring
                  together this heritage with contemporary design and
                  thoughtful manufacturing to create beautifully crafted
                  children&apos;s wear.
                </p>
                <p>
                  We take pride in the artistry behind every fabric, the skill
                  behind every stitch and the attention behind every detail. By
                  combining traditional textile knowledge with modern design
                  sensibilities, we transform creative ideas into collections
                  defined by comfort, quality and character.
                </p>
                <p>
                  Working closely with fashion brands, retailers and emerging
                  entrepreneurs, we bring their visions to life through
                  craftsmanship and collaboration.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.08} className="lg:col-span-5">
              <div className="overflow-hidden border border-[var(--border)] bg-[var(--bg)]">
                <HoverZoom className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src="/images/story/founder-portrait.jpg"
                    alt="Founder of Srishindhuja Design Studio in Erode"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                </HoverZoom>
                <div className="border-t border-[var(--border)] bg-[var(--white)] px-5 py-4">
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--olive)]">
                    Founder — Srishindhuja Design Studio
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    Erode, Tamil Nadu • Textile Heritage &amp; Contemporary Design
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* OUR FOUNDATION + Loom Image */}
        <section className="border-b border-[var(--border)] bg-[var(--bg)]">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-14 lg:px-10">
            <FadeIn className="lg:col-span-5 lg:order-1">
              <div className="overflow-hidden border border-[var(--border)] bg-[var(--white)]">
                <HoverZoom className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src="/images/story/founder-loom.jpg"
                    alt="Founder inspecting looms at Srishindhuja Design Studio in Erode"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                </HoverZoom>
              </div>
            </FadeIn>

            <FadeIn delay={0.08} className="lg:col-span-7 lg:order-2 space-y-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--olive)]">
                ◆ Our Foundation
              </p>
              <h2 className="font-serif text-3xl font-normal leading-tight text-[var(--text)] sm:text-4xl">
                Inspired by Erode. Driven by Craftsmanship.
              </h2>
              <div className="space-y-4 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                <p>
                  Erode&apos;s textile legacy is at the heart of who we are.
                  Surrounded by a culture of weaving, fabric making and textile
                  expertise, we carry forward the spirit of craftsmanship while
                  embracing modern manufacturing practices.
                </p>
                <p>
                  From carefully sourcing fabrics and selecting materials to
                  product development, sampling, production and quality
                  assurance, every stage reflects our dedication to precision,
                  consistency and excellence.
                </p>
                <p>
                  We honour the hands that create, the heritage that inspires
                  and the craftsmanship that brings every collection to life.
                </p>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* Company Profile & What We Do */}
        <section className="border-b border-[var(--border)] bg-[var(--white)]">
          <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10 space-y-12">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {COMPANY_HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <FadeIn
                    key={item.label}
                    delay={idx * 0.05}
                    className="border border-[var(--border)] bg-[var(--bg)] p-6 space-y-3"
                  >
                    <Icon
                      className="h-5 w-5 text-[var(--olive)]"
                      strokeWidth={1.6}
                    />
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--text-muted)]">
                      {item.label}
                    </p>
                    <p className="font-serif text-lg font-medium text-[var(--text)] break-words">
                      {item.value}
                    </p>
                    <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                      {item.detail}
                    </p>
                  </FadeIn>
                );
              })}
            </div>

            <FadeIn className="border border-[var(--border)] bg-[var(--bg)] p-7 sm:p-12">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5 space-y-4">
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--olive)]">
                    ◆ What We Do
                  </p>
                  <h2 className="font-serif text-3xl font-normal text-[var(--text)] sm:text-4xl">
                    From Concept to Collection
                  </h2>
                  <p className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                    We are more than a manufacturer — we are your product
                    development partner. Whether you&apos;re launching a new brand
                    or scaling an existing one, we help bring your vision to
                    life.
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
                        className="flex items-start gap-3 border border-[var(--border)] bg-[var(--white)] p-4"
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

        {/* Craft Pillars (Aligned 3-Column Grid, No Redundant Images) */}
        <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10 space-y-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CHAPTERS.map((c, idx) => (
              <FadeIn
                key={c.eyebrow}
                delay={idx * 0.06}
                className="flex flex-col justify-between border border-[var(--border)] bg-[var(--white)] p-7 sm:p-8 space-y-4"
              >
                <div className="space-y-3">
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--olive)]">
                    ◆ {c.eyebrow}
                  </p>
                  <h2 className="font-serif text-2xl font-normal text-[var(--text)] sm:text-3xl">
                    {c.title}
                  </h2>
                  <div className="space-y-3 pt-1">
                    {c.paragraphs.map((p) => (
                      <p
                        key={p}
                        className="text-sm leading-relaxed text-[var(--text-muted)]"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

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
