import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, MapPin } from "lucide-react";
import { getVillas } from "@/lib/villas";
import { CURATED_LOCATIONS, getLocationMeta } from "@/lib/locations";
import { MasonryGrid } from "@/components/MasonryGrid";

async function LocationVillasContent({
  params,
}: {
  params: Promise<{ location: string }>;
}) {
  const { location } = await params;
  const decoded = decodeURIComponent(location);
  const meta = getLocationMeta(decoded);
  const displayName =
    meta?.name ??
    decoded.charAt(0).toUpperCase() + decoded.slice(1).toLowerCase();

  const { villas } = await getVillas({ query: displayName });

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-[#E7E0D8] bg-white px-4 py-2 text-xs font-medium text-[#44403C] hover:bg-[#F4EFE9]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </Link>
      </div>

      {/* Location Hero Banner */}
      <div className="relative mb-10 overflow-hidden rounded-3xl bg-[#1C1917] text-white">
        {meta?.image && (
          <Image
            src={meta.image}
            alt={displayName}
            fill
            priority
            className="object-cover opacity-45"
          />
        )}
        <div className="relative z-10 px-6 py-14 sm:px-12 sm:py-20">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-medium text-[#FAF8F5] backdrop-blur-sm">
            <MapPin className="h-3.5 w-3.5 text-[#E7C39A]" />
            {meta?.state || "India"}
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
            Luxury Villas in {displayName}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-white/85 sm:text-base">
            {meta?.tagline ||
              `Handpicked private villas and architectural estates in ${displayName}.`}
          </p>
        </div>
      </div>

      {/* Other Locations quick switcher */}
      <div className="mb-8 flex items-center gap-2 overflow-x-auto pb-2">
        {CURATED_LOCATIONS.map((loc) => {
          const active = loc.slug === decoded.toLowerCase();
          return (
            <Link
              key={loc.slug}
              href={`/locations/${loc.slug}`}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                active
                  ? "bg-[#1C1917] text-white"
                  : "border border-[#E7E0D8] bg-white text-[#44403C] hover:bg-[#F4EFE9]"
              }`}
            >
              {loc.name}
            </Link>
          );
        })}
      </div>

      <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-[#78716C]">
        {villas.length} {villas.length === 1 ? "Villa" : "Villas"} available in{" "}
        {displayName}
      </p>

      <MasonryGrid villas={villas} />
    </div>
  );
}

export default function LocationPage({
  params,
}: {
  params: Promise<{ location: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-4 py-12">
          <div className="h-64 animate-pulse rounded-3xl bg-[#EFE9E1]" />
        </div>
      }
    >
      <LocationVillasContent params={params} />
    </Suspense>
  );
}
