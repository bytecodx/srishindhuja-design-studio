import Image from "next/image";
import Link from "next/link";
import { FadeIn, HoverZoom } from "@/components/motion/MotionPrimitives";

export function BrandIntro() {
  return (
    <section className="border-b border-[var(--border)] bg-[var(--white)]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-10">
        <FadeIn className="lg:col-span-6 space-y-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--olive)]">
            The Label
          </p>
          <h2 className="font-serif text-3xl font-normal leading-[1.18] text-[var(--text)] sm:text-4xl">
            Where heritage textiles meet quiet, contemporary form.
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            Srishindhuja Design Studio creates breathable cottons, silk blends,
            and handcrafted silhouettes designed to move effortlessly from family
            celebrations to everyday living.
          </p>
          <div className="pt-1">
            <Link
              href="/my-story"
              className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--olive)] underline-offset-4 hover:underline"
            >
              READ OUR STORY
            </Link>
          </div>
        </FadeIn>

        <FadeIn delay={0.08} className="lg:col-span-6">
          <div className="overflow-hidden border border-[var(--border)]">
            <HoverZoom className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src="/images/story/evolution-of-looms.jpg"
                alt="Handloom weaving at Srishindhuja Design Studio"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </HoverZoom>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
