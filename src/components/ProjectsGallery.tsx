"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/Lightbox";
import { projects, type ProjectImage } from "@/lib/projects";
import { cn } from "@/lib/utils";

const filters = [
  { id: "all", label: "All" },
  { id: "photo", label: "Site photographs" },
  { id: "design", label: "Design views" },
] as const;

type IndexedImage = { image: ProjectImage; index: number };

const GAP_ESTIMATE = 0.06;

function columnHeight(items: IndexedImage[]): number {
  return items.reduce(
    (total, { image }, idx) => total + image.height / image.width + (idx > 0 ? GAP_ESTIMATE : 0),
    0,
  );
}

/**
 * Distributes images into two height-balanced columns for mobile viewports so
 * neither column leaves a large empty gap at the bottom.
 */
function balanceTwoColumns(images: ProjectImage[]): [IndexedImage[], IndexedImage[]] {
  const columns: [IndexedImage[], IndexedImage[]] = [[], []];
  const heights: [number, number] = [0, 0];

  images.forEach((image, index) => {
    const target = heights[0] <= heights[1] ? 0 : 1;
    const itemHeight = image.height / image.width + (columns[target].length > 0 ? GAP_ESTIMATE : 0);
    columns[target].push({ image, index });
    heights[target] += itemHeight;
  });

  let bestDiff = Math.abs(columnHeight(columns[0]) - columnHeight(columns[1]));
  let improved = true;
  while (improved) {
    improved = false;
    let bestSwap: [number, number] | null = null;
    for (let i = columns[0].length - 1; i >= 0; i--) {
      for (let j = columns[1].length - 1; j >= 0; j--) {
        const nextLeft = [...columns[0]];
        const nextRight = [...columns[1]];
        [nextLeft[i], nextRight[j]] = [nextRight[j], nextLeft[i]];
        const diff = Math.abs(columnHeight(nextLeft) - columnHeight(nextRight));
        if (diff + 0.05 < bestDiff) {
          bestDiff = diff;
          bestSwap = [i, j];
        }
      }
    }
    if (bestSwap) {
      const [i, j] = bestSwap;
      [columns[0][i], columns[1][j]] = [columns[1][j], columns[0][i]];
      improved = true;
    }
  }

  return columns;
}

function ProjectCard({ image, onSelect }: { image: ProjectImage; onSelect: () => void }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={`View larger: ${image.alt}`}
      className="group block w-full overflow-hidden rounded-[3px] bg-coal"
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes="(min-width: 64rem) 30vw, 48vw"
        className="block h-auto w-full transition duration-700 ease-out group-hover:scale-[1.04] group-hover:brightness-110"
      />
    </button>
  );
}

export function ProjectsGallery() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const images = filter === "all" ? projects : projects.filter(({ kind }) => kind === filter);
  const mobileColumns = balanceTwoColumns(images);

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

        {/* Mobile & tablet: explicit balanced two-column masonry avoids uneven CSS column breaks */}
        <div key={`mobile-${filter}`} className="fade-in mt-8 grid grid-cols-2 items-start gap-3 sm:gap-5 lg:hidden">
          {mobileColumns.map((column, colIdx) => (
            <ul key={colIdx} className="flex min-w-0 flex-col gap-3 sm:gap-5">
              {column.map(({ image, index }) => (
                <li key={image.src}>
                  <ProjectCard image={image} onSelect={() => setOpenIndex(index)} />
                </li>
              ))}
            </ul>
          ))}
        </div>

        {/* Desktop: preserve the original three-column masonry layout */}
        <ul key={filter} className="fade-in mt-8 hidden lg:block lg:columns-3 lg:gap-5">
          {images.map((image, index) => (
            <li key={image.src} className="mb-5 break-inside-avoid">
              <ProjectCard image={image} onSelect={() => setOpenIndex(index)} />
            </li>
          ))}
        </ul>
      </div>

      <Lightbox images={images} index={openIndex} onIndexChange={setOpenIndex} />
    </section>
  );
}
