"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import type { ProjectImage } from "@/lib/projects";

const control =
  "grid size-12 place-items-center rounded-full bg-ink/70 text-white transition-colors hover:bg-gold hover:text-ink";

export function Lightbox({
  images,
  index,
  onIndexChange,
}: {
  images: ProjectImage[];
  index: number | null;
  onIndexChange: (index: number | null) => void;
}) {
  const touchStart = useRef<number | null>(null);
  const image = index === null ? undefined : images[index];
  const step = (by: number) => {
    if (index !== null) onIndexChange((index + by + images.length) % images.length);
  };

  return (
    <Dialog.Root open={image !== undefined} onOpenChange={(open) => !open && onIndexChange(null)}>
      <Dialog.Portal>
        <Dialog.Overlay className="fade-in fixed inset-0 z-50 bg-black/94" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fade-in fixed inset-0 z-50 flex flex-col outline-none"
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") step(1);
            if (event.key === "ArrowLeft") step(-1);
          }}
          onTouchStart={(event) => {
            touchStart.current = event.touches.length === 1 ? event.touches[0].clientX : null;
          }}
          onTouchEnd={(event) => {
            if (touchStart.current === null) return;
            const moved = event.changedTouches[0].clientX - touchStart.current;
            touchStart.current = null;
            if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1);
          }}
        >
          <div className="flex items-center justify-between p-3 sm:p-5">
            <Dialog.Title className="pl-2 font-sans text-base font-medium text-white/80" aria-live="polite">
              {`Image ${(index ?? 0) + 1} of ${images.length}`}
            </Dialog.Title>
            <Dialog.Close aria-label="Close image" className={control}>
              <X className="size-6" aria-hidden />
            </Dialog.Close>
          </div>
          <div
            className="relative min-h-0 flex-1"
            onClick={(event) => event.target === event.currentTarget && onIndexChange(null)}
          >
            {image && (
              <Image
                key={image.src}
                src={image.src}
                alt={image.alt}
                fill
                quality={85}
                sizes="100vw"
                className="fade-in pointer-events-none object-contain px-3 pb-3 sm:px-24 sm:pb-8"
              />
            )}
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => step(-1)}
              className={`${control} absolute bottom-4 left-4 sm:top-1/2 sm:bottom-auto sm:left-6 sm:-translate-y-1/2`}
            >
              <ChevronLeft className="size-6" aria-hidden />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => step(1)}
              className={`${control} absolute right-4 bottom-4 sm:top-1/2 sm:right-6 sm:bottom-auto sm:-translate-y-1/2`}
            >
              <ChevronRight className="size-6" aria-hidden />
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
