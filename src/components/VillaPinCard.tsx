"use client";

import Image from "next/image";
import Link from "next/link";
import { Bookmark, MapPin, Users, Sparkles } from "lucide-react";
import { VillaDTO } from "@/lib/types";
import { formatINR } from "@/lib/format";
import { useSavedVillas } from "./SavedProvider";

export function VillaPinCard({
  villa,
}: {
  villa: VillaDTO;
  index?: number;
}) {
  const { isSaved, toggleSave } = useSavedVillas();
  const saved = isSaved(villa._id);

  const primaryImage = villa.images[0] ?? {
    url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=80",
    aspectRatio: "portrait",
  };

  return (
    <article className="group flex h-full flex-col">
      <div className="relative overflow-hidden rounded-2xl bg-[#EFE9E1] shadow-xs transition-all duration-500 hover:shadow-xl">
        <Link href={`/villas/${villa.slug}`} className="block relative w-full">
          <div className="relative aspect-square w-full overflow-hidden">
            <Image
              src={primaryImage.url}
              alt={villa.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>
        </Link>

        {/* Top-left Category / Featured pill */}
        <div className="pointer-events-none absolute left-3.5 top-3.5 flex items-center gap-1.5">
          <span className="rounded-full bg-[#FAF8F5]/90 px-3 py-1 text-[11px] font-medium tracking-wide text-[#1C1917] backdrop-blur-sm">
            {villa.category}
          </span>
          {villa.featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#1C1917]/85 px-2.5 py-1 text-[11px] font-medium text-[#FAF8F5] backdrop-blur-sm">
              <Sparkles className="h-3 w-3 text-[#C89B6E]" />
              Editor&apos;s Pick
            </span>
          )}
        </div>

        {/* Top-right Pinterest-style Save button */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleSave(villa._id);
          }}
          className={`absolute right-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold shadow-sm transition-all duration-200 ${
            saved
              ? "bg-[#B45309] text-white opacity-100"
              : "bg-[#1C1917]/85 text-white opacity-90 hover:bg-[#1C1917] md:opacity-0 md:group-hover:opacity-100"
          }`}
          aria-label={saved ? "Remove from Moodboard" : "Save to Moodboard"}
        >
          <Bookmark className={`h-3.5 w-3.5 ${saved ? "fill-white" : ""}`} />
          <span>{saved ? "Saved" : "Save"}</span>
        </button>

        {/* Bottom hover quick-info */}
        <Link
          href={`/villas/${villa.slug}`}
          className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-4 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          <p className="inline-flex min-w-0 items-center gap-1 truncate text-xs font-medium text-white/95">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#E7C39A]" />
            <span className="truncate">
              {villa.location.city}, {villa.location.state}
            </span>
          </p>
          <span className="shrink-0 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#1C1917]">
            Book Stay →
          </span>
        </Link>
      </div>

      {/* Editorial Pin Caption */}
      <div className="mt-3 flex flex-1 flex-col justify-between px-1">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <Link
              href={`/villas/${villa.slug}`}
              className="truncate font-serif text-lg font-semibold tracking-tight text-[#1C1917] transition-colors hover:text-[#B45309]"
            >
              {villa.title}
            </Link>
            <span className="shrink-0 text-sm font-semibold text-[#1C1917]">
              {formatINR(villa.pricePerNight)}
              <span className="text-xs font-normal text-[#78716C]"> / night</span>
            </span>
          </div>
          <p className="mt-1 line-clamp-2 min-h-[2rem] text-xs leading-relaxed text-[#78716C]">
            {villa.tagline}
          </p>
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-[#EFE9E1] pt-2 text-[11px] font-medium text-[#57534E]">
          <span className="inline-flex min-w-0 items-center gap-1 truncate">
            <MapPin className="h-3 w-3 shrink-0 text-[#B45309]" />
            <span className="truncate">
              {villa.location.city}, {villa.location.state}
            </span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-2">
            <span className="inline-flex items-center gap-1">
              <Users className="h-3 w-3 text-[#78716C]" />
              {villa.maxGuests}
            </span>
            <span>·</span>
            <span>{villa.bedrooms} Beds</span>
          </span>
        </div>
      </div>
    </article>
  );
}
