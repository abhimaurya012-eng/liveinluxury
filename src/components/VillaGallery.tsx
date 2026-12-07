"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { X, Expand, ChevronLeft, ChevronRight } from "lucide-react";
import { ROOM_CATEGORIES, VillaImage } from "@/lib/types";

export function VillaGallery({
  images,
  title,
}: {
  images: VillaImage[];
  title: string;
}) {
  const [activeRoom, setActiveRoom] = useState<string>("All");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const safeImages: VillaImage[] = useMemo(
    () =>
      images.length > 0
        ? images
        : [
            {
              url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
              caption: title,
              roomCategory: "Exterior & Pool",
              aspectRatio: "landscape",
            },
          ],
    [images, title]
  );

  const availableRooms = useMemo(() => {
    const present = new Set(
      safeImages.map((img) => img.roomCategory || "Exterior & Pool")
    );
    return ROOM_CATEGORIES.filter((cat) => present.has(cat));
  }, [safeImages]);

  const filteredImages = useMemo(() => {
    if (activeRoom === "All") return safeImages;
    return safeImages.filter(
      (img) => (img.roomCategory || "Exterior & Pool") === activeRoom
    );
  }, [safeImages, activeRoom]);

  const openLightbox = (img: VillaImage) => {
    const idx = safeImages.findIndex((i) => i.url === img.url && i.caption === img.caption);
    setLightboxIdx(idx >= 0 ? idx : 0);
  };

  return (
    <>
      {/* Room Category Filter Strip */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <button
            type="button"
            onClick={() => setActiveRoom("All")}
            className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              activeRoom === "All"
                ? "bg-[#1C1917] text-white"
                : "border border-[#E7E0D8] bg-white text-[#44403C] hover:bg-[#F4EFE9]"
            }`}
          >
            All Photos ({safeImages.length})
          </button>
          {availableRooms.map((room) => {
            const count = safeImages.filter(
              (img) => (img.roomCategory || "Exterior & Pool") === room
            ).length;
            return (
              <button
                key={room}
                type="button"
                onClick={() => setActiveRoom(room)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  activeRoom === room
                    ? "bg-[#B45309] text-white"
                    : "border border-[#E7E0D8] bg-white text-[#44403C] hover:bg-[#F4EFE9]"
                }`}
              >
                {room} ({count})
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setLightboxIdx(0)}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#E7E0D8] bg-white px-4 py-1.5 text-xs font-semibold text-[#1C1917] hover:bg-[#F4EFE9]"
        >
          <Expand className="h-3.5 w-3.5" />
          Show All Photos
        </button>
      </div>

      {/* Gallery Grid */}
      {activeRoom === "All" ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* Hero primary pin */}
          <div
            onClick={() => openLightbox(filteredImages[0])}
            className={`group relative cursor-pointer overflow-hidden rounded-3xl bg-[#EFE9E1] ${
              filteredImages.length > 1 ? "md:col-span-7" : "md:col-span-12"
            } aspect-[4/3] md:aspect-auto md:min-h-[440px]`}
          >
            <Image
              src={filteredImages[0].url}
              alt={filteredImages[0].caption || title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 60vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {filteredImages[0].roomCategory && (
              <span className="absolute left-4 top-4 rounded-full bg-[#FAF8F5]/90 px-3 py-1 text-[11px] font-semibold text-[#1C1917] backdrop-blur-sm">
                {filteredImages[0].roomCategory}
              </span>
            )}
            {filteredImages[0].caption && (
              <div className="absolute bottom-4 left-4 rounded-full bg-black/55 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                {filteredImages[0].caption}
              </div>
            )}
          </div>

          {/* Secondary Room Collage */}
          {filteredImages.length > 1 && (
            <div className="grid grid-cols-2 gap-4 md:col-span-5">
              {filteredImages.slice(1, 5).map((img, i) => (
                <div
                  key={i}
                  onClick={() => openLightbox(img)}
                  className={`group relative cursor-pointer overflow-hidden rounded-3xl bg-[#EFE9E1] ${
                    filteredImages.length === 2
                      ? "col-span-2 min-h-[440px]"
                      : "min-h-[212px]"
                  }`}
                >
                  <Image
                    src={img.url}
                    alt={img.caption || `${title} view ${i + 2}`}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {img.roomCategory && (
                    <span className="absolute left-3 top-3 rounded-full bg-[#FAF8F5]/90 px-2.5 py-0.5 text-[10px] font-semibold text-[#1C1917] backdrop-blur-sm">
                      {img.roomCategory}
                    </span>
                  )}
                  {img.caption && (
                    <div className="absolute inset-x-3 bottom-3 truncate rounded-full bg-black/55 px-3 py-1 text-[11px] text-white opacity-0 transition-opacity group-hover:opacity-100">
                      {img.caption}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredImages.map((img, i) => (
            <div
              key={i}
              onClick={() => openLightbox(img)}
              className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-3xl bg-[#EFE9E1]"
            >
              <Image
                src={img.url}
                alt={img.caption || `${title} ${activeRoom}`}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute left-3.5 top-3.5 rounded-full bg-[#FAF8F5]/90 px-3 py-1 text-[11px] font-semibold text-[#1C1917] backdrop-blur-sm">
                {img.roomCategory || activeRoom}
              </span>
              {img.caption && (
                <div className="absolute inset-x-3.5 bottom-3.5 truncate rounded-full bg-black/55 px-3.5 py-1 text-xs text-white backdrop-blur-sm">
                  {img.caption}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Full-Screen Room Photo Tour Lightbox */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="flex w-full max-w-5xl items-center justify-between pb-3 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-[#E7C39A]">
                {safeImages[lightboxIdx].roomCategory || "Exterior & Pool"}
              </span>
              <span className="text-xs text-white/70">
                {lightboxIdx + 1} / {safeImages.length}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              className="rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
              aria-label="Close gallery"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div
            className="relative flex w-full max-w-5xl items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {safeImages.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((prev) =>
                    prev === null
                      ? 0
                      : prev === 0
                      ? safeImages.length - 1
                      : prev - 1
                  )
                }
                className="absolute left-2 z-10 rounded-full bg-white/15 p-3 text-white hover:bg-white/30"
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <div className="relative h-[70vh] w-full">
              <Image
                src={safeImages[lightboxIdx].url}
                alt={safeImages[lightboxIdx].caption || title}
                fill
                className="object-contain"
              />
            </div>

            {safeImages.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((prev) =>
                    prev === null ? 0 : (prev + 1) % safeImages.length
                  )
                }
                className="absolute right-2 z-10 rounded-full bg-white/15 p-3 text-white hover:bg-white/30"
                aria-label="Next photo"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {safeImages[lightboxIdx].caption && (
            <p className="mt-3 text-center text-sm text-white/90">
              {safeImages[lightboxIdx].caption}
            </p>
          )}
        </div>
      )}
    </>
  );
}
