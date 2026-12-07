"use client";

import Image from "next/image";
import { useState } from "react";
import { Expand, X } from "lucide-react";
import { AutoCarousel } from "./AutoCarousel";
import { SiteGalleryPhoto } from "@/lib/types";
import { DEFAULT_SITE_SETTINGS } from "@/lib/default-settings";

export function HomeGallerySection({
  photos = DEFAULT_SITE_SETTINGS.galleryPhotos,
}: {
  photos?: SiteGalleryPhoto[];
}) {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section className="py-14">
      <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#B45309]">
            Architectural Moodboard
          </span>
          <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl">
            The Inspiration Gallery
          </h2>
        </div>
        <p className="max-w-md text-xs leading-relaxed text-[#78716C] sm:text-sm">
          Sun-drenched courtyards, travertine pools, and quiet corners—tap any
          frame to inspect.
        </p>
      </div>

      <AutoCarousel intervalMs={3000}>
        {photos.map((photo, idx) => (
          <div
            key={idx}
            onClick={() => setSelected(idx)}
            className="group relative aspect-square w-full cursor-pointer overflow-hidden rounded-2xl bg-[#EFE9E1]"
          >
            <Image
              src={photo.url}
              alt={photo.caption}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="absolute right-3.5 top-3.5 rounded-full bg-white/90 p-2 text-[#1C1917] opacity-0 transition-opacity group-hover:opacity-100">
              <Expand className="h-3.5 w-3.5" />
            </div>
            <div className="absolute inset-x-4 bottom-4 rounded-full bg-black/55 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
              {photo.caption}
            </div>
          </div>
        ))}
      </AutoCarousel>

      {selected !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setSelected(null)}
        >
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="absolute right-6 top-6 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[75vh] w-full">
              <Image
                src={photos[selected].url}
                alt={photos[selected].caption}
                fill
                className="object-contain"
              />
            </div>
            <p className="mt-3 text-center text-sm text-white/85">
              {photos[selected].caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
