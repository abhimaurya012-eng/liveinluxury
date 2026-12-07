import { Suspense } from "react";
import { getVillas } from "@/lib/villas";
import { MasonryGrid } from "@/components/MasonryGrid";
import { CategoryStrip } from "@/components/CategoryStrip";
import Link from "next/link";
import { Users, Search } from "lucide-react";

async function VillasCatalog({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; guests?: string }>;
}) {
  const params = await searchParams;
  const query = params.q ?? "";
  const category = params.category ?? "All";
  const guests = params.guests ? Number(params.guests) : undefined;

  const { villas } = await getVillas({ query, category, guests });

  return (
    <>
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <CategoryStrip activeCategory={category} basePath="/villas" />

        {/* Guest capacity & search filter bar */}
        <form
          action="/villas"
          method="GET"
          className="flex flex-wrap items-center gap-2"
        >
          {category !== "All" && (
            <input type="hidden" name="category" value={category} />
          )}
          <div className="flex items-center gap-2 rounded-full border border-[#E7E0D8] bg-white px-3.5 py-2">
            <Search className="h-3.5 w-3.5 text-[#78716C]" />
            <input
              type="text"
              name="q"
              defaultValue={query}
              placeholder="City, villa..."
              className="w-32 bg-transparent text-xs text-[#1C1917] focus:outline-none sm:w-44"
            />
          </div>
          <div className="flex items-center gap-1.5 rounded-full border border-[#E7E0D8] bg-white px-3.5 py-2">
            <Users className="h-3.5 w-3.5 text-[#78716C]" />
            <select
              name="guests"
              defaultValue={guests ? String(guests) : ""}
              className="bg-transparent text-xs font-medium text-[#1C1917] focus:outline-none"
            >
              <option value="">Any guests</option>
              <option value="2">2+ guests</option>
              <option value="4">4+ guests</option>
              <option value="6">6+ guests</option>
              <option value="8">8+ guests</option>
              <option value="10">10+ guests</option>
            </select>
          </div>
          <button
            type="submit"
            className="rounded-full bg-[#1C1917] px-4 py-2 text-xs font-semibold text-white hover:bg-[#B45309]"
          >
            Apply
          </button>
          {(query || guests || (category && category !== "All")) && (
            <Link
              href="/villas"
              className="rounded-full border border-[#E7E0D8] px-3.5 py-2 text-xs font-medium text-[#78716C] hover:bg-[#F4EFE9]"
            >
              Reset
            </Link>
          )}
        </form>
      </div>

      <p className="mb-6 text-xs font-medium uppercase tracking-widest text-[#78716C]">
        Showing {villas.length} curated {villas.length === 1 ? "villa" : "villas"}
        {category !== "All" ? ` in ${category}` : ""}
        {guests ? ` · ${guests}+ guests` : ""}
        {query ? ` · "${query}"` : ""}
      </p>

      <MasonryGrid villas={villas} />
    </>
  );
}

export default function VillasPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; guests?: string }>;
}) {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="font-serif text-4xl font-semibold tracking-tight text-[#1C1917]">
          Explore Luxury Villas
        </h1>
        <p className="mt-2 text-sm text-[#57534E]">
          Filter by architectural mood, destination, or group size.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="h-80 animate-pulse rounded-3xl bg-[#EFE9E1]"
              />
            ))}
          </div>
        }
      >
        <VillasCatalog searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
