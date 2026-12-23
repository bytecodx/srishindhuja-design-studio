import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn, HoverZoom } from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/button";

export function EditorialCampaign() {
  return (
    <section className="border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
        <FadeIn className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-[var(--border)]">
          <HoverZoom className="relative aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[500px] w-full overflow-hidden">
            <Image
              src="/images/story/rooted-in-heritage.jpg"
              alt="Handpicked natural cotton and silk yarns"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
          </HoverZoom>
        </FadeIn>

        <FadeIn
          delay={0.08}
          className="lg:col-span-5 flex flex-col justify-center px-4 py-12 sm:px-8 sm:py-16 lg:px-14"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--olive)]">
            Editorial Campaign
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal leading-[1.12] text-[var(--text)] sm:text-4xl">
            Where Threads Carry Legacy.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            From handpicked natural cotton and silk yarns to intricate weaves,
            every silhouette is tailored for comfort, durability, and quiet
            elegance.
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <Link href="/shop">
              <Button className="gap-2">
                EXPLORE COLLECTION
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
            <Link href="/lookbook">
              <Button variant="outline">LOOKBOOK</Button>
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
