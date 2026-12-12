import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";

const row = "flex items-start gap-4";
const icon = "mt-1 size-5 shrink-0 text-gold-deep";
const link = "font-semibold underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink";

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section on-paper bg-paper text-ink">
      <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div>
          <h2 id="contact-title" className="section-title">
            Let’s Build Something Together.
          </h2>
          <p className="mt-6 max-w-[32rem] text-lg text-ink/80">
            Have a construction project in mind or looking to explore a property opportunity? Get in touch with our team.
          </p>
          <address className="mt-9 space-y-5 not-italic">
            <p className={row}>
              <Phone className={icon} aria-hidden />
              <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <a href={site.phoneHref} className={link}>
                  {site.phoneDisplay}
                </a>
                <span aria-hidden className="text-ink/40">
                  /
                </span>
                <a href={site.secondaryPhoneHref} className={link}>
                  {site.secondaryPhoneDisplay}
                </a>
              </span>
            </p>
            <p className={row}>
              <Mail className={icon} aria-hidden />
              <a href={`mailto:${site.email}`} className={`${link} min-w-0 [overflow-wrap:anywhere]`}>
                {site.email}
              </a>
            </p>
            <p className={row}>
              <MapPin className={icon} aria-hidden />
              <span>
                {site.address.lines[0]}
                <br />
                {site.address.lines[1]}
              </span>
            </p>
          </address>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
