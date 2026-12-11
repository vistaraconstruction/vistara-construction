import Image from "next/image";
import { Stats } from "@/components/Stats";

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="section on-paper bg-paper text-ink">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
        <div className="relative pr-[16%] pb-[22%]">
          <div className="uncover relative aspect-[4/5] overflow-hidden rounded-[3px]">
            <Image
              src="/images/projects/concrete-structure.jpg"
              alt="Homes under construction, with framed concrete balconies against a clear sky"
              fill
              sizes="(min-width: 64rem) 38vw, 80vw"
              className="object-cover object-bottom"
            />
          </div>
          <div className="absolute right-0 bottom-0 aspect-[4/5] w-[46%] overflow-hidden rounded-[3px] border-8 border-paper">
            <Image
              src="/images/projects/grey-white-balcony.jpg"
              alt="A finished grey and white home with glass balconies"
              fill
              sizes="(min-width: 64rem) 20vw, 42vw"
              className="object-cover object-[50%_35%]"
            />
          </div>
        </div>
        <div>
          <h2 id="about-title" className="section-title">
            Building Trust, One Project at a Time.
          </h2>
          <div className="mt-7 max-w-[36rem] space-y-5 text-lg text-ink/80">
            <p>
              At Vistara Construction, we believe every great space begins with a vision. With over five years of
              experience and more than 30 projects delivered, we are committed to bringing ideas to life through quality
              construction and dependable real estate solutions.
            </p>
            <p>
              Whether you are planning to build your dream property, looking for the right property investment, or
              exploring opportunities to buy or sell, we aim to make the journey straightforward and reliable.
            </p>
          </div>
          <Stats
            className="mt-10 gap-5 border-t border-ink/20 pt-9 text-ink/80 max-sm:[&_dt]:max-w-[8rem] sm:gap-12 lg:gap-7 xl:gap-14"
            valueClassName="mb-2 text-4xl text-ink sm:text-6xl lg:text-[3.5rem] xl:text-7xl"
          />
        </div>
      </div>
    </section>
  );
}
