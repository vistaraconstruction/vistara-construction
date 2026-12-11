import Image from "next/image";
import { Stats } from "@/components/Stats";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-ink md:flex md:min-h-[40rem] lg:min-h-[min(calc(100svh-6rem),60rem)]">
      {/* Computer-generated illustration, not a Vistara project. */}
      <div className="hero-photo relative h-[clamp(15rem,42svh,28rem)] md:absolute md:inset-0 md:h-auto">
        <Image
          src="/images/hero-villa.jpg"
          alt="Illustration of a modern villa glowing at dusk beside a pool"
          fill
          preload
          quality={85}
          sizes="(min-width: 48rem) 100vw, 180vw"
          className="object-cover object-[100%_55%]"
        />
        <div className="hero-shade absolute inset-0" />
        <div className="lights absolute inset-0 bg-ink" />
      </div>

      <div className="wrap relative -mt-16 pb-14 md:mt-0 md:flex md:flex-col md:justify-center md:py-16">
        <h1 className="text-[clamp(2.25rem,4.4vw,4.125rem)] leading-[1.03]">
          <span className="block">Building Dreams.</span>
          <span className="block">Creating Landmarks.</span>
        </h1>
        <p className="mt-5 max-w-[33rem] text-lg md:max-w-[20rem] lg:max-w-[28rem] text-white/85 lg:mt-7">
          From thoughtfully planned construction to real estate opportunities, Vistara Construction brings your vision to
          life with quality, commitment, and trust.
        </p>
        <div className="mt-7 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap md:max-w-[22rem] lg:mt-9 lg:max-w-none">
          <a href="#contact" className={cn(buttonVariants(), "max-sm:px-2 max-sm:text-[0.9375rem]")}>
            Start Your Project
          </a>
          <a href="#projects" className={cn(buttonVariants({ variant: "outline" }), "bg-ink/40 max-sm:px-2 max-sm:text-[0.9375rem]")}>
            Explore Our Work
          </a>
        </div>
        <Stats
          className="mt-9 gap-5 text-white/80 max-sm:[&_dt]:max-w-[8rem] sm:gap-14 lg:mt-14"
          valueClassName="mb-1.5 text-4xl text-gold-light"
        />
      </div>
    </section>
  );
}
