"use client";

import type { Requirement } from "@/lib/enquiry";

export const ENQUIRE_EVENT = "vistara:enquire";

/** Goes to the contact form and, when given, pre-selects what the visitor needs. */
export function EnquireLink({
  requirement,
  ...props
}: Omit<React.ComponentProps<"a">, "href"> & { requirement?: Requirement }) {
  return (
    <a
      {...props}
      href="#contact"
      onClick={() => {
        if (requirement) window.dispatchEvent(new CustomEvent(ENQUIRE_EVENT, { detail: requirement }));
      }}
    />
  );
}
