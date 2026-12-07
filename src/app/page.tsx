import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { getVillas } from "@/lib/villas";
import { getSiteSettings } from "@/lib/site-settings";
import { CURATED_LOCATIONS } from "@/lib/locations";
import { AutoCarousel } from "@/components/AutoCarousel";
import { VillaPinCard } from "@/components/VillaPinCard";
import { HeroSearchBar } from "@/components/HeroSearchBar";
import { HomeGallerySection } from "@/components/HomeGallerySection";
import { HomeVideoSection } from "@/components/HomeVideoSection";
import { HomeReviewSection } from "@/components/HomeReviewSection";

async function HomeContent() {
  const [{ villas }, settings] = await Promise.all([
    getVillas({}),
    getSiteSettings(),
  ]);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden rounded-[2rem] bg-[#1C1917] text-[#FAF8F5]">
        <div className="relative min-h-[520px] w-full sm:min-h-[600px]">
          <Image
            src={settings.heroImage}
            alt="liveinluxury — Private Architectural Villa"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/90 via-[#1C1917]/35 to-black/25" />

          <div className="relative z-10 flex min-h-[520px] flex-col justify-end p-6 sm:min-h-[600px] sm:p-12 lg:p-16">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-1.5 text-xs font-medium tracking-wide text-[#FAF8F5] backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-[#E7C39A]" />
                {settings.heroBadge}
              </span>
              <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                {settings.heroTitle}{" "}
                <span className="italic text-[#E7C39A]">
                  {settings.heroHighlight}
                </span>
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                {settings.heroSubtitle}
              </p>

              <div className="max-w-xl">
                <HeroSearchBar />
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-white/80">
                <span>✓ Instant Razorpay Booking</span>
                <span>·</span>
                <span>✓ Verified Private Estates</span>
                <span>·</span>
                <Link
                  href="/saved"
                  className="underline underline-offset-4 hover:text-[#E7C39A]"
                >
                  Open Saved Moodboard →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VILLA LOCATIONS TO SELECT (Single Row Auto-Carousel: 1 mobile / 3 desktop) */}
      <section className="py-14">
        <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#B45309]">
              Destinations
            </span>
            <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl">
              Choose Your Escape
            </h2>
          </div>
          <p className="text-xs text-[#78716C] sm:text-sm">
            Select a location to browse private villas curated for that region.
          </p>
        </div>

        <AutoCarousel intervalMs={3000}>
          {CURATED_LOCATIONS.map((loc) => (
            <Link
              key={loc.slug}
              href={`/locations/${loc.slug}`}
              className="group relative block aspect-square w-full overflow-hidden rounded-2xl bg-[#EFE9E1] shadow-xs transition-all duration-500 hover:shadow-xl"
            >
              <Image
                src={loc.image}
                alt={loc.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute left-3.5 top-3.5 rounded-full bg-[#FAF8F5]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#1C1917] backdrop-blur-sm">
                {loc.villaCountLabel}
              </div>

              <div className="absolute inset-x-4 bottom-4 text-white">
                <p className="inline-flex items-center gap-1 text-[11px] font-medium text-[#E7C39A]">
                  <MapPin className="h-3 w-3" />
                  {loc.state}
                </p>
                <div className="mt-0.5 flex items-center justify-between">
                  <h3 className="font-serif text-2xl font-semibold">
                    {loc.name}
                  </h3>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition-transform group-hover:translate-x-1">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </AutoCarousel>
      </section>

      {/* 3. TRENDING VILLAS SECTION (Single Row Auto-Carousel: 1 mobile / 3 desktop) */}
      <section className="border-t border-[#E7E0D8] py-14">
        <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#B45309]">
              Most Pinned
            </span>
            <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl">
              Trending Villas
            </h2>
          </div>
          <Link
            href="/villas"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C1917] hover:text-[#B45309]"
          >
            View All & Filter
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <AutoCarousel intervalMs={3000}>
          {villas.map((villa, idx) => (
            <VillaPinCard key={villa._id} villa={villa} index={idx} />
          ))}
        </AutoCarousel>
      </section>

      {/* 4. GALLERY SECTION */}
      <div className="border-t border-[#E7E0D8]">
        <HomeGallerySection photos={settings.galleryPhotos} />
      </div>

      {/* 5. VIDEO GALLERY SECTION */}
      <HomeVideoSection />

      {/* 6. REVIEW SECTION */}
      <HomeReviewSection reviews={settings.reviews} />
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1280px] px-4 py-8">
          <div className="h-[520px] animate-pulse rounded-[2rem] bg-[#EFE9E1]" />
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
