"use client";

import Link from "next/link";
import { Bookmark } from "lucide-react";
import { VillaDTO } from "@/lib/types";
import { useSavedVillas } from "./SavedProvider";
import { MasonryGrid } from "./MasonryGrid";

export function SavedBoardClient({ allVillas }: { allVillas: VillaDTO[] }) {
  const { savedIds } = useSavedVillas();
  const savedVillas = allVillas.filter((v) => savedIds.includes(v._id));

  if (savedVillas.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-[#D6CDC2] bg-white/70 px-6 py-20 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F4EFE9] text-[#B45309]">
          <Bookmark className="h-6 w-6" />
        </div>
        <h2 className="mt-4 font-serif text-2xl font-semibold text-[#1C1917]">
          Your Moodboard is empty
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-[#78716C]">
          Click the <strong>Save</strong> button on any villa pin to curate
          your personal shortlist for upcoming getaways.
        </p>
        <Link
          href="/villas"
          className="mt-6 inline-flex items-center rounded-full bg-[#1C1917] px-6 py-3 text-sm font-semibold text-white hover:bg-[#B45309]"
        >
          Discover Villas
        </Link>
      </div>
    );
  }

  return <MasonryGrid villas={savedVillas} />;
}
