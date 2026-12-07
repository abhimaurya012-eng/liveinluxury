"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Users, Search } from "lucide-react";
import { CURATED_LOCATIONS } from "@/lib/locations";

export function HeroSearchBar() {
  const router = useRouter();
  const [location, setLocation] = useState("");
  const [guests, setGuests] = useState("4");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location) params.set("q", location);
    if (guests) params.set("guests", guests);
    const qs = params.toString();
    router.push(qs ? `/villas?${qs}` : "/villas");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-7 flex flex-col gap-2 rounded-3xl border border-white/25 bg-[#FAF8F5]/95 p-2 text-[#1C1917] shadow-2xl backdrop-blur-md sm:flex-row sm:items-center sm:rounded-full sm:p-2 sm:pl-5"
    >
      <div className="flex flex-1 items-center gap-2.5 border-b border-[#E7E0D8] px-3 py-2 sm:border-b-0 sm:border-r sm:px-0 sm:pr-4">
        <MapPin className="h-4 w-4 shrink-0 text-[#B45309]" />
        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          aria-label="Select destination"
          className="w-full bg-transparent text-sm font-medium text-[#1C1917] focus:outline-none"
        >
          <option value="">All Destinations</option>
          {CURATED_LOCATIONS.map((loc) => (
            <option key={loc.slug} value={loc.name}>
              {loc.name}, {loc.state}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-2.5 px-3 py-2 sm:px-4">
        <Users className="h-4 w-4 shrink-0 text-[#B45309]" />
        <select
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          aria-label="Number of guests"
          className="bg-transparent text-sm font-medium text-[#1C1917] focus:outline-none"
        >
          <option value="2">2+ Guests</option>
          <option value="4">4+ Guests</option>
          <option value="6">6+ Guests</option>
          <option value="8">8+ Guests</option>
          <option value="10">10+ Guests</option>
        </select>
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1C1917] px-6 py-3 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[#B45309]"
      >
        <Search className="h-4 w-4" />
        <span>Find Villas</span>
      </button>
    </form>
  );
}
