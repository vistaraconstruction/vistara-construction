import { Building2, HardHat, KeyRound, Tag } from "lucide-react";
import Image from "next/image";
import { EnquireLink } from "@/components/EnquireLink";
import type { Requirement } from "@/lib/enquiry";

const propertyServices: {
  icon: typeof Building2;
  title: string;
  text: string;
  action: string;
  requirement?: Requirement;
}[] = [
  {
    icon: Building2,
    title: "Real Estate",
    text: "Property-related solutions for individuals looking to explore real estate opportunities.",
    action: "Talk to our team",
  },
  {
    icon: KeyRound,
    title: "Property Purchase",
    text: "Helping customers explore suitable property purchase opportunities.",
    action: "Enquire about buying",
    requirement: "Property Purchase",
  },
  {
    icon: Tag,
    title: "Property Selling",
    text: "Assisting property owners looking to sell their properties.",
    action: "Enquire about selling",
    requirement: "Property Selling",
  },
];

const action = "font-semibold text-gold-light underline decoration-gold-light/40 underline-offset-6 transition-colors group-hover:decoration-gold-light";

export function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-title" className="section bg-coal">
      <div className="wrap">
        <h2 id="services-title" className="section-title">
          Our Services
        </h2>
        <div className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-2">
          <EnquireLink
            requirement="Construction"
            className="group relative flex min-h-[30rem] flex-col justify-end overflow-hidden rounded-[3px] p-7 sm:p-10"
          >
            <Image
              src="/images/projects/facade-finishing.jpg"
              alt=""
              fill
              sizes="(min-width: 64rem) 45vw, 100vw"
              className="object-cover object-[50%_40%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-linear-to-t from-ink from-18% via-ink/75 via-45% to-transparent to-75%" />
            <div className="relative">
              <HardHat className="size-10 text-gold-light" strokeWidth={1.5} aria-hidden />
              <h3 className="mt-5 text-3xl sm:text-4xl">Construction Services</h3>
              <p className="mt-3 max-w-[30rem] text-white/85">
                Residential and commercial construction solutions, focused on quality, planning, and execution.
              </p>
              <span className={`mt-5 inline-block ${action}`}>Enquire about construction</span>
            </div>
          </EnquireLink>

          <ul className="grid gap-5">
            {propertyServices.map(({ icon: Icon, title, text, action: label, requirement }) => (
              <li key={title}>
                <EnquireLink
                  requirement={requirement}
                  className="group flex h-full items-start gap-5 rounded-[3px] bg-white/6 p-7 transition-colors duration-300 hover:bg-white/11 sm:gap-7 sm:p-8"
                >
                  <Icon
                    className="size-9 shrink-0 text-gold-light transition-transform duration-300 group-hover:-translate-y-1"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                  <div>
                    <h3 className="text-2xl">{title}</h3>
                    <p className="mt-2 text-white/80">{text}</p>
                    <span className={`mt-4 inline-block ${action}`}>{label}</span>
                  </div>
                </EnquireLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
