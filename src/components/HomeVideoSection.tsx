"use client";

import Image from "next/image";
import { useState } from "react";
import { Play, X, Film } from "lucide-react";
import { AutoCarousel } from "./AutoCarousel";

const VIDEO_TOURS = [
  {
    id: "v1",
    title: "Morning Light at Villa Solitude",
    location: "Assagao, Goa",
    duration: "0:42",
    poster:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
    videoUrl:
      "https://assets.mixkit.co/videos/preview/mixkit-swimming-pool-of-a-luxury-villa-42653-large.mp4",
  },
  {
    id: "v2",
    title: "Coastal Dusk in Casa Aurelia",
    location: "Alibaug, Maharashtra",
    duration: "0:58",
    poster:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    videoUrl:
      "https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-modern-luxury-house-with-pool-42654-large.mp4",
  },
  {
    id: "v3",
    title: "Monsoon Mist in Lonavala",
    location: "Tungarli Ridge, Lonavala",
    duration: "0:36",
    poster:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=800&q=80",
    videoUrl:
      "https://assets.mixkit.co/videos/preview/mixkit-luxury-resort-pool-and-palm-trees-42652-large.mp4",
  },
  {
    id: "v4",
    title: "Courtyard Stillness in Udaipur",
    location: "Badi Lake, Udaipur",
    duration: "0:49",
    poster:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
    videoUrl:
      "https://assets.mixkit.co/videos/preview/mixkit-sunlight-through-palm-trees-by-a-pool-42655-large.mp4",
  },
];

export function HomeVideoSection() {
  const [activeVideo, setActiveVideo] = useState<(typeof VIDEO_TOURS)[0] | null>(
    null
  );

  return (
    <section className="rounded-3xl bg-[#1C1917] px-5 py-14 text-[#FAF8F5] sm:px-10">
      <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#E7C39A]">
            <Film className="h-3.5 w-3.5" />
            Villa Walkthrough Reels
          </span>
          <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            Step Inside in Motion
          </h2>
        </div>
        <p className="max-w-md text-xs leading-relaxed text-[#D6CDC2] sm:text-sm">
          Short editorial films capturing the atmosphere, light, and quiet
          luxury of our signature estates.
        </p>
      </div>

      <AutoCarousel intervalMs={3000} dark>
        {VIDEO_TOURS.map((tour) => (
          <button
            key={tour.id}
            type="button"
            onClick={() => setActiveVideo(tour)}
            className="group relative aspect-square w-full overflow-hidden rounded-2xl bg-[#292524] text-left"
          >
            <Image
              src={tour.poster}
              alt={tour.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/15" />

            <div className="absolute right-4 top-4 rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
              {tour.duration}
            </div>

            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-[#1C1917] shadow-lg transition-transform duration-300 group-hover:scale-110">
                <Play className="ml-0.5 h-5 w-5 fill-[#1C1917]" />
              </span>
            </div>

            <div className="absolute inset-x-4 bottom-4">
              <p className="text-[11px] font-medium uppercase tracking-wider text-[#E7C39A]">
                {tour.location}
              </p>
              <h3 className="mt-1 font-serif text-xl font-semibold text-white">
                {tour.title}
              </h3>
            </div>
          </button>
        ))}
      </AutoCarousel>

      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setActiveVideo(null)}
        >
          <button
            type="button"
            onClick={() => setActiveVideo(null)}
            className="absolute right-6 top-6 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25"
            aria-label="Close video"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="w-full max-w-3xl overflow-hidden rounded-3xl bg-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              src={activeVideo.videoUrl}
              poster={activeVideo.poster}
              controls
              autoPlay
              playsInline
              className="aspect-video w-full bg-black"
            />
            <div className="flex items-center justify-between px-6 py-4 text-white">
              <div>
                <p className="font-serif text-xl font-semibold">
                  {activeVideo.title}
                </p>
                <p className="text-xs text-[#D6CDC2]">{activeVideo.location}</p>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs">
                {activeVideo.duration}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
