import { Navigation } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { mapEmbedUrl, site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function GoogleMapsSection() {
  return (
    <section id="location" aria-labelledby="location-title" className="section bg-coal">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <div className="lg:self-center">
          <h2 id="location-title" className="section-title">
            Find Us on the Map
          </h2>
          <h3 className="mt-7 font-sans text-base font-semibold text-gold-light">Office address</h3>
          <address className="mt-2 text-lg text-white/85 not-italic">
            {site.address.lines[0]}
            <br />
            {site.address.lines[1]}
          </address>
          <a
            href={site.directions}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants(), "mt-8 max-[26rem]:w-full")}
          >
            <Navigation className="size-5" aria-hidden /> Get Directions
          </a>
        </div>
        <iframe
          src={mapEmbedUrl}
          title="Map showing the Vistara Construction office area in Indore"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="h-[22rem] w-full rounded-[3px] border-0 bg-white/6 [color-scheme:light] lg:h-[30rem]"
        />
      </div>
    </section>
  );
}
