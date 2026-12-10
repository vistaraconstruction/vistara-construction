"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/Lightbox";
import { projects } from "@/lib/projects";
import { cn } from "@/lib/utils";

const filters = [
  { id: "all", label: "All" },
  { id: "photo", label: "Site photographs" },
  { id: "design", label: "Design views" },
] as const;

export function ProjectsGallery() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const images = filter === "all" ? projects : projects.filter(({ kind }) => kind === filter);

  return (
    <section id="projects" aria-labelledby="projects-title" className="section bg-ink">
      <div className="wrap">
        <h2 id="projects-title" className="section-title">
          Our Work Speaks for Itself.
        </h2>
        <p className="mt-5 max-w-[36rem] text-lg text-white/80">
          A glimpse into the spaces and projects brought to life by Vistara Construction.
        </p>

        <div role="group" aria-label="Filter images" className="mt-8 flex flex-wrap gap-x-7 gap-y-1">
          {filters.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
              className={cn(
                "min-h-11 border-b-2 border-transparent font-medium text-white/70 transition-colors hover:text-white",
                filter === id && "border-gold text-white",
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <ul key={filter} className="fade-in mt-8 columns-2 gap-3 sm:gap-5 lg:columns-3">
          {images.map((image, index) => (
            <li key={image.src} className="mb-3 break-inside-avoid sm:mb-5">
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                aria-label={`View larger: ${image.alt}`}
                className="group block w-full overflow-hidden rounded-[3px] bg-coal"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 64rem) 30vw, 48vw"
                  className="h-auto w-full transition duration-700 ease-out group-hover:scale-[1.04] group-hover:brightness-110"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Lightbox images={images} index={openIndex} onIndexChange={setOpenIndex} />
    </section>
  );
}
