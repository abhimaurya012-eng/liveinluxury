"use client";

import { Bookmark } from "lucide-react";
import { useSavedVillas } from "./SavedProvider";

export function SaveButton({ villaId }: { villaId: string }) {
  const { isSaved, toggleSave } = useSavedVillas();
  const saved = isSaved(villaId);

  return (
    <button
      type="button"
      onClick={() => toggleSave(villaId)}
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
        saved
          ? "bg-[#B45309] text-white"
          : "border border-[#E7E0D8] bg-white text-[#1C1917] hover:bg-[#F4EFE9]"
      }`}
    >
      <Bookmark className={`h-3.5 w-3.5 ${saved ? "fill-white" : ""}`} />
      <span>{saved ? "Saved to Moodboard" : "Save Pin"}</span>
    </button>
  );
}
