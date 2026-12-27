import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { FadeIn, HoverZoom } from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/button";

const STORY_PILLARS = [
  {
    eyebrow: "OUR FOUNDATION",
    title: "Built on Textile Heritage. Driven by Modern Design.",
    text: "With roots in one of India's leading textile hubs, we combine traditional craftsmanship with contemporary design and advanced manufacturing—managing fabric sourcing, sampling, production, and quality control with meticulous detail.",
  },
  {
    eyebrow: "WHAT WE DO",
    title: "From Concept to Collection",
    text: "We are more than a manufacturer—we are your product development partner. Whether you're launching a new brand or scaling an existing one, we help bring your vision to life.",
  },
  {
    eyebrow: "OUR COMMITMENT",
    title: "Quality. Innovation. Responsibility.",
    text: "Every collection reflects our commitment to premium craftsmanship, ethical manufacturing, and long-term partnerships—made with care, precision, and responsibility.",
  },
];

const SERVICES = [
  "Kidswear Design & Collection Development",
  "Fabric Sourcing & Material Selection",
  "Sampling & Product Development",
  "Private Label Manufacturing",
  "Bulk Wholesale Production",
  "Quality Assurance & Global Shipping Support",
];

export function AboutStudio() {
  return (
    <section
      id="about"
      className="border-t border-[var(--border)] bg-[var(--bg)]"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-24 lg:px-10 space-y-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <FadeIn className="lg:col-span-6 space-y-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--olive)]">
              Srishindhuja Design Studio
            </p>
            <h2 className="font-serif text-3xl font-normal leading-[1.1] text-[var(--text)] sm:text-5xl">
              MADE TO BE{" "}
              <span className="italic text-[var(--olive)]">TIMELESS.</span>
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              Srishindhuja Design Studio was founded with a vision to create
              thoughtfully designed children&apos;s clothing that blends
              comfort, creativity, and uncompromising quality. Backed by decade
              of textile expertise, we partner with fashion brands, retailers,
              and entrepreneurs worldwide.
            </p>

            <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
              {STORY_PILLARS.map((pillar) => (
                <div key={pillar.eyebrow} className="py-4 space-y-1">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--olive)]">
                    ◆ {pillar.eyebrow} — {pillar.title}
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link href="/my-story">
                <Button variant="outline">DISCOVER OUR STORY</Button>
              </Link>
              <Link href="/contact">
                <Button>PARTNER WITH US</Button>
              </Link>
            </div>
          </FadeIn>

          <FadeIn delay={0.08} className="lg:col-span-6 space-y-6">
            <div className="overflow-hidden border border-[var(--border)] bg-[var(--white)]">
              <HoverZoom className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="/images/story/crafted-with-purpose.jpg"
                  alt="Artisan craftsmanship at Srishindhuja Design Studio"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </HoverZoom>
            </div>

            <div className="border border-[var(--border)] bg-[var(--white)] p-6">
              <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--olive)]">
                Our Services
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {SERVICES.map((service) => (
                  <div
                    key={service}
                    className="flex items-start gap-2 text-xs text-[var(--text)]"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--olive)]" />
                    <span>{service}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
