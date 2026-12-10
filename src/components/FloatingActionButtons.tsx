"use client";

import { Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { InstagramIcon, WhatsAppIcon } from "@/components/BrandIcons";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const buttons = [
  { label: "Chat on WhatsApp", href: site.whatsapp, Icon: WhatsAppIcon, external: true },
  { label: "Open our Instagram", href: site.instagram, Icon: InstagramIcon, external: true },
  { label: `Call ${site.phoneDisplay}`, href: site.phoneHref, Icon: Phone, external: false },
];

export function FloatingActionButtons() {
  const [formVisible, setFormVisible] = useState(false);

  // On phones the form is full width, so step aside while it is being filled in.
  useEffect(() => {
    const contact = document.getElementById("contact");
    if (!contact) return;
    const observer = new IntersectionObserver(([entry]) => setFormVisible(entry.isIntersecting), {
      rootMargin: "-35% 0px -20% 0px",
    });
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Quick contact"
      className={cn(
        "fixed right-3 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 transition-[translate,opacity,visibility] duration-300 md:right-5 md:bottom-8",
        formVisible && "max-md:invisible max-md:translate-x-20 max-md:opacity-0",
      )}
    >
      <ul className="grid gap-2 md:gap-2.5">
        {buttons.map(({ label, href, Icon, external }) => (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              title={label}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              className="grid size-11 md:size-12 place-items-center rounded-full border border-ink/25 bg-gold text-ink shadow-[0_4px_16px_rgb(0_0_0/0.35)] transition duration-200 hover:scale-110 hover:bg-gold-light focus-visible:outline-ink focus-visible:outline-offset-[-5px]"
            >
              <Icon className="size-5.5" />
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
