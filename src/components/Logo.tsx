import Image from "next/image";
import { cn } from "@/lib/utils";

/** Official logo, unmodified. Blended so its black background meets the page. */
export function Logo({ className, preload = false }: { className?: string; preload?: boolean }) {
  return (
    <Image
      src="/images/vistara-logo.png"
      alt="Vistara Construction & Real Estate"
      width={880}
      height={704}
      sizes="260px"
      quality={85}
      preload={preload}
      className={cn("w-auto mix-blend-lighten", className)}
    />
  );
}
