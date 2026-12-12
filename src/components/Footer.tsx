import { InstagramIcon } from "@/components/BrandIcons";
import { Logo } from "@/components/Logo";
import { navLinks, site } from "@/lib/site";

const services = ["Construction Services", "Real Estate", "Property Purchase", "Property Selling"];
const link = "inline-block py-1 text-white/80 transition-colors hover:text-gold-light";
const heading = "font-sans text-base font-semibold text-white";

export function Footer() {
  return (
    <footer className="bg-ink pt-16 pb-8 lg:pt-24">
      <div className="wrap">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr_1.5fr]">
          <div>
            <Logo className="-ml-4 h-44" />
            <p className="mt-4 max-w-[22rem] text-white/80">
              An Indore-based firm working in construction and real estate, with over five years of experience.
            </p>
          </div>
          <nav aria-label="Footer">
            <h2 className={heading}>Quick links</h2>
            <ul className="mt-3">
              {navLinks.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className={link}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className={heading}>Services</h2>
            <ul className="mt-3">
              {services.map((service) => (
                <li key={service}>
                  <a href="#services" className={link}>
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={heading}>Contact</h2>
            <address className="mt-3 not-italic">
              <span className="flex flex-wrap items-center gap-x-2">
                <a href={site.phoneHref} className={link}>
                  {site.phoneDisplay}
                </a>
                <span aria-hidden className="text-white/40">
                  /
                </span>
                <a href={site.secondaryPhoneHref} className={link}>
                  {site.secondaryPhoneDisplay}
                </a>
              </span>
              <a href={`mailto:${site.email}`} className={`${link} [overflow-wrap:anywhere]`}>
                {site.email}
              </a>
              <p className="py-1 text-white/80">
                {site.address.lines[0]} {site.address.lines[1]}
              </p>
            </address>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={`${link} !inline-flex items-center gap-2.5`}
            >
              <InstagramIcon className="size-5" /> {site.instagramHandle}
            </a>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-7 lg:flex-row lg:items-center lg:justify-between">
          <p className="font-display text-2xl text-gold-light">{site.tagline}</p>
          <p className="pr-16 text-white/70 md:pr-0">
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
