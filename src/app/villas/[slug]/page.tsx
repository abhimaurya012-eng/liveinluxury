import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  BedDouble,
  Bath,
  Users,
  MapPin,
  Check,
  Sparkles,
  Info,
} from "lucide-react";
import { getVillaBySlug, getVillas } from "@/lib/villas";
import { VillaGallery } from "@/components/VillaGallery";
import { BookingWidget } from "@/components/BookingWidget";
import { SaveButton } from "@/components/SaveButton";
import { ShareButton } from "@/components/ShareButton";
import { VillaPinCard } from "@/components/VillaPinCard";

async function VillaDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const villa = await getVillaBySlug(slug);

  if (!villa) {
    notFound();
  }

  const { villas: allVillas } = await getVillas({});
  const similarVillas = allVillas
    .filter((v) => v.slug !== villa.slug)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Breadcrumb & Save / Share */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/villas"
          className="inline-flex items-center gap-2 rounded-full border border-[#E7E0D8] bg-white px-4 py-2 text-xs font-medium text-[#44403C] hover:bg-[#F4EFE9]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Discovery
        </Link>
        <div className="flex items-center gap-2">
          <ShareButton title={villa.title} />
          <SaveButton villaId={villa._id} />
        </div>
      </div>

      {/* Editorial Title */}
      <div className="mb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#B45309]">
          <span className="rounded-full bg-[#F4EFE9] px-3 py-1">
            {villa.category}
          </span>
          <span className="inline-flex items-center gap-1 text-[#57534E]">
            <MapPin className="h-3.5 w-3.5 text-[#B45309]" />
            {villa.location.address ||
              `${villa.location.city}, ${villa.location.state}, ${villa.location.country}`}
          </span>
        </div>
        <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-[#1C1917] sm:text-5xl">
          {villa.title}
        </h1>
        <p className="mt-2 max-w-3xl text-base text-[#57534E]">
          {villa.tagline}
        </p>
      </div>

      {/* Pinterest Editorial Gallery */}
      <VillaGallery images={villa.images} title={villa.title} />

      {/* Two-Column Editorial Story + Sticky Booking Widget */}
      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-7">
          {/* Capacity Strip */}
          <div className="flex flex-wrap gap-4 rounded-3xl border border-[#E7E0D8] bg-white p-5">
            <div className="flex items-center gap-2.5 pr-4">
              <Users className="h-5 w-5 text-[#B45309]" />
              <div>
                <p className="text-xs text-[#78716C]">Capacity</p>
                <p className="text-sm font-semibold text-[#1C1917]">
                  Up to {villa.maxGuests} Guests
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 border-l border-[#EFE9E1] pl-4 pr-4">
              <BedDouble className="h-5 w-5 text-[#B45309]" />
              <div>
                <p className="text-xs text-[#78716C]">Bedrooms</p>
                <p className="text-sm font-semibold text-[#1C1917]">
                  {villa.bedrooms} Suites
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 border-l border-[#EFE9E1] pl-4">
              <Bath className="h-5 w-5 text-[#B45309]" />
              <div>
                <p className="text-xs text-[#78716C]">Bathrooms</p>
                <p className="text-sm font-semibold text-[#1C1917]">
                  {villa.bathrooms} Baths
                </p>
              </div>
            </div>
          </div>

          {/* About the Villa */}
          <section>
            <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
              The Space
            </h2>
            <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-[#44403C]">
              {villa.description}
            </p>
          </section>

          {/* Highlights */}
          {villa.highlights.length > 0 && (
            <section className="rounded-3xl bg-[#F4EFE9]/80 p-6">
              <h3 className="flex items-center gap-2 font-serif text-xl font-semibold text-[#1C1917]">
                <Sparkles className="h-4 w-4 text-[#B45309]" />
                Curator&apos;s Highlights
              </h3>
              <ul className="mt-3 space-y-2.5">
                {villa.highlights.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-[#44403C]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Amenities */}
          {villa.amenities.length > 0 && (
            <section>
              <h2 className="font-serif text-2xl font-semibold text-[#1C1917]">
                Amenities & Comforts
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {villa.amenities.map((amenity, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2.5 rounded-2xl border border-[#E7E0D8] bg-white px-4 py-3 text-sm text-[#1C1917]"
                  >
                    <Check className="h-4 w-4 shrink-0 text-[#B45309]" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* House Rules */}
          {villa.houseRules.length > 0 && (
            <section className="border-t border-[#E7E0D8] pt-8">
              <h2 className="flex items-center gap-2 font-serif text-xl font-semibold text-[#1C1917]">
                <Info className="h-4 w-4 text-[#78716C]" />
                House Notes
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#57534E]">
                {villa.houseRules.map((rule, i) => (
                  <li key={i}>• {rule}</li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Sticky Booking Widget */}
        <div className="lg:col-span-5">
          <div className="sticky top-24">
            <BookingWidget villa={villa} />
          </div>
        </div>
      </div>

      {/* Similar Villas / More Pins Like This */}
      {similarVillas.length > 0 && (
        <section className="mt-16 border-t border-[#E7E0D8] pt-12">
          <div className="mb-6 flex items-baseline justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#B45309]">
                Keep Exploring
              </span>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#1C1917]">
                More Pins Like This
              </h2>
            </div>
            <Link
              href="/villas"
              className="text-xs font-semibold text-[#1C1917] hover:text-[#B45309]"
            >
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similarVillas.map((v, i) => (
              <VillaPinCard key={v._id} villa={v} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default function VillaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1320px] px-4 py-12">
          <div className="h-[460px] animate-pulse rounded-3xl bg-[#EFE9E1]" />
        </div>
      }
    >
      <VillaDetailContent params={params} />
    </Suspense>
  );
}
