import { InstagramIcon } from "@/components/BrandIcons";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/lib/site";

export function InstagramSection() {
  return (
    <section aria-labelledby="instagram-title" className="on-paper bg-gold py-14 text-ink lg:py-20">
      <div className="wrap flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 id="instagram-title" className="section-title">
            See more of our work on Instagram
          </h2>
          <p className="mt-3 text-lg">
            Explore the company’s work at <span className="font-semibold">{site.instagramHandle}</span>.
          </p>
        </div>
        <a
          href={site.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className={`${buttonVariants({ variant: "ink" })} shrink-0 self-start lg:self-auto`}
        >
          <InstagramIcon className="size-5" /> Follow Our Journey
        </a>
      </div>
    </section>
  );
}
