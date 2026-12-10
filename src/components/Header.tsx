"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { buttonVariants } from "@/components/ui/button";
import { navLinks, site } from "@/lib/site";
import { cn } from "@/lib/utils";

function useActiveSection() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const { id } of navLinks) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);
  return active;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const close = () => desktop.matches && setOpen(false);
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink">
      <div className="wrap flex h-18 items-center justify-between gap-6 lg:h-24">
        <a href="#home" aria-label="Vistara Construction, home" className="shrink-0">
          <Logo preload className="h-15 lg:h-21" />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 xl:gap-10">
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "location" : undefined}
                  className={cn(
                    "block border-b-2 border-transparent py-2 font-medium text-white/80 transition-colors hover:text-gold-light",
                    active === id && "border-gold text-white",
                  )}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="#contact" className={cn(buttonVariants(), "hidden lg:inline-flex")}>
          Get in Touch
        </a>

        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger aria-label="Open menu" className="-mr-2.5 grid size-12 place-items-center lg:hidden">
            <Menu className="size-7" aria-hidden />
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Content
              aria-describedby={undefined}
              onCloseAutoFocus={(event) => event.preventDefault()}
              className="fade-in fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ink lg:hidden"
            >
              <Dialog.Title className="sr-only">Menu</Dialog.Title>
              <div className="wrap flex h-18 shrink-0 items-center justify-between">
                <Logo className="h-15" />
                <Dialog.Close aria-label="Close menu" className="-mr-2.5 grid size-12 place-items-center">
                  <X className="size-7" aria-hidden />
                </Dialog.Close>
              </div>
              <nav aria-label="Mobile" className="wrap flex-1 pt-6">
                <ul>
                  {navLinks.map(({ id, label }) => (
                    <li key={id} className="border-b border-white/12">
                      <a
                        href={`#${id}`}
                        onClick={() => setOpen(false)}
                        className={cn("block py-4 font-display text-3xl", active === id && "text-gold-light")}
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="wrap grid gap-3 py-8">
                <a href="#contact" onClick={() => setOpen(false)} className={buttonVariants()}>
                  Get in Touch
                </a>
                <a href={site.phoneHref} className={buttonVariants({ variant: "outline" })}>
                  <Phone className="size-5" aria-hidden /> {site.phoneDisplay}
                </a>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
